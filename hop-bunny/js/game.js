/* Oyun motoru — canvas üzerinde koşu, zıplama, çarpışma ve çizim */
window.HB = window.HB || {};

HB.Game = (function () {
  var G = HB.GROUND, H = 720;
  var GRAV = 2700, JUMP = -1080, JUMP2 = -930, CUT = -560, PAD = -1500, MAXFALL = 1500;
  var HW = 54, HH = 100;                 // Hopi çarpışma kutusu
  var HOPI_DRAW = 176;                  // Hopi çizim boyu (dünya birimi)
  var COYOTE = 0.1, BUFFER = 0.13;
  var GEY_H = 210;                       // lav fıskiyesi boyu (sütunla aynı: çift zıplama gerekir)

  var canvas, ctx, dpr = 1, scale = 1, VW = 1280, cssW = 0, cssH = 0;
  var S = null;                         // aktif oyun durumu
  var cb = {};                          // arayüz geri çağrıları
  var raf = 0, lastT = 0, running = false;
  var ambient = [];
  var MAX_PIXELS = 1700000, quality = 1, bakeId = 0, slowT = 0, slowN = 0, warm = 0;
  try { quality = Math.min(1, Math.max(0.5, +sessionStorage.getItem("hb_q") || 1)); } catch (e) {}

  /* ---------------- Kurulum ---------------- */
  function init(c, callbacks) {
    canvas = c; ctx = canvas.getContext("2d", { alpha: false }) || canvas.getContext("2d"); cb = callbacks || {};
    resize(); window.addEventListener("resize", resize);
    bindInput();
    loop(performance.now());
  }

  function resize() {
    cssW = window.innerWidth; cssH = window.innerHeight;
    // Çözünürlük: piksel sayısına üst sınır var, yavaş cihazda ayrıca kendiliğinden düşer (quality)
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    var px = cssW * cssH * dpr * dpr;
    if (px > MAX_PIXELS) dpr *= Math.sqrt(MAX_PIXELS / px);
    dpr *= quality;
    canvas.width = Math.max(1, Math.round(cssW * dpr)); canvas.height = Math.max(1, Math.round(cssH * dpr));
    canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px";
    scale = cssH / H; VW = cssW / scale; bakeId++;
  }

  /* ---------------- Girdi ---------------- */
  var holding = false;
  function bindInput() {
    var down = function (e) {
      if (!S || S.state !== "run" || S.mode === "attract") return;
      if (e.target && e.target.closest && e.target.closest(".noTap")) return;
      e.preventDefault(); HB.Audio.unlock(); press();
    };
    var up = function () { release(); };
    canvas.addEventListener("touchstart", down, { passive: false });
    canvas.addEventListener("mousedown", down);
    window.addEventListener("touchend", up); window.addEventListener("mouseup", up); window.addEventListener("touchcancel", up);
    window.addEventListener("keydown", function (e) {
      if (e.repeat) return;
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") { if (S && S.state === "run" && S.mode !== "attract") { e.preventDefault(); press(); } }
      if (e.code === "Escape" || e.code === "KeyP") cb.onPauseKey && cb.onPauseKey();
    });
    window.addEventListener("keyup", function (e) { if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") release(); });
  }

  function press() {
    var p = S.p; holding = true;
    if (p.onGround || S.t - p.leftGround < COYOTE && p.jumps === 0) {
      p.vy = JUMP; p.onGround = false; p.jumps = 1; p.squash = -0.18;
      HB.Audio.play("jump"); dust(p.x, p.y, 6);
    } else if (p.jumps < 2) {
      p.vy = JUMP2; p.jumps = 2; p.flip = 0.0001;
      HB.Audio.play("jump2");
      for (var i = 0; i < 10; i++) part(p.x, p.y - 20, (Math.random() - 0.5) * 300, Math.random() * 160, 0.45, "#ffffff", 7, 300, "dot");
    } else { p.buffer = S.t; }
  }
  function release() {
    holding = false;
    if (S && S.p && S.p.vy < CUT && S.p.jumps === 1) S.p.vy = CUT;
  }

  /* ---------------- Başlatma ---------------- */
  function start(mode, wi, li) {
    var save = HB.Save.data;
    var isEndless = mode === "endless", isAttract = mode === "attract";
    var v = isEndless ? 400 : isAttract ? 260 : HB.levelSpeed(wi, li);
    var d = isEndless ? 0.1 : isAttract ? 0 : HB.levelDifficulty(wi, li);
    var seed = isEndless ? (Date.now() & 0xffff) + 13 : HB.levelSeed(wi, li);
    var gen = new HB.Gen(wi, seed, { tutorial: mode === "level" && wi === 0 && li === 0, startRun: 1100, li: isEndless ? 7 : li });
    var maxHearts = 3 + (save.upg.heart || 0);
    S = {
      mode: mode, wi: wi, li: li, gen: gen, v: v, baseV: v, d: d, baseD: d, state: "run", t: 0,
      art: HB.Art.buildWorld(wi), prevArt: null, artFade: 0,
      p: { x: 300, y: G, vy: 0, onGround: true, jumps: 0, leftGround: 0, buffer: -9, inv: 0, hurt: 0, squash: 0, flip: 0, runT: 0 },
      cam: 0, shake: 0,
      hearts: maxHearts, maxHearts: maxHearts, carrots: 0, coins: 0, score: 0, stomps: 0, hits: 0,
      magnet: 0, shield: 0, x2: 0, revived: false, parts: [], pops: [], endT: 0,
      totalCarrots: 0, length: 0, meters: 0, hintsShown: {}, combo: 0, lastPick: -9, mult: 1
    };
    if (isAttract) {
      S.openGround = true;                // ana ekran: sadece düz zemin
    } else if (isEndless) {
      gen.fill(4000, v, d);
    } else {
      var dur = 38 + li * 3 + wi * 3;
      S.length = v * dur;
      gen.fill(S.length, v, d);
      gen.finish(v);
      S.totalCarrots = gen.carrots;
    }
    S.cam = S.p.x - VW * 0.24;
    ambient = [];
    emitHud(true);
    HB.Audio.track(isAttract ? "menu" : "w" + wi);
    if (!isAttract) HB.Audio.music(true);
  }

  /* ---------------- Yardımcılar ---------------- */
  function solidAt(x) {
    if (S.openGround) return true;
    var sp = S.gen.spans;
    for (var i = sp.length - 1; i >= 0; i--) if (x >= sp[i][0] && x <= sp[i][1]) return true;
    var o = S.gen.openSpan();
    return x >= o[0] && S.mode === "endless";
  }
  function part(x, y, vx, vy, life, color, size, grav, shape) {
    if (S.parts.length > 220) return;
    S.parts.push({ x: x, y: y, vx: vx, vy: vy, life: life, max: life, c: color, s: size, g: grav || 0, sh: shape || "dot", r: Math.random() * 6 });
  }
  function dust(x, y, n) {
    var col = S.wi === 3 ? "#ffffff" : S.wi === 2 ? "#f6d79a" : S.wi === 4 ? "#7a6066" : "#d9c7a8";
    for (var i = 0; i < n; i++) part(x + (Math.random() - 0.5) * 40, y - 4, (Math.random() - 0.7) * 160, -Math.random() * 120, 0.4, col, 6 + Math.random() * 6, 200);
  }
  function burst(x, y, col, n, shape) {
    for (var i = 0; i < n; i++) { var a = Math.random() * Math.PI * 2, sp = 120 + Math.random() * 260;
      part(x, y, Math.cos(a) * sp, Math.sin(a) * sp, 0.5 + Math.random() * 0.3, col, 5 + Math.random() * 6, 400, shape); }
  }
  function pop(x, y, text, color) { S.pops.push({ x: x, y: y, text: text, c: color || "#fff", life: 0.9 }); }
  function addScore(n) { S.score += n * S.mult * (S.x2 > 0 ? 2 : 1); }
  function comboHit(x, y) {
    S.combo = S.t - S.lastPick < 1.3 ? S.combo + 1 : 1;
    S.lastPick = S.t;
    var m = Math.min(3, 1 + Math.floor(S.combo / 8) * 0.5);
    if (m > S.mult) { pop(x, y - 60, "COMBO x" + m, "#ffd23b"); HB.Audio.play("power"); }
    S.mult = m;
  }

  var lastHud = {};
  function emitHud(force) {
    if (!cb.hud || !S) return;
    var h = {
      hearts: S.hearts, maxHearts: S.maxHearts, carrots: S.carrots, coins: S.coins, score: Math.floor(S.score), mult: S.mult,
      need: Math.ceil(S.totalCarrots * 0.6), hits: S.hits, totalCarrots: S.totalCarrots,
      progress: S.length ? Math.min(1, Math.max(0, (S.p.x - 300) / (S.gen.flagX - 300))) : 0,
      meters: Math.floor(S.meters), magnet: S.magnet, shield: S.shield, x2: S.x2, mode: S.mode
    };
    cb.hud(h, force);
  }

  /* ---------------- Hasar / düşme / ölüm ---------------- */
  function damage(kind) {
    var p = S.p;
    if (S.state !== "run" || p.inv > 0) return;
    if (S.shield > 0) {
      if (kind === "fall") {                 // çukura düşerken kalkan bir kez kurtarır
        S.shield = 0; p.inv = 1.0; HB.Audio.play("shieldBreak");
        burst(p.x, p.y - 50, "#7fd0ff", 18, "dot"); emitHud();
        return "saved";
      }
      if (S.t - (S.shieldFx || 0) > 0.3) { S.shieldFx = S.t; HB.Audio.play("bounce"); burst(p.x + 30, p.y - 60, "#7fd0ff", 6, "dot"); }
      return "blocked";                      // kalkan süresince hiçbir şey zarar vermez
    }
    S.hearts--; S.hits++;
    p.inv = 1.7; p.hurt = 0.55; S.shake = 0.35;
    if (kind !== "fall") { p.vy = Math.min(p.vy, -520); p.onGround = false; p.jumps = 2; }
    HB.Audio.play("hit");
    burst(p.x, p.y - 50, "#ffffff", 10, "star");
    pop(p.x, p.y - 150, HB.t("ouch"), "#ff6b7a");
    cb.vibrate && cb.vibrate(60);
    emitHud();
    if (S.hearts <= 0) die();
  }

  function safeRespawnX(fromX) {
    if (S.openGround) return fromX;
    var sp = S.gen.spans.slice();
    if (S.mode === "endless") sp.push(S.gen.openSpan());
    for (var i = 0; i < sp.length; i++) {
      var a = Math.max(sp[i][0], fromX), b = sp[i][1];
      if (b - a > 420) return a + 120;
    }
    return fromX + 400;
  }
  function clearAhead(x, dist) {
    S.gen.ents.forEach(function (e) {
      if ((e.t === "en" || e.t === "roll" || e.t === "obs" || e.t === "fire" || e.t === "drop" || e.t === "geyser") && e.x > x - 100 && e.x < x + dist) e.gone = true;
    });
  }
  function respawn() {
    var p = S.p;
    p.x = safeRespawnX(p.x); p.y = G - 260; p.vy = 0; p.onGround = false; p.jumps = 1;
    p.inv = Math.max(p.inv, 2.0);
    clearAhead(p.x, 700);
    burst(p.x, p.y, "#ffffff", 14, "star");
  }

  function die() {
    S.state = "dying"; S.endT = 0;
    S.p.vy = -700; S.p.onGround = false;
    HB.Audio.music(false); HB.Audio.play("fail");
  }

  function revive() {
    if (!S) return;
    S.revived = true; S.hearts = Math.min(2, S.maxHearts);
    S.state = "run";
    S.p.inv = 2.5; S.p.hurt = 0;
    var x = S.p.x;
    if (!solidAt(S.p.x) || S.p.y > G) x = safeRespawnX(S.p.x);
    S.p.x = x; S.p.y = G - 200; S.p.vy = 0; S.p.jumps = 1; S.p.onGround = false;
    clearAhead(S.p.x, 900);
    HB.Audio.music(true); emitHud(true);
  }

  function finish() {
    S.state = "finish"; S.endT = 0;
    S.bonus = S.hearts * 250 + (S.hits === 0 ? 500 : 0); S.score += S.bonus;
    HB.Audio.play("win");
    for (var i = 0; i < 60; i++) part(S.gen.flagX + (Math.random() - 0.5) * 300, G - 300 - Math.random() * 200,
      (Math.random() - 0.5) * 400, -Math.random() * 300, 1.6, ["#ff6b7a", "#ffd23b", "#5cb8ff", "#7ee08a", "#c77dff"][i % 5], 8, 500, "square");
  }

  function result() {
    var stars = 1;
    var pct = S.totalCarrots ? S.carrots / S.totalCarrots : 1;
    var g2 = pct >= 0.6, g3 = S.hits <= 1;
    if (g2) stars++;
    if (g3) stars++;
    return {
      mode: S.mode, wi: S.wi, li: S.li, stars: stars, carrots: S.carrots, totalCarrots: S.totalCarrots,
      coins: S.coins, score: Math.floor(S.score), meters: Math.floor(S.meters), hits: S.hits, hearts: S.hearts, revived: S.revived,
      pct: pct, g2: g2, g3: g3, bonus: S.bonus || 0
    };
  }

  /* ---------------- Güncelleme ---------------- */
  function update(dt) {
    if (!S) return;
    S.t += dt;
    var p = S.p;

    if (S.state === "paused") return;

    // efekt zamanlayıcıları
    p.inv = Math.max(0, p.inv - dt); p.hurt = Math.max(0, p.hurt - dt);
    S.shake = Math.max(0, S.shake - dt);
    if (S.state === "run") {
      var hadPow = S.magnet > 0 || S.shield > 0 || S.x2 > 0;
      S.magnet = Math.max(0, S.magnet - dt); S.shield = Math.max(0, S.shield - dt); S.x2 = Math.max(0, S.x2 - dt);
      if (hadPow && !(S.magnet > 0 || S.shield > 0 || S.x2 > 0)) emitHud();
    }

    if (S.combo > 0 && S.t - S.lastPick > 1.3) { S.combo = 0; if (S.mult > 1) { S.mult = 1; emitHud(); } }
    // hız ve zorluk
    if (S.mode === "endless") {
      S.meters = (p.x - 300) / 50;
      S.v = Math.min(680, S.baseV + S.meters * 0.085);
      S.d = Math.min(0.8, 0.1 + S.meters / 3000);
      var wNow = Math.floor(S.meters / 500) % HB.WORLD_COUNT;
      if (wNow !== S.wi) { S.prevArt = S.art; S.artFade = 1; S.wi = wNow; S.art = HB.Art.buildWorld(wNow); S.gen.setWorld(wNow); HB.Audio.track("w" + wNow); cb.toast && cb.toast(HB.t("w" + wNow)); }
      if (S.gen.x < p.x + VW + 2500) S.gen.fill(p.x + VW + 4000, S.v, S.d);
      if (S.t % 2 < dt) prune();
    } else if (S.mode === "level") {
      var prog = S.length ? Math.min(1, (p.x - 300) / S.length) : 0;
      S.v = S.baseV * (1 + prog * 0.08);
    }
    if (S.artFade > 0) S.artFade = Math.max(0, S.artFade - dt * 0.7);

    // ---- oyuncu ----
    if (S.state === "run" || S.state === "finish") {
      var spd = S.state === "finish" ? S.v * Math.max(0, 1 - S.endT * 0.9) : S.v;
      p.x += spd * dt;
      p.runT += dt * (spd / 420);
    }
    if (S.state === "dying") {
      p.vy = Math.min(MAXFALL, p.vy + GRAV * dt); p.y += p.vy * dt;
      S.endT += dt;
      if (S.endT > 1.1 && !S.failSent) { S.failSent = true; S.state = "dead"; cb.fail && cb.fail(result()); }
      updateFx(dt); camera(dt); return;
    }
    if (S.state === "dead") { updateFx(dt); return; }

    var prevY = p.y;
    if (!p.onGround) {
      p.vy = Math.min(MAXFALL, p.vy + GRAV * dt);
      p.y += p.vy * dt;
      if (p.flip > 0) p.flip = Math.min(1, p.flip + dt * 3.2);
    }
    p.squash *= Math.pow(0.0005, dt);

    // destek: zemin ve platformlar
    var left = p.x - HW / 2 + 6, right = p.x + HW / 2 - 6;
    var support = null;
    if (p.vy >= 0) {
      for (var i = 0; i < S.gen.plats.length; i++) {
        var pl = S.gen.plats[i];
        if (right > pl.x && left < pl.x + pl.w && prevY <= pl.y + 2 && p.y >= pl.y) { support = pl.y; break; }
      }
      if (support === null && prevY <= G + 4 && p.y >= G && (solidAt(left) || solidAt(right))) support = G;
    }
    if (p.onGround) {
      // hâlâ bir şeyin üstünde miyiz?
      var still = false;
      if (Math.abs(p.y - G) < 1 && (solidAt(left) || solidAt(right))) still = true;
      for (i = 0; i < S.gen.plats.length && !still; i++) { pl = S.gen.plats[i]; if (Math.abs(p.y - pl.y) < 1 && right > pl.x && left < pl.x + pl.w) still = true; }
      if (!still) { p.onGround = false; p.leftGround = S.t; p.jumps = 0; p.vy = 0; }
    } else if (support !== null) {
      p.y = support; p.vy = 0; p.onGround = true; p.jumps = 0; p.flip = 0;
      p.squash = 0.22; dust(p.x, p.y, 5);
      if (S.t - p.buffer < BUFFER && S.state === "run") { p.buffer = -9; press(); }
    }

    // çukura düşme
    if (p.y > H + 120 && S.state === "run") {
      HB.Audio.play("fall");
      damage("fall");
      if (S.hearts > 0) respawn();
    }

    // ---- varlıklar ----
    var vxL = S.cam - 300, vxR = S.cam + VW + 500;
    var px0 = p.x - HW / 2, px1 = p.x + HW / 2, py0 = p.y - HH, py1 = p.y;
    var ents = S.gen.ents;
    for (i = 0; i < ents.length; i++) {
      var e = ents[i];
      if (e.gone || e.x < vxL - 200 || e.x > vxR) continue;
      switch (e.t) {
        case "carrot": case "coin":
          var bx = p.x, by = p.y - 55, dx = bx - e.x, dy = by - e.y, dist = Math.sqrt(dx * dx + dy * dy);
          var rad = S.magnet > 0 ? 340 : 125;
          if (S.state === "run" && dist < rad && dist > 1) {
            var stp = Math.min(dist, (S.magnet > 0 ? 1100 : 560) * dt);
            e.x += dx / dist * stp; e.y += dy / dist * stp; dx = bx - e.x; dy = by - e.y;
          }
          if (Math.abs(dx) < 64 && Math.abs(dy) < 90) {
            e.gone = true; comboHit(e.x, e.y);
            if (e.t === "carrot") { S.carrots++; addScore(10); HB.Audio.play("carrot"); burst(e.x, e.y, "#ff9a2e", 6, "dot"); }
            else { S.coins += 5; addScore(50); HB.Audio.play("coin"); burst(e.x, e.y, "#ffd23b", 6, "star"); }
            emitHud();
          }
          break;
        case "pow":
          if (e.x > px0 - 28 && e.x < px1 + 28 && e.y > py0 - 30 && e.y < py1 + 10) {
            e.gone = true; HB.Audio.play("power");
            var up = HB.Save.data.upg;
            if (e.k === "magnet") S.magnet = 7 + up.magnet * 1.5;
            if (e.k === "shield") S.shield = 8 + up.shield * 2;
            if (e.k === "x2") S.x2 = 10;
            pop(e.x, e.y - 40, HB.t(e.k), "#fff"); burst(e.x, e.y, "#ffffff", 14, "star"); emitHud();
          }
          break;
        case "obs":
          var ox0 = e.x + 10, ox1 = e.x + e.w - 10, oy0 = G - e.h + 8;
          if (px1 > ox0 && px0 < ox1 && py1 > oy0) damage();
          break;
        case "en":
          if (!e.alive) { e.y += (e.dvy += GRAV * dt) * dt; e.rot += dt * 8; if (e.y > H + 200) e.gone = true; break; }
          if (e.x < S.cam + VW + 150) {
            e.x += e.vx * dt;
            if (e.fly) e.y = e.baseY + Math.sin(S.t * (e.sp || 3) + e.ph) * (e.amp || 12);
            else if (e.jump) { var tj = (S.t + e.ph) % 1.5; e.y = tj < 0.65 ? G - Math.sin(tj / 0.65 * Math.PI) * e.jump : G; }
            else if (!solidAt(e.x + e.w / 2)) e.vx = 0;   // çukurun kenarında durur
          }
          var ex0 = e.x + 10, ex1 = e.x + e.w - 10, ey0 = e.y - e.h + 8, ey1 = e.y - 4;
          if (px1 > ex0 && px0 < ex1 && py1 > ey0 && py0 < ey1) {
            if (S.shield > 0) {            // kalkan varken düşmanlar çarpınca devrilir
              e.alive = false; e.dvy = -420; e.rot = 0; S.stomps++; addScore(100); comboHit(e.x, ey0);
              HB.Audio.play("stomp"); burst(e.x + e.w / 2, ey0, "#7fd0ff", 12, "star"); pop(e.x + e.w / 2, ey0 - 30, "+" + Math.round(100 * S.mult), "#ffe066");
              emitHud();
            } else if (e.stomp && p.vy > 0 && prevY <= ey0 + 22) {
              e.alive = false; e.dvy = -300; e.rot = 0; S.stomps++; addScore(100); comboHit(e.x, ey0);
              p.vy = holding ? -980 : -760; p.jumps = 1; p.onGround = false;
              HB.Audio.play("stomp"); burst(e.x + e.w / 2, ey0, "#ffffff", 12, "star"); pop(e.x + e.w / 2, ey0 - 30, "+" + Math.round(100 * S.mult), "#ffe066");
              S.shake = 0.12; emitHud();
            } else damage();
          }
          break;
        case "roll":
          if (e.x < S.cam + VW + 200) { e.x += e.vx * dt; e.rot += e.vx * dt / e.r; if (!solidAt(e.x)) { e.y += 600 * dt; } }
          var cx = e.x, cy = e.y - e.r;
          var nx = Math.max(px0, Math.min(cx, px1)), ny = Math.max(py0, Math.min(cy, py1));
          if ((nx - cx) * (nx - cx) + (ny - cy) * (ny - cy) < (e.r - 8) * (e.r - 8)) damage();
          if (e.y > H + 200) e.gone = true;
          break;
        case "pad":
          e.squash = Math.max(0, e.squash - dt * 3);
          if (p.vy > 0 && px1 > e.x + 8 && px0 < e.x + e.w - 8 && prevY <= G - 50 && p.y >= G - 58) {
            p.y = G - 58; p.vy = PAD; p.onGround = false; p.jumps = 1; e.squash = 1;
            HB.Audio.play("bounce"); burst(e.x + e.w / 2, G - 60, "#ff5d6e", 10, "dot");
          }
          break;
        case "fire":
          // Ateş topu tavşana göre zamanlanır: tavşan çukura yaklaşırken parlar, tavşan varmadan önce fırlar ve söner.
          // (Eskiden sabit saatle çalıştığı için tavşan tam geçerken fırlayabiliyordu.)
          if (!e.st) { e.st = 0; e.tm = 0; }
          if (e.st === 0 && e.x - p.x < S.v * 1.6 && e.x - p.x > -100) { e.st = 1; e.tm = 0; }
          else if (e.st === 1) { e.tm += dt; if (e.tm >= 0.5) { e.st = 2; e.tm = 0; } }
          else if (e.st === 2) { e.tm += dt; if (e.tm >= 1.0) { e.st = 3; } }
          e.vis = e.st === 2;
          if (e.vis) { var kf = e.tm / 1.0; e.fy = G + 120 - Math.sin(kf * Math.PI) * 400; e.up = kf < 0.5; }
          if (e.vis && Math.abs(e.x - p.x) < 36 && e.fy > py0 - 20 && e.fy < py1 + 10) damage();
          break;
        case "drop":
          if (e.st === 0 && e.x - p.x < S.v * 1.1 + 340) { e.st = 1; e.sh = 0.65; }
          else if (e.st === 1) { e.sh -= dt; if (e.sh <= 0) e.st = 2; }
          else if (e.st === 2) {
            e.vy += 2800 * dt; e.y += e.vy * dt;
            if (e.y >= G) { e.y = G; e.st = 3; S.shake = 0.15; HB.Audio.play("stomp"); burst(e.x, G - 20, "#ffffff", 10, "dot"); }
          }
          if (e.st >= 2) {
            var top = e.st === 3 ? G - 70 : e.y - 84;
            if (px1 > e.x - 17 && px0 < e.x + 17 && py1 > top && py0 < (e.st === 3 ? G : e.y)) damage();
          }
          break;
        case "geyser":
          // Fıskiye tavşana göre zamanlanır: tavşan yaklaşınca parlar (0.85 sn uyarı), tavşan varmadan ~0.65 sn önce tam boyuna çıkar,
          // tavşan geçene kadar açık kalır. Çarpışma, çizilen boyla aynıdır (kolon çıkarken zarar vermez).
          if (!e.st) { e.st = 0; e.tm = 0; e.hh = 0; }
          if (e.st === 0 && e.x - p.x < S.v * 1.7 && e.x - p.x > -100) { e.st = 1; e.tm = 0; }
          else if (e.st === 1) { e.tm += dt; if (e.tm >= 0.85) { e.st = 2; e.tm = 0; S.shake = Math.max(S.shake, 0.1); HB.Audio.play("stomp"); } }
          else if (e.st === 2) { e.tm += dt; e.hh = Math.min(GEY_H, e.tm / 0.2 * GEY_H); if (p.x > e.x + 170 || e.tm > 2.4) { e.st = 3; e.tm = 0; } }
          else if (e.st === 3) { e.tm += dt; e.hh = Math.max(0, GEY_H * (1 - e.tm / 0.3)); if (e.tm >= 0.3) { e.st = 4; e.hh = 0; } }
          if (e.hh > 14 && px1 > e.x - 22 && px0 < e.x + 22 && py1 > G - e.hh + 14) damage();
          break;
        case "flag":
          if (p.x >= e.x && S.state === "run") finish();
          break;
        case "hint":
          if (p.x > e.x && !e.done) { e.done = true; cb.hint && cb.hint(e.key); }
          break;
      }
    }

    if (S.state === "finish") {
      S.endT += dt;
      if (S.endT > 1.8 && !S.winSent) { S.winSent = true; HB.Audio.music(false); cb.complete && cb.complete(result()); }
    }

    updateFx(dt);
    camera(dt);

    if (S.mode === "level" && Math.floor(S.t * 8) !== Math.floor((S.t - dt) * 8)) emitHud();
    if (S.mode === "endless" && Math.floor(S.t * 4) !== Math.floor((S.t - dt) * 4)) emitHud();
  }

  function camera(dt) {
    var target = S.p.x - VW * 0.24;
    S.cam = target;
  }

  function prune() {
    var cut = S.cam - 1500;
    S.gen.ents = S.gen.ents.filter(function (e) { return e.x > cut && !e.gone || e.t === "flag"; });
    if (S.gen.spans.length > 40) S.gen.spans = S.gen.spans.filter(function (s) { return s[1] > cut; });
    S.gen.plats = S.gen.plats.filter(function (pl) { return pl.x + pl.w > cut; });
  }

  function updateFx(dt) {
    for (var i = S.parts.length - 1; i >= 0; i--) {
      var q = S.parts[i]; q.life -= dt;
      if (q.life <= 0) { S.parts.splice(i, 1); continue; }
      q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += dt * 6;
    }
    for (i = S.pops.length - 1; i >= 0; i--) { var o = S.pops[i]; o.life -= dt; o.y -= 70 * dt; if (o.life <= 0) S.pops.splice(i, 1); }
    // ortam efektleri
    var kind = S.wi === 3 ? "snow" : S.wi === 4 ? "ember" : S.wi === 1 ? "fly" : S.wi === 0 ? "petal" : null;
    if (kind && ambient.length < (kind === "snow" ? 70 : 26) && Math.random() < 0.6) {
      ambient.push({ k: kind, x: S.cam + Math.random() * (VW + 400), y: kind === "ember" ? H + 10 : kind === "fly" ? 200 + Math.random() * 380 : -10,
        vx: kind === "snow" ? -30 - Math.random() * 40 : kind === "ember" ? -20 + Math.random() * 40 : -40 + Math.random() * 30,
        vy: kind === "snow" ? 60 + Math.random() * 60 : kind === "ember" ? -60 - Math.random() * 80 : kind === "fly" ? 0 : 40 + Math.random() * 30,
        s: kind === "snow" ? 2 + Math.random() * 4 : 2 + Math.random() * 3, ph: Math.random() * 6, life: 9 });
    }
    for (i = ambient.length - 1; i >= 0; i--) {
      var a = ambient[i]; a.life -= dt; a.x += a.vx * dt + Math.sin(S.t * 2 + a.ph) * 12 * dt; a.y += a.vy * dt;
      if (a.k === "fly") a.y += Math.sin(S.t * 3 + a.ph) * 20 * dt;
      if (a.life <= 0 || a.y > H + 20 || a.y < -30 || a.x < S.cam - 100) ambient.splice(i, 1);
    }
  }

  /* ---------------- Çizim ---------------- */
  function render() {
    if (!S) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = "#7fd0ff"; ctx.fillRect(0, 0, canvas.width, canvas.height); return; }
    var k = dpr * scale;
    var sx = S.shake > 0 ? (Math.random() - 0.5) * 16 * S.shake / 0.35 : 0;
    var sy = S.shake > 0 ? (Math.random() - 0.5) * 12 * S.shake / 0.35 : 0;
    ctx.setTransform(k, 0, 0, k, 0, 0);

    drawBackdrop(S.art);
    if (S.prevArt && S.artFade > 0) { ctx.globalAlpha = S.artFade; drawBackdrop(S.prevArt); ctx.globalAlpha = 1; }

    var cam = Math.round(S.cam * 10) / 10;
    ctx.setTransform(k, 0, 0, k, (-cam + sx) * k, sy * k);

    drawGround(cam);
    drawPlatforms(cam);
    drawEntities(cam);
    drawPlayer();
    drawFx();
  }

  /* Arka plan bir kez ekran çözünürlüğünde hazırlanır, her karede yalnızca kopyalanır */
  function mk(w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; }
  function bounds(L) {                       // katmanın dolu olduğu üst satır (boş alanı çizmemek için)
    if (L.top !== undefined) return L.top;
    var t = mk(100, 180), x = t.getContext("2d", { willReadFrequently: true });
    x.drawImage(L.c, 0, 0, 100, 180);
    var d = x.getImageData(0, 0, 100, 180).data, y = 0;
    for (var i = 3; i < d.length; i += 4) if (d[i]) { y = Math.floor((i >> 2) / 100); break; }
    return (L.top = Math.max(0, y - 2) * 4);
  }
  function bake(W) {
    var A = W.art, k = dpr * scale, w = canvas.width, h = Math.ceil((G + 18) * k), LW = HB.Art.LW;
    var c = mk(w, h), x = c.getContext("2d", { alpha: false }) || c.getContext("2d");
    x.scale(k, k);
    var g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, A.sky[0]); g.addColorStop(0.55, A.sky[1]); g.addColorStop(1, A.sky[2]);
    x.fillStyle = g; x.fillRect(0, 0, VW + 2, H);
    var sunX = VW * 0.78, sunY = 120, gl = x.createRadialGradient(sunX, sunY, 10, sunX, sunY, 150);
    gl.addColorStop(0, A.sun); gl.addColorStop(0.35, hexA(A.sun, 0.55)); gl.addColorStop(1, hexA(A.sun, 0));
    x.fillStyle = gl; x.fillRect(sunX - 150, sunY - 150, 300, 300);
    x.beginPath(); x.arc(sunX, sunY, 46, 0, Math.PI * 2); x.fillStyle = A.sun; x.fill();
    var lay = W.layers.map(function (L) {
      var top = bounds(L), y0 = Math.floor(top * k), lw = Math.round(LW * k), lc = mk(lw, h - y0), q = lc.getContext("2d");
      q.imageSmoothingQuality = "high"; q.drawImage(L.c, 0, -y0, lw, H * k);
      return { c: lc, y: y0, w: lw, speed: L.speed };
    });
    W.baked = { id: bakeId, bg: c, layers: lay };
  }
  function drawBackdrop(W) {                 // cihaz pikselinde çalışır
    if (!W.baked || W.baked.id !== bakeId) bake(W);
    var B = W.baked, k = dpr * scale;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(B.bg, 0, 0);
    for (var i = 0; i < B.layers.length; i++) {
      var L = B.layers[i], off = Math.round(-((S.cam * L.speed * k) % L.w)); if (off > 0) off -= L.w;
      for (var x = off; x < canvas.width; x += L.w) ctx.drawImage(L.c, x, L.y);
    }
    ctx.setTransform(k, 0, 0, k, 0, 0);
  }
  function hexA(hex, a) {
    var n = parseInt(hex.slice(1), 16);
    return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")";
  }

  function visibleSpans(cam) {
    var out = [], x0 = cam - 50, x1 = cam + VW + 50;
    if (S.openGround) return [[x0, x1]];
    S.gen.spans.forEach(function (s) { if (s[1] > x0 && s[0] < x1) out.push([Math.max(s[0], x0 - 40), Math.min(s[1], x1 + 40), s[0], s[1]]); });
    if (S.mode === "endless") { var o = S.gen.openSpan(); if (o[0] < x1) out.push([Math.max(o[0], x0 - 40), x1 + 40, o[0], Infinity]); }
    return out;
  }

  function drawGround(cam) {
    var A = S.art.art, tex = S.art.ground;
    var spans = visibleSpans(cam);
    // çukur dibi
    if (!S.art.pitGrad) {
      var pg = ctx.createLinearGradient(0, G, 0, H);
      if (S.wi === 4) { pg.addColorStop(0.16, "#ffcf3a"); pg.addColorStop(0.42, "#ff6a1f"); pg.addColorStop(1, "#a8200a"); }
      else { pg.addColorStop(0, A.pit); pg.addColorStop(1, "#000"); }
      S.art.pitGrad = pg;
    }
    if (S.wi === 4) { ctx.fillStyle = S.art.art.sky[2]; ctx.fillRect(cam - 50, G + 14, VW + 100, 60); }
    ctx.fillStyle = S.art.pitGrad; ctx.fillRect(cam - 50, S.wi === 4 ? G + 60 + Math.sin(S.t * 2) * 4 : G + 14, VW + 100, H);
    var strip = grassStrip(S.art);
    spans.forEach(function (s) {
      var x0 = s[0], x1 = s[1], x, a, b;
      for (x = Math.floor(x0 / 512) * 512; x < x1; x += 512) {
        a = Math.max(x, x0); b = Math.min(x + 512, x1);
        if (b > a) ctx.drawImage(tex, a - x, 0, b - a, 140, a, G + 8, b - a + 0.6, 140);
      }
      // üst şerit (çimen/kum/kar): hazır dokudan
      var i0 = x0 + 12, i1 = x1 - 12;
      for (x = Math.floor(i0 / STRIP) * STRIP; x < i1; x += STRIP) {
        a = Math.max(x, i0); b = Math.min(x + STRIP, i1);
        if (b > a) ctx.drawImage(strip, (a - x) * 2, 0, (b - a) * 2, 72, a, G - 8, b - a + 0.6, 36);
      }
      if (s[2] >= x0 - 1) cap(A, x0, 26);
      if (s[3] <= x1 + 1) cap(A, x1 - 26, 26);
      // kenar çizgisi (çukur kenarı)
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 4;
      if (s[2] >= x0 - 1) { ctx.beginPath(); ctx.moveTo(x0 + 2, G + 10); ctx.lineTo(x0 + 2, H); ctx.stroke(); }
      if (s[3] <= x1 + 1) { ctx.beginPath(); ctx.moveTo(x1 - 2, G + 10); ctx.lineTo(x1 - 2, H); ctx.stroke(); }
    });
  }

  var STRIP = 544;                           // 16 tırtık (34 birim) = kusursuz tekrar
  function grassStrip(W) {
    if (W.strip) return W.strip;
    var A = W.art, c = mk(STRIP * 2, 72), x = c.getContext("2d"); x.scale(2, 2); x.translate(0, 8);
    x.fillStyle = A.grassDark; x.fillRect(0, -2, STRIP, 28);
    x.fillStyle = A.grassTop; x.fillRect(0, -6, STRIP, 22);
    for (var i = 0; i <= 16; i++) { x.beginPath(); x.ellipse(i * 34, 16, 13, 8, 0, 0, Math.PI); x.fill(); }
    x.fillStyle = "rgba(255,255,255,.28)"; x.fillRect(0, -3, STRIP, 4);
    return (W.strip = c);
  }
  function cap(A, x, w) {
    ctx.fillStyle = A.grassDark; HB.Art.rr(x, G - 2, w, 28, 12, ctx); ctx.fill();
    ctx.fillStyle = A.grassTop; HB.Art.rr(x, G - 6, w, 22, 11, ctx); ctx.fill();
  }

  function drawPlatforms(cam) {
    var A = S.art.art;
    S.gen.plats.forEach(function (pl) {
      if (pl.x + pl.w < cam - 50 || pl.x > cam + VW + 50) return;
      ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.beginPath(); ctx.ellipse(pl.x + pl.w / 2, pl.y + 46, pl.w * 0.45, 8, 0, 0, Math.PI * 2); ctx.fill();
      HB.Art.rr(pl.x, pl.y, pl.w, 34, 14, ctx); ctx.fillStyle = A.plat[1]; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = "#4a2c1a"; ctx.stroke();
      HB.Art.rr(pl.x - 4, pl.y - 6, pl.w + 8, 18, 9, ctx); ctx.fillStyle = A.plat[0]; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(pl.x + 10, pl.y - 3, pl.w - 20, 3);
    });
  }

  function spr(name, x, y, opts) {
    var s = HB.Art.SPR[name]; if (!s) return;
    opts = opts || {};
    var w = s.w * (opts.sx || 1), h = s.h * (opts.sy || 1);
    if (opts.rot) {
      ctx.save(); ctx.translate(x, y - s.bh / 2); ctx.rotate(opts.rot);
      ctx.drawImage(s.c, -w / 2, -s.h / 2, w, h); ctx.restore(); return;
    }
    ctx.drawImage(s.c, x - w / 2, y - h + s.pad * (opts.sy || 1), w, h);
  }

  function drawEntities(cam) {
    var x0 = cam - 200, x1 = cam + VW + 200, t = S.t;
    var ents = S.gen.ents;
    for (var i = 0; i < ents.length; i++) {
      var e = ents[i];
      if (e.gone || e.x < x0 || e.x > x1) continue;
      switch (e.t) {
        case "carrot": spr("carrot", e.x, e.y + 32 + Math.sin(t * 4 + e.x * 0.01) * 4); break;
        case "coin":
          var sw = Math.abs(Math.cos(t * 3 + e.x * 0.02));
          spr("coin", e.x, e.y + 22, { sx: 0.25 + sw * 0.75 }); break;
        case "pow":
          spr({ magnet: "pMagnet", shield: "pShield", x2: "pX2" }[e.k], e.x, e.y + 32 + Math.sin(t * 3) * 6);
          break;
        case "obs": spr(e.s, e.x + e.w / 2, G + 2); break;
        case "pad": spr("mushroom", e.x + e.w / 2, G + 2, { sy: 1 - e.squash * 0.3, sx: 1 + e.squash * 0.15 }); break;
        case "flag":
          spr("flag", e.x + 40, G + 2);
          ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(e.x - 4, G - 300, 8, 300);
          break;
        case "en":
          var fr = Math.floor(t * (e.fly ? 12 : 5) + e.ph) % 2;
          if (e.jump) fr = e.y < G - 8 ? 1 : 0;
          if (e.k === "spider" && e.alive) { ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(e.x + e.w / 2, -20); ctx.lineTo(e.x + e.w / 2, e.y - e.h + 12); ctx.stroke(); }
          if (!e.alive) { ctx.save(); ctx.globalAlpha = 0.85; spr(e.k + "0", e.x + e.w / 2, e.y, { rot: e.rot, sy: 1 }); ctx.restore(); break; }
          if (!e.fly) { ctx.fillStyle = "rgba(0,0,0,.15)"; ctx.beginPath(); ctx.ellipse(e.x + e.w / 2, G + 4, e.w * 0.4, 6, 0, 0, Math.PI * 2); ctx.fill(); }
          spr(e.k + fr, e.x + e.w / 2, e.y + (e.fly ? 0 : 2), e.fly ? null : { sy: 1 + Math.sin(t * 10 + e.ph) * 0.03 });
          break;
        case "roll":
          var rs = HB.Art.SPR[e.k];
          ctx.save(); ctx.translate(e.x, e.y - e.r); ctx.rotate(e.rot);
          ctx.drawImage(rs.c, -rs.w / 2, -rs.h / 2, rs.w, rs.h); ctx.restore();
          break;
        case "fire":
          if (e.st === 1) {            // uyarı: çukurdan lav kabarcıkları
            var fa = 0.5 + Math.sin(t * 28) * 0.3;
            ctx.fillStyle = "rgba(255,140,30," + fa + ")"; ctx.beginPath(); ctx.ellipse(e.x, G + 70, 34, 14, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "rgba(255,220,90,.9)"; for (var fi = 0; fi < 3; fi++) { ctx.beginPath(); ctx.arc(e.x - 16 + fi * 16, G + 60 - ((t * 70 + fi * 19) % 34), 4, 0, Math.PI * 2); ctx.fill(); }
          }
          if (e.vis) spr("fireball", e.x, e.fy + 24, { rot: e.up ? 0 : Math.PI });
          break;
        case "drop":
          if (e.st === 3) { spr("icicle", e.x, G + 2, { rot: Math.PI }); break; }
          if (e.st < 2) { ctx.fillStyle = "rgba(255,80,80," + (e.st === 1 ? 0.35 + Math.sin(t * 30) * 0.15 : 0.12) + ")"; ctx.beginPath(); ctx.ellipse(e.x, G + 4, 30, 7, 0, 0, Math.PI * 2); ctx.fill(); }
          spr("icicle", e.x + (e.st === 1 ? Math.sin(t * 60) * 3 : 0), e.y);
          break;
        case "geyser":
          var gm = e.st === 1 ? 1 : (e.st === 2 || e.st === 3) ? 2 : 0;
          ctx.fillStyle = gm === 1 ? "rgba(255,160,30," + (0.6 + Math.sin(t * 25) * 0.3) + ")" : "rgba(255,110,20,.7)";
          ctx.beginPath(); ctx.ellipse(e.x, G + 3, gm === 0 ? 30 : 40, 8, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#3a2d31"; ctx.fillRect(e.x - 24, G - 2, 48, 6);
          if (gm === 1) { ctx.fillStyle = "rgba(255,200,60,.8)"; for (var gi = 0; gi < 3; gi++) { ctx.beginPath(); ctx.arc(e.x - 14 + gi * 14, G - 12 - ((t * 60 + gi * 17) % 30), 4, 0, Math.PI * 2); ctx.fill(); } }
          if (gm === 2 && e.hh > 2) {
            var gh = e.hh, gw = 62;
            var gl = ctx.createLinearGradient(0, G - gh, 0, G); gl.addColorStop(0, "rgba(255,240,120,.95)"); gl.addColorStop(0.4, "#ffb000"); gl.addColorStop(1, "#ff4d00");
            ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(e.x - gw / 2, G); ctx.quadraticCurveTo(e.x - gw / 2 - 6, G - gh * 0.6, e.x, G - gh);
            ctx.quadraticCurveTo(e.x + gw / 2 + 6, G - gh * 0.6, e.x + gw / 2, G); ctx.closePath(); ctx.fill();
            ctx.lineWidth = 4; ctx.strokeStyle = "#9a1f00"; ctx.stroke();
          }
          break;
      }
    }
  }

  function hopiFrame() {
    var p = S.p;
    if (S.state === "dying" || S.state === "dead" || p.hurt > 0) return "hurt";
    if (S.state === "finish" && S.endT > 0.9) return "happy";
    if (S.mode === "attract" && S.idleHome) return "idle";
    if (!p.onGround) return p.vy < -250 ? "jump_up" : p.vy < 250 ? "jump_top" : "jump_fall";
    return "run" + (Math.floor(p.runT * 13) % 6);
  }

  var rbCache = {};                          // gökkuşağı kostümü: 12 renk hazır tutulur, her karede filtre çalışmaz
  function rainbow(img, name, n) {
    var k = name + n; if (rbCache[k]) return rbCache[k];
    if (!img || !(img.naturalWidth || img.width)) return img;
    var c = mk(img.naturalWidth || img.width, img.naturalHeight || img.height), x = c.getContext("2d");
    if ("filter" in x) x.filter = "sepia(0.5) saturate(3) hue-rotate(" + n * 30 + "deg)";
    x.drawImage(img, 0, 0); return (rbCache[k] = c);
  }

  function drawPlayer() {
    var p = S.p, team = HB.Art.TEAM[S.skin], tv = Math.floor(S.t / 0.4) % 2, img = HB.Art.hopi(hopiFrame(), tv);
    // gölge
    var gy = G;
    if (p.y <= G + 2) {
      var hgt = Math.max(0, G - p.y), sc = Math.max(0.3, 1 - hgt / 400);
      if (solidAt(p.x)) { ctx.fillStyle = "rgba(0,0,0," + (0.22 * sc) + ")"; ctx.beginPath(); ctx.ellipse(p.x + 4, gy + 4, 34 * sc, 7 * sc, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    if (team && S.state !== "dead") {               // takım renginde parlayan hale + kıvılcımlar
      var gc = tv ? team.b : team.a, gp = 0.3 + 0.12 * Math.sin(S.t * 9);
      var gr0 = ctx.createRadialGradient(p.x, p.y - 62, 8, p.x, p.y - 62, 120);
      gr0.addColorStop(0, hexA(gc, gp + 0.25)); gr0.addColorStop(1, hexA(gc, 0));
      ctx.fillStyle = gr0; ctx.fillRect(p.x - 130, p.y - 190, 260, 260);
      if (S.state === "run" && Math.random() < 0.55) part(p.x + (Math.random() - 0.5) * 70, p.y - 20 - Math.random() * 100, -60 - Math.random() * 80, -30 + Math.random() * 60, 0.5, Math.random() < 0.5 ? team.a : team.b, 6 + Math.random() * 5, 0, "star");
    }
    if (p.inv > 0 && S.state === "run" && Math.floor(p.inv * 12) % 2 === 0) ctx.globalAlpha = 0.45;
    ctx.save();
    ctx.translate(p.x, p.y);
    var sq = p.squash;
    ctx.scale(1 + sq * 0.6, 1 - sq);
    if (p.flip > 0 && p.flip < 1) { ctx.translate(0, -55); ctx.rotate(p.flip * Math.PI * 2); ctx.translate(0, 55); }
    if (S.skin === "rainbow") img = rainbow(img, hopiFrame(), Math.floor(S.t * 6) % 12);
    if (img && (img.naturalWidth || img.width)) ctx.drawImage(img, -HOPI_DRAW / 2 + 4, -HOPI_DRAW + 4, HOPI_DRAW, HOPI_DRAW);
    ctx.restore();
    ctx.globalAlpha = 1;
    // kalkan ve mıknatıs halkası
    if (S.shield > 0) {
      var a = S.shield < 2 ? (Math.floor(S.t * 8) % 2 ? 0.25 : 0.6) : 0.55;
      ctx.beginPath(); ctx.arc(p.x + 2, p.y - 56, 74, 0, Math.PI * 2);
      var g = ctx.createRadialGradient(p.x - 20, p.y - 80, 10, p.x, p.y - 56, 76);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.75, "rgba(120,200,255," + a * 0.35 + ")"); g.addColorStop(1, "rgba(80,170,255," + a + ")");
      ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255," + a + ")"; ctx.stroke();
    }
    if (S.magnet > 0) {
      ctx.save(); ctx.globalAlpha = 0.35 + Math.sin(S.t * 8) * 0.15;
      ctx.setLineDash([10, 12]); ctx.lineDashOffset = -S.t * 60;
      ctx.beginPath(); ctx.arc(p.x, p.y - 50, 110 + Math.sin(S.t * 4) * 6, 0, Math.PI * 2);
      ctx.lineWidth = 4; ctx.strokeStyle = "#ff6b7a"; ctx.stroke(); ctx.restore();
    }
  }

  function drawFx() {
    S.parts.forEach(function (q) {
      var a = Math.max(0, q.life / q.max);
      ctx.globalAlpha = a; ctx.fillStyle = q.c;
      if (q.sh === "star") { star(q.x, q.y, q.s * (0.6 + a * 0.6), q.r); }
      else if (q.sh === "square") { ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.fillRect(-q.s / 2, -q.s / 3, q.s, q.s * 0.66); ctx.restore(); }
      else { ctx.beginPath(); ctx.arc(q.x, q.y, q.s * (0.4 + a * 0.6), 0, Math.PI * 2); ctx.fill(); }
    });
    ctx.globalAlpha = 1;
    ambient.forEach(function (a) {
      if (a.k === "snow") { ctx.fillStyle = "rgba(255,255,255,.9)"; }
      else if (a.k === "ember") { ctx.fillStyle = "rgba(255," + (120 + Math.floor(Math.sin(S.t * 6 + a.ph) * 60)) + ",40,.9)"; }
      else if (a.k === "fly") { ctx.fillStyle = "rgba(255,250,150," + (0.5 + Math.sin(S.t * 5 + a.ph) * 0.4) + ")"; }
      else { ctx.fillStyle = "rgba(255,170,200,.85)"; }
      ctx.beginPath(); ctx.arc(a.x, a.y, a.s, 0, Math.PI * 2); ctx.fill();
    });
    ctx.font = "900 34px LapsusPro, Arial"; ctx.textAlign = "center";
    S.pops.forEach(function (o) {
      ctx.globalAlpha = Math.min(1, o.life * 2);
      ctx.lineWidth = 6; ctx.strokeStyle = "rgba(40,20,10,.75)"; ctx.strokeText(o.text, o.x, o.y);
      ctx.fillStyle = o.c; ctx.fillText(o.text, o.x, o.y);
    });
    ctx.globalAlpha = 1;
  }

  function star(x, y, r, rot) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) { var a = rot + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
  }

  /* ---------------- Döngü ---------------- */
  function loop(now) {
    raf = requestAnimationFrame(loop);
    var raw = (now - lastT) / 1000 || 0, dt = Math.min(0.1, Math.max(0, raw)); lastT = now;
    if (document.hidden) return;
    // küçük adımlara böl: yavaş cihazda da oyun hızı aynı kalır, ağır çekime girmez
    var steps = Math.max(1, Math.ceil(dt * 70));
    for (var i = 0; i < steps; i++) update(dt / steps);
    render();
    adapt(raw);
  }
  /* Kare süresi uzun kalırsa çözünürlüğü bir kademe düşür (en az %50) */
  function adapt(raw) {
    if (!S || S.state === "paused" || raw > 0.25 || raw <= 0) return;
    if (++warm < 30) return;
    slowT += raw; slowN++;
    if (slowN < 45) return;
    var avg = slowT / slowN; slowT = slowN = 0;
    if (avg > 0.0195 && quality > 0.5) {
      quality = Math.max(0.5, quality * (avg > 0.028 ? 0.72 : 0.85)); warm = 0;
      try { sessionStorage.setItem("hb_q", quality.toFixed(2)); } catch (e) {}
      resize();
    }
  }

  return {
    init: init,
    start: function (mode, wi, li) { S = null; start(mode, wi, li); if (S) S.skin = HB.Save.skin(); },
    pause: function () { if (S && S.state === "run") { S.state = "paused"; HB.Audio.music(false); } },
    resume: function () { if (S && S.state === "paused") { S.state = "run"; HB.Audio.music(true); } },
    revive: revive,
    state: function () { return S && S.state; },
    mode: function () { return S && S.mode; },
    stop: function () { HB.Audio.music(false); },
    setSkin: function (s) { if (S) S.skin = s; },
    setIdleHome: function (b) { if (S) S.idleHome = b; },
    current: function () { return S; },
    step: function (dt) { update(dt); }      // test için: oyunu elle ilerletir
  };
})();
