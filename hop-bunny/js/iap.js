/* Google Play uygulama içi satın alma (altın paketleri + reklamları kaldır)

   Play Console'da "Uygulama içi ürünler" bölümünde şu kimliklerle ürün oluşturulmalı:
     coins_1000, coins_3000, coins_8000, coins_20000  (tüketilebilir / "yönetilen ürün")
     remove_ads                                        (bir kerelik)
   Fiyatları Play Console belirler; oyun mağazadan gelen yerel fiyatı gösterir. */
window.HB = window.HB || {};

HB.IAP = (function () {
  var PRODUCTS = [
    { id: "coins_1000", coins: 1000 },
    { id: "coins_3000", coins: 3000, tag: "popular" },
    { id: "coins_8000", coins: 8000 },
    { id: "coins_20000", coins: 20000, tag: "bestValue" },
    { id: "remove_ads", noAds: true }
  ];
  var prices = {}, loaded = false, loading = null, busy = false;
  var lastError = "", lastTry = 0, listeners = [];
  /* Satın alma eklentisine giden istekler SIRAYLA gider (aynı anda iki istek bağlantıyı bozuyordu) */
  var queue = Promise.resolve();
  function serial(fn) { var r = queue.then(fn, fn); queue = r.catch(function () {}); return r; }
  function notify() { listeners.forEach(function (f) { try { f(); } catch (e) {} }); }
  function errText(e) { return (e && (e.message || e.errorMessage || e.code)) || String(e || ""); }

  function native() { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); }
  function plugin() { return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.NativePurchases; }
  function def(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }

  /* Fiyatları Google Play'den çek */
  function load() {
    if (loaded || !native()) return Promise.resolve();
    if (loading) return loading;
    lastTry = Date.now();
    loading = serial(async function () {
      try {
        var P = plugin(); if (!P) { lastError = "no plugin"; return; }
        var res = await P.getProducts({ productIdentifiers: PRODUCTS.map(function (p) { return p.id; }), productType: "inapp" });
        (res.products || []).forEach(function (p) { if (p.identifier && p.priceString) prices[p.identifier] = p.priceString; });
        if (Object.keys(prices).length) { loaded = true; lastError = ""; } else lastError = "no products";
      } catch (e) { lastError = errText(e); console.log("iap load", e); }
    }).then(function () { loading = null; notify(); });
    return loading;
  }
  /* Mağaza açılınca fiyat yoksa tekrar dene (en fazla 5 sn'de bir) */
  function ensure() { if (!loaded && !loading && native() && Date.now() - lastTry > 5000) load(); }

  function grant(p) {
    if (p.coins) HB.Save.addCoins(p.coins);
    if (p.noAds) { HB.Save.data.noAds = true; HB.Save.persist(); }
  }

  /* cb(ok, hata) */
  async function buy(id, cb) {
    var p = def(id); if (!p || busy) return;
    busy = true;
    var done = function (ok, err) { busy = false; cb && cb(ok, err); };
    if (!native()) { setTimeout(function () { done(false); }, 100); return; }   // web: satın alma yalnızca Android uygulamasında
    serial(async function () {
      try {
        var P = plugin(); if (!P) throw new Error("no plugin");
        await P.purchaseProduct({ productIdentifier: id, productType: "inapp", isConsumable: !!p.coins });
        grant(p); done(true);
      } catch (e) { console.log("iap buy", e); done(false, e); }
    });
  }

  /* Reklamları kaldır'ı daha önce almış oyuncuya geri yükle (telefon değişince vb.) */
  function restore() {
    if (!native()) return Promise.resolve(false);
    return serial(async function () {
      try {
        var P = plugin(); if (!P) return false;
        var res = await P.getPurchases({ productType: "inapp" });
        var list = res.purchases || res.transactions || [];
        var has = list.some(function (t) { return t.productIdentifier === "remove_ads"; });
        if (has && !HB.Save.data.noAds) { HB.Save.data.noAds = true; HB.Save.persist(); }
        return has;
      } catch (e) { console.log("iap restore", e); return false; }
    });
  }

  /* Açılışta: önce fiyatlar (olmazsa 2 kez daha dener), sonra geri yükleme */
  setTimeout(async function () {
    for (var i = 0; i < 3 && !loaded; i++) {
      if (i) await new Promise(function (r) { setTimeout(r, 4000); });
      await load();
    }
    restore();
  }, 2000);

  return { products: PRODUCTS, price: function (id) { return prices[id] || ""; }, load: load, ensure: ensure, buy: buy, restore: restore, native: native,
    busy: function () { return busy; }, loaded: function () { return loaded; }, error: function () { return lastError; },
    onChange: function (f) { listeners.push(f); } };
})();
