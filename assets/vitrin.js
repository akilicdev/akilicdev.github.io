/* Tugrion vitrin: telefonlar sola doğru sonsuz kayar. innerHTML yok; yalnızca cloneNode ve transform. */
(function () {
  "use strict";
  var stage = document.querySelector("[data-vitrin]");
  if (!stage) return;
  var track = stage.querySelector(".vt-track");
  if (!track) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var groups = Array.prototype.slice.call(track.children);
  if (reduce) return;
  // Kesintisiz döngü için grupları bir kez kopyala (ekran okuyucudan ve klavyeden gizli).
  groups.forEach(function (g) {
    var c = g.cloneNode(true);
    c.setAttribute("aria-hidden", "true");
    c.setAttribute("tabindex", "-1");
    track.appendChild(c);
  });
  var phones = Array.prototype.slice.call(track.querySelectorAll(".vt-ph"));
  var panels = Array.prototype.slice.call(track.querySelectorAll(".vt-g"));
  var x = 0, half = 0, last = 0, paused = false, speed = 38; // px/sn
  function measure() { half = track.scrollWidth / 2; }
  function frame(t) {
    if (!last) last = t;
    var dt = Math.min(0.05, (t - last) / 1000); last = t;
    if (!paused && !document.hidden) { x -= speed * dt; if (half && -x >= half) x += half; }
    track.style.transform = "translate3d(" + x.toFixed(2) + "px,0,0)";
    var sr = stage.getBoundingClientRect(), mid = sr.left + sr.width / 2, w = sr.width / 2;
    for (var i = 0; i < phones.length; i++) {
      var r = phones[i].getBoundingClientRect();
      if (r.right < sr.left - 200 || r.left > sr.right + 200) continue;
      var d = (r.left + r.width / 2 - mid) / w; if (d > 1.2) d = 1.2; if (d < -1.2) d = -1.2;
      var a = Math.abs(d);
      phones[i].style.transform = "rotateY(" + (-d * 10).toFixed(2) + "deg) scale(" + (1 - a * 0.06).toFixed(3) + ")";
      phones[i].style.filter = "";
      if (a < 0.28) phones[i].classList.add("on"); else phones[i].classList.remove("on");
    }
    for (var j = 0; j < panels.length; j++) {
      var q = panels[j].getBoundingClientRect();
      if (q.right < sr.left - 200 || q.left > sr.right + 200) continue;
      var e = Math.abs((q.left + q.width / 2 - mid) / w); if (e > 1.2) e = 1.2;
      panels[j].style.transform = "scale(" + (1 - e * 0.07).toFixed(3) + ")";
      panels[j].style.opacity = (1 - Math.max(0, e - 0.6) * 0.5).toFixed(3);
    }
    requestAnimationFrame(frame);
  }
  stage.addEventListener("mouseenter", function () { paused = true; });
  stage.addEventListener("mouseleave", function () { paused = false; });
  stage.addEventListener("focusin", function () { paused = true; });
  stage.addEventListener("focusout", function () { paused = false; });
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  measure();
  requestAnimationFrame(frame);
})();
