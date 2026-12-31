/* Arayüz: ekranlar, HUD, market, günlük ödül, akış */
window.HB = window.HB || {};

HB.UI = (function () {
  var t = HB.t, Save = HB.Save;
  var $ = function (id) { return document.getElementById(id); };
  var ICON = {};
  var cur = { wi: 0, li: 0, mode: "level" };
  var mapWorld = 0;
  var curScreen = "";

  var SKINS = [
    { id: "white", name: "sWhite", price: 0 }, { id: "gold", name: "sGold", price: 0 },
    { id: "brown", name: "sBrown", price: 0 }, { id: "gray", name: "sGray", price: 0 },
    { id: "yr", name: "sYR", price: 800 }, { id: "yn", name: "sYN", price: 800 },
    { id: "bm", name: "sBM", price: 800 }, { id: "bw", name: "sBW", price: 800 }
  ];
  var UPG = [
    { id: "magnet", name: "upMagnet", desc: "upMagnetD", icon: "pMagnet", cost: [150, 300, 600, 1000, 1600] },
    { id: "shield", name: "upShield", desc: "upShieldD", icon: "pShield", cost: [150, 300, 600, 1000, 1600] },
    { id: "heart", name: "upHeart", desc: "upHeartD", icon: "heart", cost: [800, 2000] }
  ];
  var DAILY = [30, 50, 80, 110, 150, 220, 400];
  var FREE_COINS = 100;
  var CHEST_AT = [10, 18, 24], CHEST_GOLD = [100, 200, 400];

  /* ---------------- SVG ikonlar (emoji bazı telefonlarda görünmüyor) ---------------- */
  var IC = {
    cart: '<path d="M2 4h4.5l3.5 15h14" /><path class="y" d="M8 8h19l-2.8 9.5H10.4z"/><circle class="f" cx="12" cy="24" r="2.8"/><circle class="f" cx="23" cy="24" r="2.8"/>',
    gear: (function () { var s = ""; for (var i = 0; i < 8; i++) s += '<rect class="f" x="13" y="2" width="6" height="8" rx="1.6" transform="rotate(' + i * 45 + ' 16 16)"/>'; return s + '<circle class="f" cx="16" cy="16" r="9.5"/><circle class="k" cx="16" cy="16" r="3.8"/>'; })(),
    gift: '<rect class="r" x="4" y="14" width="24" height="14" rx="2"/><rect class="r" x="3" y="9.5" width="26" height="6" rx="2"/><rect class="y" x="14" y="9.5" width="4" height="18.5"/><path class="y" d="M16 9.5c-2-7-9-5-6 0zM16 9.5c2-7 9-5 6 0z"/>',
    play: '<path class="f" d="M9 4.5l18 11.5L9 27.5z"/>',
    pause: '<rect class="f" x="7" y="5" width="7" height="22" rx="2"/><rect class="f" x="18" y="5" width="7" height="22" rx="2"/>',
    back: '<path class="f" d="M21 5L8 16l13 11z"/>',
    fwd: '<path class="f" d="M11 5l13 11-13 11z"/>',
    video: '<rect class="f" x="2.5" y="7" width="27" height="18" rx="4"/><path class="y" d="M13 11l8.5 5-8.5 5z"/>',
    noad: '<rect class="f" x="2.5" y="7" width="27" height="18" rx="4"/><path class="y" d="M13 11l8.5 5-8.5 5z"/><path class="o" d="M4 28L28 4"/><path class="w" style="stroke:#ff5d6e" d="M4 28L28 4"/>',
    map: '<path class="y" d="M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3z"/><path d="M11 4v21M21 7v21"/>',
    restart: '<path class="o" d="M25 17a9.5 9.5 0 1 1-3.2-7.4"/><path class="w" d="M25 17a9.5 9.5 0 1 1-3.2-7.4"/><path class="f" d="M27 3v10h-10z"/>',
    home: '<path class="f" d="M3 16L16 4l13 12h-4v12H7V16z"/><rect class="y" x="13" y="19" width="6" height="9"/>',
    trophy: '<path d="M9 8H4c0 6 3 8 6 8M23 8h5c0 6-3 8-6 8"/><path class="y" d="M9 3h14v10a7 7 0 0 1-14 0z"/><path d="M16 20v5"/><rect class="y" x="10" y="25" width="12" height="4" rx="1.5"/>',
    lock: '<path d="M10 14v-4a6 6 0 0 1 12 0v4"/><rect class="f" x="6" y="14" width="20" height="14" rx="3"/><circle class="k" cx="16" cy="21" r="2.2"/>',
    flag: '<path d="M8 3v26"/><path class="r" d="M8 4.5h18l-4.5 5.5 4.5 5.5H8z"/>',
    star: '<path class="y" d="M16 2.5l4 8.3 9 1.2-6.6 6.3 1.7 9L16 22.8 7.9 27.3l1.7-9L3 12l9-1.2z"/>',
    sound: '<path class="f" d="M3 12h5.5L16 5.5v21L8.5 20H3z"/><path d="M21 11c3 3 3 7 0 10M24.5 7c5 5 5 13 0 18"/>',
    music: '<path d="M12 22V6l15-3v16"/><ellipse class="f" cx="8.5" cy="23" rx="4.5" ry="3.5"/><ellipse class="f" cx="23.5" cy="20" rx="4.5" ry="3.5"/>',
    globe: '<circle class="b" cx="16" cy="16" r="12.5"/><path d="M3.5 16h25M16 3.5c-6.5 6.5-6.5 18.500 0 25M16 3.5c6.5 6.5 6.5 18.500 0 25"/>',
    power: '<path class="o" d="M16 4v11"/><path class="o" d="M9 8a11 11 0 1 0 14 0"/><path class="w" d="M16 4v11"/><path class="w" d="M9 8a11 11 0 1 0 14 0"/>',
    plus: '<path class="o" d="M16 6v20M6 16h20"/><path class="w" d="M16 6v20M6 16h20"/>',
    check: '<path class="o" d="M6 17l7 7 13-15"/><path class="w" d="M6 17l7 7 13-15"/>',
    cross: '<path class="o" d="M7 7l18 18M25 7L7 25"/><path class="w" d="M7 7l18 18M25 7L7 25"/>',
    chest: '<path class="y" d="M4 16a12 11 0 0 1 24 0v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M4 17.5h24"/><rect class="f" x="12.5" y="14.5" width="7" height="8" rx="1.8"/>',
    infinity: '<path class="o" d="M16 16c-3-5-6-6.500-9-6.500a6.500 6.500 0 0 0 0 13c3 0 6-1.500 9-6.500s6-6.500 9-6.500a6.500 6.500 0 0 1 0 13c-3 0-6-1.500-9-6.500z"/><path class="w" d="M16 16c-3-5-6-6.500-9-6.500a6.500 6.500 0 0 0 0 13c3 0 6-1.500 9-6.500s6-6.500 9-6.500a6.500 6.500 0 0 1 0 13c-3 0-6-1.500-9-6.500z"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">' + (IC[n] || "") + "</svg>"; }

  /* ---------------- Yardımcılar ---------------- */
  function show(id) {
    curScreen = id || "";
    document.querySelectorAll(".screen").forEach(function (s) { s.classList.toggle("show", s.id === id); });
  }
  function hideAll() { show(null); }

  /* Dokunma: parmak biraz kaysa da basış sayılır (click olayı kayınca iptal olabiliyordu).
     pointerdown'da yakalanır, pointerup'ta (40px'e kadar kayma) çalışır. */
  function click(el, fn) {
    if (!el) return;
    var sx = 0, sy = 0, down = false, last = 0;
    function fire(e) {
      var now = Date.now(); if (now - last < 350) return; last = now;
      if (e && e.stopPropagation) e.stopPropagation();
      try { HB.Audio.unlock(); HB.Audio.play("click"); } catch (x) {}
      try { fn(e); } catch (x) { console.error("ui", x); }
    }
    el.addEventListener("pointerdown", function (e) {
      down = true; sx = e.clientX; sy = e.clientY;
      try { el.setPointerCapture(e.pointerId); } catch (x) {}
    });
    el.addEventListener("pointerup", function (e) {
      if (!down) return; down = false;
      if (Math.abs(e.clientX - sx) < 40 && Math.abs(e.clientY - sy) < 40) fire(e);
    });
    el.addEventListener("pointercancel", function () { down = false; });
    el.addEventListener("click", function (e) { if (e.detail === 0) fire(e); });   // klavye / erişilebilirlik
  }
  function hudVisible(b) { $("hud").classList.toggle("hidden", !b); }
  /* Kahraman görseli: takım kostümlerinde iki renk sırayla yanıp söner */
  function heroImg(skin, frame, cls) {
    var T = HB.Art.TEAM[skin];
    if (T) return '<div class="teamImg ' + (cls || "") + '" style="--ca:' + T.a + ";--cb:" + T.b + '"><img src="' + HB.Art.teamURL(skin, 0, frame) + '" alt=""><img class="b" src="' + HB.Art.teamURL(skin, 1, frame) + '" alt=""></div>';
    return '<img class="' + (cls || "") + '" src="assets/images/hopi/' + frame + '.webp" style="filter:' + (HB.Art.SKIN_FILTER[skin] || "none") + (skin === "rainbow" ? ";animation:rb 2s linear infinite" : "") + '" alt="">';
  }
  function hopiImg(skin) { return heroImg(skin, "idle"); }
  function coinPill(store) {
    return '<span class="pill' + (store ? " tapPill" : "") + '" ' + (store ? 'id="pillCoins"' : "") + '><img src="' + ICON.coin + '"><span class="cv">' + Save.coins() + "</span>" +
      (store ? '<span class="plus">' + ic("plus") + "</span>" : "") + "</span>";
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

  /* ---------------- Ana ekran ---------------- */
  function renderHome() {
    var dailyReady = dailyAvailable();
    $("scrHome").innerHTML =
      '<div class="topBar"><div class="grp">' +
        '<button class="btn round blue" id="hSet">' + ic("gear") + "</button>" +
        '<button class="btn round purple" id="hDaily">' + ic("gift") + (dailyReady ? '<span class="badge">!</span>' : "") + "</button>" +
      '</div><div class="grp">' +
        '<span class="pill">' + ic("star") + Save.totalStars() + "</span>" + coinPill(true) +
      "</div></div>" +
      '<div class="logo"><h1><span class="hop">HOP</span> BUNNY</h1><p>' + (HB.lang === "tr" ? "ZIPLA • KOŞ • TOPLA" : "JUMP • RUN • COLLECT") + "</p></div>" +
      '<div class="homeMain"><button class="btn big green" id="hPlay">' + ic("play") + t("play") + "</button>" +
        '<div class="homeRow"><button class="btn purple" id="hEndless">' + ic("infinity") + t("endless") + '</button><button class="btn gold shopBtn" id="hShop">' + ic("cart") + t("shop") + "</button></div>" +
        (Save.data.endlessBest ? '<div class="pill" style="font-size:17px;padding-left:12px">' + t("best") + ": " + Save.data.endlessBest + " m</div>" : "") +
      "</div>";
    click($("hPlay"), function () { openMap(Math.min(HB.WORLD_COUNT - 1, Math.floor(Save.data.maxUnlocked / HB.LEVELS_PER_WORLD))); });
    click($("hEndless"), startEndless);
    click($("hShop"), function () { openShop("store"); });
    click($("pillCoins"), function () { openShop("store"); });
    click($("hSet"), openSettings);
    click($("hDaily"), openDaily);
  }
  function openHome() {
    hudVisible(false);
    var w = Math.min(HB.WORLD_COUNT - 1, Math.floor(Save.data.maxUnlocked / HB.LEVELS_PER_WORLD));
    HB.Game.start("attract", w, 0);
    renderHome(); show("scrHome");
    HB.Audio.music(true);
    if (dailyAvailable() && !openHome.dailyShown) { openHome.dailyShown = true; setTimeout(function () { if (curScreen === "scrHome") openDaily(); }, 500); }
  }

  /* ---------------- Çıkış ---------------- */
  function openExit() {
    $("scrExit").innerHTML = '<div class="panel"><div class="title">' + t("exit") + '</div><div style="font-size:22px;margin:6px 0 4px">' + t("exitQ") + "</div>" +
      '<div class="btnRow"><button class="btn red" id="xYes">' + t("yes") + '</button><button class="btn green" id="xNo">' + t("no") + "</button></div></div>";
    show("scrExit");
    click($("xYes"), exitApp);
    click($("xNo"), openHome);
  }
  async function exitApp() {
    try { HB.Audio.music(false); } catch (e) {}
    try {
      var A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (A && A.exitApp) { await A.exitApp(); return; }
    } catch (e) { console.log("exit", e); }
    try { window.close(); } catch (e) {}
  }
  /* Telefonun geri tuşu */
  function onBack() {
    var st = HB.Game.state(), m = HB.Game.mode();
    if (curScreen === "scrExit") return openHome();
    if (st === "run" && m !== "attract") return openPause();
    switch (curScreen) {
      case "scrHome": return openExit();
      case "scrPause": hideAll(); HB.Game.resume(); return;
      case "scrComplete": case "scrFail": return cur.mode === "endless" ? openHome() : openMap(cur.wi);
      case "scrLoading": return;
      default: return openHome();
    }
  }

  /* ---------------- Harita ---------------- */
  function openMap(wi) {
    hudVisible(false);
    mapWorld = wi;
    HB.Game.start("attract", wi, 0);
    HB.Audio.music(true);
    var L = HB.LEVELS_PER_WORLD, first = wi * L;
    var unlocked = Save.isUnlocked(first);
    var stars = 0; for (var i = 0; i < L; i++) stars += Save.starsOf(first + i);
    var chestsHtml = CHEST_AT.map(function (need, k) {
      var key = wi + "_" + k, got = Save.data.chests[key], ready = !got && stars >= need;
      return '<button class="chest ' + (got ? "done" : ready ? "ready" : "") + '" data-k="' + k + '">' + ic(got ? "check" : "chest") + need + ic("star") + "</button>";
    }).join("");
    var h = '<div class="mapHead"><button class="btn round blue" id="mBack">' + ic("back") + "</button>" +
      '<div class="worldNav"><button class="btn round" id="mPrev" ' + (wi === 0 ? "disabled" : "") + ">" + ic("back") + "</button>" +
      '<div class="worldName">' + t("w" + wi) + '<span class="sm">' + t("world") + " " + (wi + 1) + " • " + stars + "/" + L * 3 + ic("star") + '</span><div class="chests">' + chestsHtml + "</div></div>" +
      '<button class="btn round" id="mNext" ' + (wi === HB.WORLD_COUNT - 1 ? "disabled" : "") + ">" + ic("fwd") + "</button></div>" +
      coinPill(true) + "</div>";
    if (!unlocked) {
      h += '<div class="levelGrid"><div style="grid-column:1/-1" class="lockMsg">' + ic("lock") + "<br>" + t("worldLocked") + "</div></div>";
    } else {
      h += '<div class="levelGrid">';
      for (i = 0; i < L; i++) {
        var idx = first + i, ok = Save.isUnlocked(idx), s = Save.starsOf(idx);
        var isNext = ok && s === 0;
        h += '<div class="lvl' + (ok ? "" : " locked") + (isNext ? " next" : "") + '" data-i="' + i + '">' + (ok ? i + 1 : ic("lock")) +
          (ok ? '<div class="stars">' + [0, 1, 2].map(function (k) { return '<span class="st' + (k < s ? " on" : "") + '">★</span>'; }).join("") + "</div>" : "") + "</div>";
      }
      h += "</div>";
    }
    $("scrMap").innerHTML = h;
    show("scrMap");
    click($("mBack"), openHome);
    click($("pillCoins"), function () { openShop("store"); });
    click($("mPrev"), function () { if (wi > 0) openMap(wi - 1); });
    click($("mNext"), function () { if (wi < HB.WORLD_COUNT - 1) openMap(wi + 1); });
    document.querySelectorAll("#scrMap .lvl").forEach(function (el) {
      click(el, function () { var i = +el.dataset.i; if (Save.isUnlocked(wi * L + i)) startLevel(wi, i); });
    });
    document.querySelectorAll("#scrMap .chest").forEach(function (el) {
      click(el, function () {
        var k = +el.dataset.k, key = wi + "_" + k;
        if (Save.data.chests[key]) return;
        if (stars < CHEST_AT[k]) { toast(CHEST_AT[k] + " ★ " + t("chestTitle")); return; }
        Save.data.chests[key] = 1; Save.addCoins(CHEST_GOLD[k]); Save.persist();
        HB.Audio.play("win"); toast(t("chestGot") + " +" + CHEST_GOLD[k]); openMap(wi);
      });
    });
  }

  /* Sonuç ekranından çıkarken reklam gösterilebilir. Reklamın "devam" geri çağrısı geç gelirse
     (ör. reklam olayı kaçarsa 60 sn sonra) oyun ortasında level'i sıfırlamasın: ekran hâlâ aynı sonuç ekranı mı diye bakar. */
  function afterAd(screenId, fn) {
    HB.Ads.maybeInterstitial(function () { if (curScreen !== screenId) return; fn(); });
  }

  /* ---------------- Oyun başlat ---------------- */
  function startLevel(wi, li) {
    cur = { wi: wi, li: li, mode: "level" };
    hideAll(); hudVisible(true);
    $("hudProg").classList.remove("hidden"); $("hudGoals").classList.remove("hidden"); $("hudMeters").classList.add("hidden");
    lastH = {}; lastGoal = "";
    HB.Game.start("level", wi, li);
    intro((wi + 1) + "-" + (li + 1) + "  " + t("w" + wi), [ic("star") + t("goal1"), ic("star") + t("goal2"), ic("star") + t("goal3")]);
  }
  function startEndless() {
    cur = { wi: 0, li: 0, mode: "endless" };
    hideAll(); hudVisible(true);
    $("hudProg").classList.add("hidden"); $("hudGoals").classList.add("hidden"); $("hudMeters").classList.remove("hidden");
    lastH = {}; lastGoal = "";
    HB.Game.start("endless", 0, 0);
    intro(t("endless"), [t("endlessIntro")]);
  }
  var introTimer = 0;
  function intro(title, goals) {
    $("introTitle").textContent = title;
    $("introGoals").innerHTML = goals.map(function (g) { return "<span>" + g + "</span>"; }).join("");
    $("intro").classList.add("show");
    clearTimeout(introTimer); introTimer = setTimeout(function () { $("intro").classList.remove("show"); }, 2600);
  }

  /* ---------------- HUD ---------------- */
  var lastH = {}, lastGoal = "";
  function hud(h, force) {
    if (force || h.hearts !== lastH.hearts || h.maxHearts !== lastH.maxHearts) {
      var html = "";
      for (var i = 0; i < h.maxHearts; i++) html += '<img src="' + ICON.heart + '" class="' + (i >= h.hearts ? "lost" : "") + (i === h.hearts && lastH.hearts > h.hearts ? " bump" : "") + '">';
      $("hudHearts").innerHTML = html;
    }
    if (force || h.carrots !== lastH.carrots) $("hudCarrots").textContent = h.carrots;
    if (force || h.coins !== lastH.coins) $("hudCoins").textContent = h.coins;
    if (force || h.score !== lastH.score) $("hudScore").textContent = fmt(h.score);
    if (force || h.mult !== lastH.mult) $("hudMult").textContent = h.mult > 1 ? "x" + h.mult : "";
    if (h.mode === "level") {
      var pct = (h.progress * 100).toFixed(0) + "%";
      if (pct !== hud.pct) { hud.pct = pct; $("hudProg").querySelector("i").style.width = pct; $("hudProg").querySelector(".runner").style.left = pct; }
      var gk = h.carrots + "/" + h.need + "/" + (h.hits <= 1);
      if (gk !== lastGoal) {
        lastGoal = gk;
        var okC = h.carrots >= h.need, okH = h.hits <= 1;
        $("hudGoals").innerHTML =
          '<span class="g ' + (okC ? "on" : "off") + '">' + ic("star") + '<img src="' + ICON.carrot + '">' + Math.min(h.carrots, h.need) + "/" + h.need + "</span>" +
          '<span class="g ' + (okH ? "on" : "off") + '">' + ic("star") + '<img src="' + ICON.heart + '">' + ic(okH ? "check" : "cross") + "</span>";
      }
    } else if (h.mode === "endless") { $("hudMeters").textContent = h.meters + " m"; }
    // güç göstergeleri
    var pw = "";
    var up = Save.data.upg;
    if (h.magnet > 0) pw += powHtml(ICON.pMagnet, h.magnet / (7 + up.magnet * 1.5));
    if (h.shield > 0) pw += powHtml(ICON.pShield, h.shield / (8 + up.shield * 2));
    if (h.x2 > 0) pw += powHtml(ICON.pX2, h.x2 / 10);
    if (pw !== hud.pw) { $("hudPowers").innerHTML = pw; hud.pw = pw; }
    lastH = h;
  }
  function powHtml(icon, f) { return '<div class="pw"><img src="' + icon + '"><div class="bar"><i style="width:' + Math.round(Math.max(0, Math.min(1, f)) * 100) + '%"></i></div></div>'; }

  var hintTimer = 0;
  function hint(key) {
    $("hint").textContent = t(key); $("hint").classList.add("show");
    clearTimeout(hintTimer); hintTimer = setTimeout(function () { $("hint").classList.remove("show"); }, 3200);
  }
  var toastTimer = 0;
  function toast(text) {
    $("toast").textContent = text; $("toast").classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { $("toast").classList.remove("show"); }, 2200);
  }

  /* ---------------- Duraklat ---------------- */
  function openPause() {
    var st = HB.Game.state();
    if (st !== "run") return;
    HB.Game.pause();
    var leaveIc = cur.mode === "endless" ? ic("home") + t("home") : ic("map") + t("map");
    $("scrPause").innerHTML = '<div class="panel"><div class="title">' + t("paused") + "</div>" +
      toggles() +
      '<div class="btnRow"><button class="btn green big" id="pRes">' + ic("play") + t("resume") + "</button></div>" +
      '<div class="btnRow" style="margin-top:18px"><button class="btn small gray" id="pRe">' + ic("restart") + t("restart") + '</button><button class="btn small gray" id="pMap">' + leaveIc + "</button></div></div>";
    show("scrPause"); bindToggles();
    // Oynarken hızlı hızlı dokunurken level sıfırlanmasın:
    //  - Büyük "Devam" tuşu ortada; "Yeniden" ve "Harita" küçük ve kenarda.
    //  - Panelin dışına dokunmak oyunu devam ettirir.
    //  - "Yeniden"/"Harita" ayrı bir onay ekranı açar; onay ekranında da büyük tuş "Hayır, devam et".
    var openedAt = Date.now();
    var resume = function () { hideAll(); HB.Game.resume(); };
    click($("pRes"), resume);
    var outside = function (e) { if (e.target === $("scrPause") && Date.now() - openedAt > 500) resume(); };
    $("scrPause").onpointerup = outside;
    function confirm(question, yesLabel, yesFn) {
      var at = Date.now();
      $("scrPause").innerHTML = '<div class="panel"><div class="title" style="font-size:26px">' + question + "</div>" +
        '<div class="btnRow"><button class="btn green big" id="cNo">' + ic("play") + t("noContinue") + "</button></div>" +
        '<div class="btnRow" style="margin-top:18px"><button class="btn small gray" id="cYes">' + yesLabel + "</button></div></div>";
      click($("cNo"), resume);
      click($("cYes"), function () { if (Date.now() - at < 1200) return; yesFn(); });
    }
    click($("pRe"), function () {
      if (Date.now() - openedAt < 1000) return;
      confirm(t("restartAsk"), t("yesRestart"), function () { cur.mode === "endless" ? startEndless() : startLevel(cur.wi, cur.li); });
    });
    click($("pMap"), function () {
      if (Date.now() - openedAt < 1000) return;
      confirm(t("exitAsk"), t("yesExit"), function () { cur.mode === "endless" ? openHome() : openMap(cur.wi); });
    });
  }
  function toggles() {
    return '<div class="setRow"><span>' + ic("sound") + t("sound") + '</span><button class="btn small ' + (Save.sound() ? "green" : "gray") + '" id="tSnd">' + t(Save.sound() ? "on" : "off") + "</button></div>" +
      '<div class="setRow"><span>' + ic("music") + t("music") + '</span><button class="btn small ' + (Save.music() ? "green" : "gray") + '" id="tMus">' + t(Save.music() ? "on" : "off") + "</button></div>";
  }
  function bindToggles() {
    click($("tSnd"), function () { Save.setSound(!Save.sound()); refreshToggles(); });
    click($("tMus"), function () { Save.setMusic(!Save.music()); HB.Audio.refresh(); refreshToggles(); });
  }
  function refreshToggles() {
    var s = $("tSnd"), m = $("tMus");
    if (s) { s.className = "btn small " + (Save.sound() ? "green" : "gray"); s.textContent = t(Save.sound() ? "on" : "off"); }
    if (m) { m.className = "btn small " + (Save.music() ? "green" : "gray"); m.textContent = t(Save.music() ? "on" : "off"); }
  }

  /* ---------------- Level bitti ---------------- */
  function onComplete(r) {
    var idx = r.wi * HB.LEVELS_PER_WORLD + r.li;
    var prevStars = Save.starsOf(idx);
    var prevBest = Save.data.best[idx] || 0;
    var newRecord = r.score > prevBest;
    if (newRecord) Save.data.best[idx] = r.score;
    Save.completeLevel(idx, r.stars);

    // kazanç: havuç x2, toplanan altın, level bonusu, ilk kez alınan yıldız başına +30
    var carrotGold = r.carrots * 2, coinGold = r.coins;
    var bonus = 20 + r.wi * 10 + r.stars * 10 + Math.max(0, r.stars - prevStars) * 30;
    var earned = carrotGold + coinGold + bonus;
    Save.addCoins(earned); Save.addCarrots(r.carrots); Save.setBest(r.score);
    Save.data.plays++; Save.persist();
    HB.Ads.runEnded();
    var isLast = r.li === HB.LEVELS_PER_WORLD - 1;
    var hasNext = idx + 1 < HB.WORLD_COUNT * HB.LEVELS_PER_WORLD;
    var doubled = false;
    if (!Save.data.firstWin) { Save.data.firstWin = true; Save.persist(); }
    scheduleReminder();

    var finalLevel = r.wi === HB.WORLD_COUNT - 1 && r.li === HB.LEVELS_PER_WORLD - 1;
    function renderResult() {
    var chip = function (ok, icon, text) { return '<span class="chip ' + (ok ? "ok" : "no") + '">' + ic(ok ? "check" : "cross") + text + "</span>"; };
    $("scrComplete").innerHTML = '<div class="panel"><div class="title">' + t("complete") + "</div>" +
      '<div class="resStars">' + [0, 1, 2].map(function (k) { return '<span class="bigStar' + (k < r.stars ? " on" : "") + '">★</span>'; }).join("") + "</div>" +
      '<div class="chips">' + chip(true, "flag", t("gFlag")) + chip(r.g2, "", t("gCarrots") + " " + r.carrots + "/" + r.totalCarrots) + chip(r.g3, "", t("gHearts")) + "</div>" +
      '<div class="resRows">' +
        "<span><img src='" + ICON.carrot + "'>" + t("carrotsEarn") + " " + r.carrots + " x2</span><b>+" + carrotGold + "</b>" +
        "<span><img src='" + ICON.coin + "'>" + t("coinsEarn") + "</span><b>+" + coinGold + "</b>" +
        "<span>" + ic("star") + t("bonusEarn") + "</span><b>+" + bonus + "</b>" +
        '<div class="tot"><img src="' + ICON.coin + '"><b id="cEarn">+' + earned + '</b></div>' +
        '<span class="sub">' + ic("trophy") + t("score") + " " + fmt(r.score) + '</span><b class="sub">' + (newRecord && prevBest ? '<span class="recBadge">' + t("record") + "</span>" : "") + "</b>" +
      "</div>" +
      '<div class="btnRow">' +
        '<button class="btn purple" id="cX2">' + ic("video") + t("doubleReward") + "</button>" +
        '<button class="btn blue" id="cMap">' + ic("map") + '</button><button class="btn" id="cAgain">' + ic("restart") + "</button>" +
        (hasNext ? '<button class="btn green" id="cNext">' + t("next") + ic("fwd").replace('class="ic"', 'class="ic" style="margin:0 0 0 6px"') + "</button>" : "") +
      "</div></div>";
    show("scrComplete"); hudVisible(false);
    document.querySelectorAll("#scrComplete .bigStar").forEach(function (s, i) {
      setTimeout(function () { s.classList.add("show"); if (i < r.stars) HB.Audio.play("star"); }, 350 + i * 380);
    });
    click($("cX2"), function () {
      if (doubled) return;
      HB.Ads.rewarded(function () {
        doubled = true; Save.addCoins(earned); $("cEarn").textContent = "+" + earned * 2; $("cX2").setAttribute("disabled", "");
        HB.Audio.play("coin");
      });
    });
    click($("cMap"), function () { afterAd("scrComplete", function () { openMap(r.wi); }); });
    click($("cAgain"), function () { afterAd("scrComplete", function () { startLevel(r.wi, r.li); }); });
    if (hasNext) click($("cNext"), function () {
      var n = idx + 1, wi = Math.floor(n / HB.LEVELS_PER_WORLD), li = n % HB.LEVELS_PER_WORLD;
      afterAd("scrComplete", function () { if (isLast) { toast(t("w" + wi)); } startLevel(wi, li); });
    });
    }
    if (finalLevel) openFinale(renderResult); else renderResult();
  }

  /* ---------------- Final: Hop Bunny Slide daveti ---------------- */
  var SLIDE_URL = "https://play.google.com/store/apps/details?id=com.softwaretugra.hopbunnyslide";
  function openExternal(url) {
    try { var a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); }
    catch (e) { try { window.open(url, "_blank"); } catch (x) {} }
  }
  function openFinale(next) {
    hudVisible(false);
    var dots = "";
    for (var i = 0; i < 16; i++) dots += '<i style="left:' + Math.round(Math.random() * 100) + "%;top:" + Math.round(40 + Math.random() * 60) + "%;animation-delay:" + (Math.random() * 6).toFixed(1) + "s;animation-duration:" + (5 + Math.random() * 5).toFixed(1) + 's"></i>';
    $("scrFinale").innerHTML =
      '<div class="fog f1"></div><div class="fog f2"></div><div class="sparks">' + dots + "</div>" +
      '<div class="wizWrap"><img class="wiz" src="assets/images/hopi/wizard.webp" alt=""></div>' +
      '<div class="finTxt"><div class="finKick">' + t("finaleKicker") + '</div><div class="finAsk">' + t("finaleAsk") + '</div><div class="finSub">' + t("finaleSub") + "</div>" +
      '<div class="btnRow finBtns"><button class="btn purple" style="font-size:26px;padding:12px 30px" id="fnPlay" disabled>' + t("finalePlay") + '</button></div>' +
      '<div class="btnRow finBtns" style="margin-top:14px"><button class="btn small gray" id="fnSkip" disabled>' + t("finaleSkip") + "</button></div></div>" +
      '<div class="fog f3"></div>';
    show("scrFinale");
    try { HB.Audio.play("power"); } catch (e) {}
    // Oynarken hızlı dokunan oyuncu yanlışlıkla basmasın: tuşlar animasyon bitince açılır
    setTimeout(function () {
      if (curScreen !== "scrFinale") return;
      $("fnPlay").removeAttribute("disabled"); $("fnSkip").removeAttribute("disabled");
    }, 3600);
    click($("fnPlay"), function () { openExternal(SLIDE_URL); });
    click($("fnSkip"), function () { next(); });
  }

  /* ---------------- Kaybetme ---------------- */
  function onFail(r) {
    hudVisible(false);
    var payout = r.carrots * 2 + r.coins;
    Save.addCoins(payout); Save.addCarrots(r.carrots); Save.setBest(r.score);
    var newBest = false;
    if (r.mode === "endless" && r.meters > (Save.data.endlessBest || 0)) { Save.data.endlessBest = r.meters; newBest = true; }
    Save.data.plays++; Save.persist();
    HB.Ads.runEnded();
    var canRevive = !r.revived;
    var h = '<div class="panel">' + heroImg(Save.skin(), "hurt", "failHopi") +
      '<div class="title">' + t("outOfLives") + "</div>";
    if (r.mode === "endless") {
      h += (newBest ? '<div class="newBest">' + t("newBest") + "</div>" : "") +
        '<div class="resRows"><span>' + t("distance") + "</span><b>" + r.meters + " m</b><span>" + t("best") + "</span><b>" + Save.data.endlessBest + " m</b>" +
        "<span><img src='" + ICON.coin + "'>" + t("coinsEarn") + "</span><b>+" + payout + "</b><span>" + ic("trophy") + t("score") + "</span><b>" + fmt(r.score) + "</b></div>";
    } else {
      h += '<div class="resRows"><span><img src="' + ICON.carrot + '">' + t("carrots") + " " + r.carrots + " x2</span><b>+" + r.carrots * 2 + "</b><span><img src='" + ICON.coin + "'>" + t("coins") + "</span><b>+" + r.coins + "</b></div>";
    }
    h += '<div class="btnRow">' + (canRevive ? '<button class="btn purple" id="fRev">' + ic("video") + t("reviveAd") + "</button>" : "") +
      '<button class="btn green" id="fAgain">' + ic("restart") + t("tryAgain") + '</button><button class="btn blue" id="fOut">' + (r.mode === "endless" ? ic("home") : ic("map")) + "</button></div></div>";
    $("scrFail").innerHTML = h;
    show("scrFail");
    if (canRevive) click($("fRev"), function () {
      HB.Ads.rewarded(function () {
        // kazanç devam edince sonunda tekrar sayılacağı için şimdilik geri al
        Save.addCoins(-payout); Save.addCarrots(-r.carrots);
        hideAll(); hudVisible(true); HB.Game.revive();
      });
    });
    click($("fAgain"), function () { afterAd("scrFail", function () { r.mode === "endless" ? startEndless() : startLevel(r.wi, r.li); }); });
    click($("fOut"), function () { afterAd("scrFail", function () { r.mode === "endless" ? openHome() : openMap(r.wi); }); });
  }

  /* ---------------- Market ---------------- */
  var shopTab = "store";
  var coinStack = function (n) { var s = ""; for (var i = 0; i < n; i++) s += '<img src="' + ICON.coin + '">'; return s; };
  /* Fiyatlar Google Play'den gelince açık olan mağaza ekranını yenile */
  HB.IAP.onChange(function () { if (curScreen === "scrShop" && shopTab === "store") openShop("store"); });
  function openShop(tab) {
    shopTab = tab || shopTab;
    hudVisible(false);
    var owned = Save.owned(), skin = Save.skin();
    var h = '<div class="shopHead"><button class="btn round blue" id="sBack">' + ic("back") + '</button><div class="tabs">' +
      ["store", "skins", "powers", "freeCoins"].map(function (k) { return '<button class="tab' + (k === shopTab ? " on" : "") + '" data-k="' + k + '">' + t(k) + "</button>"; }).join("") +
      '</div><span class="pill"><img src="' + ICON.coin + '"><span id="sCoins">' + Save.coins() + "</span></span></div><div class=\"shopBody\">";
    if (shopTab === "store") {
      HB.IAP.ensure();
      var packs = HB.IAP.products;
      h += '<div><div class="packGrid">' + packs.map(function (p, i) {
        var price = HB.IAP.price(p.id) || (HB.IAP.native() ? "…" : "Google Play");
        if (p.noAds) {
          var gone = Save.data.noAds;
          return '<div class="pack"><div class="big">' + ic("noad") + '</div><div class="amt" style="font-size:18px;color:var(--ink)">' + t("removeAds") + "</div><p>" + t("removeAdsD") + "</p>" +
            (gone ? '<button class="btn gray small" disabled>' + t("adsRemoved") + "</button>" : '<button class="btn green" data-iap="' + p.id + '">' + price + "</button>") + "</div>";
        }
        return '<div class="pack' + (p.tag ? " hot" : "") + '">' + (p.tag ? '<span class="tag">' + t(p.tag) + "</span>" : "") +
          '<div class="coins">' + coinStack(i + 1) + '</div><div class="amt">' + fmt(p.coins) + "</div><p></p>" +
          '<button class="btn gold" data-iap="' + p.id + '">' + price + "</button></div>";
      }).join("") + "</div>" +
        (HB.IAP.native() && !HB.IAP.loaded() && HB.IAP.error() ? '<p style="text-align:center;opacity:.6;font-size:12px;margin:6px 0">' + t("storeOff") + " (" + HB.IAP.error() + ")</p>" : "") +
        (HB.IAP.native() ? '<div class="restoreLink"><button class="btn small gray" id="sRestore">' + t("restore") + "</button></div>" : "") + "</div>";
    } else if (shopTab === "skins") {
      h += '<div class="skinGrid">' + SKINS.map(function (s) {
        var have = s.price === 0 || owned.indexOf("skin-" + s.id) >= 0;
        var btn = skin === s.id ? '<button class="btn small gray" disabled>' + t("equipped") + "</button>"
          : have ? '<button class="btn small green" data-eq="' + s.id + '">' + t("equip") + "</button>"
          : '<button class="btn small" data-buy="' + s.id + '"><img class="ci" src="' + ICON.coin + '"> ' + s.price + "</button>";
        return '<div class="card' + (skin === s.id ? " sel" : "") + '">' + hopiImg(s.id) + '<div class="nm">' + t(s.name) + "</div>" + btn + "</div>";
      }).join("") + "</div>";
    } else if (shopTab === "powers") {
      h += '<div class="upList">' + UPG.map(function (u) {
        var lv = Save.data.upg[u.id] || 0, max = u.cost.length;
        var pips = ""; for (var i = 0; i < max; i++) pips += '<i class="' + (i < lv ? "on" : "") + '"></i>';
        var btn = lv >= max ? '<button class="btn small gray" disabled>' + t("maxed") + "</button>"
          : '<button class="btn small" data-up="' + u.id + '"><img class="ci" src="' + ICON.coin + '"> ' + u.cost[lv] + "</button>";
        return '<div class="upRow"><img src="' + ICON[u.icon] + '"><div class="info"><b>' + t(u.name) + "</b><p>" + t(u.desc) + '</p><div class="pips">' + pips + "</div></div>" + btn + "</div>";
      }).join("") + "</div>";
    } else {
      var wait = Math.max(0, (Save.data.freeCoinsAt || 0) - Date.now());
      h += '<div class="panel freeBox"><img src="' + ICON.coin + '"><div class="title">+' + FREE_COINS + "</div>" +
        (wait > 0 ? '<button class="btn gray" disabled>' + Math.ceil(wait / 60000) + " " + t("waitMin") + "</button>"
          : '<button class="btn purple" id="sFree">' + ic("video") + t("get50") + "</button>") + "</div>";
    }
    h += "</div>";
    $("scrShop").innerHTML = h;
    show("scrShop");
    if (HB.Game.mode() !== "attract") HB.Game.start("attract", 0, 0);
    click($("sBack"), openHome);
    document.querySelectorAll("#scrShop .tab").forEach(function (b) { click(b, function () { openShop(b.dataset.k); }); });
    document.querySelectorAll("#scrShop [data-eq]").forEach(function (b) { click(b, function () { equip(b.dataset.eq); }); });
    document.querySelectorAll("#scrShop [data-buy]").forEach(function (b) { click(b, function () {
      var s = SKINS.filter(function (x) { return x.id === b.dataset.buy; })[0];
      if (Save.spend(s.price)) { Save.own("skin-" + s.id); HB.Audio.play("power"); equip(s.id); } else { toast(t("notEnough")); setTimeout(function () { openShop("store"); }, 700); }
    }); });
    document.querySelectorAll("#scrShop [data-up]").forEach(function (b) { click(b, function () {
      var u = UPG.filter(function (x) { return x.id === b.dataset.up; })[0], lv = Save.data.upg[u.id] || 0;
      if (Save.spend(u.cost[lv])) { Save.data.upg[u.id] = lv + 1; Save.persist(); HB.Audio.play("power"); openShop("powers"); } else { toast(t("notEnough")); setTimeout(function () { openShop("store"); }, 700); }
    }); });
    document.querySelectorAll("#scrShop [data-iap]").forEach(function (b) { click(b, function () {
      HB.IAP.buy(b.dataset.iap, function (ok) {
        if (ok) { HB.Audio.play("win"); toast(t("buyOk")); if (curScreen === "scrShop") openShop("store"); }
        else toast(HB.IAP.native() ? t("buyFail") : t("storeOff"));
      });
    }); });
    click($("sRestore"), function () { HB.IAP.restore().then(function (has) { toast(has ? t("restored") : t("buyFail")); if (curScreen === "scrShop") openShop("store"); }); });
    click($("sFree"), function () {
      HB.Ads.rewarded(function () { Save.addCoins(FREE_COINS); Save.data.freeCoinsAt = Date.now() + 5 * 60000; Save.persist(); HB.Audio.play("coin"); openShop("freeCoins"); });
    });
  }
  function equip(id) {
    Save.setSkin(id); HB.Art.tintHopi(id); HB.Game.setSkin(id); openShop("skins");
  }

  /* ---------------- Günlük ödül ---------------- */
  function today() { var d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function yesterday() { var d = new Date(Date.now() - 864e5); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function dailyAvailable() { return Save.data.daily.last !== today(); }
  function openDaily() {
    var D = Save.data.daily, avail = dailyAvailable();
    var streak = D.last === yesterday() || D.last === today() ? D.streak : 0;
    var dayIdx = avail ? streak % 7 : (streak - 1 + 7) % 7;
    var h = '<div class="panel"><div class="title">' + t("daily") + '</div><div class="days">';
    for (var i = 0; i < 7; i++) {
      var cls = i < dayIdx || (!avail && i === dayIdx) ? "done" : i === dayIdx && avail ? "today" : "";
      h += '<div class="dayT ' + cls + '">' + t("day") + " " + (i + 1) + '<img src="' + ICON.coin + '"><b>' + DAILY[i] + "</b></div>";
    }
    h += '</div><div class="btnRow">' + (avail ? '<button class="btn green" id="dClaim">' + t("claim") + " +" + DAILY[dayIdx] + '</button><button class="btn purple" id="dClaim2">' + ic("video") + t("daily2x") + "</button>" : '<div style="font-size:20px">' + t("comeBack") + "</div>") +
      '<button class="btn blue" id="dClose">' + t("close") + "</button></div></div>";
    $("scrDaily").innerHTML = h; show("scrDaily");
    click($("dClose"), openHome);
    var claim = function (mult) {
      Save.addCoins(DAILY[dayIdx] * mult); D.streak = streak + 1; D.last = today(); Save.persist();
      HB.Audio.play("win"); openHome();
    };
    click($("dClaim"), function () { claim(1); });
    click($("dClaim2"), function () { HB.Ads.rewarded(function () { claim(2); }); });
  }

  /* ---------------- Ayarlar ---------------- */
  function openSettings() {
    $("scrSettings").innerHTML = '<div class="panel"><div class="title">' + t("settings") + "</div>" + toggles() +
      '<div class="setRow"><span>' + ic("globe") + t("language") + '</span><span><button class="btn small ' + (HB.lang === "tr" ? "green" : "gray") + '" id="lTr">TR</button> <button class="btn small ' + (HB.lang === "en" ? "green" : "gray") + '" id="lEn">EN</button></span></div>' +
      '<div class="btnRow"><button class="btn red" id="setExit">' + ic("power") + t("exit") + '</button><button class="btn blue" id="setClose">' + t("close") + '</button></div><div style="font-size:12px;margin-top:8px;opacity:.6">v1.3</div></div>';
    show("scrSettings"); bindToggles();
    click($("setClose"), openHome);
    click($("setExit"), openExit);
    click($("lTr"), function () { setLang("tr"); });
    click($("lEn"), function () { setLang("en"); });
  }
  function setLang(l) { Save.setLang(l); HB.lang = l; $("rotateTxt").textContent = t("rotate"); openSettings(); }

  /* ---------------- Bildirim: günde bir hatırlatma ---------------- */
  async function scheduleReminder() {
    try {
      var N = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
      if (!N) return;
      await N.cancel({ notifications: [{ id: 1001 }, { id: 1002 }, { id: 1003 }, { id: 2001 }] });
      var perm = await N.checkPermissions();
      if (perm.display !== "granted") { if (!Save.data.firstWin) return; perm = await N.requestPermissions(); }
      if (perm.display !== "granted") return;
      await N.schedule({ notifications: [{ id: 2001, title: t("notifTitle"), body: t("notifBody"), schedule: { at: new Date(Date.now() + 24 * 3600 * 1000), allowWhileIdle: true } }] });
    } catch (e) { console.log("notif", e); }
  }

  /* ---------------- Başlangıç ---------------- */
  function boot() {
    $("rotateTxt").textContent = t("rotate");
    HB.Art.init(function () {
      ["carrot", "coin", "heart", "pMagnet", "pShield", "pX2"].forEach(function (k) { ICON[k] = HB.Art.SPR[k].c.toDataURL(); });
      $("icoCarrot").src = ICON.carrot; $("icoCoin").src = ICON.coin;
      $("hudProg").querySelector(".runner").style.backgroundImage = "url(assets/images/hopi/run1.webp)";
      $("btnPause").innerHTML = ic("pause"); $("hudFlag").innerHTML = ic("flag");
      HB.Game.init($("game"), {
        hud: hud, hint: hint, toast: toast,
        complete: onComplete, fail: onFail,
        onPauseKey: function () { if (HB.Game.state() === "run" && HB.Game.mode() !== "attract") openPause(); else if (HB.Game.state() === "paused") { hideAll(); HB.Game.resume(); } },
        vibrate: function (ms) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} }
      });
      var ow = Save.owned();
      if (["skin-ghost", "skin-rainbow", "skin-space", "skin-golden"].some(function (k) { return ow.indexOf(k) >= 0; })) ["yr", "yn", "bm", "bw"].forEach(function (k) { Save.own("skin-" + k); });
      click($("btnPause"), openPause);
      openHome();
      scheduleReminder();
      // dünyaları boş vakitte hazırla: bölüm ve dünya geçişinde takılma olmasın
      var wn = 0; (function next() { if (wn < HB.WORLD_COUNT) { HB.Art.buildWorld(wn++); setTimeout(next, 120); } })();
    });
    // uygulama arka plana giderse oyunu duraklat
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && HB.Game.state() === "run" && HB.Game.mode() !== "attract") openPause();
    });
    // telefonun geri tuşu
    try {
      var A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (A && A.addListener) A.addListener("backButton", onBack);
    } catch (e) { console.log("back", e); }
    window.addEventListener("keydown", function (e) { if (e.code === "Escape" && curScreen && curScreen !== "scrLoading" && !(HB.Game.state() === "run" && HB.Game.mode() !== "attract")) onBack(); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
  return { openHome: openHome, openMap: openMap, startLevel: startLevel, openShop: openShop, onBack: onBack };
})();
