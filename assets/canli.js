/* Tugrion canlı arayüz. innerHTML yok, dışarıya istek yok; yalnızca sayfadaki ve sitedeki görseller kullanılır. */
(function () {
  "use strict";
  var TG = window.TG || { calm: false, off: false, lite: false };
  var hover = window.matchMedia && window.matchMedia("(hover: hover)").matches;
  var here = location.pathname;
  [].forEach.call(document.querySelectorAll(".nav > a"), function (a) { var p = a.getAttribute("href"); if (p === here || (p.length > 1 && p.slice(-1) === "/" && here.indexOf(p) === 0)) a.setAttribute("aria-current", "page"); });

  /* ---- Oyun kapakları: oyunun içinden görüntüler ---- */
  var shots = {}, tint = {};
  [].forEach.call(document.querySelectorAll(".vt-g:not([aria-hidden])"), function (g) {
    var k = g.getAttribute("href"); if (shots[k]) return;
    shots[k] = [].map.call(g.querySelectorAll(".vt-ph.l img"), function (i) { return i.getAttribute("src"); });
    var m = /(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(getComputedStyle(g).getPropertyValue("--glow")); if (m) tint[k] = m[1] + "," + m[2] + "," + m[3];
  });
  var active = null;
  function Card(el) {
    var a = el.querySelector(".game-cover"), k = a && a.getAttribute("href"), L = (shots[k] || []).slice(0, 3), box = null, tm = 0, at = 0, me = this;
    if (tint[k]) el.style.setProperty("--ac", tint[k]);
    this.el = el; this.n = L.length;
    function build() {
      box = document.createElement("span"); box.className = "cn-sh"; box.setAttribute("aria-hidden", "true");
      L.forEach(function (s) { var i = document.createElement("img"); i.alt = ""; i.decoding = "async"; i.src = s; box.appendChild(i); });
      var b = document.createElement("span"); b.className = "cn-bar"; L.forEach(function () { b.appendChild(document.createElement("i")); }); box.appendChild(b); a.appendChild(box);
    }
    function step() {
      var im = box.querySelectorAll("img"), ba = box.querySelectorAll("i");
      for (var i = 0; i < im.length; i++) { im[i].classList.toggle("on", i === at); ba[i].className = i < at ? "done" : i === at ? "on" : ""; }
      at = (at + 1) % im.length; tm = setTimeout(step, 1700);
    }
    this.play = function () {
      if (!L.length || active === me || TG.off) return; if (active) active.stop(); active = me; if (!box) build(); at = 0; el.classList.add("play");
      var f = box.querySelector("img"), go = function () { if (active === me) { clearTimeout(tm); box.classList.add("on"); step(); } };
      if (f.complete && f.naturalWidth) go(); else f.onload = go;
    };
    this.stop = function () { clearTimeout(tm); el.classList.remove("play"); if (box) box.classList.remove("on"); if (active === me) active = null; };
  }
  var cards = [].map.call(document.querySelectorAll(".games .game"), function (e) { return new Card(e); });
  {
    if (hover) cards.forEach(function (c) { var w = 0; c.el.addEventListener("mouseenter", function () { w = setTimeout(c.play, 180); }); c.el.addEventListener("mouseleave", function () { clearTimeout(w); c.stop(); }); });
    else if (window.IntersectionObserver && cards.length) {   // telefonda: ekranın ortasındaki kart oynar
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { cards.forEach(function (c) { if (c.el.querySelector(".game-cover") === e.target) { if (e.isIntersecting) c.play(); else c.stop(); } }); }); }, { rootMargin: "-32% 0px -38% 0px", threshold: 0.6 });
      cards.forEach(function (c) { var q = c.el.querySelector(".game-cover"); if (q && c.n) io.observe(q); });
    }
  }

  /* ---- Turuncu şeritte koşan kahramanlar (dokununca zıplarlar) ---- */
  var band = document.querySelector(".band-orange");
  if (!band || !window.IntersectionObserver) return;
  var cv = document.createElement("canvas"), c = cv.getContext("2d"), img = new Image(), w = 0, dpr = 1, H = 120, FW = 112, FH = 96, R = [], span = 0, on = false, raf = 0, last = 0, puffs = [];
  cv.setAttribute("aria-hidden", "true"); band.classList.add("cn-run"); band.appendChild(cv);
  function size() {
    w = band.clientWidth; dpr = TG.lite ? 1 : Math.min(1.5, window.devicePixelRatio || 1); cv.width = Math.round(w * dpr); cv.height = Math.round(H * dpr);
    var n = Math.min(8, Math.max(4, Math.round(w / 170))), gap = Math.max(130, (w + 200) / n); span = gap * n; R = [];
    for (var i = 0; i < n; i++) R.push({ i: i, x: i * gap, y: 0, vy: 0, wait: 2 + Math.random() * 6 });
  }
  function draw(t) {
    raf = 0; if (!on || document.hidden || TG.off) return; if (TG.lite && t - last < 30) { raf = requestAnimationFrame(draw); return; } var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, H); c.fillStyle = "rgba(90,34,4,.55)"; c.fillRect(0, H - 14, w, 14); c.fillStyle = "rgba(255,226,170,.55)"; c.fillRect(0, H - 15, w, 2);
    for (var i = puffs.length - 1; i >= 0; i--) { var p = puffs[i]; p.l += dt * 2.4; if (p.l > 1) { puffs[i] = puffs[puffs.length - 1]; puffs.pop(); continue; } c.fillStyle = "rgba(255,240,214," + (0.5 * (1 - p.l)).toFixed(2) + ")"; c.fillRect(Math.round(p.x - p.l * 14), Math.round(H - 18 - p.l * 8), 5, 5); }
    c.imageSmoothingEnabled = false;
    R.forEach(function (r) {
      r.x += 92 * dt; if (r.x > w + 80) r.x -= Math.max(span, w + 180); r.wait -= dt; if (r.wait < 0 && !r.y) { r.vy = -230; r.wait = 4 + Math.random() * 8; }
      if (r.vy || r.y) { r.vy += 720 * dt; r.y += r.vy * dt; if (r.y >= 0) { r.y = 0; r.vy = 0; puffs.push({ x: r.x, l: 0 }); } } else if (Math.random() < dt * 5) puffs.push({ x: r.x - 14, l: 0 });
      c.drawImage(img, (r.y ? 2 : Math.floor(t / 80 + r.i * 3) % 8) * FW, r.i * FH, FW, FH, Math.round(r.x - FW / 2), Math.round(H - 12 - FH + 2 + r.y), FW, FH);
    });
    raf = requestAnimationFrame(draw);
  }
  function wake() { if (on && !raf && !document.hidden && !TG.off && img.naturalWidth) { last = performance.now(); raf = requestAnimationFrame(draw); } }
  cv.addEventListener("pointerdown", function (e) { var x = e.clientX - cv.getBoundingClientRect().left, b = null; R.forEach(function (r) { if (Math.abs(r.x - x) < 60 && (!b || Math.abs(r.x - x) < Math.abs(b.x - x))) b = r; }); if (b && !b.y) b.vy = -310; });
  img.onload = wake; size(); window.addEventListener("resize", size); window.addEventListener("tg:motion", wake); window.addEventListener("tg:lite", size); document.addEventListener("visibilitychange", wake);
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on && !img.src) img.src = "/assets/img/kosu.webp?v=1"; wake(); }, { rootMargin: "300px" }).observe(cv);
})();
