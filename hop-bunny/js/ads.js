/* AdMob reklamları — eski oyundaki reklam birimleri aynen kullanılır.

   REKLAM KURALLARI (kısaca):
   - Ödüllü reklam: sadece oyuncu İSTERSE (2x ödül, devam et, bedava altın, günlük ödül x2).
   - Geçiş reklamı: her 3 bölüm/oyun BİTTİKTEN sonra, sonuç ekranından çıkarken; en az 60 sn arayla;
     ilk reklam 3. oyundan sonra gelir; "Reklamları Kaldır" alana hiç gösterilmez.
   - Oyun sırasında asla reklam çıkmaz. */
window.HB = window.HB || {};

HB.Ads = (function () {
  var APP_ID = "ca-app-pub-4908057275713944~8961229326";
  var REWARDED_ID = "ca-app-pub-4908057275713944/4718731986";
  var INTERSTITIAL_ID = "ca-app-pub-4908057275713944/8795363357";

  var RUNS_BETWEEN = 3;        // kaç oyun bitince bir geçiş reklamı
  var MIN_GAP_MS = 60000;      // iki tam ekran reklam arası en az süre (1 dk)
  var GRACE_PLAYS = 3;         // ilk reklam 3. oyun bittikten sonra gelir

  var started = false, startP = null, rewardedReady = false, interReady = false, busy = false;
  var lastFullscreen = Date.now();   // açılışta hemen reklam çıkmasın
  var runsSince = 0;

  function native() {
    return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }
  function plugin() { return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob; }
  function noAds() { return !!HB.Save.data.noAds; }

  /* AdMob'u başlat (önce AB/Türkiye izin formu gerekiyorsa göster) */
  function start() {
    if (started) return Promise.resolve();
    if (startP) return startP;
    startP = (async function () {
      if (!native()) return;
      var A = plugin(); if (!A) return;
      try {
        var info = await A.requestConsentInfo();
        if (info && info.isConsentFormAvailable && info.status === "REQUIRED") await A.showConsentForm();
      } catch (e) { console.log("consent", e); }
      try { await A.initialize({ initializeForTesting: false }); started = true; } catch (e) { console.warn("AdMob init", e); }
    })();
    return startP;
  }

  async function prepareRewarded() {
    if (!native()) return;
    try { await start(); var A = plugin(); if (!A || !started) return;
      await A.prepareRewardVideoAd({ adId: REWARDED_ID, isTesting: false }); rewardedReady = true;
    } catch (e) { rewardedReady = false; }
  }
  async function prepareInterstitial() {
    if (!native() || noAds()) return;
    try { await start(); var A = plugin(); if (!A || !started) return;
      await A.prepareInterstitial({ adId: INTERSTITIAL_ID, isTesting: false }); interReady = true;
    } catch (e) { interReady = false; }
  }

  /* Ödüllü reklam: izlenirse onReward, olmazsa onFail. Hangi durumda olursa olsun "busy" kilidi açılır. */
  async function rewarded(onReward, onFail) {
    if (busy) return; busy = true;
    HB.Audio && HB.Audio.duck(true);
    var finished = false, got = false, handles = [], watchdog = 0;
    var finish = function (ok) {
      if (finished) return; finished = true;
      clearTimeout(watchdog);
      handles.forEach(function (h) { try { h && h.remove && h.remove(); } catch (e) {} });
      busy = false; rewardedReady = false;
      HB.Audio && HB.Audio.duck(false);
      if (ok) { lastFullscreen = Date.now(); runsSince = 0; onReward && onReward(); } else onFail && onFail();
      prepareRewarded();
    };
    if (!native()) { setTimeout(function () { finish(true); }, 300); return; }   // tarayıcıda test: direkt ödül
    watchdog = setTimeout(function () { finish(got); }, 180000);
    try {
      await start(); var A = plugin(); if (!A) throw new Error("no plugin");
      handles.push(await A.addListener("onRewardedVideoAdReward", function () { got = true; }));
      handles.push(await A.addListener("onRewardedVideoAdDismissed", function () { setTimeout(function () { finish(got); }, 150); }));
      handles.push(await A.addListener("onRewardedVideoAdFailedToShow", function () { finish(false); }));
      if (!rewardedReady) await prepareRewarded();
      var res = await A.showRewardVideoAd();
      if (res) got = true;
      // Kapatma olayı gelmezse yine de bitir. Ödül alındıysa kısa, alınmadıysa reklamın bitmesini beklemek için uzun süre.
      setTimeout(function () { finish(got); }, got ? 2500 : 60000);
    } catch (e) { console.log("rewarded err", e); finish(false); }
  }

  /* Bir oyun (bölüm / sonsuz koşu) bittiğinde çağrılır */
  function runEnded() { runsSince++; }

  /* Sonuç ekranından çıkarken: sıra geldiyse geçiş reklamı göster, sonra devam et */
  async function maybeInterstitial(then) {
    var d = HB.Save.data;
    var ok = native() && !noAds() && runsSince >= RUNS_BETWEEN && (d.plays || 0) >= GRACE_PLAYS &&
             Date.now() - lastFullscreen > MIN_GAP_MS && !busy;
    if (!ok) { then && then(); prepareInterstitialSoon(); return; }
    busy = true;
    var done = false, handle = null, timer = 0;
    var go = function () {
      if (done) return; done = true; clearTimeout(timer);
      try { handle && handle.remove && handle.remove(); } catch (e) {}
      busy = false; interReady = false;
      lastFullscreen = Date.now(); runsSince = 0;
      HB.Audio && HB.Audio.duck(false);
      then && then();
      prepareInterstitialSoon();
    };
    try {
      await start(); var A = plugin(); if (!A) throw new Error("no plugin");
      if (!interReady) await prepareInterstitial();
      HB.Audio && HB.Audio.duck(true);
      timer = setTimeout(go, 60000);
      handle = await A.addListener("onInterstitialAdDismissed", go);
      await A.addListener("onInterstitialAdFailedToShow", go).then(function (h) { var old = handle; handle = { remove: function () { old.remove(); h.remove(); } }; });
      await A.showInterstitial();
    } catch (e) { console.log("interstitial err", e); go(); }
  }
  function prepareInterstitialSoon() { setTimeout(prepareInterstitial, 3000); }

  setTimeout(prepareRewarded, 2500);
  setTimeout(prepareInterstitial, 6000);
  return { rewarded: rewarded, maybeInterstitial: maybeInterstitial, runEnded: runEnded, native: native, noAds: noAds };
})();
