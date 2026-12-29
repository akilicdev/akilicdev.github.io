/* Word Search XXL — browser version (Tugrion). No external code, no tracking. */
(function () {
  'use strict';

  // ---------------------------------------------------------------- i18n
  // order: en, de, fr, nl, es, it, tr
  var LANGS = ['en', 'de', 'fr', 'nl', 'es', 'it', 'tr'];
  var LANG_NAMES = ['English', 'Deutsch', 'Français', 'Nederlands', 'Español', 'Italiano', 'Türkçe'];
  var SPEECH = ['en-US', 'de-DE', 'fr-FR', 'nl-NL', 'es-ES', 'it-IT', 'tr-TR'];
  var ALPHA = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'];
  var TX = {
    play: ['Play level {0}', 'Level {0} spielen', 'Jouer le niveau {0}', 'Speel level {0}', 'Jugar nivel {0}', 'Gioca livello {0}', '{0}. bölümü oyna'],
    level: ['Level {0}', 'Level {0}', 'Niveau {0}', 'Level {0}', 'Nivel {0}', 'Livello {0}', 'Bölüm {0}'],
    home: ['Home', 'Start', 'Accueil', 'Start', 'Inicio', 'Home', 'Ana Sayfa'],
    album: ['Album', 'Album', 'Album', 'Album', 'Álbum', 'Album', 'Albüm'],
    proverb: ['Proverb', 'Sprichwort', 'Proverbe', 'Spreekwoord', 'Refrán', 'Proverbio', 'Atasözü'],
    settings: ['Settings', 'Einstellungen', 'Paramètres', 'Instellingen', 'Ajustes', 'Impostazioni', 'Ayarlar'],
    sound: ['Sound', 'Ton', 'Son', 'Geluid', 'Sonido', 'Suono', 'Ses'],
    vibration: ['Vibration', 'Vibration', 'Vibration', 'Trillen', 'Vibración', 'Vibrazione', 'Titreşim'],
    read: ['Read aloud', 'Vorlesen', 'Lecture à voix haute', 'Voorlezen', 'Leer en voz alta', 'Lettura ad alta voce', 'Sesli okuma'],
    relax: ['Relax mode', 'Entspannt', 'Mode détente', 'Ontspannen', 'Modo relax', 'Modalità relax', 'Rahat mod'],
    contrast: ['High contrast', 'Hoher Kontrast', 'Contraste élevé', 'Hoog contrast', 'Alto contraste', 'Alto contrasto', 'Yüksek kontrast'],
    language: ['Language', 'Sprache', 'Langue', 'Taal', 'Idioma', 'Lingua', 'Dil'],
    textsize: ['Text size', 'Schriftgröße', 'Taille du texte', 'Tekstgrootte', 'Tamaño del texto', 'Dimensione testo', 'Yazı boyutu'],
    normal: ['Normal', 'Normal', 'Normal', 'Normaal', 'Normal', 'Normale', 'Normal'],
    large: ['Large', 'Groß', 'Grand', 'Groot', 'Grande', 'Grande', 'Büyük'],
    xlarge: ['Extra large', 'Sehr groß', 'Très grand', 'Extra groot', 'Muy grande', 'Molto grande', 'Çok büyük'],
    done: ['Done', 'Fertig', 'Terminé', 'Klaar', 'Hecho', 'Fatto', 'Tamam'],
    perfect: ['Perfect!', 'Perfekt!', 'Parfait !', 'Perfect!', '¡Perfecto!', 'Perfetto!', 'Mükemmel!'],
    great: ['Great!', 'Super!', 'Super !', 'Super!', '¡Genial!', 'Ottimo!', 'Harika!'],
    welldone: ['Well done!', 'Gut gemacht!', 'Bien joué !', 'Goed gedaan!', '¡Bien hecho!', 'Ben fatto!', 'Aferin!'],
    next: ['Next level', 'Nächstes Level', 'Niveau suivant', 'Volgend level', 'Siguiente nivel', 'Livello successivo', 'Sonraki bölüm'],
    tohome: ['Back to home', 'Zur Startseite', "Retour à l'accueil", 'Naar start', 'Volver al inicio', 'Torna alla home', 'Ana sayfaya dön'],
    travel: ['Travel Album', 'Reisealbum', 'Album de voyage', 'Reisalbum', 'Álbum de viaje', 'Album di viaggio', 'Seyahat Albümü'],
    postcards: ['{0} postcards', '{0} Postkarten', '{0} cartes postales', '{0} ansichtkaarten', '{0} postales', '{0} cartoline', '{0} kartpostal'],
    streak: ['Daily streak', 'Tagesserie', 'Série du jour', 'Dagenreeks', 'Racha diaria', 'Serie giornaliera', 'Günlük seri'],
    best: ['Best: {0} days', 'Rekord: {0} Tage', 'Record : {0} jours', 'Record: {0} dagen', 'Récord: {0} días', 'Record: {0} giorni', 'En yüksek: {0} gün'],
    days: ['{0} days', '{0} Tage', '{0} jours', '{0} dagen', '{0} días', '{0} giorni', '{0} gün'],
    free: ['FREE', 'GRATIS', 'GRATUIT', 'GRATIS', 'GRATIS', 'GRATIS', 'BEDAVA'],
    treasure: ['Hidden Treasure', 'Versteckter Schatz', 'Trésor caché', 'Verborgen schat', 'Tesoro escondido', 'Tesoro nascosto', 'Gizli Hazine'],
    treasureInfo: ['Find real words that are not on the list. Every {0} words fill the chest: +{1} coins and 1 bulb.',
      'Finde echte Wörter, die nicht auf der Liste stehen. Alle {0} Wörter ist die Truhe voll: +{1} Münzen und 1 Glühbirne.',
      'Trouvez de vrais mots absents de la liste. Tous les {0} mots, le coffre est plein : +{1} pièces et 1 ampoule.',
      'Vind echte woorden die niet op de lijst staan. Elke {0} woorden is de kist vol: +{1} munten en 1 lampje.',
      'Encuentra palabras reales que no están en la lista. Cada {0} palabras se llena el cofre: +{1} monedas y 1 bombilla.',
      'Trova parole vere che non sono nella lista. Ogni {0} parole il forziere è pieno: +{1} monete e 1 lampadina.',
      'Listede olmayan gerçek kelimeleri bul. Her {0} kelimede sandık dolar: +{1} altın ve 1 ampul.'],
    treasureFull: ['Treasure chest full! +{0} coins and 1 bulb', 'Schatztruhe voll! +{0} Münzen und 1 Glühbirne', 'Coffre au trésor plein ! +{0} pièces et 1 ampoule', 'Schatkist vol! +{0} munten en 1 lampje', '¡Cofre del tesoro lleno! +{0} monedas y 1 bombilla', 'Forziere pieno! +{0} monete e 1 lampadina', 'Hazine sandığı doldu! +{0} altın ve 1 ampul'],
    hidden: ['Hidden word: {0}', 'Verstecktes Wort: {0}', 'Mot caché : {0}', 'Verborgen woord: {0}', 'Palabra oculta: {0}', 'Parola nascosta: {0}', 'Gizli kelime: {0}'],
    proverbDay: ['Proverb of the Day', 'Sprichwort des Tages', 'Proverbe du jour', 'Spreekwoord van de dag', 'Refrán del día', 'Proverbio del giorno', 'Günün Atasözü'],
    proverbLocked: ['Every day a famous saying with missing words. Unlocks after level {0}.', 'Jeden Tag ein bekanntes Sprichwort mit fehlenden Wörtern. Ab Level {0}.', 'Chaque jour un proverbe célèbre avec des mots manquants. Débloqué après le niveau {0}.', 'Elke dag een bekend spreekwoord met ontbrekende woorden. Vrij na level {0}.', 'Cada día un refrán famoso con palabras que faltan. Se desbloquea tras el nivel {0}.', 'Ogni giorno un proverbio famoso con parole mancanti. Si sblocca dopo il livello {0}.', 'Her gün eksik kelimeli ünlü bir atasözü. {0}. bölümden sonra açılır.'],
    proverbInfo: ['Find the missing words of today’s proverb. Reward: {0} coins.', 'Finde die fehlenden Wörter des heutigen Sprichworts. Belohnung: {0} Münzen.', 'Trouvez les mots manquants du proverbe du jour. Récompense : {0} pièces.', 'Vind de ontbrekende woorden van het spreekwoord van vandaag. Beloning: {0} munten.', 'Encuentra las palabras que faltan en el refrán de hoy. Premio: {0} monedas.', 'Trova le parole mancanti del proverbio di oggi. Premio: {0} monete.', 'Bugünün atasözündeki eksik kelimeleri bul. Ödül: {0} altın.'],
    proverbDone: ['You solved today’s proverb. Come back tomorrow for a new one!', 'Du hast das heutige Sprichwort gelöst. Morgen gibt es ein neues!', 'Vous avez résolu le proverbe du jour. Revenez demain !', 'Je hebt het spreekwoord van vandaag opgelost. Kom morgen terug!', 'Has resuelto el refrán de hoy. ¡Vuelve mañana!', 'Hai risolto il proverbio di oggi. Torna domani!', 'Bugünün atasözünü çözdün. Yarın yenisi için tekrar gel!'],
    playLevel: ['Play level {0}', 'Level {0} spielen', 'Jouer le niveau {0}', 'Speel level {0}', 'Jugar nivel {0}', 'Gioca livello {0}', '{0}. bölümü oyna'],
    playBtn: ['Play', 'Spielen', 'Jouer', 'Spelen', 'Jugar', 'Gioca', 'Oyna'],
    nocoins: ['Not enough coins. Finish levels to earn more!', 'Nicht genug Münzen. Löse Level, um mehr zu verdienen!', 'Pas assez de pièces. Terminez des niveaux pour en gagner !', 'Niet genoeg munten. Speel levels om meer te verdienen!', 'No hay monedas suficientes. ¡Completa niveles para ganar más!', 'Monete insufficienti. Completa livelli per guadagnarne!', 'Yeterli altın yok. Bölüm bitirerek altın kazan!'],
    circled: ['Look for the circled letter!', 'Suche den markierten Buchstaben!', 'Cherchez la lettre entourée !', 'Zoek de omcirkelde letter!', '¡Busca la letra marcada!', 'Cerca la lettera cerchiata!', 'İşaretli harfi bul!'],
    secret: ['SECRET WORDS', 'GEHEIME WÖRTER', 'MOTS SECRETS', 'GEHEIME WOORDEN', 'PALABRAS SECRETAS', 'PAROLE SEGRETE', 'GİZLİ KELİMELER'],
    profile: ['Your profile', 'Dein Profil', 'Votre profil', 'Je profiel', 'Tu perfil', 'Il tuo profilo', 'Profilin'],
    yourname: ['Your name', 'Dein Name', 'Votre prénom', 'Je naam', 'Tu nombre', 'Il tuo nome', 'Adın'],
    save: ['Save', 'Speichern', 'Enregistrer', 'Opslaan', 'Guardar', 'Salva', 'Kaydet'],
    newPostcard: ['New postcard!', 'Neue Postkarte!', 'Nouvelle carte postale !', 'Nieuwe ansichtkaart!', '¡Nueva postal!', 'Nuova cartolina!', 'Yeni kartpostal!'],
    postcardGot: ['{0} is now in your Travel Album. +{1} coins', '{0} ist jetzt in deinem Reisealbum. +{1} Münzen', '{0} est maintenant dans votre album. +{1} pièces', '{0} staat nu in je reisalbum. +{1} munten', '{0} ya está en tu álbum. +{1} monedas', '{0} è ora nel tuo album. +{1} monete', '{0} artık Seyahat Albümünde. +{1} altın'],
    daily: ['Daily reward', 'Tägliche Belohnung', 'Récompense du jour', 'Dagelijkse beloning', 'Premio diario', 'Premio giornaliero', 'Günlük ödül'],
    dailyInfo: ['Come back every day — the gift grows!', 'Komm jeden Tag wieder — das Geschenk wird größer!', 'Revenez chaque jour, le cadeau grandit !', 'Kom elke dag terug — het cadeau groeit!', 'Vuelve cada día: ¡el regalo crece!', 'Torna ogni giorno: il regalo cresce!', 'Her gün gel, hediye büyüsün!'],
    claim: ['Collect', 'Abholen', 'Récupérer', 'Ophalen', 'Recoger', 'Ritira', 'Al'],
    claimed: ['Come back tomorrow!', 'Komm morgen wieder!', 'Revenez demain !', 'Kom morgen terug!', '¡Vuelve mañana!', 'Torna domani!', 'Yarın tekrar gel!'],
    day: ['Day {0}', 'Tag {0}', 'Jour {0}', 'Dag {0}', 'Día {0}', 'Giorno {0}', '{0}. gün'],
    coins: ['coins', 'Münzen', 'pièces', 'munten', 'monedas', 'monete', 'altın'],
    m: ['Good morning', 'Guten Morgen', 'Bonjour', 'Goedemorgen', 'Buenos días', 'Buongiorno', 'Günaydın'],
    a: ['Good afternoon', 'Guten Tag', 'Bon après-midi', 'Goedemiddag', 'Buenas tardes', 'Buon pomeriggio', 'İyi günler'],
    e: ['Good evening', 'Guten Abend', 'Bonsoir', 'Goedenavond', 'Buenas tardes', 'Buonasera', 'İyi akşamlar'],
    n: ['Good night', 'Gute Nacht', 'Bonne nuit', 'Goedenacht', 'Buenas noches', 'Buonanotte', 'İyi geceler'],
    tutorial: ['Drag your finger across the letters to mark a word. Words run across, down or diagonally.', 'Zieh den Finger über die Buchstaben, um ein Wort zu markieren. Wörter verlaufen waagerecht, senkrecht oder diagonal.', 'Glissez le doigt sur les lettres pour marquer un mot. Les mots sont horizontaux, verticaux ou en diagonale.', 'Sleep je vinger over de letters om een woord te markeren. Woorden lopen horizontaal, verticaal of diagonaal.', 'Desliza el dedo sobre las letras para marcar una palabra. Van en horizontal, vertical o diagonal.', 'Trascina il dito sulle lettere per segnare una parola. Le parole sono orizzontali, verticali o diagonali.', 'Kelimeyi işaretlemek için parmağını harflerin üzerinde kaydır. Kelimeler yatay, dikey veya çapraz olabilir.'],
    gotit: ['Got it', 'Verstanden', "J'ai compris", 'Begrepen', 'Entendido', 'Capito', 'Anladım'],
    bulb: ['Bulb', 'Glühbirne', 'Ampoule', 'Lampje', 'Bombilla', 'Lampadina', 'Ampul'],
    wand: ['Magic wand', 'Zauberstab', 'Baguette', 'Toverstaf', 'Varita', 'Bacchetta', 'Değnek'],
    chest: ['Treasure', 'Schatz', 'Trésor', 'Schat', 'Tesoro', 'Tesoro', 'Hazine'],
    back: ['Back', 'Zurück', 'Retour', 'Terug', 'Atrás', 'Indietro', 'Geri'],
    close: ['Close', 'Schließen', 'Fermer', 'Sluiten', 'Cerrar', 'Chiudi', 'Kapat'],
    getApp: ['The Android app is coming soon to Google Play.', 'Die Android-App kommt bald auf Google Play.', "L'application Android arrive bientôt sur Google Play.", 'De Android-app komt binnenkort naar Google Play.', 'La app de Android llegará pronto a Google Play.', "L'app Android arriverà presto su Google Play.", 'Android uygulaması yakında Google Play’de.'],
    saved: ['Progress is saved on this device.', 'Der Fortschritt wird auf diesem Gerät gespeichert.', 'La progression est enregistrée sur cet appareil.', 'Voortgang wordt op dit apparaat bewaard.', 'El progreso se guarda en este dispositivo.', 'I progressi sono salvati su questo dispositivo.', 'İlerleme bu cihazda saklanır.'],
    privacy: ['Privacy', 'Datenschutz', 'Confidentialité', 'Privacy', 'Privacidad', 'Privacy', 'Gizlilik'],
    gamePage: ['About the game', 'Über das Spiel', 'À propos du jeu', 'Over het spel', 'Sobre el juego', 'Il gioco', 'Oyun hakkında'],
    restart: ['Start again', 'Neu starten', 'Recommencer', 'Opnieuw', 'Reiniciar', 'Ricomincia', 'Yeniden başla'],
    welcome: ['Welcome', 'Willkommen', 'Bienvenue', 'Welkom', 'Bienvenido', 'Benvenuto', 'Hoş geldin']
  };

  // ---------------------------------------------------------------- storage (never throws)
  var KEY = 'wsxxl_web_v1';
  var S = null;
  function defaults() {
    return { v: 1, coins: 100, level: 1, stars: {}, bulbs: 0, wands: 0, treasure: 0, lang: -1, name: '', avatar: 2,
      sound: true, vib: true, read: true, relax: false, hc: false, size: 1,
      rLast: 0, rStreak: 0, pLast: 0, pStreak: 0, pBest: 0, provDone: 0, tut: false, solved: 0 };
  }
  function clampInt(v, lo, hi, d) { v = Number(v); if (!isFinite(v)) return d; v = Math.floor(v); return v < lo ? lo : v > hi ? hi : v; }
  function load() {
    var d = defaults(), raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { raw = null; }
    if (raw && typeof raw === 'object') {
      d.coins = clampInt(raw.coins, 0, 9999999, 100); d.level = clampInt(raw.level, 1, 9999, 1);
      d.bulbs = clampInt(raw.bulbs, 0, 9999, 0); d.wands = clampInt(raw.wands, 0, 9999, 0); d.treasure = clampInt(raw.treasure, 0, 99, 0);
      d.lang = clampInt(raw.lang, -1, 6, -1); d.avatar = clampInt(raw.avatar, 0, 11, 2); d.size = clampInt(raw.size, 0, 2, 1);
      d.name = cleanName(raw.name);
      ['sound', 'vib', 'read', 'relax', 'hc', 'tut'].forEach(function (k) { if (typeof raw[k] === 'boolean') d[k] = raw[k]; });
      ['rLast', 'rStreak', 'pLast', 'pStreak', 'pBest', 'provDone', 'solved'].forEach(function (k) { d[k] = clampInt(raw[k], 0, 999999, 0); });
      if (raw.stars && typeof raw.stars === 'object') Object.keys(raw.stars).slice(0, 10000).forEach(function (k) {
        var n = clampInt(k, 1, 9999, 0); if (n) d.stars[n] = clampInt(raw.stars[k], 0, 3, 0);
      });
    }
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: play without saving */ } }
  function cleanName(n) { return typeof n === 'string' ? n.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 16) : ''; }

  // ---------------------------------------------------------------- helpers
  var D = null; // game data
  var LI = 0;   // language index
  function t(k) { var r = TX[k]; var s = r ? (r[LI] || r[0]) : k; for (var i = 1; i < arguments.length; i++) s = s.split('{' + (i - 1) + '}').join(String(arguments[i])); return s; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function img(src, alt, cls) { var e = document.createElement('img'); e.src = src; e.alt = alt || ''; if (cls) e.className = cls; e.decoding = 'async'; return e; }
  var NS = 'http://www.w3.org/2000/svg';
  var ICONS = {
    gear: 'M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.4 7.4 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.4 7.4 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.4 7.4 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.4 7.4 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z',
    back: 'M15 5l-7 7 7 7',
    x: 'M6 6l12 12M18 6L6 18',
    home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    scroll: 'M7 3h10a2 2 0 0 1 2 2v12a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2v-2h11v2a1 1 0 0 0 2 0V5H9v9H7zm3 3h6v2h-6zm0 4h6v2h-6z',
    album: 'M3 5h18v14H3zM5 7v10h14V7zm2 2h4v3H7zm6 0h4v1h-4zm0 2h4v1h-4zm-6 3h10v1H7z',
    pen: 'M4 20h4l10-10-4-4L4 16zM14 6l4 4',
    lock: 'M7 11V8a5 5 0 0 1 10 0v3h1v10H6V11zm2 0h6V8a3 3 0 0 0-6 0z',
    check: 'M5 12l5 5 9-10',
    star: 'M12 2l3 6.6 7.2.8-5.4 4.9 1.5 7.1L12 17.8 5.7 21.4l1.5-7.1L1.8 9.4 9 8.6z'
  };
  function icon(name, opts) {
    var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS(NS, 'path'); p.setAttribute('d', ICONS[name]);
    var stroke = name === 'back' || name === 'x' || name === 'check' || name === 'pen';
    if (stroke) { p.setAttribute('fill', 'none'); p.setAttribute('stroke', (opts && opts.color) || 'currentColor'); p.setAttribute('stroke-width', '3'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round'); }
    else p.setAttribute('fill', (opts && opts.color) || 'currentColor');
    s.appendChild(p); return s;
  }
  function starSvg(on) {
    var s = icon('star', { color: '#ffc21a' });
    s.firstChild.setAttribute('stroke', '#e89a00'); s.firstChild.setAttribute('stroke-width', '1.2'); s.firstChild.setAttribute('stroke-linejoin', 'round');
    if (!on) s.setAttribute('class', 'off'); return s;
  }
  function todayIndex() { var n = new Date(); var a = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); return Math.floor((a - Date.UTC(2024, 0, 1)) / 86400000) + 1; }

  var toastTimer = 0;
  function toast(msg) { var e = document.getElementById('toast'); e.textContent = msg; e.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(function () { e.classList.remove('show'); }, 2600); }

  // ---------------------------------------------------------------- sound
  var AC = null;
  function audio() { if (!S.sound) return null; try { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
  function tone(freq, start, dur, type, vol) {
    var a = audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.value = freq;
    var t0 = a.currentTime + start; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol || 0.18, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(a.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  }
  var SFX = {
    tap: function () { tone(660, 0, 0.06, 'triangle', 0.06); },
    found: function () { tone(784, 0, 0.18, 'triangle'); tone(1175, 0.09, 0.28, 'triangle'); },
    bad: function () { tone(220, 0, 0.18, 'sine', 0.08); },
    coin: function () { tone(1319, 0, 0.1, 'square', 0.05); tone(1760, 0.07, 0.16, 'square', 0.05); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.35, 'triangle', 0.16); }); }
  };
  function vibrate(ms) { if (S.vib && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) { } } }
  function speak(word) {
    if (!S.read || !window.speechSynthesis) return;
    try { var u = new SpeechSynthesisUtterance(word.toLocaleLowerCase(SPEECH[LI])); u.lang = SPEECH[LI]; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { }
  }

  // ---------------------------------------------------------------- app shell
  var app = null, bgEl = null, current = '';
  function applySettings() {
    var r = document.documentElement;
    r.style.setProperty('--fs', ['1', '1.12', '1.25'][S.size]);
    r.style.setProperty('--cellfont', ['0.56', '0.64', '0.72'][S.size]);
    document.documentElement.lang = LANGS[LI];
  }
  function setBg(name) {
    var url = 'url("img/' + name + '.webp")';
    app.style.backgroundImage = url; bgEl.style.backgroundImage = url;
  }
  function clear() { stopTimer(); while (app.firstChild) app.removeChild(app.firstChild); }
  function coinPill() { var c = el('div', 'coins'); c.appendChild(img('img/coin.webp')); var n = el('span', null, String(S.coins)); n.id = 'coinNum'; c.appendChild(n); c.setAttribute('aria-label', S.coins + ' ' + t('coins')); return c; }
  function updateCoins() { var n = document.getElementById('coinNum'); if (n) { n.textContent = String(S.coins); n.parentNode.setAttribute('aria-label', S.coins + ' ' + t('coins')); } }
  function roundBtn(child, label, fn) { var b = el('button', 'rbtn'); b.type = 'button'; b.setAttribute('aria-label', label); b.appendChild(child); b.addEventListener('click', function () { SFX.tap(); fn(); }); return b; }

  function nav(active) {
    var n = el('nav', 'nav'); n.setAttribute('aria-label', 'Menu');
    [['proverb', 'scroll', showProverb], ['home', 'home', showHome], ['album', 'album', showAlbum]].forEach(function (it) {
      var b = el('button', it[0] === active ? 'on' : ''); b.type = 'button';
      b.appendChild(icon(it[1])); b.appendChild(el('span', null, t(it[0])));
      if (it[0] === 'proverb' && provUnlocked() && S.provDone !== todayIndex()) b.appendChild(el('i', 'dot'));
      if (it[0] === active) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', function () { SFX.tap(); it[2](); }); n.appendChild(b);
    });
    return n;
  }

  // ---------------------------------------------------------------- level data
  var RL = 10; // levels per city
  function provUnlocked() { return S.level > 10; }
  function routeOf(level) { return Math.floor((level - 1) / RL); }
  function cityName(route) { var n = D.cityNames[route % D.cityIds.length][LI]; var round = Math.floor(route / D.cityIds.length); return round > 0 ? n + ' ' + (round + 1) : n; }
  function cityId(route) { return D.cityIds[route % D.cityIds.length]; }
  function levelCfg(level) {
    var L = D.levels[LI], n = L.length;
    var base = L[(level - 1) % n];
    return { theme: base[0], size: base[1], dirs: base[2], decoy: base[3], mode: base[4], shape: base[5], par: base[6], diff: base[7], words: base[8].slice(), seed: level * 7919 + LI * 7 };
  }

  // ---------------------------------------------------------------- generator
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
  function ri(r, n) { return Math.floor(r() * n); }
  var DIRS = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  function makeMask(kind, n) {
    var m = [], mid = (n - 1) / 2, half = n / 2;
    for (var r = 0; r < n; r++) { m.push([]); for (var c = 0; c < n; c++) {
      var x = (c - mid) / half, y = (mid - r) / half, on;
      if (kind === 0) on = Math.abs(x) + Math.abs(y) <= 1.05;
      else if (kind === 2) on = x * x + y * y <= 1.05;
      else if (kind === 3) on = Math.abs(x) <= 0.45 || Math.abs(y) <= 0.45;
      else if (kind === 1) { var hx = x * 1.2, hy = y * 1.15 + 0.15, a = hx * hx + hy * hy - 1; on = a * a * a - hx * hx * hy * hy * hy <= 0; }
      else on = Math.abs(c - mid) <= (r + 0.5) * (mid + 0.5) / n;
      m[r].push(on);
    } }
    return m;
  }
  function generate(size, words, alphabet, dirCount, mask, decoy, seed) {
    var best = null;
    for (var tr = 0; tr < 60; tr++) {
      var b = genOnce(size, words, alphabet, dirCount, mask, decoy, seed + tr * 7919);
      if (!best || b.unplaced.length < best.unplaced.length) best = b;
      if (!b.unplaced.length) break;
    }
    return best;
  }
  function genOnce(size, words, alphabet, dirCount, mask, decoy, seed) {
    var R = rng(seed), L = [], A = [], r, c, i;
    for (r = 0; r < size; r++) { L.push([]); A.push([]); for (c = 0; c < size; c++) { L[r].push(''); A[r].push(!mask || mask[r][c]); } }
    var list = words.filter(function (w) { return w && w.length >= 2 && w.length <= size; }).sort(function (a, b) { return b.length - a.length; });
    var placed = [], unplaced = [];
    list.forEach(function (w) {
      var ch = Array.from(w), ok = false;
      for (var at = 0; at < 400 && !ok; at++) {
        var d = DIRS[ri(R, Math.max(2, Math.min(8, dirCount)))], row = ri(R, size), col = ri(R, size);
        var er = row + d[0] * (ch.length - 1), ec = col + d[1] * (ch.length - 1);
        if (er < 0 || er >= size || ec < 0 || ec >= size) continue;
        var fits = true;
        for (i = 0; i < ch.length; i++) { var rr = row + d[0] * i, cc = col + d[1] * i; if (!A[rr][cc] || (L[rr][cc] && L[rr][cc] !== ch[i])) { fits = false; break; } }
        if (!fits) continue;
        for (i = 0; i < ch.length; i++) L[row + d[0] * i][col + d[1] * i] = ch[i];
        placed.push({ word: w, r0: row, c0: col, r1: er, c1: ec, found: false, color: 0 }); ok = true;
      }
      if (!ok) unplaced.push(w);
    });
    var pool = []; placed.forEach(function (p) { pool = pool.concat(Array.from(p.word)); });
    var al = Array.from(alphabet);
    for (r = 0; r < size; r++) for (c = 0; c < size; c++) {
      if (!A[r][c] || L[r][c]) continue;
      L[r][c] = (decoy > 0 && pool.length && R() < decoy) ? pool[ri(R, pool.length)] : al[ri(R, al.length)];
    }
    return { size: size, L: L, A: A, words: placed, unplaced: unplaced };
  }

  // ---------------------------------------------------------------- HOME
  function greeting() { var h = new Date().getHours(); return h >= 5 && h < 12 ? t('m') : h < 18 && h >= 12 ? t('a') : h >= 18 && h < 22 ? t('e') : t('n'); }
  var AVATARS = ['av_bird', 'av_car', 'av_cat', 'av_dog', 'av_fish', 'av_flower', 'av_owl', 'av_plane', 'av_rabbit', 'av_sun', 'av_tea', 'av_yacht'];

  function updatePlayStreak() {
    var d = todayIndex();
    if (S.pLast === d) return;
    S.pStreak = S.pLast === d - 1 ? S.pStreak + 1 : 1; S.pLast = d; if (S.pStreak > S.pBest) S.pBest = S.pStreak;
  }
  function shownStreak() { var d = todayIndex(); return (S.pLast === d || S.pLast === d - 1) ? S.pStreak : 0; }

  function showHome() {
    current = 'home'; clear(); setBg('bg_ocean');
    var sc = el('section', 'screen'); sc.setAttribute('aria-label', t('home'));
    var top = el('div', 'top');
    top.appendChild(roundBtn(icon('gear', { color: '#38415f' }), t('settings'), showSettings));
    var gift = roundBtn(img('img/gift.webp'), t('daily'), showDaily); gift.querySelector('img').style.width = '38px';
    if (S.rLast !== todayIndex()) gift.appendChild(el('span', 'badge', '1'));
    top.appendChild(gift);
    top.appendChild(el('div', 'grow')); top.appendChild(coinPill()); sc.appendChild(top);

    var body = el('div', 'home-body');
    var card = el('div', 'card profile');
    var av = el('button', 'avatar'); av.type = 'button'; av.setAttribute('aria-label', t('profile')); av.appendChild(img('img/' + AVATARS[S.avatar] + '.webp'));
    av.addEventListener('click', showProfile); card.appendChild(av);
    var ed = el('button', 'avatar-edit'); ed.type = 'button'; ed.setAttribute('aria-label', t('profile')); ed.appendChild(icon('pen')); ed.addEventListener('click', showProfile); card.appendChild(ed);
    card.appendChild(el('div', 'hello', greeting() + (S.name ? ', ' + S.name : '') + '!'));
    var route = routeOf(S.level), inRoute = (S.level - 1) % RL;
    var city = el('div', 'city'); city.appendChild(el('h3', null, cityName(route)));
    var bar = el('div', 'bar'), tr = el('div', 'track'), fill = el('div', 'fill'); fill.style.width = (inRoute / RL * 100) + '%';
    tr.appendChild(fill); tr.appendChild(el('span', null, inRoute + '/' + RL)); bar.appendChild(tr); bar.appendChild(img('img/postcard.webp')); city.appendChild(bar); card.appendChild(city);
    var st = el('div', 'streak'); st.appendChild(img('img/flame.webp'));
    var sd = el('div'); sd.appendChild(el('b', null, t('streak') + ': ' + t('days', shownStreak()))); sd.appendChild(el('small', null, t('best', S.pBest))); st.appendChild(sd); card.appendChild(st);
    body.appendChild(card);
    var pb = el('button', 'btn home-play'); pb.type = 'button';
    var pl = el('span'); pl.appendChild(document.createTextNode(t('play', S.level))); pl.appendChild(el('small', null, D.themes[levelCfg(S.level).theme].names[LI])); pb.appendChild(pl);
    pb.addEventListener('click', function () { SFX.tap(); startLevel(S.level); }); body.appendChild(pb);
    sc.appendChild(body); sc.appendChild(nav('home')); app.appendChild(sc);
    if (!S.name && !S.tut) setTimeout(showProfile, 300);
  }

  // ---------------------------------------------------------------- modals
  function modal(build, opts) {
    var v = el('div', 'veil'); var m = el('div', 'modal'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    function close() { if (v.parentNode) v.parentNode.removeChild(v); document.removeEventListener('keydown', esc); if (opts && opts.onClose) opts.onClose(); }
    function esc(e) { if (e.key === 'Escape' && !(opts && opts.noClose)) close(); }
    if (!(opts && opts.noClose)) {
      var x = el('button', 'x'); x.type = 'button'; x.setAttribute('aria-label', t('close')); x.appendChild(icon('x')); x.addEventListener('click', function () { SFX.tap(); close(); }); m.appendChild(x);
      v.addEventListener('click', function (e) { if (e.target === v) close(); });
    }
    document.addEventListener('keydown', esc);
    build(m, close); v.appendChild(m); app.appendChild(v);
    var f = m.querySelector('.btn, input, select'); if (f && f.focus) setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) { } }, 50);
    return close;
  }
  function mbtn(text, cls, fn) { var b = el('button', 'btn' + (cls ? ' ' + cls : ''), text); b.type = 'button'; b.addEventListener('click', function () { SFX.tap(); fn(); }); return b; }

  function showProfile() {
    var sel = S.avatar;
    modal(function (m, close) {
      m.appendChild(el('h2', null, t('profile')));
      var g = el('div', 'avgrid');
      AVATARS.forEach(function (a, i) {
        var b = el('button', i === sel ? 'on' : ''); b.type = 'button'; b.setAttribute('aria-label', a.slice(3)); b.appendChild(img('img/' + a + '.webp'));
        b.addEventListener('click', function () { SFX.tap(); sel = i; Array.prototype.forEach.call(g.children, function (c, j) { c.className = j === i ? 'on' : ''; }); });
        g.appendChild(b);
      });
      m.appendChild(g);
      var lab = el('label', 'lbl', t('yourname')); lab.htmlFor = 'pname'; m.appendChild(lab);
      var inp = el('input'); inp.type = 'text'; inp.id = 'pname'; inp.maxLength = 16; inp.autocomplete = 'off'; inp.value = S.name; inp.setAttribute('enterkeyhint', 'done');
      m.appendChild(inp); m.appendChild(el('div')).style.height = '14px';
      var ok = mbtn(t('save'), '', function () { S.avatar = sel; S.name = cleanName(inp.value); save(); close(); });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') ok.click(); });
      m.appendChild(ok);
    }, { onClose: function () { if (!S.tut) { S.tut = true; save(); } if (current === 'home') showHome(); } });
  }

  function showSettings() {
    modal(function (m, close) {
      m.appendChild(el('h2', null, t('settings')));
      var g = el('div', 'setgrid');
      [['sound', 'sound'], ['vib', 'vibration'], ['read', 'read'], ['relax', 'relax'], ['hc', 'contrast']].forEach(function (it) {
        var b = el('button', 'tog' + (S[it[0]] ? ' on' : '')); b.type = 'button'; b.setAttribute('aria-pressed', String(!!S[it[0]]));
        var ck = el('span', 'ck'); ck.appendChild(icon('check')); b.appendChild(ck); b.appendChild(el('span', null, t(it[1])));
        b.addEventListener('click', function () { S[it[0]] = !S[it[0]]; b.classList.toggle('on', S[it[0]]); b.setAttribute('aria-pressed', String(S[it[0]])); save(); SFX.tap(); });
        g.appendChild(b);
      });
      var lw = el('div'); var ls = el('select'); ls.setAttribute('aria-label', t('language'));
      LANG_NAMES.forEach(function (n, i) { var o = el('option', null, n); o.value = String(i); if (i === LI) o.selected = true; ls.appendChild(o); });
      ls.addEventListener('change', function () { S.lang = clampInt(ls.value, 0, 6, 0); LI = S.lang; save(); applySettings(); close(); go(); });
      lw.appendChild(ls); g.appendChild(lw); m.appendChild(g);
      m.appendChild(el('div', 'lbl', t('textsize')));
      var sz = el('div', 'sizes');
      ['normal', 'large', 'xlarge'].forEach(function (k, i) {
        var b = el('button', i === S.size ? 'on' : ''); b.type = 'button'; b.appendChild(el('b', null, 'A')); b.appendChild(document.createTextNode(t(k)));
        b.addEventListener('click', function () { S.size = i; save(); applySettings(); Array.prototype.forEach.call(sz.children, function (c, j) { c.className = j === i ? 'on' : ''; }); if (current === 'play') { renderWords(); layoutBoard(); } SFX.tap(); });
        sz.appendChild(b);
      });
      m.appendChild(sz);
      m.appendChild(mbtn(t('done'), '', close));
      var links = el('p', 'small-links'); links.appendChild(document.createTextNode(t('saved') + ' '));
      var a1 = el('a', null, t('gamePage')); a1.href = '/games/word-search-xxl.html'; links.appendChild(a1); links.appendChild(document.createTextNode(' · '));
      var a2 = el('a', null, t('privacy')); a2.href = '/privacy/word-search-xxl.html'; links.appendChild(a2); m.appendChild(links);
    }, { onClose: function () { if (current === 'play') { applyHC(); } } });
  }

  var DAILY = [20, 30, 40, 50, 60, 80, 150];
  function rewardIndex() { var d = todayIndex(); if (S.rLast === d) return (S.rStreak - 1 + 7) % 7; if (S.rLast === d - 1) return S.rStreak % 7; return 0; }
  function showDaily() {
    modal(function (m, close) {
      m.appendChild(el('h2', null, t('daily'))); m.appendChild(el('p', null, t('dailyInfo')));
      var done = S.rLast === todayIndex(), idx = rewardIndex();
      var g = el('div', 'days');
      DAILY.forEach(function (amt, i) {
        var c = el('div', 'day' + (i < idx || (done && i === idx) ? ' done' : '') + (!done && i === idx ? ' today' : '') + (i === 6 ? ' big' : ''));
        c.appendChild(el('div', null, t('day', i + 1))); c.appendChild(img(i === 6 ? 'img/chest.webp' : 'img/coin.webp')); c.appendChild(el('div', null, '+' + amt)); g.appendChild(c);
      });
      m.appendChild(g);
      if (done) m.appendChild(mbtn(t('claimed'), 'ghost', close));
      else m.appendChild(mbtn(t('claim') + '  +' + DAILY[idx], 'orange', function () {
        S.rStreak = idx + 1; S.rLast = todayIndex(); S.coins += DAILY[idx]; save(); SFX.coin(); vibrate(30); close(); toast('+' + DAILY[idx] + ' ' + t('coins'));
      }));
    }, { onClose: function () { if (current === 'home') showHome(); } });
  }

  // ---------------------------------------------------------------- ALBUM
  function showAlbum() {
    current = 'album'; clear(); setBg('bg_cities');
    var sc = el('section', 'screen'); var top = el('div', 'top');
    top.appendChild(roundBtn(icon('back', { color: '#38415f' }), t('back'), showHome));
    var p = el('div', 'pill grow'); var done = Math.floor((S.level - 1) / RL);
    p.appendChild(el('b', null, t('travel'))); p.appendChild(el('small', null, t('postcards', Math.min(done, D.cityIds.length) + '/' + D.cityIds.length))); top.appendChild(p);
    top.appendChild(coinPill()); sc.appendChild(top);
    var body = el('div', 'album-body');
    D.cityIds.forEach(function (id, i) {
      var open = i < done, c = el('div', 'pc' + (open ? '' : ' locked'));
      var pic = el('div', 'pic'); var im = img('img/pc_' + id + '.webp', cityName(i)); im.loading = 'lazy'; pic.appendChild(im);
      if (!open) { var lk = el('span', 'lock'); lk.appendChild(icon('lock', { color: '#5b6585' })); pic.appendChild(lk); }
      c.appendChild(pic); c.appendChild(el('b', null, cityName(i))); c.appendChild(el('small', null, t('level', (i + 1) * RL)));
      if (open) { c.setAttribute('role', 'button'); c.tabIndex = 0; var fn = function () { showPostcard(i, false); }; c.addEventListener('click', fn); c.addEventListener('keydown', function (e) { if (e.key === 'Enter') fn(); }); }
      body.appendChild(c);
    });
    sc.appendChild(body); sc.appendChild(nav('album')); app.appendChild(sc);
  }
  function showPostcard(route, isNew, onClose) {
    modal(function (m, close) {
      m.appendChild(el('h2', null, isNew ? t('newPostcard') : cityName(route)));
      var pc = el('div', 'postcard-big'); pc.appendChild(img('img/pc_' + cityId(route) + '.webp', cityName(route))); m.appendChild(pc);
      if (isNew) m.appendChild(el('p', null, t('postcardGot', cityName(route), 100)));
      m.appendChild(mbtn(isNew ? t('next') : t('close'), '', close));
    }, { onClose: onClose });
  }

  // ---------------------------------------------------------------- PROVERB
  function proverbOfDay() { var list = D.proverbs[LI]; var d = todayIndex(); return list[((d % list.length) + list.length) % list.length]; }
  function showProverb() {
    if (current !== 'home' && current !== 'album' && current !== 'proverb') showHome();
    modal(function (m, close) {
      var ic = img('img/q_proverb.webp', '', 'proverb-icon'); m.appendChild(ic);
      m.appendChild(el('h2', null, t('proverbDay')));
      if (!provUnlocked()) { m.appendChild(el('p', null, t('proverbLocked', 10))); m.appendChild(mbtn(t('playLevel', S.level), '', function () { close(); startLevel(S.level); })); return; }
      if (S.provDone === todayIndex()) { m.appendChild(el('p', null, t('proverbDone'))); m.appendChild(mbtn(t('close'), 'ghost', close)); return; }
      m.appendChild(el('p', null, t('proverbInfo', 50)));
      m.appendChild(mbtn(t('playBtn'), '', function () { close(); startProverb(); }));
    });
  }

  // ---------------------------------------------------------------- PLAY
  var G = null; // current game state
  var COLORS = ['#ff6b6b', '#4dabf7', '#51cf66', '#fcc419', '#cc5de8', '#ff922b', '#20c997', '#f06595', '#5c7cfa', '#94d82d'];
  var dict = null, dictLang = -1;
  function treasureDict() {
    if (dictLang === LI && dict) return dict;
    dict = new Set(); D.themes.forEach(function (th) { th.words[LI].forEach(function (w) { if (w.length >= 3) dict.add(w); }); }); dictLang = LI; return dict;
  }

  function startLevel(level) {
    var cfg = levelCfg(level);
    var mask = cfg.mode === 1 ? makeMask(cfg.shape, cfg.size) : null;
    var board = generate(cfg.size, cfg.words, ALPHA[LI], cfg.dirs, mask, cfg.decoy, cfg.seed);
    board.words.forEach(function (w, i) { w.color = i % COLORS.length; });
    G = { kind: 'level', level: level, cfg: cfg, board: board, elapsed: 0, free: 2, hints: [], treasureFound: {}, sel: null };
    showPlay();
  }
  function startProverb() {
    var s = proverbOfDay(), words = [], re = /\[([^\]]+)\]/g, mm, longest = 3;
    while ((mm = re.exec(s))) { words.push(mm[1]); longest = Math.max(longest, Array.from(mm[1]).length); }
    var size = Math.min(10, Math.max(7, longest + 1));
    var day = todayIndex();
    var board = generate(size, words, ALPHA[LI], 4, null, 0.25, day * 131 + LI * 7 + 5);
    board.words.forEach(function (w, i) { w.color = i % COLORS.length; });
    G = { kind: 'proverb', sentence: s, cfg: { theme: day % D.themes.length, mode: 0, par: words.length * 25 + 10, diff: 1 }, board: board, elapsed: 0, free: 2, hints: [], treasureFound: {}, sel: null };
    showPlay();
  }

  var timerId = 0;
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = 0; } }
  function startTimer() {
    stopTimer();
    timerId = setInterval(function () {
      if (document.hidden || !G || G.over || app.querySelector('.veil')) return;
      G.elapsed++; var tm = document.getElementById('tm'); if (tm && !S.relax) tm.textContent = fmtTime(G.elapsed);
    }, 1000);
  }
  function fmtTime(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }

  function showPlay() {
    current = 'play'; clear();
    var th = D.themes[G.cfg.theme]; setBg(th.bg);
    var sc = el('section', 'screen'); var top = el('div', 'top');
    top.appendChild(roundBtn(icon('back', { color: '#38415f' }), t('back'), function () { G = null; showHome(); }));
    var p = el('div', 'pill grow');
    if (G.kind === 'proverb') { p.appendChild(el('b', null, t('proverbDay'))); }
    else { p.appendChild(el('b', null, t('level', G.level))); var sm = el('small'); sm.appendChild(document.createTextNode(cityName(routeOf(G.level)) + ' ')); var tm = el('span', 'timer', S.relax ? '' : '· ' + fmtTime(G.elapsed)); tm.id = 'tm'; sm.appendChild(tm); p.appendChild(sm); }
    top.appendChild(p); top.appendChild(coinPill()); sc.appendChild(top);

    var body = el('div', 'play-body');
    var wl = el('div', 'words'); wl.id = 'wl';
    var head = el('div', 'words-head'); head.style.background = th.color;
    var title = G.kind === 'proverb' ? t('proverb') : (G.cfg.mode === 2 ? t('secret') : th.names[LI]);
    head.appendChild(el('span', null, title.toLocaleUpperCase(SPEECH[LI]))); var cnt = el('span'); cnt.id = 'cnt'; head.appendChild(cnt); wl.appendChild(head);
    if (G.kind === 'proverb') { var sn = el('div', 'sentence'); sn.id = 'list'; wl.appendChild(sn); }
    else { var list = el('div', 'words-list'); list.id = 'list'; wl.appendChild(list); }
    body.appendChild(wl);
    var bw = el('div', 'board-wrap'); var bd = el('div', 'board'); bd.id = 'board'; bw.appendChild(bd); body.appendChild(bw);
    sc.appendChild(body);

    var tools = el('div', 'tools');
    tools.appendChild(tool('img/chest.webp', t('chest'), S.treasure + '/10', 'brown', 'tChest', showTreasureInfo));
    tools.appendChild(tool('img/bulb.webp', t('bulb'), '', '', 'tBulb', useBulb));
    tools.appendChild(tool('img/wand.webp', t('wand'), '', 'purple', 'tWand', useWand));
    sc.appendChild(tools);
    app.appendChild(sc);
    renderWords(); buildBoard(); updateTools(); applyHC(); startTimer();
    if (G.kind === 'level' && G.level === 1 && !S.stars[1]) {
      modal(function (m, close) { m.appendChild(el('h2', null, t('welcome') + (S.name ? ', ' + S.name : '') + '!')); m.appendChild(el('p', null, t('tutorial'))); m.appendChild(mbtn(t('gotit'), '', close)); },
        { onClose: function () { S.tut = true; save(); } });
    }
  }
  function tool(src, label, tag, tagCls, id, fn) {
    var w = el('div', 'tool'); var b = roundBtn(img(src), label, fn); w.appendChild(b);
    var tg = el('span', 'tag' + (tagCls ? ' ' + tagCls : ''), tag); tg.id = id; w.appendChild(tg); w.appendChild(el('small', null, label)); return w;
  }
  function updateTools() {
    var b = document.getElementById('tBulb'), w = document.getElementById('tWand'), c = document.getElementById('tChest');
    if (b) { if (G.free > 0) { b.textContent = t('free'); b.className = 'tag'; } else if (S.bulbs > 0) { b.textContent = 'x' + S.bulbs; b.className = 'tag'; } else { b.textContent = '25'; b.className = 'tag gold'; } }
    if (w) { if (S.wands > 0) w.textContent = 'x' + S.wands; else w.textContent = '150'; }
    if (c) c.textContent = S.treasure + '/10';
  }
  function label(w) {
    if (G.cfg.mode !== 2 || w.found) return w.word;
    var ch = Array.from(w.word); return ch[0] + ch.slice(1).map(function () { return ' _'; }).join('');
  }
  function renderWords() {
    var list = document.getElementById('list'); if (!list) return; while (list.firstChild) list.removeChild(list.firstChild);
    var words = G.board.words, found = 0;
    words.forEach(function (w) { if (w.found) found++; });
    document.getElementById('cnt').textContent = found + '/' + words.length;
    if (G.kind === 'proverb') {
      var parts = G.sentence.split(/(\[[^\]]+\])/);
      parts.forEach(function (part) {
        var m = /^\[([^\]]+)\]$/.exec(part);
        if (!m) { list.appendChild(document.createTextNode(part)); return; }
        var w = null; words.forEach(function (x) { if (x.word === m[1]) w = x; });
        var g = el('span', 'gap' + (w && w.found ? ' ok' : ''), m[1]); if (w && w.found) g.style.color = COLORS[w.color]; list.appendChild(g);
      });
      return;
    }
    var maxLen = 0; words.forEach(function (w) { maxLen = Math.max(maxLen, Array.from(label(w)).length); });
    var fsz = 19 * [1, 1.12, 1.25][S.size], need = maxLen * fsz * 0.7 + 8, avail = (list.clientWidth || 360) - 20;
    list.style.gridTemplateColumns = 'repeat(' + (need * 3 <= avail ? 3 : need * 2 <= avail ? 2 : 1) + ',minmax(0,1fr))';
    words.slice().sort(function (a, b) { return a.word.length - b.word.length; }).forEach(function (w) {
      var s = el('span', w.found ? 'found' : '', label(w)); if (w.found) s.style.color = COLORS[w.color]; list.appendChild(s);
    });
  }

  var cellPx = 40;
  function buildBoard() {
    var bd = document.getElementById('board'); var n = G.board.size;
    while (bd.firstChild) bd.removeChild(bd.firstChild);
    var svg = document.createElementNS(NS, 'svg'); svg.id = 'hl'; bd.appendChild(svg);
    var grid = el('div', 'grid'); grid.id = 'grid';
    grid.style.gridTemplateColumns = 'repeat(' + n + ',1fr)'; grid.style.gridTemplateRows = 'repeat(' + n + ',1fr)';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) {
      var ce = el('div', 'cell' + (G.board.A[r][c] ? '' : ' off'), G.board.L[r][c]); ce.id = 'c' + r + '_' + c; grid.appendChild(ce);
    }
    bd.appendChild(grid);
    bd.setAttribute('role', 'application'); bd.setAttribute('aria-label', 'Word grid');
    bd.addEventListener('pointerdown', onDown); bd.addEventListener('pointermove', onMove);
    bd.addEventListener('pointerup', onUp); bd.addEventListener('pointercancel', onCancel); bd.addEventListener('lostpointercapture', onUp);
    layoutBoard();
  }
  function layoutBoard() {
    var bd = document.getElementById('board'); if (!bd || !G) return;
    var wrap = bd.parentNode; var n = G.board.size;
    var W = wrap.clientWidth, H = wrap.clientHeight; var side = Math.max(160, Math.min(W, H, 620));
    var pad = Math.round(side * 0.035);
    cellPx = (side - pad * 2) / n;
    bd.style.width = side + 'px'; bd.style.height = side + 'px';
    var grid = document.getElementById('grid'); grid.style.left = pad + 'px'; grid.style.top = pad + 'px'; grid.style.width = (side - pad * 2) + 'px'; grid.style.height = (side - pad * 2) + 'px';
    bd.style.setProperty('--cell', cellPx + 'px');
    var svg = document.getElementById('hl'); svg.setAttribute('viewBox', '0 0 ' + side + ' ' + side); G.pad = pad;
    drawHighlights();
    G.hints.forEach(function (w) { markHint(w, false); });
  }
  function center(r, c) { return [G.pad + (c + 0.5) * cellPx, G.pad + (r + 0.5) * cellPx]; }
  function line(svg, r0, c0, r1, c1, color, op) {
    var a = center(r0, c0), b = center(r1, c1), l = document.createElementNS(NS, 'line');
    l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]);
    l.setAttribute('stroke', color); l.setAttribute('stroke-width', cellPx * 0.78); l.setAttribute('stroke-opacity', op); svg.appendChild(l); return l;
  }
  function drawHighlights() {
    var svg = document.getElementById('hl'); if (!svg) return; while (svg.firstChild) svg.removeChild(svg.firstChild);
    G.board.words.forEach(function (w) { if (w.found) line(svg, w.r0, w.c0, w.r1, w.c1, COLORS[w.color], S.hc ? 0.75 : 0.5); });
    Object.keys(G.treasureFound).forEach(function (k) { var p = G.treasureFound[k]; line(svg, p[0], p[1], p[2], p[3], '#c08a2e', 0.28); });
    if (G.sel && G.sel.end) G.sel.line = line(svg, G.sel.r0, G.sel.c0, G.sel.end[0], G.sel.end[1], '#2f5bea', 0.38);
  }
  function applyHC() { var bd = document.getElementById('board'); if (bd) { bd.classList.toggle('hc', S.hc); drawHighlights(); } var tm = document.getElementById('tm'); if (tm) tm.textContent = S.relax ? '' : '· ' + fmtTime(G.elapsed); }

  function cellAt(e) {
    var bd = document.getElementById('board'), rc = bd.getBoundingClientRect();
    var x = e.clientX - rc.left - G.pad, y = e.clientY - rc.top - G.pad;
    return [Math.floor(y / cellPx), Math.floor(x / cellPx), y / cellPx - 0.5, x / cellPx - 0.5];
  }
  function inside(r, c) { var n = G.board.size; return r >= 0 && c >= 0 && r < n && c < n && G.board.A[r][c]; }
  function onDown(e) {
    if (!G || G.over) return; var p = cellAt(e); if (!inside(p[0], p[1])) return;
    e.preventDefault(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { }
    G.sel = { r0: p[0], c0: p[1], end: [p[0], p[1]], id: e.pointerId }; audio(); drawHighlights();
  }
  function onMove(e) {
    if (!G || !G.sel || G.sel.id !== e.pointerId) return; e.preventDefault();
    var p = cellAt(e), dy = p[2] - G.sel.r0, dx = p[3] - G.sel.c0;
    var dist = Math.sqrt(dx * dx + dy * dy); var end = [G.sel.r0, G.sel.c0];
    if (dist >= 0.5) {
      var oct = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)); var ang = oct * Math.PI / 4;
      var sr = Math.round(Math.sin(ang)), sc = Math.round(Math.cos(ang));
      var len = Math.round(Math.abs(sr) && Math.abs(sc) ? (Math.abs(dx) + Math.abs(dy)) / 2 : (sr ? Math.abs(dy) : Math.abs(dx)));
      while (len > 0 && !inside(G.sel.r0 + sr * len, G.sel.c0 + sc * len)) len--;
      // stop at a gap in shaped boards
      for (var i = 1; i <= len; i++) if (!inside(G.sel.r0 + sr * i, G.sel.c0 + sc * i)) { len = i - 1; break; }
      end = [G.sel.r0 + sr * len, G.sel.c0 + sc * len];
    }
    if (end[0] !== G.sel.end[0] || end[1] !== G.sel.end[1]) { G.sel.end = end; drawHighlights(); }
  }
  function onCancel() { if (G) { G.sel = null; drawHighlights(); } }
  function onUp(e) {
    if (!G || !G.sel || (e.pointerId != null && G.sel.id !== e.pointerId)) return;
    var s = G.sel; G.sel = null;
    var r0 = s.r0, c0 = s.c0, r1 = s.end[0], c1 = s.end[1];
    if (r0 === r1 && c0 === c1) { drawHighlights(); return; }
    var hit = null;
    G.board.words.forEach(function (w) {
      if (w.found || hit) return;
      if ((w.r0 === r0 && w.c0 === c0 && w.r1 === r1 && w.c1 === c1) || (w.r0 === r1 && w.c0 === c1 && w.r1 === r0 && w.c1 === c0)) hit = w;
    });
    if (hit) { foundWord(hit); return; }
    // same letters as a list word in another place (duplicate letters) also counts
    var str = readLine(r0, c0, r1, c1), rev = Array.from(str).reverse().join('');
    G.board.words.forEach(function (w) { if (!w.found && !hit && (w.word === str || w.word === rev)) hit = w; });
    if (hit) { hit.r0 = r0; hit.c0 = c0; hit.r1 = r1; hit.c1 = c1; foundWord(hit); return; }
    var dct = treasureDict();
    var word = dct.has(str) ? str : dct.has(rev) ? rev : null;
    if (word && !G.treasureFound[word]) {
      G.treasureFound[word] = [r0, c0, r1, c1]; S.treasure++;
      if (S.treasure >= 10) { S.treasure -= 10; S.coins += 25; S.bulbs += 1; toast(t('treasureFull', 25)); SFX.coin(); }
      else { toast(t('hidden', word) + '  ' + S.treasure + '/10'); SFX.found(); }
      save(); updateTools(); updateCoins(); vibrate(25); drawHighlights(); return;
    }
    SFX.bad(); drawHighlights();
  }
  function readLine(r0, c0, r1, c1) {
    var dr = Math.sign(r1 - r0), dc = Math.sign(c1 - c0), n = Math.max(Math.abs(r1 - r0), Math.abs(c1 - c0)), s = '';
    for (var i = 0; i <= n; i++) s += G.board.L[r0 + dr * i][c0 + dc * i]; return s;
  }
  function foundWord(w) {
    w.found = true; SFX.found(); vibrate(35); speak(w.word);
    var dr = Math.sign(w.r1 - w.r0), dc = Math.sign(w.c1 - w.c0), n = Math.max(Math.abs(w.r1 - w.r0), Math.abs(w.c1 - w.c0));
    for (var i = 0; i <= n; i++) { var ce = document.getElementById('c' + (w.r0 + dr * i) + '_' + (w.c0 + dc * i)); if (ce) { ce.classList.remove('flash'); void ce.offsetWidth; ce.classList.add('flash'); } }
    G.hints = G.hints.filter(function (h) { if (h === w) { markHint(h, false, true); return false; } return true; });
    drawHighlights(); renderWords();
    if (G.board.words.every(function (x) { return x.found; })) { G.over = true; setTimeout(complete, 650); }
  }
  function openUnhinted() { return G.board.words.filter(function (w) { return !w.found && G.hints.indexOf(w) < 0; }); }
  function markHint(w, anim, remove) { var ce = document.getElementById('c' + w.r0 + '_' + w.c0); if (ce) ce.classList.toggle('hint', !remove); void anim; }
  function useBulb() {
    if (!G || G.over) return; var open = openUnhinted();
    if (!open.length) { toast(t('circled')); return; }
    if (G.free > 0) G.free--; else if (S.bulbs > 0) S.bulbs--; else if (S.coins >= 25) S.coins -= 25; else { toast(t('nocoins')); SFX.bad(); return; }
    var w = open[Math.floor(Math.random() * open.length)]; G.hints.push(w); markHint(w, true); save(); updateTools(); updateCoins();
  }
  function useWand() {
    if (!G || G.over) return; var open = openUnhinted();
    if (!open.length) { toast(t('circled')); return; }
    if (S.wands > 0) S.wands--; else if (S.coins >= 150) S.coins -= 150; else { toast(t('nocoins')); SFX.bad(); return; }
    for (var i = 0; i < 3 && open.length; i++) { var k = Math.floor(Math.random() * open.length); var w = open.splice(k, 1)[0]; G.hints.push(w); markHint(w, true); }
    SFX.found(); save(); updateTools(); updateCoins();
  }
  function showTreasureInfo() {
    modal(function (m, close) {
      m.appendChild(img('img/chest.webp', '', 'proverb-icon')); m.appendChild(el('h2', null, t('treasure')));
      m.appendChild(el('p', null, t('treasureInfo', 10, 25))); m.appendChild(el('div', 'reward', S.treasure + ' / 10'));
      m.appendChild(mbtn(t('close'), 'ghost', close));
    });
  }

  function complete() {
    stopTimer();
    var par = Math.max(20, G.cfg.par), el2 = G.elapsed;
    var stars = el2 <= par ? 3 : el2 <= par * 2 ? 2 : 1; if (S.relax) stars = 3;
    var reward, routeDone = -1;
    if (G.kind === 'proverb') { reward = 50; S.provDone = todayIndex(); }
    else {
      reward = 10 + G.cfg.diff * 5 + stars * 5;
      if (!S.stars[G.level] || S.stars[G.level] < stars) S.stars[G.level] = stars;
      if (G.level === S.level) { S.level = Math.min(9999, S.level + 1); if (G.level % RL === 0) { routeDone = routeOf(G.level); S.coins += 100; } }
    }
    S.coins += reward; S.solved++; updatePlayStreak(); save(); SFX.win(); vibrate([30, 60, 30]);
    var level = G.level;
    modal(function (m, close) {
      m.appendChild(el('div', 'ribbon', G.kind === 'proverb' ? t('proverb').toLocaleUpperCase(SPEECH[LI]) : t('level', level).toLocaleUpperCase(SPEECH[LI])));
      m.appendChild(el('h2', null, stars === 3 ? t('perfect') : stars === 2 ? t('great') : t('welldone')));
      var st = el('div', 'stars'); for (var i = 0; i < 3; i++) st.appendChild(starSvg(i < stars)); m.appendChild(st);
      if (G.kind === 'proverb') { var sn = el('p'); sn.textContent = G.sentence.replace(/[\[\]]/g, ''); m.appendChild(sn); }
      else if (routeDone < 0) {
        var rt = routeOf(S.level), inR = (S.level - 1) % RL; var city = el('div', 'city'); city.style.marginBottom = '14px';
        city.appendChild(el('h3', null, cityName(rt))); var bar = el('div', 'bar'), tr = el('div', 'track'), fill = el('div', 'fill'); fill.style.width = (inR / RL * 100) + '%';
        tr.appendChild(fill); tr.appendChild(el('span', null, inR + '/' + RL)); bar.appendChild(tr); bar.appendChild(img('img/postcard.webp')); city.appendChild(bar); m.appendChild(city);
      }
      var rw = el('div', 'reward'); rw.appendChild(img('img/coin.webp')); rw.appendChild(document.createTextNode('+' + reward)); m.appendChild(rw);
      var bs = el('div', 'mbtns');
      if (G.kind === 'proverb') bs.appendChild(mbtn(t('tohome'), '', function () { close(); }));
      else bs.appendChild(mbtn(t('next'), '', function () { close(); }));
      m.appendChild(bs);
    }, { noClose: true, onClose: function () {
      if (G && G.kind === 'proverb') { G = null; showHome(); return; }
      var next = function () { startLevel(S.level); };
      if (routeDone >= 0) showPostcard(routeDone, true, next); else next();
    } });
    updateCoins();
  }

  // ---------------------------------------------------------------- boot
  function detectLang() {
    var list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (var i = 0; i < list.length; i++) { var code = String(list[i]).slice(0, 2).toLowerCase(); var k = LANGS.indexOf(code); if (k >= 0) return k; }
    return 0;
  }
  function go() { if (current === 'album') showAlbum(); else showHome(); }
  function validData(d) {
    return d && Array.isArray(d.themes) && d.themes.length === 8 && Array.isArray(d.levels) && d.levels.length === 7 && Array.isArray(d.cityIds) && Array.isArray(d.proverbs);
  }
  function boot() {
    app = document.getElementById('app'); bgEl = document.getElementById('bg');
    S = load();
    var q = /[?&]lang=([a-z]{2})/.exec(location.search); var ql = q ? LANGS.indexOf(q[1]) : -1;
    LI = ql >= 0 ? ql : (S.lang >= 0 ? S.lang : detectLang());
    applySettings();
    fetch('data.json?v=1', { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('data'); return r.json(); }).then(function (d) {
      if (!validData(d)) throw new Error('data');
      D = d; showHome();
    }).catch(function () {
      var l = document.getElementById('loading'); if (l) { var p = l.querySelector('p'); p.textContent = 'Could not load the game. Please refresh the page.'; }
    });
    var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (current === 'play') layoutBoard(); }, 120); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && window.speechSynthesis) try { speechSynthesis.cancel(); } catch (e) { } });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
