/* Dünyalar ve level üretici
   Her level, sabit bir tohum (seed) ile üretilir: aynı level her oynanışta aynıdır.
   Sonsuz koşu da aynı üreticiyi kullanır, zorluk zamanla artar. */
window.HB = window.HB || {};

HB.GROUND = 600;            // zeminin üst çizgisi (dünya birimi)
HB.LEVELS_PER_WORLD = 8;
HB.WORLD_COUNT = 5;

HB.OBS = {                  // [genişlik, yükseklik] — çarpışma kutusu biraz küçültülür
  rock: [86, 60], log: [140, 52], stump: [76, 78], thorn: [96, 64], cactus: [70, 118],
  ice: [84, 92], lavaRock: [90, 66],
  fence: [130, 60], toxic: [80, 70], cactusSmall: [56, 76], sandblock: [80, 80], iceBlock: [84, 84], lavaSpikes: [100, 58],
  pillar0: [92, 210], pillar1: [92, 210], pillar2: [92, 210], pillar3: [92, 210], pillar4: [92, 210]
};

HB.ENEMY = {               // w,h, stomp: üstüne zıplanınca yenilir mi, vx: yürüme hızı, fly: uçar mı
  snail:    { w: 92, h: 62, stomp: true,  vx: -45 },
  bee:      { w: 64, h: 54, stomp: true,  vx: -70, fly: true },
  beetle:   { w: 82, h: 56, stomp: true,  vx: -95 },
  hedgehog: { w: 92, h: 64, stomp: false, vx: -55 },
  scorpion: { w: 104, h: 64, stomp: false, vx: -40 },
  vulture:  { w: 96, h: 64, stomp: true,  vx: -110, fly: true },
  penguin:  { w: 66, h: 80, stomp: true,  vx: -190 },
  bat:      { w: 90, h: 58, stomp: true,  vx: -120, fly: true },
  frog:     { w: 84, h: 62, stomp: true,  vx: -40, jump: 150 },            // zıplayarak ilerler
  spider:   { w: 70, h: 56, stomp: true,  vx: -15, fly: true, amp: 62, sp: 2.1, base: 118 },   // ipinde aşağı yukarı
  snake:    { w: 112, h: 50, stomp: true, vx: -75 },
  snowman:  { w: 70, h: 100, stomp: false, vx: -32 },
  slime:    { w: 84, h: 64, stomp: true,  vx: -50 }
};

HB.WORLDS = [
  { small: ["rock", "log", "fence", "stump"],           tall: "stump",    walk: ["snail", "frog"],        walkHard: ["frog", "snail"],     fly: ["bee"],     roll: null,       pads: 0.15, pillar: "pillar0", special: null },
  { small: ["stump", "toxic", "log", "thorn"],          tall: "stump",    walk: ["beetle", "hedgehog"],   walkHard: ["hedgehog", "beetle"], fly: ["bee"],    roll: null,       pads: 0.55, pillar: "pillar1", special: "spider" },
  { small: ["rock", "cactusSmall", "sandblock", "thorn"], tall: "cactus", walk: ["scorpion", "snake"],    walkHard: ["snake", "scorpion"], fly: ["vulture"], roll: "tumble",   pads: 0.2,  pillar: "pillar2", special: null },
  { small: ["iceBlock", "rock", "ice"],                 tall: "ice",      walk: ["penguin", "snowman"],   walkHard: ["snowman", "penguin"], fly: ["bee"],    roll: "snowball", pads: 0.2,  pillar: "pillar3", special: "drop" },
  { small: ["lavaRock", "lavaSpikes"],                  tall: "lavaRock", walk: ["slime", "beetle"],      walkHard: ["slime", "beetle"],   fly: ["bat"],     roll: null,       pads: 0.25, pillar: "pillar4", special: "geyser", lava: true }
];

HB.levelSpeed = function (wi, li) { return 380 + wi * 18 + li * 6; };
HB.levelDifficulty = function (wi, li) { return 0.04 + ((wi * 8 + li) / 39) * 0.72; };   // 0.04 → 0.76, her level bir öncekinden biraz zor
HB.levelSeed = function (wi, li) { return 7919 * (wi + 1) + 104729 * (li + 1); };

/* ---------- Üretici ---------- */
HB.Gen = function (wi, seed, opts) {
  opts = opts || {};
  var W = HB.WORLDS[wi], G = HB.GROUND, LI = opts.li == null ? 7 : opts.li, AV = {};
  var rnd = HB.Art.rngFrom(seed);
  var self = this;
  this.wi = wi;
  this.spans = [];          // zemin parçaları [x0, x1]
  this.plats = [];          // platformlar {x, y, w}
  this.ents = [];           // varlıklar
  this.carrots = 0;
  this.x = 0;               // üretimin ulaştığı nokta
  var spanStart = -2000;
  var lastPow = 0;
  var tutorial = !!opts.tutorial;
  var chunkCount = 0;

  function r(a, b) { return a + rnd() * (b - a); }
  function pick(a) { return a[Math.floor(rnd() * a.length)]; }
  function chance(p) { return rnd() < p; }
  /* Level ilerledikçe listedeki yeni engel/düşmanlar açılır (ilk levelde 2 çeşit, sonlara doğru hepsi) */
  function avail(list) { var n = Math.min(list.length, Math.max(Math.min(2, list.length), 1 + Math.ceil((LI + 1) * list.length / 8))); return list.slice(0, n); }
  function setup() { AV = { small: avail(W.small), walk: avail(W.walk), walkHard: avail(W.walkHard), fly: avail(W.fly) }; }
  var jit = {};
  function jw(name) { return jit[name] || (jit[name] = 0.6 + rnd() * 0.9); }   // her levelin kendine özgü karışımı olsun
  setup();

  function carrot(x, y) { self.ents.push({ t: "carrot", x: x, y: y }); self.carrots++; }
  function coin(x, y) { self.ents.push({ t: "coin", x: x, y: y }); }
  function line(x0, n, y, kind, gap) { for (var i = 0; i < n; i++) (kind === "coin" ? coin : carrot)(x0 + i * (gap || 56), y); }
  function arc(xc, n, peak, kind, spread) {
    spread = spread || 60;
    var x0 = xc - (n - 1) * spread / 2;
    for (var i = 0; i < n; i++) {
      var t = n === 1 ? 0.5 : i / (n - 1);
      (kind === "coin" ? coin : carrot)(x0 + i * spread, G - 46 - Math.sin(t * Math.PI) * peak);
    }
  }
  function obs(name, x) { var d = HB.OBS[name]; self.ents.push({ t: "obs", s: name, x: x, w: d[0], h: d[1] }); return d[0]; }
  function enemy(k, x, y) {
    var e = HB.ENEMY[k];
    var o = { t: "en", k: k, x: x, y: y == null ? G : y, w: e.w, h: e.h, vx: e.vx, stomp: e.stomp, fly: !!e.fly, alive: true, ph: rnd() * 6 };
    o.baseY = o.y; o.jump = e.jump || 0; o.amp = e.amp; o.sp = e.sp || 3;
    self.ents.push(o); return o;
  }
  function groundTo(x1) { self.x = x1; }
  function pit(w) {
    self.spans.push([spanStart, self.x]);
    var p = { t: "pit", x: self.x, w: w }; self.ents.push(p);
    self.x += w; spanStart = self.x;
    return p;
  }
  function plat(x, y, w) { self.plats.push({ x: x, y: y, w: w }); }

  /* ----- Parçalar (chunk) ----- */
  var CH = {
    calm: function (v) {
      var len = v * r(0.9, 1.4);
      if (chance(0.92)) line(self.x + 80, Math.floor(r(4, 8)), G - 46, chance(0.3) ? "coin" : "carrot");
      groundTo(self.x + len);
    },
    hop: function (v, d) {
      var name = pick(AV.small), w = HB.OBS[name][0], cx = self.x + v * 0.75;
      obs(name, cx - w / 2);
      arc(cx, 5, 200);
      groundTo(cx + v * 0.8);
    },
    hop2: function (v, d) {
      var cx = self.x + v * 0.7;
      var n1 = pick(AV.small); obs(n1, cx - HB.OBS[n1][0] / 2); arc(cx, 5, 200);
      var gap = v * r(0.95, 1.25) * (1.1 - d * 0.2);
      var n2 = pick(AV.small); obs(n2, cx + gap - HB.OBS[n2][0] / 2); arc(cx + gap, 5, 200);
      groundTo(cx + gap + v * 0.8);
    },
    tall: function (v, d) {
      var name = W.tall, w = HB.OBS[name][0], cx = self.x + v * 0.8;
      obs(name, cx - w / 2); arc(cx, 5, 250, "carrot", 54);
      groundTo(cx + v * 0.85);
    },
    pillar: function (v) {   // çift zıplama gerekir
      var cx = self.x + v * 0.9, w = HB.OBS[W.pillar][0];
      obs(W.pillar, cx - w / 2);
      arc(cx, 5, 300, "coin", 52);
      groundTo(cx + v * 0.95);
    },
    pit: function (v, d) {
      groundTo(self.x + v * 0.6);
      var pw = (150 + d * 100) * (v / 450);
      var p = pit(pw);
      arc(p.x + pw / 2, 5, 210, "carrot", Math.max(48, pw / 3.6));
      if (W.lava && chance(0.5)) self.ents.push({ t: "fire", x: p.x + pw / 2 });
      groundTo(self.x + v * 0.6);
    },
    pitPlat: function (v, d) {   // geniş çukur, ortada platform
      groundTo(self.x + v * 0.5);
      var pw = (400 + d * 100) * (v / 450), pX = self.x;
      pit(pw);
      var plw = 190 - d * 40;
      var py = G - r(110, 150);
      plat(pX + pw / 2 - plw / 2, py, plw);
      line(pX + pw / 2 - plw / 2 + 30, Math.max(2, Math.floor(plw / 56)), py - 46, "coin");
      if (W.lava && chance(0.6)) self.ents.push({ t: "fire", x: pX + pw * 0.22 });
      groundTo(self.x + v * 0.6);
    },
    stairs: function (v, d) {    // yükselen platformlar, üstte altınlar
      var x0 = self.x + v * 0.4, n = chance(0.5) ? 3 : 2;
      for (var i = 0; i < n; i++) {
        var px = x0 + i * v * 0.75, py = G - 140 - i * 90, w = 210;
        plat(px, py, w);
        line(px + 34, 3, py - 46, i === n - 1 ? "coin" : "carrot", 60);
      }
      if (d > 0.3 && chance(0.6)) { var nm = pick(AV.small); obs(nm, x0 + v * 0.9); }
      if (chance(0.4) && self.x - lastPow > 2400) { lastPow = self.x; powerUp(x0 + (n - 1) * v * 0.75 + 150, G - 140 - (n - 1) * 90 - 70); }
      groundTo(x0 + n * v * 0.75 + v * 0.4);
    },
    walker: function (v, d) {
      var k = pick(d > 0.4 && chance(0.5) ? AV.walkHard : AV.walk);
      var e = HB.ENEMY[k], ex = self.x + v * 1.5;
      enemy(k, ex);
      if (e.stomp) arc(ex - 30, 5, 220, "carrot", 50); else arc(ex - 40, 5, 210, "carrot", 54);
      groundTo(ex + v * 0.7);
    },
    flyer: function (v, d) {
      var k = pick(AV.fly), ex = self.x + v * 1.4;
      var high = chance(0.5);
      var y = high ? G - r(150, 175) : G - r(55, 75);   // yüksek: altından koş, alçak: üstünden zıpla/ez
      var en = enemy(k, ex, y + 30); en.amp = high ? 14 : 10;
      if (high) line(ex - 120, 4, G - 46, "carrot");
      else arc(ex - 40, 5, 230, "carrot", 50);
      groundTo(ex + v * 0.8);
    },
    roll: function (v, d) {
      if (!W.roll) return CH.hop(v, d);
      var s = W.roll === "snowball" ? 78 : 70;
      var x = self.x + v * 2.2;
      self.ents.push({ t: "roll", k: W.roll, x: x, y: G, r: s / 2, vx: -(170 + d * 90), rot: 0 });
      line(self.x + 60, 3, G - 46, "carrot");
      groundTo(self.x + v * 1.4);
    },
    pad: function (v) {      // zıplama mantarı + yüksek altın kemeri
      var x = self.x + v * 0.6;
      self.ents.push({ t: "pad", x: x, w: 110, h: 74, squash: 0 });
      for (var i = 0; i < 7; i++) coin(x + 120 + i * 62, G - 330 - Math.sin(i / 6 * Math.PI) * 90);
      groundTo(x + v * 1.6);
    },
    reward: function (v) {
      var x = self.x + 60;
      for (var row = 0; row < 2; row++) line(x, 7, G - 46 - row * 64, "coin", 54);
      groundTo(x + 7 * 54 + v * 0.4);
    },
    special: function (v, d) {
      var sp = W.special, cx = self.x + v * 1.1;
      if (sp === "spider") {                       // ipinde sallanan örümcek: üstünden zıpla ya da altından geç
        var en = enemy("spider", cx, G - HB.ENEMY.spider.base); en.baseY = G - HB.ENEMY.spider.base;
        arc(cx - 20, 5, 230, "carrot", 54);
        groundTo(cx + v * 1.0);
      } else if (sp === "drop") {                  // sarkıt: titreyince düşer, yerde engel kalır
        self.ents.push({ t: "drop", x: cx + 160, st: 0, y: G - 380, vy: 0, sh: 0, w: 50 });
        line(self.x + 80, 4, G - 46, "carrot");
        arc(cx + 160, 4, 190, "coin", 56);
        groundTo(cx + v * 1.4);
      } else if (sp === "geyser") {                // lav fıskiyesi: kıpkırmızı parlayınca zıpla
        self.ents.push({ t: "geyser", x: cx });
        arc(cx, 5, 300, "carrot", 56);
        groundTo(cx + v * 1.0);
      } else CH.hop(v, d);
    },
    powerup: function (v) {
      lastPow = self.x;
      powerUp(self.x + v * 0.6, G - 120);
      groundTo(self.x + v * 1.0);
    }
  };

  function powerUp(x, y) {
    var k = pick(["magnet", "magnet", "shield", "x2"]);
    self.ents.push({ t: "pow", k: k, x: x, y: y });
  }

  /* ----- Zorluğa göre parça seçimi ----- */
  function choose(d) {
    var list = [
      ["calm", 1.2 - d * 0.6], ["hop", 1.6], ["hop2", d > 0.15 ? 1.0 : 0], ["tall", d > 0.2 ? 0.8 : 0],
      ["pit", d > 0.1 ? 1.2 : 0], ["pitPlat", d > 0.35 ? 0.8 : 0], ["stairs", d > 0.15 ? 0.7 : 0],
      ["walker", 1.1], ["flyer", d > 0.12 ? 0.9 : 0], ["roll", W.roll && d > 0.25 ? 0.7 : 0],
      ["pad", W.pads], ["special", W.special && LI >= 1 && d > 0.08 ? 1.0 * jw("special") : 0], ["pillar", d > 0.5 ? 0.5 : 0], ["reward", 0.45],
      ["powerup", self.x - lastPow > 3500 ? 0.5 : 0]
    ];
    list.forEach(function (c) { if (c[0] !== "special" && c[0] !== "powerup") c[1] *= jw(c[0]); });
    var sum = 0; list.forEach(function (c) { sum += c[1]; });
    var p = rnd() * sum;
    for (var i = 0; i < list.length; i++) { p -= list[i][1]; if (p <= 0) return list[i][0]; }
    return "calm";
  }

  // Öğretici: ilk levelde sırayla tanıtım
  var TUT = ["calm", "hop", "calm", "hop", "walker", "calm", "pit", "stairs", "calm", "tall"];

  var HINTS = { hop: "tapJump", walker: "stompTip", pit: "tapDouble", tall: "holdHigher" };
  var hinted = {};
  this.setWorld = function (w) { wi = w; W = HB.WORLDS[w]; self.wi = w; setup(); };

  this.fill = function (untilX, v, d) {
    while (self.x < untilX) {
      var name = tutorial && chunkCount < TUT.length ? TUT[chunkCount] : choose(d);
      chunkCount++;
      if (tutorial && HINTS[name] && !hinted[name]) { hinted[name] = 1; self.ents.push({ t: "hint", x: self.x - v * 0.6, key: HINTS[name] }); }
      CH[name](v, d);
      // her parçadan sonra nefes payı
      groundTo(self.x + v * r(0.35, 0.6) * (1.15 - d * 0.35));
    }
  };

  /* Bitiş: düz zemin + bayrak */
  this.finish = function (v) {
    groundTo(self.x + v * 0.8);
    line(self.x, 8, G - 46, "carrot", 60);
    groundTo(self.x + 500);
    self.flagX = self.x;
    self.ents.push({ t: "flag", x: self.x });
    groundTo(self.x + 2400);
    self.spans.push([spanStart, self.x]);
    spanStart = self.x;
  };

  /* Sonsuz için: açık zemin parçası */
  this.openSpan = function () { return [spanStart, Infinity]; };

  // başlangıç: güvenli koşu alanı
  groundTo(opts.startRun || 900);
};
