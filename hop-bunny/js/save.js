/* Kayıt sistemi — eski oyunun altın/rekor/renk kayıtlarını korur */
window.HB = window.HB || {};

HB.Save = (function () {
  var KEY = "hopBunnyV2";

  function getNum(k, d) {
    var raw = localStorage.getItem(k);
    if (raw === null) return d;
    var v = Number(raw);
    return isFinite(v) ? v : d;
  }
  function getJSON(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; }
  }

  var data = getJSON(KEY, null);
  if (!data) {
    data = {
      v: 2,
      stars: {},          // "0": 3, "1": 2 ... (level sırası → yıldız)
      maxUnlocked: 0,     // açılmış en yüksek level sırası
      upg: { magnet: 0, shield: 0, heart: 0 },
      daily: { last: "", streak: 0 },
      endlessBest: 0,     // metre
      plays: 0,
      firstWin: false,
      freeCoinsAt: 0,
      tutorialDone: false
    };
    // Eski oyundan geçiş: 10 leveli bitirmiş oyuncuya 2. dünya açılır
    if (getNum("hopBunnyLevel", 1) > 10) data.maxUnlocked = 8;
    // Eski güç stoklarını altına çevir (her biri 40 altın)
    var n = 0;
    ["ownedPowerups", "hopBunnyOwnedPowerups"].forEach(function (k) {
      var op = getJSON(k, null);
      if (op && typeof op === "object") for (var p in op) n += Number(op[p]) || 0;
    });
    n += getNum("hopBunnyFireShield", 0);
    if (n > 0) localStorage.setItem("hopBunnyCoins", getNum("hopBunnyCoins", 0) + n * 40);
    localStorage.setItem(KEY, JSON.stringify(data));
  }
  // Bozuk/elle değiştirilmiş kayıt: türleri düzelt, saçma değerleri sınırla
  function isObj(o) { return o && typeof o === "object" && !Array.isArray(o); }
  function num(v, lo, hi, d) { v = Number(v); return isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : d; }
  if (!isObj(data)) { data = { v: 2, stars: {}, maxUnlocked: 0, upg: { magnet: 0, shield: 0, heart: 0 }, daily: { last: "", streak: 0 }, endlessBest: 0, plays: 0, firstWin: false, freeCoinsAt: 0, tutorialDone: false }; }
  if (!isObj(data.stars)) data.stars = {};
  if (!isObj(data.daily)) data.daily = { last: "", streak: 0 };
  if (!isObj(data.upg)) data.upg = { magnet: 0, shield: 0, heart: 0 };
  data.maxUnlocked = num(data.maxUnlocked, 0, 39, 0);
  data.plays = num(data.plays, 0, 1e9, 0);
  data.endlessBest = num(data.endlessBest, 0, 1e9, 0);
  data.daily.streak = num(data.daily.streak, 0, 1000, 0);
  ["magnet", "shield", "heart"].forEach(function (k) { data.upg[k] = num(data.upg[k], 0, 10, 0); });
  data.upg = data.upg || { magnet: 0, shield: 0, heart: 0 };
  data.best = data.best || {};      // level sırası → en yüksek skor
  data.chests = data.chests || {};  // alınmış yıldız sandıkları
  data.noAds = !!data.noAds;        // "Reklamları kaldır" satın alındı mı

  function persist() { localStorage.setItem(KEY, JSON.stringify(data)); }

  return {
    data: data,
    persist: persist,
    coins: function () { return getNum("hopBunnyCoins", 0); },
    addCoins: function (n) { localStorage.setItem("hopBunnyCoins", Math.max(0, this.coins() + Math.round(n))); },
    spend: function (n) { if (this.coins() < n) return false; this.addCoins(-n); return true; },
    best: function () { return getNum("hopBunnyBest", 0); },
    setBest: function (s) { if (s > this.best()) localStorage.setItem("hopBunnyBest", Math.floor(s)); },
    totalCarrots: function () { return getNum("hopBunnyCarrots", 0); },
    addCarrots: function (n) { localStorage.setItem("hopBunnyCarrots", this.totalCarrots() + n); },
    skin: function () { return localStorage.getItem("hopBunnySkin") || "white"; },
    setSkin: function (s) { localStorage.setItem("hopBunnySkin", s); },
    owned: function () { return getJSON("hopBunnyOwned", []); },
    own: function (id) { var o = this.owned(); if (o.indexOf(id) < 0) { o.push(id); localStorage.setItem("hopBunnyOwned", JSON.stringify(o)); } },
    sound: function () { return localStorage.getItem("hopBunnySound") !== "off"; },
    setSound: function (on) { localStorage.setItem("hopBunnySound", on ? "on" : "off"); },
    music: function () { return localStorage.getItem("hopBunnyMusic") !== "off"; },
    setMusic: function (on) { localStorage.setItem("hopBunnyMusic", on ? "on" : "off"); },
    lang: function () { return localStorage.getItem("hopBunnyLang"); },
    setLang: function (l) { localStorage.setItem("hopBunnyLang", l); },
    starsOf: function (i) { return data.stars[i] || 0; },
    totalStars: function () { var t = 0; for (var k in data.stars) t += data.stars[k]; return t; },
    isUnlocked: function (i) { return i <= data.maxUnlocked; },
    completeLevel: function (i, stars) {
      if ((data.stars[i] || 0) < stars) data.stars[i] = stars;
      if (data.maxUnlocked < i + 1) data.maxUnlocked = i + 1;
      persist();
    }
  };
})();
