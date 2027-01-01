/* Tugrion vitrin: telefonlar sola doğru sonsuz kayar, elle de sürüklenir. innerHTML yok; yalnızca cloneNode ve transform. */
(function () {
  "use strict";
  var stage = document.querySelector("[data-vitrin]");
  if (!stage) return;
  var track = stage.querySelector(".vt-track");
  if (!track) return;
  var TG = window.TG || { calm: false, off: false, lite: false, setOff: function () {} };
  var groups = Array.prototype.slice.call(track.children);
  // Kesintisiz döngü için grupları bir kez kopyala (ekran okuyucudan ve klavyeden gizli).
  groups.forEach(function (g) {
    var c = g.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.setAttribute("tabindex", "-1");
    track.appendChild(c);
  });
  var phones = [], panels = [];
  var x = 0, half = 0, last = 0, paused = false, speed = TG.calm ? 42 : 85, v = 0, sw = 0, on = true, raf = 0, drag = null, moved = 0;
  // Konumlar bir kez ölçülür; her karede yeniden ölçmek sayfayı yavaşlatıyordu.
  function measure() {
    sw = stage.clientWidth; half = track.scrollWidth / 2; phones = []; panels = [];
    Array.prototype.forEach.call(track.children, function (g) {
      panels.push({ el: g, c: g.offsetLeft + g.offsetWidth / 2, w: g.offsetWidth, k: "" });
      Array.prototype.forEach.call(g.querySelectorAll(".vt-ph"), function (p) { phones.push({ el: p, c: g.offsetLeft + p.offsetLeft + p.offsetWidth / 2, w: p.offsetWidth, on: null, k: "" }); });
    });
  }
  function wrap() { if (!half) return; while (-x >= half) x -= -half; while (x > 0) x -= half; }
  function frame(t) {
    raf = 0; if (!on || document.hidden) return;
    var dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t;
    if (!drag) { v += ((paused || TG.off ? 0 : -speed) - v) * Math.min(1, dt * 3.2); x += v * dt; }
    wrap();
    track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
    if (TG.lite || TG.calm) { raf = TG.off && !drag && Math.abs(v) < 1 ? 0 : requestAnimationFrame(frame); return; }
    var mid = sw / 2, i, q, d, a, s;
    for (i = 0; i < phones.length; i++) {
      q = phones[i]; d = q.c + x; if (d + q.w / 2 < -200 || d - q.w / 2 > sw + 200) continue;
      d = Math.max(-1.2, Math.min(1.2, (d - mid) / mid)); a = Math.abs(d);
      s = "rotateY(" + (-d * 10).toFixed(1) + "deg) scale(" + (1 - a * 0.06).toFixed(3) + ")"; if (s !== q.k) { q.k = s; q.el.style.transform = s; }
      if ((a < 0.28) !== q.on) { q.on = a < 0.28; q.el.classList.toggle("on", q.on); }
    }
    for (i = 0; i < panels.length; i++) {
      q = panels[i]; d = q.c + x; if (d + q.w / 2 < -200 || d - q.w / 2 > sw + 200) continue;
      a = Math.min(1.2, Math.abs((d - mid) / mid)); s = (1 - a * 0.07).toFixed(3); if (s !== q.k) { q.k = s; q.el.style.transform = "scale(" + s + ")"; q.el.style.opacity = (1 - Math.max(0, a - 0.6) * 0.5).toFixed(2); }
    }
    raf = TG.off && !drag && Math.abs(v) < 1 ? 0 : requestAnimationFrame(frame);
  }
  function plain() { phones.concat(panels).forEach(function (q) { q.el.style.transform = ""; q.el.style.opacity = ""; q.k = ""; q.on = null; }); }
  function wake() { if (!raf && on && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  stage.addEventListener("mouseenter", function () { paused = true; });
  stage.addEventListener("mouseleave", function () { paused = false; });
  stage.addEventListener("focusin", function () { paused = true; });
  stage.addEventListener("focusout", function () { paused = false; });
  // Sürükleme: fare ve parmak
  stage.addEventListener("pointerdown", function (e) { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, t: performance.now() }; moved = 0; v = 0; wake(); });
  window.addEventListener("pointermove", function (e) {
    if (!drag || e.pointerId !== drag.id) return; var d = e.clientX - drag.x, n = performance.now(); moved += Math.abs(d);
    if (moved > 6) { stage.classList.add("drag"); x += d; v = d / Math.max(0.008, (n - drag.t) / 1000); v = Math.max(-1600, Math.min(1600, v)); } drag.x = e.clientX; drag.t = n;
  });
  function end(e) { if (drag && e.pointerId === drag.id) { drag = null; setTimeout(function () { stage.classList.remove("drag"); }, 30); } }
  window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
  stage.addEventListener("click", function (e) { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
  stage.addEventListener("dragstart", function (e) { e.preventDefault(); });
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  document.addEventListener("visibilitychange", wake);
  if (window.IntersectionObserver) new IntersectionObserver(function (e) { on = e[0].isIntersecting; wake(); }).observe(stage);
  window.addEventListener("tg:motion", wake);
  window.addEventListener("tg:lite", plain);
  // Durdur / başlat düğmesi
  var btn = document.querySelector("[data-motion]");
  if (btn) {
    var show = function () { btn.querySelector("[data-stop]").hidden = TG.off; btn.querySelector("[data-go]").hidden = !TG.off; };
    btn.hidden = false; show(); btn.addEventListener("click", function () { TG.setOff(!TG.off); show(); });
  }
  measure(); wake();
})();
