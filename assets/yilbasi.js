/* Tugrion yılbaşı teması: ışıklar, havai fişek ve kar. innerHTML yok, dışarıya istek yok. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var TG = window.TG || { calm: false, off: false, lite: false };
  function svg(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  document.body.classList.add("ny");

  /* Menünün altına ışık zinciri */
  var header = document.querySelector(".site-header");
  if (header) {
    var box = document.createElement("div");
    box.className = "ny-bulbs"; box.setAttribute("aria-hidden", "true");
    // Ampuller üç ayrı katmanda yanıp söner: her karede yeniden çizilmez, yalnız saydamlık değişir.
    var W = 2600, step = 130, d = "M0 2", L = [];
    for (var k = 0; k < 4; k++) { L.push(svg("svg", { width: W, height: 34, viewBox: "0 0 " + W + " 34", "class": k ? "b b" + k : "w" })); box.appendChild(L[k]); }
    for (var x = 0; x < W; x += step) d += " Q" + (x + step / 2) + " 22 " + (x + step) + " 2";
    svg("path", { d: d, fill: "none", stroke: "#27406F", "stroke-width": 2 }, L[0]);
    var cols = ["#FF6B6B", "#FFD166", "#5BD1A5", "#6BB7FF", "#FF9F45"], n = 0;
    for (x = 0; x < W; x += step) [0.2, 0.5, 0.8].forEach(function (u) {
      var y = 2 + 40 * u * (1 - u), g = L[1 + n % 3], cx = x + step * u, c = cols[n++ % cols.length];
      svg("circle", { cx: cx, cy: y + 9, r: 8.5, fill: c, opacity: 0.22 }, g);
      svg("rect", { x: cx - 2, y: y - 1, width: 4, height: 5, rx: 1, fill: "#1B2E55" }, L[0]);
      svg("ellipse", { cx: cx, cy: y + 9, rx: 4, ry: 5.6, fill: c }, g);
    });
    header.appendChild(box);
  }

  /* Ana sayfa: karlı köy, oyun karakterleri ve dokununca patlayan havai fişek */
  var hero = document.querySelector("[data-ny]");
  if (!hero) return;
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); hero.insertBefore(cv, hero.firstChild);
  var c = cv.getContext("2d"), bg = document.createElement("canvas"), fg = document.createElement("canvas");
  var w = 0, h = 0, dpr = 1, base = 0, sparks = [], rockets = [], flakes = [], lamps = [], runners = [], next = 0, on = true, last = 0, raf = 0;
  var pal = [[255, 209, 102], [255, 107, 107], [107, 183, 255], [91, 209, 165], [255, 255, 255], [255, 159, 69]];
  var img = new Image(), FW = 112, FH = 96, NF = 8, NC = 8, seed = 7;
  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  function hill(g, y, amp, f, ph, col) {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, h);
    for (var x = 0; x <= w + 8; x += 8) g.lineTo(x, y - Math.sin(x * f + ph) * amp - Math.sin(x * f * 2.3 + ph * 2) * amp * 0.4);
    g.lineTo(w, h); g.closePath(); g.fill();
  }
  function hy(y, amp, f, ph, x) { return y - Math.sin(x * f + ph) * amp - Math.sin(x * f * 2.3 + ph * 2) * amp * 0.4; }
  function pine(g, x, y, s, dark, snow) {
    for (var i = 0; i < 3; i++) {
      var yy = y - s * (0.28 + i * 0.26), ww = s * (0.36 - i * 0.085);
      g.fillStyle = dark; g.beginPath(); g.moveTo(x - ww, yy + s * 0.26); g.lineTo(x, yy - s * 0.12); g.lineTo(x + ww, yy + s * 0.26); g.closePath(); g.fill();
      g.fillStyle = snow; g.beginPath(); g.moveTo(x - ww * 0.62, yy + s * 0.1); g.lineTo(x, yy - s * 0.12); g.lineTo(x + ww * 0.62, yy + s * 0.1); g.lineTo(x + ww * 0.22, yy + s * 0.06); g.lineTo(x - ww * 0.1, yy + s * 0.12); g.closePath(); g.fill();
    }
    g.fillStyle = "#3A2A3E"; g.fillRect(x - s * 0.035, y - s * 0.03, s * 0.07, s * 0.08);
  }
  function house(g, x, y, s, wall) {
    g.fillStyle = wall; g.fillRect(x - s * 0.5, y - s * 0.52, s, s * 0.56);
    g.fillStyle = "#5A3048"; g.fillRect(x + s * 0.2, y - s * 1.12, s * 0.13, s * 0.4);
    g.fillStyle = "#F3F7FF"; g.fillRect(x + s * 0.18, y - s * 1.15, s * 0.17, s * 0.06);
    g.fillStyle = "#EEF4FF"; g.beginPath(); g.moveTo(x - s * 0.62, y - s * 0.48); g.lineTo(x - s * 0.02, y - s * 1.04); g.lineTo(x + s * 0.62, y - s * 0.48); g.closePath(); g.fill();
    g.fillStyle = "#C9D6F2"; g.beginPath(); g.moveTo(x - s * 0.02, y - s * 1.04); g.lineTo(x + s * 0.62, y - s * 0.48); g.lineTo(x + s * 0.12, y - s * 0.48); g.closePath(); g.fill();
    g.fillStyle = "#FFD27A"; [-0.32, 0.12].forEach(function (k) { g.fillRect(x + s * k, y - s * 0.36, s * 0.18, s * 0.18); });
    g.fillStyle = wall; [-0.32, 0.12].forEach(function (k) { g.fillRect(x + s * (k + 0.08), y - s * 0.36, s * 0.02, s * 0.18); g.fillRect(x + s * k, y - s * 0.28, s * 0.18, s * 0.02); });
    var gl = g.createRadialGradient(x, y - s * 0.26, 2, x, y - s * 0.26, s * 0.9); gl.addColorStop(0, "rgba(255,206,120,.32)"); gl.addColorStop(1, "rgba(255,206,120,0)"); g.fillStyle = gl; g.fillRect(x - s, y - s * 1.2, s * 2, s * 2);
    if (rnd() > 0.35) smoke.push({ x: x + s * 0.265, y: y - s * 1.16, s: s });
  }
  var smoke = [];
  function paint() {
    seed = 7; lamps = []; smoke = [];
    [bg, fg].forEach(function (q) { q.width = cv.width; q.height = cv.height; });
    var g = bg.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (var i = 0; i < w / 9; i++) { g.fillStyle = "rgba(255,255,255," + (0.25 + rnd() * 0.65).toFixed(2) + ")"; var r = rnd() < 0.12 ? 1.5 : 0.8; g.beginPath(); g.arc(rnd() * w, rnd() * h * 0.52, r, 0, 6.3); g.fill(); }
    var sm0 = w < 720, mx = w * (sm0 ? 0.13 : 0.86), my = h * (sm0 ? 0.47 : 0.2), mr = sm0 ? 20 : Math.min(44, w * 0.035), gl = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 4); gl.addColorStop(0, "rgba(255,240,205,.5)"); gl.addColorStop(1, "rgba(255,240,205,0)");
    g.fillStyle = gl; g.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8); g.fillStyle = "#FFF3D6"; g.beginPath(); g.arc(mx, my, mr, 0, 6.3); g.fill();
    g.fillStyle = "rgba(214,190,150,.4)"; [[-0.3, -0.2, 0.2], [0.25, 0.3, 0.26], [0.3, -0.35, 0.13]].forEach(function (q) { g.beginPath(); g.arc(mx + q[0] * mr, my + q[1] * mr, q[2] * mr, 0, 6.3); g.fill(); });
    var y1 = h * 0.7, y2 = h * 0.775; base = h - 74;
    hill(g, y1, 34, 0.0052, 1.1, "#4C4F93"); for (i = 0; i < w / 60; i++) { var x = rnd() * w; pine(g, x, hy(y1, 34, 0.0052, 1.1, x) + 4, 26 + rnd() * 18, "#3A3D7C", "#7C80BE"); }
    hill(g, y2, 22, 0.0068, 3.4, "#A9B6E4");
    var n = Math.max(3, Math.round(w / 190)); for (i = 0; i < n; i++) { x = (i + 0.3 + rnd() * 0.45) * w / n; var hh = hy(y2, 22, 0.0068, 3.4, x); if (rnd() < 0.62 || i === 0) house(g, x, hh + 8, 46 + rnd() * 22, ["#8E3F4E", "#3E5C8C", "#7A4A72", "#A65B3E"][i % 4]); else { pine(g, x, hh + 6, 78, "#2C4C6E", "#E8F0FF"); pine(g, x + 34, hh + 8, 56, "#335679", "#E8F0FF"); } }
    // süslü çam
    var tx = w < 720 ? w * 0.88 : w * 0.17, ty = base + 4, ts = w < 720 ? 128 : 198; pine(g, tx, ty, ts, "#1E5A4C", "#EEF6FF");
    for (i = 0; i < 26; i++) { var k = rnd(), yy = ty - ts * (0.06 + k * 0.72), ww = ts * 0.3 * (1 - k); lamps.push({ x: tx + (rnd() * 2 - 1) * ww, y: yy, c: pal[i % 6], p: rnd() * 6 }); }
    lamps.star = { x: tx, y: ty - ts * 0.94, r: ts * 0.075 };
    g = fg.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    hill(g, base + 10, 5, 0.011, 0.4, "#EAF1FB"); g.fillStyle = "rgba(120,150,210,.22)"; for (i = 0; i < w / 22; i++) { g.beginPath(); g.ellipse(rnd() * w, base + 22 + rnd() * 50, 10 + rnd() * 16, 2, 0, 0, 6.3); g.fill(); }
  }
  function size() {
    var r = hero.getBoundingClientRect(); if (!r.width) return;
    dpr = TG.lite ? 1 : Math.min(1.5, window.devicePixelRatio || 1); w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    flakes = []; var k = Math.min(TG.lite ? 50 : 110, Math.round(w / 11));
    for (var i = 0; i < k; i++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.1, v: 14 + Math.random() * 28, p: Math.random() * 6 });
    paint();
    var want = w < 720 ? 4 : NC, gap = Math.max(150, (w + 260) / want); runners = [];
    for (i = 0; i < want; i++) runners.push({ c: i, x: -60 + i * gap, v: 74, j: 0, vj: 0, wait: 2 + Math.random() * 7 });
    runners.span = gap * want;
  }
  function burst(x, y, big) {
    var col = pal[Math.floor(Math.random() * pal.length)], col2 = pal[Math.floor(Math.random() * pal.length)], n = big ? 96 : w < 700 ? 44 : 70, kind = Math.random(), sp = (big ? 130 : 95) + Math.random() * 90;
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, v = kind < 0.3 ? sp : sp * Math.sqrt(Math.random()); sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: 1.1 + Math.random() * 0.8, c: i % 3 ? col : col2 }); }
  }
  function draw(dt, t) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(bg, 0, 0); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    var i;
    for (i = 0; i < smoke.length; i++) for (var u = 0; u < 4; u++) { var sm = smoke[i], a0 = ((t / 3200 + u / 4 + i * 0.3) % 1); c.fillStyle = "rgba(225,230,250," + (0.26 * (1 - a0)).toFixed(3) + ")"; c.beginPath(); c.arc(sm.x + Math.sin(a0 * 5 + i) * 5 + a0 * 12, sm.y - a0 * 44, 3 + a0 * 8, 0, 6.3); c.fill(); }
    c.globalCompositeOperation = "lighter";
    for (i = rockets.length - 1; i >= 0; i--) { var r = rockets[i]; r.y += r.vy * dt; r.vy += 60 * dt; c.fillStyle = "rgba(255,226,160,.9)"; c.fillRect(r.x - 1, r.y, 2, 9); if (r.y < r.ty || r.vy > -30) { burst(r.x, r.y, r.big); rockets.splice(i, 1); } }
    c.lineWidth = 2;
    for (i = sparks.length - 1; i >= 0; i--) { var s = sparks[i]; s.l += dt; if (s.l > s.m) { sparks[i] = sparks[sparks.length - 1]; sparks.pop(); continue; } var q = Math.pow(0.22, dt); s.vx *= q; s.vy = s.vy * q + 42 * dt; s.x += s.vx * dt; s.y += s.vy * dt; var a = 1 - s.l / s.m; c.strokeStyle = "rgba(" + s.c[0] + "," + s.c[1] + "," + s.c[2] + "," + a.toFixed(2) + ")"; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.05, s.y - s.vy * 0.05); c.stroke(); }
    for (i = 0; i < lamps.length; i++) { var L = lamps[i], o = 0.45 + 0.55 * Math.abs(Math.sin(t / 620 + L.p)); c.fillStyle = "rgba(" + L.c.join(",") + "," + (o * 0.28).toFixed(2) + ")"; c.beginPath(); c.arc(L.x, L.y, 7, 0, 6.3); c.fill(); c.fillStyle = "rgba(" + L.c.join(",") + "," + o.toFixed(2) + ")"; c.beginPath(); c.arc(L.x, L.y, 2.6, 0, 6.3); c.fill(); }
    c.globalCompositeOperation = "source-over";
    if (lamps.star) { var S = lamps.star, sr = S.r * (1 + Math.sin(t / 500) * 0.08); c.fillStyle = "#FFD98A"; c.beginPath(); for (i = 0; i < 10; i++) { var an = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? sr * 0.45 : sr; c.lineTo(S.x + Math.cos(an) * rr, S.y + Math.sin(an) * rr); } c.closePath(); c.fill(); }
    c.drawImage(fg, 0, 0, w, h);
    if (img.complete && img.naturalWidth) {
      c.imageSmoothingEnabled = false; var z = w < 720 ? 1 : 1.5;
      for (i = 0; i < runners.length; i++) {
        var R = runners[i]; R.x += R.v * dt; if (R.x > w + 90) R.x -= Math.max(runners.span, w + 200);
        R.wait -= dt; if (R.wait < 0 && !R.j) { R.vj = -270; R.j = -0.1; R.wait = 4 + Math.random() * 8; }
        if (R.j < 0) { R.vj += 760 * dt; R.j += R.vj * dt; if (R.j >= 0) R.j = 0; }
        var f = R.j < 0 ? 2 : Math.floor(t / 82 + i * 3) % NF, gy = base + 22 + (i % 3) * 5;
        c.fillStyle = "rgba(70,95,160,.25)"; c.beginPath(); c.ellipse(R.x, gy, 19 * z, 3 * z, 0, 0, 6.3); c.fill();
        c.drawImage(img, f * FW, R.c * FH, FW, FH, Math.round(R.x - FW * z / 2), Math.round(gy - (FH - 4) * z + R.j), FW * z, FH * z);
      }
      c.imageSmoothingEnabled = true;
    }
    c.fillStyle = "rgba(255,255,255,.8)"; c.beginPath();
    for (i = 0; i < flakes.length; i++) { var e = flakes[i], ex; e.y += e.v * dt; if (e.y > h + 4) { e.y = -4; e.x = Math.random() * w; } ex = e.x + Math.sin(t / 1400 + e.p) * 9; c.moveTo(ex + e.r, e.y); c.arc(ex, e.y, e.r, 0, 6.3); }
    c.fill();
  }
  function frame(t) {
    raf = 0; if (!on || document.hidden || TG.off) return;
    if (TG.lite && t - last < 30) { raf = requestAnimationFrame(frame); return; }
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    if (t > next && sparks.length < (TG.lite ? 120 : 380)) { next = t + (TG.calm ? 3200 : TG.lite ? 1500 : 700) + Math.random() * 1200; rockets.push({ x: w * (0.06 + Math.random() * 0.88), y: base, vy: -h * 1.1 - 60, ty: h * (0.08 + Math.random() * 0.3) }); }
    draw(dt, t); raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && on && !document.hidden && !TG.off) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  hero.addEventListener("pointerdown", function (e) {
    if (TG.off || (e.target.closest && e.target.closest("a,button")) || sparks.length > 900) return;
    var r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    for (var i = 0; i < runners.length; i++) if (Math.abs(runners[i].x - x) < 46 && y > base - 80) { runners[i].vj = -340; runners[i].j = -0.1; return; }
    rockets.push({ x: x, y: base, vy: -h * 1.5 - 60, ty: Math.min(y, h * 0.6), big: true });
  });
  img.onload = function () { if (TG.off) draw(0.45, 0); };
  img.src = "/assets/img/ny-kosu.webp?v=1";
  size();
  if (TG.off) { [[0.16, 0.3], [0.5, 0.18], [0.84, 0.32]].forEach(function (p) { burst(w * p[0], h * p[1]); }); draw(0.45, 0); }
  else { burst(w * 0.16, h * 0.26); burst(w * 0.7, h * 0.18); wake(); }
  var lw = w; window.addEventListener("resize", function () { if (Math.abs(hero.clientWidth - lw) > 2) { lw = hero.clientWidth; size(); if (TG.off) draw(0.45, 0); } });
  window.addEventListener("tg:motion", wake); window.addEventListener("tg:lite", size);
  document.addEventListener("visibilitychange", wake);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { on = e[0].isIntersecting; wake(); }).observe(hero);
})();
