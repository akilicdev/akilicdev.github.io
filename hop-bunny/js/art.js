/* Çizimler — tüm engeller, düşmanlar, toplanabilirler ve dünya arka planları
   kod ile çizilir ve oyun başında bir kez hazırlanır (hızlı çalışsın diye). */
window.HB = window.HB || {};

HB.Art = (function () {
  var OUT = "#4a2c1a";
  var R = 1.4;            // hazırlık çözünürlüğü (dünya birimi başına piksel)
  var SPR = {};

  function cv(w, h) { var c = document.createElement("canvas"); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function rr(x, y, w, h, r, ctx) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function fs(ctx, fill, lw, stroke) {
    ctx.fillStyle = fill; ctx.fill();
    if (lw !== 0) { ctx.lineWidth = lw || 4.5; ctx.strokeStyle = stroke || OUT; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); }
  }
  function lin(ctx, x0, y0, x1, y1, stops) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(function (s, i) { g.addColorStop(i / (stops.length - 1), s); });
    return g;
  }
  function rad(ctx, x, y, r, stops) {
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    stops.forEach(function (s, i) { g.addColorStop(i / (stops.length - 1), s); });
    return g;
  }
  function ell(ctx, x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
  function shine(ctx, x, y, rx, ry, a) {
    ctx.save(); ctx.globalAlpha = a || 0.45; ell(ctx, x, y, rx, ry); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore();
  }
  function eye(ctx, x, y, s, angry) {
    ell(ctx, x, y, 7 * s, 8 * s); fs(ctx, "#fff", 2.5 * s);
    ell(ctx, x + 1.5 * s, y + 1 * s, 3.8 * s, 4.6 * s); ctx.fillStyle = "#1b1b1b"; ctx.fill();
    ell(ctx, x + 0.2 * s, y - 1.5 * s, 1.5 * s, 1.5 * s); ctx.fillStyle = "#fff"; ctx.fill();
    if (angry) {
      ctx.beginPath(); ctx.moveTo(x - 8 * s, y - 11 * s); ctx.lineTo(x + 7 * s, y - 7 * s);
      ctx.lineWidth = 3 * s; ctx.strokeStyle = OUT; ctx.stroke();
    }
  }
  function rngFrom(seed) {
    var s = seed >>> 0 || 1;
    return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return (s % 100000) / 100000; };
  }

  /* Sprite kaydı: w,h dünya birimi; çizim alanı (0,0)-(w,h), alt-orta çapa */
  function make(name, w, h, fn, pad) {
    pad = pad || 6;
    var c = cv((w + pad * 2) * R, (h + pad * 2) * R), x = c.getContext("2d");
    x.scale(R, R); x.translate(pad, pad); fn(x, w, h);
    SPR[name] = { c: c, w: w + pad * 2, h: h + pad * 2, pad: pad, bw: w, bh: h };
  }

  /* ================= TOPLANABİLİRLER ================= */
  function buildPickups() {
    make("carrot", 40, 64, function (c) {
      // yapraklar
      [[-9, -2], [0, -6], [9, -2]].forEach(function (o, i) {
        c.save(); c.translate(20, 20); c.rotate(o[0] * 0.04);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(o[0] - 8, -14 + o[1], o[0] * 0.6, -24 + o[1]);
        c.quadraticCurveTo(o[0] + 8, -12 + o[1], 0, 0); fs(c, i === 1 ? "#4fc23d" : "#3ea92f", 3);
        c.restore();
      });
      c.beginPath(); c.moveTo(6, 22); c.quadraticCurveTo(20, 12, 34, 22);
      c.quadraticCurveTo(30, 48, 20, 62); c.quadraticCurveTo(10, 48, 6, 22);
      fs(c, lin(c, 6, 0, 34, 0, ["#ff8a1f", "#ffa94a", "#e86a0c"]), 3.5);
      c.strokeStyle = "rgba(160,70,10,.55)"; c.lineWidth = 2;
      [30, 38, 46].forEach(function (y) { c.beginPath(); c.moveTo(12 + (y - 30) * 0.18, y); c.lineTo(18 + (y - 30) * 0.12, y + 1); c.stroke(); });
      shine(c, 14, 28, 3, 7, 0.55);
    });
    make("coin", 44, 44, function (c) {
      ell(c, 22, 22, 21, 21); fs(c, rad(c, 22, 22, 22, ["#fff3a6", "#ffd23b", "#e3a20d"]), 3.5, "#9c6a00");
      ell(c, 22, 22, 14, 14); c.lineWidth = 2.5; c.strokeStyle = "rgba(156,106,0,.6)"; c.stroke();
      // havuç amblemi
      c.beginPath(); c.moveTo(16, 15); c.lineTo(28, 15); c.lineTo(22, 31); c.closePath();
      c.fillStyle = "#e88a0c"; c.fill();
      c.fillStyle = "#4fae2f"; c.fillRect(20, 10, 4, 6);
      shine(c, 14, 13, 5, 3, 0.7);
    });
    function bubble(name, color, icon) {
      make(name, 64, 64, function (c) {
        ell(c, 32, 32, 30, 30); fs(c, rad(c, 32, 32, 32, ["#ffffff", color, color]), 3.5, "rgba(40,40,80,.55)");
        c.save(); c.translate(32, 33); icon(c); c.restore();
        shine(c, 20, 18, 8, 5, 0.75);
      });
    }
    bubble("pMagnet", "#ff6b7a", function (c) {
      c.lineWidth = 9; c.strokeStyle = "#e0263c"; c.lineCap = "butt";
      c.beginPath(); c.arc(0, -2, 13, Math.PI, 0); c.lineTo(13, 12); c.moveTo(-13, -2); c.lineTo(-13, 12); c.stroke();
      c.fillStyle = "#e8e8f2"; c.fillRect(-17.5, 8, 9, 8); c.fillRect(8.5, 8, 9, 8);
    });
    bubble("pShield", "#5cb8ff", function (c) {
      c.beginPath(); c.moveTo(0, -18); c.lineTo(15, -11); c.quadraticCurveTo(14, 10, 0, 19);
      c.quadraticCurveTo(-14, 10, -15, -11); c.closePath(); fs(c, lin(c, 0, -18, 0, 19, ["#9fe0ff", "#2f8ee6"]), 3, "#1d4f8a");
      c.beginPath(); c.moveTo(-6, 0); c.lineTo(-1, 6); c.lineTo(8, -6); c.lineWidth = 3.5; c.strokeStyle = "#fff"; c.stroke();
    });
    bubble("pX2", "#c77dff", function (c) {
      c.font = "900 26px Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      c.lineWidth = 5; c.strokeStyle = "#5a1a8c"; c.strokeText("2x", 0, 1); c.fillStyle = "#fff"; c.fillText("2x", 0, 1);
    });
    make("heart", 40, 36, function (c) {
      c.beginPath(); c.moveTo(20, 34); c.bezierCurveTo(-6, 16, 2, -4, 20, 9); c.bezierCurveTo(38, -4, 46, 16, 20, 34);
      fs(c, lin(c, 0, 0, 0, 36, ["#ff7a8a", "#e8243c"]), 3.5, "#8a1020"); shine(c, 11, 11, 4, 3, 0.7);
    });
  }

  /* ================= ENGELLER ================= */
  function buildObstacles() {
    make("rock", 86, 60, function (c, w, h) {
      c.beginPath(); c.moveTo(4, h); c.quadraticCurveTo(0, 22, 26, 10); c.quadraticCurveTo(44, -2, 64, 12);
      c.quadraticCurveTo(88, 24, 82, h); c.closePath();
      fs(c, lin(c, 0, 0, 0, h, ["#b9bec7", "#8b929e", "#6b717c"]));
      c.beginPath(); c.moveTo(30, 26); c.lineTo(40, 36); c.lineTo(36, 46); c.lineWidth = 2.5; c.strokeStyle = "rgba(60,60,70,.45)"; c.stroke();
      shine(c, 30, 18, 12, 5, 0.5);
    });
    make("log", 140, 52, function (c, w, h) {
      rr(6, 4, 128, 46, 22, c); fs(c, lin(c, 0, 4, 0, 50, ["#c98a4f", "#a8693a", "#87512a"]));
      c.strokeStyle = "rgba(90,50,20,.5)"; c.lineWidth = 2.5;
      [16, 30].forEach(function (y) { c.beginPath(); c.moveTo(30, y); c.lineTo(100, y + 2); c.stroke(); });
      ell(c, 114, 27, 18, 22); fs(c, "#e9c48d", 4);
      ell(c, 114, 27, 10, 13); c.lineWidth = 2; c.strokeStyle = "#b8874f"; c.stroke();
      ell(c, 114, 27, 4, 5); c.stroke();
      // yaprak
      c.beginPath(); c.moveTo(48, 6); c.quadraticCurveTo(52, -10, 64, -6); c.quadraticCurveTo(58, 4, 48, 6); fs(c, "#5cc23f", 2.5);
    });
    make("stump", 76, 78, function (c, w, h) {
      c.beginPath(); c.moveTo(8, h); c.lineTo(14, 14); c.lineTo(62, 14); c.lineTo(68, h); c.closePath();
      fs(c, lin(c, 0, 0, w, 0, ["#8a552b", "#b07440", "#7a4824"]));
      ell(c, 38, 14, 25, 10); fs(c, "#e8c08a", 4);
      ell(c, 38, 14, 14, 5); c.lineWidth = 2; c.strokeStyle = "#b78450"; c.stroke();
      c.beginPath(); c.moveTo(30, 34); c.lineTo(32, 66); c.moveTo(48, 30); c.lineTo(46, 60); c.strokeStyle = "rgba(70,40,15,.5)"; c.lineWidth = 2.5; c.stroke();
    });
    make("thorn", 96, 64, function (c, w, h) {
      // dikenli çalı
      c.beginPath();
      for (var i = 0; i <= 10; i++) {
        var a = Math.PI + (i / 10) * Math.PI, r = i % 2 ? 46 : 32;
        var x = 48 + Math.cos(a) * r, y = h + Math.sin(a) * (i % 2 ? 62 : 44);
        if (i === 0) c.moveTo(x, h); else c.lineTo(x, y);
      }
      c.lineTo(94, h); c.closePath(); fs(c, lin(c, 0, 0, 0, h, ["#3f9b3a", "#2b7330"]));
      [[30, 30], [52, 22], [68, 38], [42, 46]].forEach(function (p) { ell(c, p[0], p[1], 5, 5); fs(c, "#e8384f", 2.5); });
    });
    make("cactus", 70, 118, function (c, w, h) {
      var g = lin(c, 0, 0, w, 0, ["#3e9e4a", "#5cc664", "#36894a"]);
      rr(24, 6, 24, h, 12, c); fs(c, g);
      c.beginPath(); c.moveTo(24, 66); c.lineTo(12, 66); c.quadraticCurveTo(4, 66, 4, 56); c.lineTo(4, 36);
      c.quadraticCurveTo(4, 28, 10, 28); c.quadraticCurveTo(16, 28, 16, 36); c.lineTo(16, 54); c.lineTo(24, 54); fs(c, g);
      c.beginPath(); c.moveTo(48, 52); c.lineTo(58, 52); c.quadraticCurveTo(66, 52, 66, 42); c.lineTo(66, 24);
      c.quadraticCurveTo(66, 16, 60, 16); c.quadraticCurveTo(54, 16, 54, 24); c.lineTo(54, 40); c.lineTo(48, 40); fs(c, g);
      c.strokeStyle = "#e9f7d0"; c.lineWidth = 1.6;
      for (var y = 20; y < h - 8; y += 14) { c.beginPath(); c.moveTo(30, y); c.lineTo(26, y - 3); c.moveTo(42, y + 6); c.lineTo(46, y + 3); c.stroke(); }
      ell(c, 36, 8, 7, 5); fs(c, "#ff6f91", 2.5);
    });
    make("ice", 84, 92, function (c, w, h) {
      var g = lin(c, 0, 0, w, h, ["#ffffff", "#bfe9ff", "#6cbde8"]);
      [[10, 50, 22], [30, 92, 26], [56, 64, 22]].forEach(function (s) {
        c.beginPath(); c.moveTo(s[0], h); c.lineTo(s[0] + s[2] / 2, h - s[1]); c.lineTo(s[0] + s[2], h); c.closePath(); fs(c, g, 3.5, "#2c6f9a");
        c.beginPath(); c.moveTo(s[0] + s[2] / 2, h - s[1] + 8); c.lineTo(s[0] + s[2] / 2 - 3, h - 8);
        c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 2; c.stroke();
      });
    });
    make("lavaRock", 90, 66, function (c, w, h) {
      c.beginPath(); c.moveTo(4, h); c.lineTo(8, 26); c.lineTo(28, 8); c.lineTo(52, 4); c.lineTo(76, 18); c.lineTo(86, h); c.closePath();
      fs(c, lin(c, 0, 0, 0, h, ["#5b4a4f", "#3a2d31"]), 4.5, "#1d1416");
      c.strokeStyle = "#ff8a1f"; c.lineWidth = 3; c.shadowColor = "#ff5a00"; c.shadowBlur = 8;
      c.beginPath(); c.moveTo(24, 20); c.lineTo(36, 36); c.lineTo(30, 52); c.moveTo(54, 14); c.lineTo(60, 32); c.lineTo(70, 40); c.stroke();
      c.shadowBlur = 0;
    });

    // ---- yeni engeller ----
    make("fence", 130, 60, function (c, w, h) {
      [8, 56, 104].forEach(function (x) { rr(x, 6, 18, h - 6, 5, c); fs(c, lin(c, x, 0, x + 18, 0, ["#d9a86a", "#b07a45"]), 4); });
      [16, 38].forEach(function (y) { rr(0, y, w, 11, 5, c); fs(c, lin(c, 0, y, 0, y + 11, ["#e8b87a", "#c08a50"]), 4); });
      shine(c, 20, 20, 8, 3, 0.4);
    });
    make("toxic", 80, 70, function (c, w, h) {
      [[24, 36, 24, 0.8], [56, 46, 18, 0.7]].forEach(function (m) {
        var x = m[0], hh = m[1], r = m[2];
        rr(x - 7, h - hh, 14, hh, 6, c); fs(c, "#f6ead6", 3.5);
        c.beginPath(); c.moveTo(x - r - 6, h - hh + 8); c.quadraticCurveTo(x - r, h - hh - r * 1.5, x, h - hh - r * 1.5); c.quadraticCurveTo(x + r, h - hh - r * 1.5, x + r + 6, h - hh + 8); c.closePath();
        fs(c, lin(c, 0, h - hh - r, 0, h - hh + 8, ["#c77dff", "#7a3fc0"]));
        [[-8, -6, 4], [6, -12, 3.5], [10, -2, 3]].forEach(function (p) { ell(c, x + p[0], h - hh - r * 0.5 + p[1], p[2], p[2]); fs(c, "#e8ffb0", 0); });
      });
    });
    make("cactusSmall", 56, 76, function (c, w, h) {
      ell(c, 28, 46, 24, 30); fs(c, lin(c, 0, 0, w, 0, ["#3e9e4a", "#5cc664", "#36894a"]));
      c.strokeStyle = "rgba(20,70,30,.5)"; c.lineWidth = 2.5;
      [-10, 0, 10].forEach(function (o) { c.beginPath(); c.moveTo(28 + o, 22); c.quadraticCurveTo(28 + o * 1.6, 46, 28 + o, 74); c.stroke(); });
      c.strokeStyle = "#f3ffd8"; c.lineWidth = 1.8;
      [[16, 40], [40, 36], [28, 56], [18, 62], [38, 62]].forEach(function (p) { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] - 3, p[1] - 4); c.moveTo(p[0], p[1]); c.lineTo(p[0] + 3, p[1] - 4); c.stroke(); });
      for (var i = 0; i < 5; i++) { var a = i / 5 * Math.PI * 2; ell(c, 28 + Math.cos(a) * 6, 14 + Math.sin(a) * 6, 5, 5); fs(c, "#ff6f91", 2); }
      ell(c, 28, 14, 3.5, 3.5); fs(c, "#ffd23b", 0);
    });
    make("sandblock", 80, 80, function (c, w, h) {
      rr(4, 6, 72, 74, 12, c); fs(c, lin(c, 0, 6, 0, 80, ["#f6d9a0", "#e2b46a", "#c99a57"]));
      c.strokeStyle = "rgba(120,80,30,.5)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(14, 30); c.lineTo(36, 30); c.lineTo(36, 44); c.lineTo(52, 44); c.lineTo(52, 58); c.lineTo(66, 58); c.stroke();
      c.beginPath(); c.arc(54, 24, 6, 0, Math.PI * 1.7); c.stroke();
      shine(c, 24, 16, 12, 4, 0.5);
    });
    make("iceBlock", 84, 84, function (c, w, h) {
      rr(4, 6, 76, 78, 14, c); fs(c, lin(c, 0, 6, 0, 84, ["#f0fbff", "#b6e4fa", "#74c1ea"]), 4.5, "#2c6f9a");
      c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 3;
      c.beginPath(); c.moveTo(16, 24); c.lineTo(34, 16); c.moveTo(16, 36); c.lineTo(24, 32); c.stroke();
      c.strokeStyle = "rgba(60,130,180,.5)"; c.beginPath(); c.moveTo(50, 40); c.lineTo(42, 56); c.lineTo(54, 66); c.stroke();
      shine(c, 58, 20, 10, 4, 0.7);
    });
    make("lavaSpikes", 100, 58, function (c, w, h) {
      [10, 34, 58].forEach(function (x, i) {
        var hh = [44, 58, 46][i];
        c.beginPath(); c.moveTo(x, h); c.lineTo(x + 16, h - hh); c.lineTo(x + 32, h); c.closePath();
        fs(c, lin(c, 0, h - hh, 0, h, ["#ff8a1f", "#5b4a4f", "#3a2d31"]), 4.5, "#1d1416");
      });
      c.fillStyle = "rgba(255,120,20,.35)"; c.fillRect(4, h - 5, 92, 5);
    });
    // çift zıplama gerektiren yüksek kayalar — dünyaya göre renk
    [["pillar0", "#a8aeb8", "#7c838f"], ["pillar1", "#8c6a4a", "#6b4c33"], ["pillar2", "#e3a35d", "#c07c3b"],
     ["pillar3", "#d7efff", "#93c7e8"], ["pillar4", "#4f3f44", "#2e2427"]].forEach(function (p, wi) {
      make(p[0], 92, 210, function (c, w, h) {
        var g = lin(c, 0, 0, w, 0, [p[2], p[1], p[2]]);
        rr(6, 120, 80, 90, 14, c); fs(c, g);
        rr(12, 56, 68, 70, 14, c); fs(c, g);
        rr(18, 4, 56, 58, 14, c); fs(c, g);
        if (wi === 3) { rr(16, 0, 60, 18, 9, c); fs(c, "#ffffff", 3, "#7fb0d0"); }
        if (wi === 1) { ell(c, 30, 8, 10, 6); fs(c, "#5cc23f", 2.5); }
        shine(c, 34, 20, 10, 5, 0.35); shine(c, 30, 76, 10, 5, 0.3); shine(c, 26, 140, 12, 6, 0.3);
      });
    });
  }

  /* ================= DÜŞMANLAR (2 kare) ================= */
  function buildEnemies() {
    for (var f = 0; f < 2; f++) (function (f) {
      make("snail" + f, 92, 62, function (c, w, h) {
        // gövde
        c.beginPath(); c.moveTo(6, h - 2); c.quadraticCurveTo(4, 24, 18, 22); c.quadraticCurveTo(30, 22, 30, 38);
        c.lineTo(80 + f * 3, h - 6); c.quadraticCurveTo(88, h, 80, h); c.closePath();
        fs(c, lin(c, 0, 20, 0, h, ["#ffd8a8", "#f2b779"]));
        // antenler
        c.beginPath(); c.moveTo(12, 24); c.lineTo(6, 4 + f * 2); c.moveTo(20, 23); c.lineTo(24, 2 + f * 2); c.lineWidth = 3; c.strokeStyle = OUT; c.stroke();
        ell(c, 6, 4 + f * 2, 3.5, 3.5); fs(c, "#f2b779", 2.5); ell(c, 24, 2 + f * 2, 3.5, 3.5); fs(c, "#f2b779", 2.5);
        eye(c, 16, 32, 0.8);
        // kabuk
        ell(c, 58, 30, 26, 25); fs(c, rad(c, 58, 30, 28, ["#ffb3c7", "#e76f93", "#b8456a"]));
        c.beginPath(); for (var a = 0; a < 12; a += 0.2) { var r = 2 + a * 1.7; c.lineTo(58 + Math.cos(a) * r, 31 + Math.sin(a) * r); }
        c.lineWidth = 3; c.strokeStyle = "rgba(120,30,60,.6)"; c.stroke();
      });
      make("bee" + f, 64, 54, function (c, w, h) {
        // kanatlar
        c.save(); c.globalAlpha = 0.85;
        ell(c, 34, 12 + f * 4, 12, 9 - f * 3); fs(c, "#e8f6ff", 2.5, "#5a7a99");
        ell(c, 46, 14 + f * 4, 10, 7 - f * 2); fs(c, "#e8f6ff", 2.5, "#5a7a99"); c.restore();
        ell(c, 36, 34, 24, 17); fs(c, lin(c, 0, 18, 0, 50, ["#ffe066", "#ffc21a"]));
        c.save(); ell(c, 36, 34, 24, 17); c.clip();
        c.fillStyle = "#3a2a1a"; c.fillRect(34, 10, 7, 50); c.fillRect(48, 10, 7, 50); c.restore();
        ell(c, 36, 34, 24, 17); c.lineWidth = 4.5; c.strokeStyle = OUT; c.stroke();
        c.beginPath(); c.moveTo(60, 34); c.lineTo(68, 36); c.lineTo(60, 39); fs(c, "#3a2a1a", 2);
        eye(c, 20, 30, 0.85, true);
      });
      make("hedgehog" + f, 92, 64, function (c, w, h) {
        // dikenler
        c.beginPath(); c.moveTo(22, h - 8);
        for (var i = 0; i <= 9; i++) { var a = Math.PI * 1.05 + i / 9 * Math.PI * 0.9; var r = i % 2 ? 46 : 32;
          c.lineTo(52 + Math.cos(a) * r, h - 6 + Math.sin(a) * r * 1.1); }
        c.lineTo(90, h - 8); c.closePath(); fs(c, lin(c, 0, 0, 0, h, ["#8b5e3c", "#5d3a22"]));
        // yüz
        c.beginPath(); c.moveTo(30, h - 6); c.quadraticCurveTo(2, h - 8, 4, h - 22); c.quadraticCurveTo(10, 28, 34, 30); c.closePath();
        fs(c, "#f0c896"); ell(c, 4, h - 22, 4.5, 4); fs(c, "#2b1b12", 2);
        eye(c, 20, 38, 0.75, true);
        c.fillStyle = OUT; c.fillRect(30 + f * 4, h - 6, 10, 6); c.fillRect(64 - f * 4, h - 6, 10, 6);
      });
      make("beetle" + f, 82, 56, function (c, w, h) {
        c.strokeStyle = OUT; c.lineWidth = 3.5;
        [20, 40, 60].forEach(function (x, i) { c.beginPath(); c.moveTo(x, 38); c.lineTo(x + ((i + f) % 2 ? 6 : -6), h); c.stroke(); });
        ell(c, 44, 30, 32, 22); fs(c, lin(c, 0, 8, 0, 52, ["#7ee08a", "#2e9e5a", "#1f6e43"]));
        c.beginPath(); c.moveTo(44, 9); c.lineTo(46, 50); c.lineWidth = 3; c.strokeStyle = "rgba(20,60,30,.6)"; c.stroke();
        ell(c, 14, 34, 13, 12); fs(c, "#2b3a3a");
        c.beginPath(); c.moveTo(8, 24); c.quadraticCurveTo(0, 10, -2, 14); c.lineWidth = 3; c.strokeStyle = OUT; c.stroke();
        eye(c, 10, 32, 0.65); shine(c, 54, 18, 12, 5, 0.5);
      });
      make("scorpion" + f, 104, 64, function (c, w, h) {
        // kuyruk
        c.beginPath(); c.moveTo(80, 44); c.quadraticCurveTo(104, 34, 98, 12); c.quadraticCurveTo(92, -2, 76, 6 + f * 2);
        c.lineWidth = 11; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 7; c.strokeStyle = "#e0743a"; c.stroke();
        c.beginPath(); c.moveTo(76, 6 + f * 2); c.lineTo(68, 12 + f * 2); c.lineTo(78, 14 + f * 2); fs(c, "#3a2010", 2.5);
        c.strokeStyle = OUT; c.lineWidth = 3;
        [36, 50, 64].forEach(function (x, i) { c.beginPath(); c.moveTo(x, 46); c.lineTo(x + ((i + f) % 2 ? 7 : -7), h); c.stroke(); });
        ell(c, 54, 44, 32, 14); fs(c, lin(c, 0, 30, 0, 58, ["#f29a55", "#c9622a"]));
        // kıskaçlar
        [[14, 40], [12, 54]].forEach(function (p) { ell(c, p[0], p[1], 11, 7); fs(c, "#e0743a", 3.5); });
        eye(c, 28, 38, 0.7, true);
      });
      make("vulture" + f, 96, 64, function (c, w, h) {
        c.beginPath(); c.moveTo(40, 30);
        if (f === 0) { c.quadraticCurveTo(20, -6, 64, 6); c.quadraticCurveTo(78, 10, 70, 30); }
        else { c.quadraticCurveTo(24, 58, 64, 54); c.quadraticCurveTo(78, 50, 70, 32); }
        c.closePath(); fs(c, "#6b5244");
        ell(c, 54, 36, 28, 17); fs(c, lin(c, 0, 20, 0, 54, ["#8a6a58", "#5e4537"]));
        ell(c, 24, 30, 13, 12); fs(c, "#f2c6b0");
        c.beginPath(); c.moveTo(12, 30); c.lineTo(0, 36); c.lineTo(13, 38); fs(c, "#ffb02e", 3);
        ell(c, 34, 40, 10, 6); fs(c, "#f4ede4", 3);
        eye(c, 22, 26, 0.65, true);
      });
      make("penguin" + f, 66, 80, function (c, w, h) {
        c.save(); c.translate(33, h); c.rotate(-0.35 - f * 0.05);
        ell(c, 0, -34, 26, 34); fs(c, lin(c, 0, -68, 0, 0, ["#3b4a63", "#1e2638"]));
        ell(c, -6, -30, 16, 26); fs(c, "#ffffff", 0);
        ell(c, -14, -50, 5, 4); c.fillStyle = "#fff"; c.fill();
        c.beginPath(); c.moveTo(-24, -48); c.lineTo(-36, -44); c.lineTo(-24, -40); fs(c, "#ffad1f", 2.5);
        eye(c, -14, -52, 0.6);
        ell(c, 18, -30, 8, 18); fs(c, "#2a3550", 3);
        c.restore();
        ell(c, 18, h - 3, 10, 4); fs(c, "#ffad1f", 2.5); ell(c, 40, h - 3, 10, 4); fs(c, "#ffad1f", 2.5);
      });
      make("bat" + f, 90, 58, function (c, w, h) {
        var up = f === 0;
        [-1, 1].forEach(function (s) {
          c.beginPath(); c.moveTo(45, 28);
          c.quadraticCurveTo(45 + s * 22, up ? -4 : 50, 45 + s * 44, up ? 6 : 40);
          c.quadraticCurveTo(45 + s * 34, up ? 22 : 30, 45 + s * 28, up ? 18 : 40);
          c.quadraticCurveTo(45 + s * 22, up ? 30 : 34, 45, 36); fs(c, "#5a2a4a", 3.5);
        });
        ell(c, 45, 32, 16, 15); fs(c, lin(c, 0, 18, 0, 48, ["#ff7a4d", "#c2381a"]));
        c.beginPath(); c.moveTo(34, 22); c.lineTo(36, 8); c.lineTo(42, 19); c.moveTo(56, 22); c.lineTo(54, 8); c.lineTo(48, 19); fs(c, "#c2381a", 3);
        eye(c, 39, 30, 0.55, true); eye(c, 52, 30, 0.55, true);
      });

      make("frog" + f, 84, 62, function (c, w, h) {
        var ext = f === 1;
        c.strokeStyle = OUT; c.lineWidth = 4;
        ell(c, ext ? 12 : 18, h - 8, ext ? 16 : 13, 7); fs(c, "#3fa84a", 3.5); ell(c, ext ? 72 : 66, h - 8, ext ? 16 : 13, 7); fs(c, "#3fa84a", 3.5);
        ell(c, 42, 38, 31, 22); fs(c, lin(c, 0, 16, 0, 60, ["#7ee08a", "#46b955", "#2f9140"]));
        ell(c, 42, 48, 20, 10); fs(c, "#d6f7c0", 0);
        c.beginPath(); c.moveTo(18, 44); c.quadraticCurveTo(42, 56, 66, 44); c.lineWidth = 3; c.strokeStyle = OUT; c.stroke();
        [[24, 16], [60, 16]].forEach(function (p) { ell(c, p[0], p[1], 11, 11); fs(c, "#7ee08a", 3.5); ell(c, p[0], p[1] + 1, 7, 8); fs(c, "#fff", 2.5); ell(c, p[0] + 1, p[1] + 2, 3.4, 4.4); c.fillStyle = "#1b1b1b"; c.fill(); });
      });
      make("spider" + f, 70, 56, function (c, w, h) {
        c.strokeStyle = OUT; c.lineWidth = 3.5; c.lineCap = "round";
        [-1, 1].forEach(function (s) { [0, 1, 2, 3].forEach(function (i) {
          var y0 = 26 + i * 4, dy = (f ? 1 : -1) * (i % 2 ? 4 : -4);
          c.beginPath(); c.moveTo(35 + s * 10, y0); c.quadraticCurveTo(35 + s * 30, y0 - 18 + dy, 35 + s * 32, y0 + 14 + dy); c.stroke();
        }); });
        ell(c, 35, 32, 20, 17); fs(c, lin(c, 0, 14, 0, 50, ["#8a4bd6", "#4b2a8a"]));
        [[28, 40], [42, 40], [35, 46]].forEach(function (p) { ell(c, p[0], p[1], 3.5, 3.5); fs(c, "#ff6b7a", 0); });
        eye(c, 27, 26, 0.8, true); eye(c, 43, 26, 0.8, true);
      });
      make("snake" + f, 112, 50, function (c, w, h) {
        c.lineCap = "round"; c.lineJoin = "round";
        var pts = []; for (var i = 0; i <= 24; i++) { var x = 98 - i * 3.5; pts.push([x, 32 + Math.sin(i * 0.55 + f * 1.6) * 9 - Math.max(0, 6 - i) ]); }
        c.beginPath(); pts.forEach(function (p, i) { i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); });
        c.lineWidth = 24; c.strokeStyle = OUT; c.stroke(); c.lineWidth = 16; c.strokeStyle = "#8fd14f"; c.stroke();
        c.fillStyle = "#e0a020"; pts.forEach(function (p, i) { if (i % 4 === 1) { ell(c, p[0], p[1], 4, 6); c.fill(); } });
        var hd = pts[pts.length - 1]; ell(c, hd[0] - 2, hd[1] - 2, 14, 12); fs(c, "#8fd14f", 4);
        c.beginPath(); c.moveTo(hd[0] - 14, hd[1] + 2); c.lineTo(hd[0] - 24, hd[1] + 2 + (f ? 3 : -3)); c.lineWidth = 3; c.strokeStyle = "#e8384f"; c.stroke();
        eye(c, hd[0] - 4, hd[1] - 8, 0.6, true);
      });
      make("snowman" + f, 70, 100, function (c, w, h) {
        var b = f ? 2 : 0;
        ell(c, 35, 78 - b, 25, 22); fs(c, rad(c, 35, 78, 26, ["#ffffff", "#e8f6ff", "#b6d8ee"]), 4, "#4b7fa3");
        ell(c, 35, 50 - b, 19, 18); fs(c, rad(c, 35, 50, 20, ["#ffffff", "#e8f6ff", "#b6d8ee"]), 4, "#4b7fa3");
        ell(c, 33, 26 - b, 15, 15); fs(c, rad(c, 33, 26, 16, ["#ffffff", "#e8f6ff", "#b6d8ee"]), 4, "#4b7fa3");
        c.beginPath(); c.moveTo(18, 16 - b); c.lineTo(48, 16 - b); c.lineTo(44, 0 - b); c.lineTo(22, 0 - b); c.closePath(); fs(c, "#3a4a6a", 3.5);
        c.fillStyle = "#e8384f"; c.fillRect(16, 36 - b, 36, 8);
        c.beginPath(); c.moveTo(22, 26 - b); c.lineTo(6, 30 - b); c.lineTo(22, 32 - b); fs(c, "#ff8a1f", 2.5);
        eye(c, 28, 22 - b, 0.5, true);
        c.strokeStyle = "#7a4a22"; c.lineWidth = 3.5; c.beginPath(); c.moveTo(52, 54 - b); c.lineTo(68, 44 - b + (f ? 4 : 0)); c.stroke();
      });
      make("slime" + f, 84, 64, function (c, w, h) {
        var sq = f ? 5 : 0;
        c.beginPath(); c.moveTo(4, h); c.quadraticCurveTo(0, 22 + sq, 24, 14 + sq); c.quadraticCurveTo(42, 2 + sq, 60, 14 + sq); c.quadraticCurveTo(86, 22 + sq, 80, h); c.closePath();
        fs(c, lin(c, 0, 8, 0, h, ["#ffd23b", "#ff7a1f", "#d4380f"]), 4.5, "#7a1a00");
        c.save(); c.shadowColor = "#ff5a00"; c.shadowBlur = 10;
        c.beginPath(); c.moveTo(34, 14 + sq); c.quadraticCurveTo(42, -8 + sq, 50, 14 + sq); fs(c, "#ffb000", 2.5, "#9a1f00"); c.restore();
        eye(c, 30, 36 + sq / 2, 0.8, true); eye(c, 54, 36 + sq / 2, 0.8, true);
        shine(c, 22, 22 + sq, 8, 4, 0.5);
      });
    })(f);

    make("fireball", 48, 48, function (c) {
      c.shadowColor = "#ff4d00"; c.shadowBlur = 14;
      c.beginPath(); c.moveTo(24, 2); c.quadraticCurveTo(44, 18, 42, 30); c.quadraticCurveTo(40, 46, 24, 46);
      c.quadraticCurveTo(8, 46, 6, 30); c.quadraticCurveTo(6, 18, 24, 2); fs(c, rad(c, 24, 32, 22, ["#fff6a0", "#ffb000", "#ff4d00"]), 3, "#9a1f00");
      c.shadowBlur = 0; eye(c, 18, 30, 0.5, true); eye(c, 30, 30, 0.5, true);
    });

    make("icicle", 50, 90, function (c, w, h) {
      c.beginPath(); c.moveTo(8, 18); c.lineTo(25, h); c.lineTo(42, 18); c.closePath();
      fs(c, lin(c, 0, 18, 0, h, ["#f0fbff", "#9fd8f5", "#5fb2e0"]), 4, "#2c6f9a");
      c.beginPath(); c.moveTo(20, 24); c.lineTo(24, 60); c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 3; c.stroke();
      [[10, 14, 12], [26, 10, 14], [40, 15, 10]].forEach(function (p) { ell(c, p[0], p[1], p[2], 11); fs(c, "#ffffff", 3.5, "#8fb8d4"); });
    });
    make("tumble", 70, 70, function (c) {
      c.strokeStyle = "#a8743a"; c.lineWidth = 3;
      for (var i = 0; i < 14; i++) { c.beginPath(); c.arc(35 + Math.cos(i) * 4, 35 + Math.sin(i * 1.7) * 4, 14 + (i % 4) * 5.5, i, i + 3.6); c.stroke(); }
      ell(c, 35, 35, 32, 32); c.lineWidth = 3.5; c.strokeStyle = "#7a5022"; c.stroke();
    });
    make("snowball", 78, 78, function (c) {
      ell(c, 39, 39, 36, 36); fs(c, rad(c, 39, 39, 38, ["#ffffff", "#e8f6ff", "#a9d4ee"]), 4, "#4b7fa3");
      [[24, 30], [50, 50], [46, 22]].forEach(function (p) { ell(c, p[0], p[1], 5, 4); c.fillStyle = "rgba(120,170,210,.4)"; c.fill(); });
      shine(c, 28, 24, 10, 6, 0.8);
    });
    make("mushroom", 110, 74, function (c, w, h) {
      rr(40, 34, 30, 40, 10, c); fs(c, "#f6ead6");
      c.beginPath(); c.moveTo(4, 42); c.quadraticCurveTo(6, 2, 55, 2); c.quadraticCurveTo(104, 2, 106, 42); c.closePath();
      fs(c, lin(c, 0, 0, 0, 42, ["#ff5d6e", "#d42c45"]));
      [[30, 22, 8], [56, 14, 7], [80, 26, 9], [52, 32, 5]].forEach(function (p) { ell(c, p[0], p[1], p[2], p[2] * 0.8); fs(c, "#fff", 0); });
      shine(c, 34, 12, 12, 4, 0.4);
    });
    make("flag", 120, 240, function (c, w, h) {
      rr(18, 10, 10, h - 10, 5, c); fs(c, lin(c, 0, 0, 40, 0, ["#e9edf2", "#9aa3ad"]), 3.5);
      ell(c, 23, 10, 10, 10); fs(c, "#ffcf2e", 3.5);
      c.save(); c.beginPath(); c.moveTo(28, 22); c.quadraticCurveTo(70, 12, 116, 30); c.lineTo(116, 98); c.quadraticCurveTo(70, 80, 28, 90); c.closePath();
      c.clip();
      for (var y = 0; y < 6; y++) for (var x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? "#ffffff" : "#e8384f"; c.fillRect(28 + x * 12, 12 + y * 15, 12, 15); }
      c.restore();
      c.beginPath(); c.moveTo(28, 22); c.quadraticCurveTo(70, 12, 116, 30); c.lineTo(116, 98); c.quadraticCurveTo(70, 80, 28, 90); c.closePath();
      c.lineWidth = 4; c.strokeStyle = OUT; c.stroke();
      rr(0, h - 18, 46, 18, 6, c); fs(c, "#8b929e", 3.5);
    });
  }

  /* ================= HOPI ================= */
  var hopiNames = ["run0", "run1", "run2", "run3", "run4", "run5", "jump_up", "jump_top", "jump_fall", "hurt", "happy", "idle"];
  var hopiRaw = {}, hopiTinted = {}, hopiLoaded = 0;
  var SKIN_FILTER = {
    white: "none",
    gold: "sepia(0.7) saturate(2.4) hue-rotate(-8deg) brightness(1.02)",
    brown: "sepia(0.9) saturate(1.6) hue-rotate(-18deg) brightness(0.72)",
    gray: "grayscale(0.85) brightness(0.92)",
    ghost: "hue-rotate(190deg) saturate(0.6) brightness(1.15) opacity(0.65)",
    space: "hue-rotate(220deg) saturate(1.6) brightness(0.85)",
    golden: "sepia(1) saturate(3) hue-rotate(-12deg) brightness(1.08)",
    rainbow: "none"
  };
  function loadHopi(onDone) {
    hopiNames.forEach(function (n) {
      var im = new Image();
      im.onload = im.onerror = function () { hopiLoaded++; if (hopiLoaded === hopiNames.length) onDone && onDone(); };
      im.src = "assets/images/hopi/" + n + ".webp";
      hopiRaw[n] = im;
    });
  }
  /* Takım renkli kostümler: iki renk yatay şeritli forma gibi sarar, iki varyant sırayla yanıp söner */
  var TEAM = {
    yr: { a: "#ffd600", b: "#e30613" },   // sarı - kırmızı
    yn: { a: "#ffd600", b: "#0a2a6b" },   // sarı - lacivert
    bm: { a: "#7b1230", b: "#38b6ff" },   // bordo - mavi
    bw: { a: "#2b2b2b", b: "#ffffff" }    // siyah - beyaz
  };
  var hopiTeam = null, teamCache = {};
  function buildTeam(skin) {
    var T = TEAM[skin]; hopiTeam = [{}, {}];
    hopiNames.forEach(function (n) {
      var im = hopiRaw[n]; if (!im || !im.naturalWidth) return;
      for (var v = 0; v < 2; v++) {
        var w = im.naturalWidth, h = im.naturalHeight, c = cv(w, h), x = c.getContext("2d");
        x.drawImage(im, 0, 0);
        x.globalCompositeOperation = "multiply";
        var bh = Math.round(h / 9);
        for (var y = 0, i = 0; y < h; y += bh, i++) { x.fillStyle = (i + v) % 2 ? T.b : T.a; x.fillRect(0, y, w, bh); }
        x.globalCompositeOperation = "destination-in"; x.drawImage(im, 0, 0);
        hopiTeam[v][n] = c;
      }
    });
  }
  function teamURL(skin, v, name) {
    var k = skin + v + name;
    if (!teamCache[k]) {
      var save = hopiTeam; buildTeam(skin);
      try { teamCache[skin + 0 + name] = hopiTeam[0][name].toDataURL(); teamCache[skin + 1 + name] = hopiTeam[1][name].toDataURL(); }
      catch (e) { teamCache[skin + 0 + name] = teamCache[skin + 1 + name] = "assets/images/hopi/" + name + ".webp"; }   // dosyadan açılırsa (sadece deneme)
      hopiTeam = save;
    }
    return teamCache[k];
  }
  function tintHopi(skin) {
    var f = SKIN_FILTER[skin] || "none";
    hopiTinted = {}; hopiTeam = null;
    if (TEAM[skin]) { buildTeam(skin); hopiTinted = hopiTeam[0]; return; }
    hopiNames.forEach(function (n) {
      var im = hopiRaw[n];
      if (!im || !im.naturalWidth) return;
      if (f === "none") { hopiTinted[n] = im; return; }
      var c = cv(im.naturalWidth, im.naturalHeight), x = c.getContext("2d");
      if ("filter" in x) { x.filter = f; }
      x.drawImage(im, 0, 0);
      hopiTinted[n] = c;
    });
  }

  /* ================= DÜNYALAR ================= */
  var WORLD_ART = [
    { sky: ["#5ec2ff", "#9ddcff", "#d8f4ff"], sun: "#ffe066", far: "#9cc9b0", far2: "#b8dccb", mid: "#6cc659", midDark: "#4fa743",
      near: "#3e9e3a", grassTop: "#68d14e", grassDark: "#46a834", dirt: ["#a86a3c", "#8a522b"], pebble: "#c79062", pit: "#3b2416",
      plat: ["#68d14e", "#a86a3c"], cloud: true },
    { sky: ["#6fcfc2", "#a9e6cf", "#e6f8dc"], sun: "#fff3b0", far: "#5f9f84", far2: "#7bb89a", mid: "#3f8a4f", midDark: "#2f6e3e",
      near: "#2f7a3a", grassTop: "#4fbf55", grassDark: "#358f3c", dirt: ["#7a4b2a", "#5e371d"], pebble: "#9b6b44", pit: "#2a180e",
      plat: ["#4fbf55", "#7a4b2a"], cloud: true },
    { sky: ["#ffa65c", "#ffd08a", "#fff0c4"], sun: "#fff6c9", far: "#e8955a", far2: "#f2b277", mid: "#f0c072", midDark: "#d9a050",
      near: "#c98a46", grassTop: "#f9db8e", grassDark: "#e8bd66", dirt: ["#e3a75c", "#c98840"], pebble: "#f1c27f", pit: "#6b3f1c",
      plat: ["#f9db8e", "#d39248"], cloud: false },
    { sky: ["#7cc8ff", "#b8e2ff", "#f0faff"], sun: "#ffffff", far: "#c9e3f5", far2: "#e6f3fc", mid: "#7fb3d6", midDark: "#5d93ba",
      near: "#4f86ad", grassTop: "#f7fcff", grassDark: "#cfe8f8", dirt: ["#8cc4e6", "#5f9dc7"], pebble: "#b9dcf2", pit: "#1d3e5a",
      plat: ["#ffffff", "#7fb6dc"], cloud: true },
    { sky: ["#2b0f2e", "#7a1f3a", "#ff7a3d"], sun: "#ffb35c", far: "#4a1e33", far2: "#5e2638", mid: "#3a1d26", midDark: "#2a1219",
      near: "#24141a", grassTop: "#5a4548", grassDark: "#3f2f32", dirt: ["#33262a", "#22181b"], pebble: "#4d3b3f", pit: "#ff5a1f",
      plat: ["#5a4548", "#33262a"], cloud: false }
  ];
  var LW = 1600, worldCache = {};

  function tiled(ctx, x, fn) { fn(x); fn(x - LW); fn(x + LW); }

  function buildWorld(wi) {
    if (worldCache[wi]) return worldCache[wi];
    var A = WORLD_ART[wi], rnd = rngFrom(1000 + wi * 77);
    var layers = [];

    // UZAK katman (dağlar/tepe siluetleri)
    var far = cv(LW, 720), f = far.getContext("2d");
    function ridge(color, base, amp, step, sharp) {
      f.beginPath(); f.moveTo(0, 720);
      var pts = [], n = Math.round(LW / step);
      for (var i = 0; i <= n; i++) pts.push(base - rnd() * amp);
      pts[n] = pts[0];
      for (i = 0; i <= n; i++) {
        var x = i * step;
        if (sharp) f.lineTo(x, pts[i]); else {
          var px = (i - 0.5) * step; if (i === 0) f.lineTo(0, pts[0]); else f.quadraticCurveTo(px, pts[i - 1] - amp * 0.15, x, pts[i]);
        }
      }
      f.lineTo(LW, 720); f.closePath(); f.fillStyle = color; f.fill();
    }
    if (A.cloud) {
      f.fillStyle = "rgba(255,255,255,.85)";
      for (var k = 0; k < 6; k++) {
        var cx = rnd() * LW, cy = 60 + rnd() * 160, s = 0.7 + rnd() * 0.8;
        tiled(f, cx, function (x) { [[0, 0, 40], [34, -14, 34], [66, 0, 36], [30, 12, 34]].forEach(function (b) { ell(f, x + b[0] * s, cy + b[1] * s, b[2] * s, b[2] * 0.8 * s); f.fill(); }); });
      }
    }
    if (wi === 4) {
      // volkan
      f.fillStyle = A.far; f.beginPath(); f.moveTo(400, 720); f.lineTo(640, 300); f.lineTo(760, 300); f.lineTo(1000, 720); f.fill();
      var gl = f.createRadialGradient(700, 300, 10, 700, 300, 160); gl.addColorStop(0, "rgba(255,140,40,.9)"); gl.addColorStop(1, "rgba(255,80,20,0)");
      f.fillStyle = gl; f.fillRect(500, 140, 400, 320);
      f.fillStyle = "rgba(60,30,40,.55)"; for (k = 0; k < 5; k++) { ell(f, 690 + k * 30, 250 - k * 45, 40 + k * 12, 26 + k * 6); f.fill(); }
    }
    ridge(A.far2, 430, 140, wi === 3 ? 110 : 160, wi === 3 || wi === 2);
    if (wi === 3) { // kar zirveleri
      f.save(); f.globalCompositeOperation = "source-atop"; f.fillStyle = "#ffffff"; f.fillRect(0, 0, LW, 360); f.restore();
    }
    ridge(A.far, 500, 120, 200, wi === 2);
    layers.push({ c: far, speed: 0.12 });

    // ORTA katman (tepeler + ağaçlar)
    var mid = cv(LW, 720), m = mid.getContext("2d");
    m.beginPath(); m.moveTo(0, 720);
    for (var x = 0; x <= LW; x += 20) m.lineTo(x, 520 - Math.sin(x / LW * Math.PI * 4) * 34 - Math.sin(x / LW * Math.PI * 6 + 1) * 18);
    m.lineTo(LW, 720); m.closePath(); m.fillStyle = A.mid; m.fill();
    for (k = 0; k < 14; k++) {
      var tx = rnd() * LW, ty = 520 - Math.sin(tx / LW * Math.PI * 4) * 34 - Math.sin(tx / LW * Math.PI * 6 + 1) * 18 + 6, ts = 0.6 + rnd() * 0.7;
      tiled(m, tx, function (x) { drawTree(m, wi, x, ty, ts, A); });
    }
    layers.push({ c: mid, speed: 0.35 });

    // YAKIN katman (çalılar, çiçekler)
    var near = cv(LW, 720), n2 = near.getContext("2d");
    for (k = 0; k < 18; k++) {
      var bx = rnd() * LW, bs = 0.6 + rnd() * 0.8;
      tiled(n2, bx, function (x) { drawBush(n2, wi, x, 612, bs, A, rnd); });
    }
    layers.push({ c: near, speed: 0.7 });

    // ZEMİN dokusu (512 x 140)
    var gtex = cv(512, 140), g = gtex.getContext("2d");
    g.fillStyle = lin(g, 0, 0, 0, 140, [A.dirt[0], A.dirt[1]]); g.fillRect(0, 0, 512, 140);
    var r2 = rngFrom(55 + wi);
    for (k = 0; k < 26; k++) { var px = r2() * 512, py = 30 + r2() * 105, ps = 4 + r2() * 9;
      [px, px - 512, px + 512].forEach(function (xx) { ell(g, xx, py, ps, ps * 0.7); g.fillStyle = A.pebble; g.fill(); }); }
    if (wi === 4) { g.strokeStyle = "rgba(255,110,30,.75)"; g.lineWidth = 3;
      for (k = 0; k < 8; k++) { var lx = r2() * 512, ly = 40 + r2() * 80; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + 18, ly + 14); g.lineTo(lx + 8, ly + 30); g.stroke(); } }

    var res = { art: A, layers: layers, ground: gtex };
    worldCache[wi] = res;
    return res;
  }

  function drawTree(c, wi, x, y, s, A) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (wi === 0) {
      c.fillStyle = "#8a5a33"; c.fillRect(-7, -60, 14, 62);
      c.fillStyle = A.midDark; [[-26, -70, 30], [24, -72, 30], [0, -100, 38], [0, -66, 34]].forEach(function (b) { ell(c, b[0], b[1], b[2], b[2] * 0.9); c.fill(); });
      c.fillStyle = "rgba(255,255,255,.12)"; ell(c, -10, -112, 18, 12); c.fill();
    } else if (wi === 1) {
      c.fillStyle = "#e9dcc3"; c.fillRect(-10, -70, 20, 72);
      c.fillStyle = ["#e8475e", "#ffad33", "#9c6bff"][Math.floor(Math.abs(x)) % 3];
      c.beginPath(); c.moveTo(-58, -64); c.quadraticCurveTo(-50, -128, 0, -128); c.quadraticCurveTo(50, -128, 58, -64); c.closePath(); c.fill();
      c.fillStyle = "rgba(255,255,255,.75)"; [[-24, -96, 9], [16, -108, 8], [30, -82, 7]].forEach(function (b) { ell(c, b[0], b[1], b[2], b[2] * 0.8); c.fill(); });
    } else if (wi === 2) {
      c.fillStyle = A.midDark;
      rr(-9, -110, 18, 112, 9, c); c.fill();
      rr(-34, -80, 12, 40, 6, c); c.fill(); rr(-34, -46, 34, 12, 6, c); c.fill();
      rr(22, -96, 12, 46, 6, c); c.fill(); rr(0, -58, 34, 12, 6, c); c.fill();
    } else if (wi === 3) {
      c.fillStyle = "#6a4a3a"; c.fillRect(-6, -24, 12, 26);
      [[0, -150, 34], [0, -112, 46], [0, -70, 58]].forEach(function (t) {
        c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(t[0] + t[2], t[1] + 56); c.lineTo(t[0] - t[2], t[1] + 56); c.closePath(); c.fillStyle = A.midDark; c.fill();
        c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(t[0] + t[2] * 0.6, t[1] + 26); c.lineTo(t[0] - t[2] * 0.6, t[1] + 26); c.closePath(); c.fillStyle = "#ffffff"; c.fill();
      });
    } else {
      c.fillStyle = A.midDark;
      c.beginPath(); c.moveTo(-40, 2); c.lineTo(-18, -110); c.lineTo(0, -60); c.lineTo(14, -140); c.lineTo(40, 2); c.closePath(); c.fill();
      c.strokeStyle = "rgba(255,90,30,.7)"; c.lineWidth = 4; c.beginPath(); c.moveTo(12, -120); c.lineTo(4, -70); c.lineTo(14, -30); c.stroke();
    }
    c.restore();
  }

  function drawBush(c, wi, x, y, s, A, rnd) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (wi === 2) {
      c.fillStyle = A.near; ell(c, 0, 0, 40, 18); c.fill(); ell(c, 22, -6, 22, 14); c.fill();
    } else if (wi === 4) {
      c.fillStyle = A.near; c.beginPath(); c.moveTo(-30, 4); c.lineTo(-12, -46); c.lineTo(0, -20); c.lineTo(12, -60); c.lineTo(30, 4); c.closePath(); c.fill();
    } else if (wi === 3) {
      c.fillStyle = "#ffffff"; ell(c, 0, 0, 46, 22); c.fill(); ell(c, 26, -8, 26, 16); c.fill();
      c.fillStyle = "rgba(150,200,235,.5)"; ell(c, 8, 8, 40, 8); c.fill();
    } else {
      c.fillStyle = A.near; [[-22, -6, 24], [6, -16, 28], [30, -4, 22]].forEach(function (b) { ell(c, b[0], b[1], b[2], b[2] * 0.85); c.fill(); });
      var cols = wi === 0 ? ["#ff6f91", "#ffd23b", "#ffffff", "#9b7bff"] : ["#ffd23b", "#ff8a3d"];
      for (var i = 0; i < 4; i++) { c.fillStyle = cols[i % cols.length]; ell(c, -26 + i * 18, -22 + (i % 2) * 10, 5, 5); c.fill(); }
    }
    c.restore();
  }

  function init(onDone) {
    buildPickups(); buildObstacles(); buildEnemies();
    loadHopi(function () { tintHopi(HB.Save.skin()); onDone && onDone(); });
  }

  return {
    init: init, SPR: SPR, R: R, buildWorld: buildWorld, WORLD_ART: WORLD_ART, LW: LW,
    hopi: function (n, v) { if (hopiTeam) return hopiTeam[v ? 1 : 0][n] || hopiRaw[n]; return hopiTinted[n] || hopiRaw[n]; },
    hopiRaw: function (n) { return hopiRaw[n]; },
    tintHopi: tintHopi, SKIN_FILTER: SKIN_FILTER, TEAM: TEAM, teamURL: teamURL,
    rr: rr, ell: ell, lin: lin, rngFrom: rngFrom
  };
})();
