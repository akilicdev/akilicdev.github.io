/* Tugrion fikir kutusu. innerHTML yok; yazılan metin yalnızca kendi veri tabanımızdaki site_idea() işlevine gider. */
(function () {
  "use strict";
  var form = document.getElementById("idea-form");
  if (!form) return;
  var URL_ = "https://lhhwltdrmptjkjdkwgfq.supabase.co/rest/v1/rpc/site_idea";
  var $ = function (i) { return document.getElementById(i); };
  var text = $("idea-text"), nick = $("idea-nick"), game = $("idea-game"), gameRow = $("idea-game-row"), count = $("idea-count"), msg = $("idea-msg"), send = $("idea-send"), done = $("idea-done"), busy = false;
  var D = window.TUGRION_I18N || {};
  function lang() { var s = $("lang-select"); return (s && s.value) || "en"; }
  function t(k) { var d = D[lang()] || {}; return d[k] || (D.en && D.en[k]) || k; }
  function kind() { var r = form.querySelector("input[name=kind]:checked"); return r ? r.value : "new"; }
  function say(k) { msg.textContent = k ? t(k) : ""; if (k) msg.setAttribute("data-i18n", k); else msg.removeAttribute("data-i18n"); }
  function sync() { gameRow.hidden = kind() === "new"; text.setAttribute("data-i18n-ph", "id_ph_" + kind()); text.placeholder = t("id_ph_" + kind()); }
  function len() { count.textContent = text.value.length + " / 600"; }
  form.addEventListener("change", function (e) { if (e.target.name === "kind") sync(); });
  $("lang-select").addEventListener("change", function () { setTimeout(sync, 0); });
  text.addEventListener("input", function () { len(); if (msg.textContent) say(""); });
  // /fikir/?oyun=son-kamp : oyun sayfasından gelince o oyun seçili açılır
  var q = /[?&]oyun=([a-z0-9-]{1,40})(?:&|$)/.exec(location.search);
  if (q) for (var i = 0; i < game.options.length; i++) if (game.options[i].value === q[1]) { game.selectedIndex = i; form.querySelector("input[value=update]").checked = true; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    var v = text.value.trim();
    if (v.length < 8) { say("id_short"); text.focus(); return; }
    if ($("idea-web").value) { finish(); return; }   // gizli kutuyu yalnızca robotlar doldurur
    busy = true; send.disabled = true; say("id_sending");
    var ctrl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
    fetch(URL_, {
      method: "POST", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store",
      headers: { "apikey": window.TUGRION_KEY || "", "Authorization": "Bearer " + (window.TUGRION_KEY || ""), "Content-Type": "application/json" },
      body: JSON.stringify({ p_kind: kind(), p_game: kind() === "new" ? "" : game.value, p_idea: v, p_nick: nick.value.trim(), p_lang: lang() }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) { if (!r.ok) throw new Error("status"); return r.json(); })
      .then(function (r) { if (r === "ok") finish(); else say({ short: "id_short", long: "id_long", link: "id_link", limit: "id_limit" }[r] || "id_err"); })
      .catch(function () { say("id_err"); })
      .then(function () { clearTimeout(tm); busy = false; send.disabled = false; });
  });
  function finish() { say(""); form.hidden = true; done.hidden = false; done.focus({ preventScroll: true }); done.scrollIntoView({ block: "center" }); }
  $("idea-again").addEventListener("click", function () { text.value = ""; len(); done.hidden = true; form.hidden = false; text.focus(); });
  sync(); len();
})();
