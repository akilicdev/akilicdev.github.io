/* Sesler: kısa efektler WebAudio ile üretilir, müzik ve çarpma sesi dosyadan */
window.HB = window.HB || {};

HB.Audio = (function () {
  var ctx = null, master = null;
  var music = new Audio();
  music.loop = true; music.volume = 0.4; music.preload = "auto";
  var trackName = "";
  var musicWanted = false, ducked = false;
  function setTrack(name) {
    if (!name || name === trackName) return;
    trackName = name; music.src = "assets/music/" + name + ".ogg";
  }

  function ac() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain(); master.gain.value = 0.5; master.connect(ctx.destination);
      } catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "square";
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.25, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  var FX = {
    jump:   function () { tone(330, 0.16, "square", 0.16, 680); },
    jump2:  function () { tone(520, 0.18, "square", 0.15, 1040); tone(780, 0.1, "triangle", 0.08, 1300, 0.05); },
    carrot: function () { tone(880, 0.07, "triangle", 0.18, 1320); },
    coin:   function () { tone(988, 0.06, "square", 0.12); tone(1319, 0.14, "square", 0.12, null, 0.06); },
    stomp:  function () { tone(220, 0.12, "square", 0.22, 90); tone(660, 0.1, "triangle", 0.12, 990, 0.06); },
    bounce: function () { tone(200, 0.3, "sine", 0.3, 900); },
    power:  function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.12, "triangle", 0.16, null, i * 0.07); }); },
    shieldBreak: function () { tone(700, 0.25, "sawtooth", 0.12, 150); },
    win:    function () { [523, 659, 784, 1047, 784, 1047].forEach(function (f, i) { tone(f, 0.18, "square", 0.13, null, i * 0.11); }); },
    fail:   function () { [392, 330, 262, 196].forEach(function (f, i) { tone(f, 0.22, "triangle", 0.18, null, i * 0.16); }); },
    hit:    function () { tone(180, 0.22, "sawtooth", 0.22, 50); tone(90, 0.2, "square", 0.2, 40); },
    click:  function () { tone(600, 0.05, "triangle", 0.12, 900); },
    star:   function () { tone(1047, 0.25, "triangle", 0.2, 1568); },
    fall:   function () { tone(600, 0.5, "sine", 0.2, 120); }
  };

  function play(name) {
    if (!HB.Save.sound()) return;
    try { FX[name] && FX[name](); } catch (e) {}
  }

  function applyMusic() {
    var on = musicWanted && HB.Save.music() && !ducked && !document.hidden;
    if (on) music.play().catch(function () {}); else music.pause();
  }

  document.addEventListener("visibilitychange", function () {
    applyMusic();
    if (ctx) { if (document.hidden) ctx.suspend(); else ctx.resume(); }
  });

  return {
    play: play,
    unlock: function () { ac(); if (musicWanted && music.paused) applyMusic(); },
    music: function (on, name) { if (name) setTrack(name); musicWanted = on; applyMusic(); },
    track: function (name) { setTrack(name); if (musicWanted) applyMusic(); },
    refresh: applyMusic,
    duck: function (d) { ducked = d; applyMusic(); }
  };
})();
