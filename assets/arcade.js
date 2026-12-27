/* Tugrion Arcade — search, category filter and random game. No innerHTML: only hides/shows existing tiles. */
(function () {
  "use strict";
  var root = document.querySelector("[data-arcade]");
  if (!root) return;
  var tiles = [].slice.call(root.querySelectorAll("[data-game]"));
  var chips = [].slice.call(root.querySelectorAll("[data-filter]"));
  var sections = [].slice.call(root.querySelectorAll("[data-section]"));
  var hero = root.querySelector("[data-hero]");
  var empty = root.querySelector(".ar-empty");
  var input = document.getElementById("arcade-search");
  var current = "all";

  function norm(s) {
    s = String(s || "").toLowerCase().replace(/ı/g, "i");
    try { s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* old browsers */ }
    return s;
  }
  // search text is built once from the static page content
  var index = tiles.map(function (t) { return norm(t.getAttribute("data-game") + " " + t.textContent); });

  function apply() {
    var term = input ? norm(input.value).trim().slice(0, 60) : "";
    var shown = 0;
    tiles.forEach(function (t, i) {
      var cats = " " + (t.getAttribute("data-cats") || "") + " ";
      var on = (current === "all" || cats.indexOf(" " + current + " ") !== -1) && (!term || index[i].indexOf(term) !== -1);
      t.hidden = !on;
      if (on) shown++;
    });
    sections.forEach(function (s) {
      var any = false;
      [].forEach.call(s.querySelectorAll("[data-game]"), function (t) { if (!t.hidden) any = true; });
      s.hidden = !any;
    });
    if (hero) hero.hidden = !!term || current !== "all";
    if (empty) empty.hidden = shown > 0;
  }

  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      current = c.getAttribute("data-filter") || "all";
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      apply();
    });
  });
  if (input) {
    input.addEventListener("input", apply);
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; apply(); } });
  }
  var rnd = root.querySelector("[data-random]");
  if (rnd) rnd.addEventListener("click", function () {
    var list = tiles.filter(function (t) { return /^\/[a-z0-9-]+\/$/.test(t.getAttribute("data-play") || ""); });
    if (!list.length) return;
    var u = list[Math.floor(Math.random() * list.length)].getAttribute("data-play");
    if (/^\/[a-z0-9-]+\/$/.test(u)) window.location.assign(u);
  });
  apply();
})();
