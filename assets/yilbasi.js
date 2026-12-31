/* Tugrion yılbaşı teması: ışıklar, havai fişek ve kar. innerHTML yok, dışarıya istek yok. */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    var W = 2600, s = svg("svg", { width: W, height: 34, viewBox: "0 0 " + W + " 34" }), step = 130, d = "M0 2";
    for (var x = 0; x < W; x += step) d += " Q" + (x + step / 2) + " 22 " + (x + step) + " 2";
    svg("path", { d: d, fill: "none", stroke: "#27406F", "stroke-width": 2 }, s);
    var cols = ["#FF6B6B", "#FFD166", "#5BD1A5", "#6BB7FF", "#FF9F45"], n = 0;
    for (x = 0; x < W; x += step) [0.2, 0.5, 0.8].forEach(function (u) {
      var y = 2 + 40 * u * (1 - u), g = svg("g", { "class": "b" }, s), cx = x + step * u, c = cols[n++ % cols.length];
      svg("circle", { cx: cx, cy: y + 9, r: 8.5, fill: c, opacity: 0.22 }, g);
      svg("rect", { x: cx - 2, y: y - 1, width: 4, height: 5, rx: 1, fill: "#1B2E55" }, g);
      svg("ellipse", { cx: cx, cy: y + 9, rx: 4, ry: 5.6, fill: c }, g);
    });
    box.appendChild(s); header.appendChild(box);
  }

  /* Ana sayfa: 2027 sahnesi */
  var hero = document.querySelector("[data-ny]");
  if (!hero) return;
  var cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); hero.insertBefore(cv, hero.firstChild);
  var c = cv.getContext("2d"), w = 0, h = 0, dpr = 1, sparks = [], rockets = [], flakes = [], next = 0, on = true, last = 0, raf = 0;
  var pal = [[255, 209, 102], [255, 107, 107], [107, 183, 255], [91, 209, 165], [255, 255, 255], [255, 159, 69]];
  function size() {
    var r = hero.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = []; var k = Math.min(90, Math.round(w / 13));
    for (var i = 0; i < k; i++) flakes.push({ x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2, v: 12 + Math.random() * 26, p: Math.random() * 6 });
  }
  function burst(x, y) {
    var col = pal[Math.floor(Math.random() * pal.length)], col2 = pal[Math.floor(Math.random() * pal.length)], n = w < 700 ? 44 : 74, ring = Math.random() < 0.35, sp = 90 + Math.random() * 90;
    for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2, v = ring ? sp : sp * Math.sqrt(Math.random()); sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 0, m: 1.1 + Math.random() * 0.8, c: i % 3 ? col : col2 }); }
  }
  function draw(dt, t) {
    c.clearRect(0, 0, w, h);
    c.globalCompositeOperation = "lighter";
    for (var i = rockets.length - 1; i >= 0; i--) { var r = rockets[i]; r.y += r.vy * dt; r.vy += 60 * dt; c.fillStyle = "rgba(255,226,160,.9)"; c.fillRect(r.x - 1, r.y, 2, 9); if (r.y < r.ty || r.vy > -30) { burst(r.x, r.y); rockets.splice(i, 1); } }
    for (i = sparks.length - 1; i >= 0; i--) { var s = sparks[i]; s.l += dt; if (s.l > s.m) { sparks.splice(i, 1); continue; } var q = Math.pow(0.22, dt); s.vx *= q; s.vy = s.vy * q + 42 * dt; s.x += s.vx * dt; s.y += s.vy * dt; var a = 1 - s.l / s.m; c.strokeStyle = "rgba(" + s.c[0] + "," + s.c[1] + "," + s.c[2] + "," + a.toFixed(2) + ")"; c.lineWidth = 2; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.05, s.y - s.vy * 0.05); c.stroke(); }
    c.globalCompositeOperation = "source-over"; c.fillStyle = "rgba(255,255,255,.75)";
    for (i = 0; i < flakes.length; i++) { var f = flakes[i]; f.y += f.v * dt; if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; } c.beginPath(); c.arc(f.x + Math.sin(t / 1400 + f.p) * 9, f.y, f.r, 0, 6.3); c.fill(); }
  }
  function frame(t) {
    raf = 0; if (!on || document.hidden) return;
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    if (t > next && sparks.length < 420) { next = t + 480 + Math.random() * 800; rockets.push({ x: w * (0.08 + Math.random() * 0.84), y: h, vy: -h * 1.15 - 60, ty: h * (0.1 + Math.random() * 0.34) }); }
    draw(dt, t); raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && on && !document.hidden && !reduce) { last = 0; raf = requestAnimationFrame(frame); } }
  size();
  if (reduce) { [[0.16, 0.3], [0.5, 0.18], [0.84, 0.32]].forEach(function (p) { burst(w * p[0], h * p[1]); }); draw(0.45, 0); }
  else { burst(w * 0.16, h * 0.3); burst(w * 0.84, h * 0.26); wake(); }
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", wake);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { on = e[0].isIntersecting; wake(); }).observe(hero);
})();
