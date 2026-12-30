/* Bhasha Bondhu — app: state, SRS, router, views, exercises, achievements. */
(function () {
  'use strict';

  /* =====================================================================
   * 1. STATE
   * ===================================================================== */
  var STORAGE_KEY = 'bhasha-bondhu-v1';
  var DEFAULTS = {
    xp: 0,
    streak: 0,
    lastActive: '',
    lessons: {},            // unitId: {completed: bool, best: pct}
    srs: {},                // "unitId:wordIndex": {due, interval, streak}
    family: [],             // [{id, relationId, name}]
    activity: {},           // "YYYY-MM-DD": xpThatDay
    achievements: [],       // ids
    visited: { script: false, roots: false },
    counters: {
      practices: 0, reviews: 0, episodes: 0, typedCorrect: 0, pairsCorrect: 0,
      conjunctsCorrect: 0, conjViews: 0, familyQuizCorrect: 0, cueCards: 0
    },
    practicedUnits: {},     // unitId: number of finished sessions
    pup: { bestRun: 0, early: false, late: false, cameBack: false, hours: {}, met: {}, taps: 0 },  // hours: "20": [dateKeys]
    tour: { done: false },
    settings: { script: false, voice: '', rate: 0.75 },  // script: show Bengali letters in lessons
    unlocked: {},           // unitId: highest level opened early by passing a level check
    talks: {},              // unitId: true once its conversation is finished
    scriptSteps: {}         // Script School step index: true
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function isPlainObject(o) { return o && typeof o === 'object' && !Array.isArray(o); }
  // Merge saved over defaults so old saves never break.
  function mergeDefaults(defs, saved) {
    var out = clone(defs);
    if (!isPlainObject(saved)) return out;
    Object.keys(saved).forEach(function (k) {
      if (isPlainObject(defs[k]) && isPlainObject(saved[k]) && Object.keys(defs[k]).length) {
        out[k] = mergeDefaults(defs[k], saved[k]);
      } else if (saved[k] !== undefined && saved[k] !== null) {
        out[k] = saved[k];
      }
    });
    return out;
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return mergeDefaults(DEFAULTS, raw ? JSON.parse(raw) : {});
    } catch (e) {
      return clone(DEFAULTS);
    }
  }
  var state = load();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
    updateBadges();
    checkAchievements();
  }

  /* =====================================================================
   * 2. HELPERS
   * ===================================================================== */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function dateKey(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function dayNumber() { var d = new Date(); return Math.floor(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime() / 86400000); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }

  /* =====================================================================
   * 3. ROUTER
   * ===================================================================== */
  var views = {};
  var NAV_PARENT = { voice: 'home', unit: 'lessons', practice: 'lessons', article: 'grammar', culturearticle: 'culture' };
  var FOCUS_VIEWS = ['practice'];   // phone: hide the tab bar so the exercise has the whole screen

  /* Phone "More" sheet */
  function openSheet() {
    var s = $('#more-sheet'), bd = $('#sheet-backdrop');
    if (!s) return;
    s.hidden = bd.hidden = false;
    requestAnimationFrame(function () { s.classList.add('open'); bd.classList.add('open'); });
    var first = $('[data-more]', s); if (first) first.focus();
  }
  function closeSheet() {
    var s = $('#more-sheet'), bd = $('#sheet-backdrop');
    if (!s || s.hidden) return;
    s.classList.remove('open'); bd.classList.remove('open');
    s.hidden = bd.hidden = true;
  }
  var current = { view: null, arg: null };
  var app = document.getElementById('app');

  function go(viewName, optionalArg) {
    if (!views[viewName]) viewName = 'home';
    var hash = '#/' + viewName + (optionalArg != null && optionalArg !== '' ? '/' + encodeURIComponent(optionalArg) : '');
    current = { view: viewName, arg: optionalArg == null ? null : String(optionalArg) };
    if (location.hash !== hash) {
      try { history.pushState(null, '', hash); } catch (e) { /* file:// in some browsers */ }
    }
    render();
  }
  function render() {
    var navName = NAV_PARENT[current.view] || current.view;
    $all('#nav button').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === navName); });
    var tabName = ['home', 'lessons', 'review', 'lab'].indexOf(navName) >= 0 ? navName : 'more';
    $all('#tabbar [data-tab]').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-tab') === tabName); });
    document.body.classList.toggle('focus-mode', FOCUS_VIEWS.indexOf(current.view) >= 0 || (current.view === 'script' && current.arg != null));
    closeSheet();
    stopSpeech();
    if (recorder && recorder.state === 'recording') recorder.stop();
    app.innerHTML = '';
    window.scrollTo(0, 0);
    // A fresh container per render so listeners never accumulate across views.
    var root = document.createElement('div');
    root.className = 'view view-' + current.view;
    app.appendChild(root);
    try {
      views[current.view](root, current.arg);
    } catch (e) {
      console.error(e);
      app.innerHTML = '<div class="card"><h2>Something went sideways</h2><p>Hank has been notified and is ringing the bell about it.</p></div>';
    }
  }
  function routeFromHash() {
    var m = /^#\/([a-z]+)(?:\/(.+))?$/.exec(location.hash || '');
    var view = m && views[m[1]] ? m[1] : 'home';
    var arg = m && m[2] ? decodeURIComponent(m[2]) : null;
    current = { view: view, arg: arg };
    render();
  }
  window.addEventListener('popstate', routeFromHash);
  window.addEventListener('hashchange', function () {
    var m = /^#\/([a-z]+)(?:\/(.+))?$/.exec(location.hash || '');
    var arg = m && m[2] ? decodeURIComponent(m[2]) : null;
    if (!m || m[1] !== current.view || arg !== current.arg) routeFromHash();
  });

  /* =====================================================================
   * 4. BADGES, XP, STREAK, ACTIVITY
   * ===================================================================== */
  function updateBadges() {
    var s = $('#badge-streak'), x = $('#badge-xp');
    var st = '🐾 ' + state.streak, xt = '✨ ' + state.xp + ' XP';
    if (s.textContent !== st) { s.textContent = st; bump(s); }
    if (x.textContent !== xt) { x.textContent = xt; bump(x); }
    s.title = 'Daily walks: ' + plural(state.streak, 'day') + ' in a row';
    var td = $('#tab-due');
    if (td) { var n = dueKeys().length; td.hidden = !n; td.textContent = n > 99 ? '99+' : n; }
  }
  function buzz(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* unsupported */ } }
  function bump(node) { node.classList.remove('bump'); void node.offsetWidth; node.classList.add('bump'); }

  // First activity of a day: streak+1 if yesterday was active, else 1.
  function touchStreak() {
    var today = dateKey();
    if (state.lastActive === today) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    state.streak = state.lastActive === dateKey(y) ? state.streak + 1 : 1;
    state.lastActive = today;
  }
  function addXP(n) {
    n = Math.max(0, Math.round(n));
    state.xp += n;
    var k = dateKey();
    state.activity[k] = (state.activity[k] || 0) + n;
    touchStreak();
  }

  /* =====================================================================
   * 5. SPEECH
   * ===================================================================== */
  /* What gets said, best source first: a clip recorded on (or imported to) this device, then the
   * device's own Bengali voice.
   * IMPORTANT: য় ড় ঢ় are stored in the data as two characters (letter + dot, the normalized Unicode
   * form). Some speech engines mishandle that form and drop the vowel after it, so বিয়ে biye came out
   * as "bee". spoken() joins them before anything is said, except য় with no vowel after it (সময়,
   * কোথায়), where the joined form makes the same engines add an "o" that is not there. */
  function joined(t) {
    return String(t).replace(/\u09af\u09bc/g, '\u09df').replace(/\u09a1\u09bc/g, '\u09dc').replace(/\u09a2\u09bc/g, '\u09dd');
  }
  function spoken(t) { return joined(t).replace(/\u09df(?![\u09be-\u09cc])/g, '\u09af\u09bc').trim(); }
  function clipKey(t) { return joined(t).replace(/[!?।,."“”]/g, '').replace(/\s+/g, ' ').trim(); }

  var clips = {};          // clipKey: Blob, kept in memory so playback starts inside the tap
  var clipDB = null;
  function openClips(done) {
    try {
      var rq = indexedDB.open('bhasha-bondhu-voice', 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore('clips'); };
      rq.onerror = function () { if (done) done(); };
      rq.onsuccess = function () {
        clipDB = rq.result;
        var c = clipDB.transaction('clips').objectStore('clips').openCursor();
        c.onsuccess = function () {
          var cur = c.result;
          if (cur) { clips[cur.key] = cur.value; cur.continue(); } else { refreshSpeakButtons(); if (done) done(); }
        };
        c.onerror = function () { if (done) done(); };
      };
    } catch (e) { if (done) done(); }
  }
  // Calls back with true only once the clip is really stored.
  function saveClip(text, blob, done) {
    var k = clipKey(text);
    if (!clipDB) { if (done) done(false); return; }
    var tx = clipDB.transaction('clips', 'readwrite');
    if (blob) tx.objectStore('clips').put(blob, k); else tx.objectStore('clips').delete(k);
    tx.oncomplete = function () { if (blob) clips[k] = blob; else delete clips[k]; if (done) done(true); };
    tx.onabort = function () { if (done) done(false); };
  }

  var bnVoice = null;
  function bnVoices() {
    if (!('speechSynthesis' in window)) return [];
    return (window.speechSynthesis.getVoices() || []).filter(function (x) { return /^bn/i.test(x.lang); });
  }
  function voiceScore(v) {
    return (v.name === state.settings.voice ? 100 : 0) + (/IN/i.test(v.lang) ? 4 : 0) +
      (/premium|enhanced|natural|neural|online|google/i.test(v.name + ' ' + v.voiceURI) ? 3 : 0) - (/compact|espeak/i.test(v.name + ' ' + v.voiceURI) ? 3 : 0);
  }
  function findVoice() {
    bnVoice = bnVoices().sort(function (a, b) { return voiceScore(b) - voiceScore(a); })[0] || null;
    return bnVoice;
  }
  function hasVoice() { return !!(bnVoice || findVoice()); }
  function canSay(text) { return hasVoice() || String(text).split('|').every(function (p) { return clips[clipKey(p)]; }); }
  if ('speechSynthesis' in window) {
    findVoice();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', function () { findVoice(); refreshSpeakButtons(); });
    } catch (e) { /* old Safari */ }
  }

  var sayRun = 0, nowPlaying = null, nowUtter = null;
  // "a|b|c" says the parts one after another with a pause between them.
  function speak(text, slow) {
    if (!canSay(text)) return false;
    var wasTalking = 'speechSynthesis' in window && window.speechSynthesis.speaking;
    stopSpeech();
    var my = sayRun, parts = String(text).split('|');
    function next(i) {
      if (my !== sayRun || i >= parts.length) return;
      sayOne(parts[i], slow, function () { setTimeout(function () { next(i + 1); }, 260); });
    }
    if (wasTalking) setTimeout(function () { next(0); }, 60); else next(0);  // Chrome drops speech queued right after cancel()
    return true;
  }
  function sayOne(text, slow, done) {
    var blob = clips[clipKey(text)];
    if (blob) {
      var url = URL.createObjectURL(blob), a = new Audio(url), over = false;
      var end = function () { if (over) return; over = true; URL.revokeObjectURL(url); done(); };
      nowPlaying = a;
      a.preservesPitch = a.webkitPreservesPitch = true;
      a.playbackRate = slow ? 0.7 : 1;
      a.onended = end;
      a.onerror = function () { if (over) return; over = true; URL.revokeObjectURL(url); sayDevice(text, slow, done); };
      var p = a.play();
      if (p && p.catch) p.catch(function () { end(); });
      return;
    }
    sayDevice(text, slow, done);
  }
  function sayDevice(text, slow, done) {
    if (!hasVoice()) return;
    try {
      var t = spoken(text), u = new SpeechSynthesisUtterance(t);
      // One or two characters is a lone letter: slower still, or it is over before you hear it.
      var rate = state.settings.rate * (slow ? 0.65 : 1) * (t.length <= 2 ? 0.75 : 1);
      u.voice = bnVoice; u.lang = bnVoice.lang; u.rate = Math.max(0.3, rate);
      u.onend = done;
      nowUtter = u;   // keep a reference: Chrome can garbage-collect a speaking utterance
      window.speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  function stopSpeech() {
    sayRun++;
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    if (nowPlaying) { try { nowPlaying.pause(); } catch (e) { /* ignore */ } nowPlaying = null; }
  }
  var NO_VOICE_TIP = 'No Bengali voice on this device yet. More → Sound & voice shows how to add one.';
  function sayable(bn) { return bn.replace(/[!?]/g, ''); }
  function speakBtn(text, label, slowToo) {
    function one(slow) {
      return '<button type="button" class="icon-btn speak-btn" data-say="' + esc(text) + '"' + (slow ? ' data-slow' : '') + ' aria-label="' + esc((label || 'Play audio') + (slow ? ' slowly' : '')) + '"' +
        (canSay(text) ? ' title="' + (slow ? 'Listen slowly' : 'Listen') + '"' : ' disabled title="' + esc(NO_VOICE_TIP) + '"') + '>' + (slow ? '🐢' : '🔊') + '</button>';
    }
    return one(false) + (slowToo ? one(true) : '');
  }
  function refreshSpeakButtons() {
    $all('.speak-btn').forEach(function (b) {
      if (canSay(b.getAttribute('data-say'))) { b.disabled = false; b.title = b.hasAttribute('data-slow') ? 'Listen slowly' : 'Listen'; }
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b && !b.disabled) { e.stopPropagation(); speak(b.getAttribute('data-say'), b.hasAttribute('data-slow')); }
  }, true);

  /* Recording (Voice Studio, and "try saying it" on word cards) */
  var recorder = null;
  function canRecord() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); }
  // First call starts, second call (or 8 seconds) stops. cb(state, blob): 'recording' | 'done' | 'error'
  function toggleRecord(cb) {
    if (recorder) { if (recorder.state === 'recording') recorder.stop(); return; }
    if (!canRecord()) return cb('error');
    stopSpeech();
    recorder = { state: 'starting' };
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var type = ['audio/mp4', 'audio/webm', 'audio/ogg'].find(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); });
      var r = new MediaRecorder(stream, type ? { mimeType: type } : undefined), bits = [], view = current.view, timer;
      recorder = r;
      r.ondataavailable = function (e) { if (e.data && e.data.size) bits.push(e.data); };
      r.onstop = function () {
        clearTimeout(timer);
        stream.getTracks().forEach(function (t) { t.stop(); });
        recorder = null;
        if (current.view !== view) return;
        cb(bits.length ? 'done' : 'error', new Blob(bits, { type: r.mimeType || type || 'audio/mp4' }));
      };
      r.start();
      timer = setTimeout(function () { if (r.state === 'recording') r.stop(); }, 8000);
      cb('recording');
    }).catch(function () { recorder = null; cb('error'); });
  }
  function playBlob(blob) {
    stopSpeech();
    var url = URL.createObjectURL(blob), a = new Audio(url);
    nowPlaying = a;
    a.onended = function () { URL.revokeObjectURL(url); };
    var p = a.play(); if (p && p.catch) p.catch(function () {});
  }

  /* An English-speaker's spelling of a romanized word: biye -> "bee-yeh". */
  var EAR = { 'a': 'ah', 'i': 'ee', 'u': 'oo', 'e': 'eh', 'o': 'oh', 'ô': 'aw', 'æ': 'ă' };
  function sayLike(roman) {
    var nasal = { 'ã': 'a', 'ẽ': 'e', 'ĩ': 'i', 'õ': 'o', 'ũ': 'u' };
    return String(roman).split('/')[0].toLowerCase().replace(/[!?.,]/g, '').trim().split(/[\s-]+/).map(function (word) {
      word = word.replace(/ṭ/g, 't').replace(/ḍ/g, 'd').replace(/ṛ/g, 'r').replace(/ṇ/g, 'n');
      var units = word.match(/chh|kh|gh|ch|jh|th|dh|ph|bh|sh|ng|[aiueoôæãẽĩõũ]|[a-z]/g) || [], out = [], cur = '';
      units.forEach(function (c, i) {
        var n = nasal[c], v = EAR[n || c];
        if (!v) { cur += c; return; }
        cur += v + (n ? '(n)' : '');
        // following consonants: all of them at the end of the word, all but one before another vowel
        var j = i + 1;
        while (j < units.length && !EAR[nasal[units[j]] || units[j]]) j++;
        var cons = units.slice(i + 1, j), keep = j >= units.length ? cons.length : Math.max(0, cons.length - 1);
        out.push(cur + cons.slice(0, keep).join(''));
        for (var k = 0; k < keep; k++) units[i + 1 + k] = '';
        cur = '';
      });
      return out.join('-') + cur;
    }).join(' ');
  }

  /* =====================================================================
   * 6. TOASTS & ACHIEVEMENTS (filled in later phases)
   * ===================================================================== */
  function toast(emoji, html) {
    var t = el('<div class="toast"><span class="e">' + emoji + '</span><div>' + html + '</div></div>');
    var box = $('#toasts');
    while (box.children.length >= 2) box.removeChild(box.firstChild);
    box.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 3600);
    setTimeout(function () { t.remove(); }, 4200);
  }
  function practiced(id) { return (state.practicedUnits[id] || 0) > 0; }
  var ACHIEVEMENTS = [
    ['pack', '🐾', 'Pack Leader', 'Practice the Animals unit ("you now outrank the dogs, grammatically")', function () { return practiced('animals'); }],
    ['forecaster', '🌦️', 'Six-Season Forecaster', 'Practice the Outdoors unit', function () { return practiced('outdoors'); }],
    ['menu', '🍝', 'Menu Decoder', 'Practice the Menu decoder unit', function () { return practiced('foodbridge'); }],
    ['showrunner', '🎬', 'Showrunner', 'Finish 10 review episodes', function () { return state.counters.episodes >= 10; }],
    ['cartographer', '🌳', 'Kinship Cartographer', 'Add 8 people to the family tree', function () { return state.family.length >= 8; }],
    ['whisperer', '👨‍👩‍👧', 'In-Law Whisperer', 'Get 20 family-quiz answers right', function () { return state.counters.familyQuizCorrect >= 20; }],
    ['first', '👣', 'প্রথম পদক্ষেপ First Steps', 'Finish your first practice session', function () { return state.counters.practices >= 1; }],
    ['regular', '📚', 'Regular Student', 'Finish 5 practice sessions', function () { return state.counters.practices >= 5; }],
    ['thou', '🎩', 'Thou Historian', 'Practice the Pronouns unit', function () { return practiced('pronouns'); }],
    ['deboner', '🐟', 'Fish Deboner', 'Practice the Food unit', function () { return practiced('food'); }],
    ['sweet', '❤️', 'Sweet Talker', 'Practice the Love unit', function () { return practiced('love'); }],
    ['polyglot', '💍', 'Polyglot-in-Law', 'Practice every unit', function () { return units().length > 0 && units().every(function (u) { return practiced(u.id); }); }],
    ['abugida', '🔤', 'Abugida Explorer', 'Visit Script School', function () { return state.visited.script; }],
    ['etymologist', '🌳', 'Licensed Etymologist', 'Visit Word Roots', function () { return state.visited.roots; }],
    ['machine', '⚙️', 'Conjugation Machine', 'Use the conjugator', function () { return state.counters.conjViews >= 1; }],
    ['ear', '👂', 'Golden Ear', 'Get 10 minimal pairs right', function () { return state.counters.pairsCorrect >= 10; }],
    ['cruncher', '🧱', 'Conjunct Cruncher', 'Get 10 conjuncts right', function () { return state.counters.conjunctsCorrect >= 10; }],
    ['scribe', '⌨️', 'Steady Scribe', 'Get 10 typed answers right', function () { return state.counters.typedCorrect >= 10; }],
    ['gardener', '🔁', 'Memory Gardener', 'Review 50 cards', function () { return state.counters.reviews >= 50; }],
    ['century', '💥', 'Century', 'Earn 100 XP', function () { return state.xp >= 100; }],
    ['pondit', '🌟', 'Pôndit (পণ্ডিত)', 'Earn 500 XP', function () { return state.xp >= 500; }],
    ['fire', '🔥', 'Week of Fire', 'Reach a 7-day streak', function () { return state.streak >= 7; }],
    ['zoomies', '🎾', 'Zoomies', 'Get 8 answers right in a row (Momo is doing laps)', function () { return state.pup.bestRun >= 8; }],
    ['earlybird', '🌅', 'Early Bird', 'Practice before 8 am (Penny has filed a complaint)', function () { return state.pup.early; }],
    ['bhatghum', '😴', 'ভাতঘুম Approved', 'Practice after 10 pm (Penny calls this pre-nap study)', function () { return state.pup.late; }],
    ['ontime', '🔔', 'ঠিক সময়ে Right On Time', 'Practice at the same hour on 3 different days (Hank is moved)', function () {
      return Object.keys(state.pup.hours).some(function (h) { return state.pup.hours[h].length >= 3; });
    }],
    ['woods', '🌲', 'Back From the Woods', 'Come back after 3+ days away (Hank went too; he is muddier)', function () { return state.pup.cameBack; }],
    ['defense', '🏠', 'Home Defense Force', 'Meet all three dogs and the Pack in the Pup Corner (ঘেউ ঘেউ!)', function () { return ['momo', 'penny', 'hank', 'pack'].every(function (k) { return state.pup.met[k]; }); }],
    ['tricks', '🐕', 'Hank\'s Trick List', 'Use the conjugator 10 times (Hank knows 10 tricks too)', function () { return state.counters.conjViews >= 10; }],
    ['goodconvo', '💬', 'আড্ডা Apprentice', 'Finish 3 conversations', function () { return Object.keys(state.talks).length >= 3; }],
    ['topdog', '🏆', 'Top Dog', 'Finish level 3 of any lesson', function () { return units().some(function (u) { return levelInfo(u, 3).done; }); }],
    ['reader', '📜', 'She Can Read!', 'Finish every step in Script School', function () { return (window.DATA_SCRIPT_PATH || []).length > 0 && window.DATA_SCRIPT_PATH.every(function (_, i) { return state.scriptSteps[i]; }); }],
    ['hoard', '🐉', 'Dragon\'s Hoard', 'Earn 10 achievements (Penny is guarding them. With wings.)', function () { return state.achievements.length >= 10; }]
  ];
  var checkingAch = false;
  function checkAchievements() {
    if (checkingAch) return;
    checkingAch = true;
    var fresh = ACHIEVEMENTS.filter(function (a) { return state.achievements.indexOf(a[0]) < 0 && a[4](); });
    if (fresh.length) {
      fresh.forEach(function (a) {
        state.achievements.push(a[0]);
        toast(a[1], '<b>Achievement unlocked: ' + bnify(a[2]) + '</b><br><span class="small">' + esc(a[3]) + '</span>');
      });
      save();
    }
    checkingAch = false;
  }

  /* =====================================================================
   * 6b. SRS (simplified SM-2)
   * ===================================================================== */
  var MIN = 60000, DAY = 86400000;
  var LADDER = [10 * MIN, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY, 70 * DAY];
  function srsKey(unitId, idx) { return unitId + ':' + idx; }
  function gradeSRS(key, correct) {
    var c = state.srs[key] || { due: 0, interval: 0, streak: 0 };
    if (correct) {
      c.streak += 1;
      var ms = LADDER[Math.min(c.streak, LADDER.length - 1)];
      c.interval = ms / DAY;
    } else {
      c.streak = 0;
      c.interval = LADDER[0] / DAY;
    }
    c.due = Date.now() + c.interval * DAY;
    state.srs[key] = c;
  }
  function wordByKey(key) {
    var p = key.split(':'), unit = unitById(p[0]), idx = +p[1];
    if (!unit || !unit.vocab[idx]) return null;
    return { key: key, unit: unit, idx: idx, word: unit.vocab[idx] };
  }
  function learnedKeys() { return Object.keys(state.srs).filter(function (k) { return wordByKey(k); }); }
  function dueKeys() {
    var now = Date.now();
    return learnedKeys().filter(function (k) { return state.srs[k].due <= now; })
      .sort(function (a, b) { return state.srs[a].due - state.srs[b].due; });
  }
  function units() { return window.DATA_LESSONS || []; }
  // Append levels 2 and 3 (data-levels.js) after the original words, so saved "unit:index" keys never move.
  (function mergeLevels() {
    var LV = window.DATA_LEVELS || {}, PIC = window.DATA_PICTURES || {};
    units().forEach(function (u) {
      var pics = (PIC[u.id] || '').split(' '), more = LV[u.id] || {};
      u.vocab.forEach(function (w, i) { w.lv = 1; w.pic = pics[i] || ''; });
      u.sentences.forEach(function (s) { s.lv = 1; });
      [2, 3].forEach(function (lv) {
        ((more[lv] || {}).words || []).forEach(function (w) {
          u.vocab.push({ bn: w[0], roman: w[1], gloss: w[2], pic: w[3], lv: lv, nerd: w[4] ? { use: w[4] } : null });
        });
        ((more[lv] || {}).sentences || []).forEach(function (s) {
          var bn = s[0].split(' '), ro = s[1].split(' '), li = s[3].split(' ');
          u.sentences.push({ bn: bn, roman: s[1], gloss: s[2], lv: lv, x: bn.map(function (b, i) { return [b.replace(/[?!]/g, ''), ro[i].replace(/[?!]/g, ''), li[i].replace(/_/g, ' ')]; }) });
        });
      });
      u.talk = more.talk || null;
    });
  })();
  var LEVELS = [null, ['🐾', 'Puppy steps'], ['🐕', 'Good dog'], ['🏆', 'Top dog'], ['💬', 'Conversation']];
  var STEP_SIZE = 5;
  function levelInfo(u, lv) {
    if (lv === 4) return { lv: 4, words: [], steps: [], stepsDone: state.talks[u.id] ? 1 : 0, done: !!state.talks[u.id], open: levelOpen(u, 4) };
    var words = [], steps = [];
    u.vocab.forEach(function (w, i) { if (w.lv === lv) words.push(i); });
    var n = Math.max(1, Math.ceil((words.length - 2) / STEP_SIZE));   // 10 -> 2 steps, 11 -> 2, 15 -> 3
    for (var i = 0; i < n; i++) steps.push(words.slice(Math.round(i * words.length / n), Math.round((i + 1) * words.length / n)));
    var flags = steps.map(function (st) { return st.every(function (wi) { return state.srs[srsKey(u.id, wi)]; }); });
    var c = flags.filter(Boolean).length;
    return { lv: lv, words: words, steps: steps, flags: flags, stepsDone: c, done: c === steps.length, open: levelOpen(u, lv) };
  }
  function levelOpen(u, lv) {
    return lv === 1 || (state.unlocked[u.id] || 0) >= lv || levelInfo(u, lv - 1).done;
  }
  // The next thing to learn: level 1 of every unit first, then level 2 of every unit, and so on.
  function nextStep() {
    for (var lv = 1; lv <= 4; lv++) for (var i = 0; i < units().length; i++) {
      var u = units()[i];
      if (lv === 4 && !u.talk) continue;
      var L = levelInfo(u, lv);
      if (L.done || !L.open) continue;
      if (lv === 4) return { u: u, lv: 4, arg: u.id + ':talk', label: u.talk.title };
      var k = L.flags.indexOf(false);
      return { u: u, lv: lv, arg: u.id + ':' + lv + ':' + k, label: 'Step ' + (k + 1) + ' of ' + L.steps.length };
    }
    return null;
  }
  function nextIn(u) {
    for (var lv = 1; lv <= 4; lv++) {
      var L = levelInfo(u, lv);
      if (L.done || !L.open || (lv === 4 && !u.talk)) continue;
      return { u: u, lv: lv, arg: u.id + (lv === 4 ? ':talk' : ':' + lv + ':' + L.flags.indexOf(false)), label: '' };
    }
    return null;
  }
  function romanTokens(s) {
    var t = s.roman.split(' ');
    return t.length === s.bn.length ? t : s.x.map(function (m) { return m[1]; });
  }
  function scriptOn() { return !!state.settings.script; }
  function unitById(id) { return units().find(function (u) { return u.id === id; }); }
  function unitProgress(u) {
    var learned = 0, mastered = 0;
    u.vocab.forEach(function (w, i) {
      var c = state.srs[srsKey(u.id, i)];
      if (c) { learned++; if (c.streak >= 3) mastered++; }
    });
    return { learned: learned, mastered: mastered, total: u.vocab.length };
  }

  /* Lenient romanization matching: case- and diacritic-insensitive, one typo allowed. */
  function normRoman(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/æ/g, 'a').replace(/[ṭṭ]/g, 't').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    var m = a.length, n = b.length, d = [], i, j;
    for (i = 0; i <= m; i++) d[i] = [i];
    for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[m][n];
  }
  function romanMatches(input, target) {
    var got = normRoman(input);
    if (!got) return false;
    var alts = String(target).split('/').map(function (t) { return t.replace(/[!?.,]/g, ''); });
    // æ may be typed as a or e
    alts = alts.concat(alts.map(function (t) { return t.replace(/æ/g, 'e'); }));
    return alts.some(function (t) {
      var want = normRoman(t);
      if (got === want) return true;
      return want.length > 3 && lev(got, want) <= 1;
    });
  }

  /* =====================================================================
   * 7. MASCOT HELPERS
   * ===================================================================== */
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  function stripAnimation(svg) {
    return svg.replace(/<animate(Transform|Motion)?\b[^>]*\/>/g, '')
      .replace(/<animate(Transform|Motion)?\b[^>]*>[\s\S]*?<\/animate(Transform|Motion)?>/g, '')
      .replace(/<set\b[^>]*\/>/g, '');
  }
  var PLACEHOLDER = { momo: '🐕', penny: '🦊', hank: '🐶', pack: '🐕🦊', wrestle: '💨', squirrel: '🐿️' };
  // dog(pose, size): SVG from MASCOTS if available, otherwise a placeholder emoji.
  // Hank's mom: the name Maggie gave her own mother in the Family tree (kept on this device only).
  function momName() {
    var m = state.family.find(function (p) { return p.relationId === 'her-mother' && p.name; });
    return m ? m.name : null;
  }
  function dog(pose, size) {
    size = size || 90;
    var fn = window.MASCOTS && window.MASCOTS[pose];
    if (typeof fn === 'function') {
      var svg = fn(size), mn = momName();
      if (mn && (pose === 'hankMom' || pose === 'hankSchedule')) svg = svg.replace('>Mom</text>', '>' + esc(mn) + '</text>').replace('8:00 mom?', '8:00 ' + esc(mn.toLowerCase()) + '?');
      if (reduceMotion && reduceMotion.matches) svg = stripAnimation(svg);
      return '<span class="mascot" data-pose="' + esc(pose) + '">' + svg + '</span>';
    }
    var who = /^momo/.test(pose) ? 'momo' : /^penny/.test(pose) ? 'penny' : /^hank/.test(pose) ? 'hank' : 'pack';
    return '<span class="placeholder-dog" style="font-size:' + Math.round(size * 0.5) + 'px" title="' + esc(pose) + '">' + PLACEHOLDER[who] + '</span>';
  }
  function hostBubble(pose, html, extraClass) {
    var who = /^momo/.test(pose) ? 'momo' : /^penny/.test(pose) ? 'penny' : /^hank/.test(pose) ? 'hank' : '';
    var dogHtml = who ? '<button type="button" class="host-dog" data-host="' + who + '" aria-label="Tap ' + esc(PUPS()[who].name) + ' for a joke">' + dog(pose, 88) + '</button>' : '<div class="host-dog">' + dog(pose, 88) + '</div>';
    return '<div class="host">' + dogHtml + '<div class="bubble ' + (extraClass || '') + '"><p>' + html + '</p></div></div>';
  }
  // Tap a host dog: they say something in character. Hank talks back if words are due.
  function hostLine(who) {
    var P = PUPS()[who], due = dueKeys().length;
    if (who === 'hank') return fill(pick(due > 0 && P.talkBack ? P.talkBack : (P.tricks || P.lines).concat(P.lines)), { n: plural(due, 'word') });
    return fill(pick(P.lines.concat(P.boop || [], P.morning || [])));
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-host]');
    if (!b) return;
    var who = b.getAttribute('data-host'), p = b.parentNode.querySelector('.bubble p');
    if (!p) return;
    var tries = 0, line;
    do { line = bnify(hostLine(who)); } while (line === p.innerHTML && ++tries < 5);
    p.innerHTML = line;
    b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
    state.pup.taps = (state.pup.taps || 0) + 1; save();
  });
  // Wrap Bengali runs in plain strings so they get the Bengali font.
  /* Pup personality helpers (data-pups.js) */
  function PUPS() { return window.DATA_PUPS || { momo: { lines: [''], scenes: [], run: {} }, penny: { lines: [''], scenes: [], morning: [''] }, hank: { lines: [''], scenes: [], woods: [''] } }; }
  function fill(tpl, vars) {
    vars = vars || {};
    if (vars.mom == null) vars.mom = momName() || 'Mom';
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }
  function fmtTime(d) {
    var h = d.getHours(), m = d.getMinutes();
    return ((h + 11) % 12 + 1) + ':' + pad(m) + (h < 12 ? ' am' : ' pm');
  }
  function fmtHour(h) { return ((h + 11) % 12 + 1) + (h < 12 ? ' am' : ' pm'); }
  // The hour of day the user has practiced on the most distinct days (at least 2), or null.
  function usualHour() {
    var best = null, n = 1;
    Object.keys(state.pup.hours).forEach(function (h) { if (state.pup.hours[h].length > n) { n = state.pup.hours[h].length; best = +h; } });
    return best;
  }
  function recordStudyTime() {
    var now = new Date(), h = now.getHours(), k = dateKey(now), list = state.pup.hours[h] || [];
    if (list.indexOf(k) < 0) list.push(k);
    state.pup.hours[h] = list.slice(-10);
    if (h >= 4 && h < 8) state.pup.early = true;
    if (h >= 22 || h < 4) state.pup.late = true;
  }
  // Days since the last active day, measured at page load (before today's activity updates it).
  var awayDays = (function () {
    if (!state.lastActive) return 0;
    var p = state.lastActive.split('-'), last = new Date(+p[0], +p[1] - 1, +p[2]);
    return Math.round((new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - last) / 86400000);
  })();
  if (awayDays >= 3) state.pup.cameBack = true;

  // The greeting bubble on Home: welcome back > due words > morning Penny > Hank's schedule.
  function homeGreeting(due, learned) {
    var P = PUPS(), now = new Date(), h = now.getHours();
    if (awayDays >= 3) return hostBubble('hankMuddy', bnify(fill(pick(P.hank.woods), { days: awayDays })), 'hank');
    if (due > 0) return hostBubble('hankBell', 'Hank, keeper of the schedule, reports you are ' + plural(due, 'word') + ' behind on review. He has rung the bell. He will ring it again. The schedule is not a suggestion.', 'hank');
    if (h >= 5 && h < 10) return hostBubble('pennyNap', bnify(pick(P.penny.morning)));
    var uh = usualHour(), studiedToday = !!state.activity[dateKey()];
    if (uh != null && h === uh) return hostBubble('hankWise', bnify(fill(P.hank.onTime, { time: fmtTime(now) })), 'hank');
    if (uh != null && !studiedToday && h > uh && h - uh <= 3) {
      var mins = (h - uh) * 60 + now.getMinutes();
      return hostBubble('hankWise', bnify(fill(P.hank.late, { usual: fmtHour(uh), time: fmtTime(now), mins: mins })), 'hank');
    }
    if (learned > 0) return hostBubble('hankWise', 'Hank confirms you are fully on schedule. He is quietly disappointed to have nothing to report.', 'hank');
    return '';
  }
  // Pup Corner: tap a dog for one of their scenes and a joke.
  function pupCorner() {
    var P = PUPS(), h = new Date().getHours();
    var first = (h >= 5 && h < 10) ? ['penny', 'pennySlowMorning'] : (usualHour() === h ? ['hank', 'hankSchedule'] : null);
    return '<div class="card pup-corner" id="pup-corner"><div class="section-head"><h2>🐾 Pup Corner</h2><span class="small muted">Tap a dog</span></div>' +
      '<div class="pup-picks">' + ['momo', 'penny', 'hank', 'pack'].map(function (k) {
        return '<button type="button" class="pup-pick" data-pup="' + k + '" aria-label="' + esc(P[k].name) + '">' + dog(P[k].poses[0], 72) + '<span><b>' + esc(P[k].name) + '</b><small>' + esc(P[k].role) + '</small></span></button>';
      }).join('') + '</div><div class="pup-stage" data-stage data-first="' + (first ? first.join(':') : '') + '"></div></div>';
  }
  function showPup(stage, who, sceneName) {
    var P = PUPS()[who];
    var opts = P.scenes.filter(function (sc) { return sc[0] !== stage.getAttribute('data-scene'); });
    var sc = (sceneName && P.scenes.find(function (x) { return x[0] === sceneName; })) || pick(opts.length ? opts : P.scenes);
    stage.setAttribute('data-scene', sc[0]);
    if (!state.pup.met[who]) { state.pup.met[who] = true; save(); checkAchievements(); }
    var line = fill(Math.random() < 0.5 ? sc[1] : pick(P.lines));
    stage.innerHTML = '<div class="scene">' + dog(sc[0], 440) + '</div><p class="caption">' + bnify(line) + '</p>';
    $all('.pup-pick', stage.parentNode).forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-pup') === who); });
  }
  function bindPupCorner(root) {
    var stage = $('[data-stage]', root);
    if (!stage) return;
    var f = stage.getAttribute('data-first');
    if (f) showPup(stage, f.split(':')[0], f.split(':')[1]); else showPup(stage, pick(['momo', 'penny', 'hank']));
    $('.pup-picks', root).addEventListener('click', function (e) {
      var b = e.target.closest('[data-pup]');
      if (b) showPup(stage, b.getAttribute('data-pup'));
    });
  }

  function bnify(text) { return esc(text).replace(/([ঀ-৿][ঀ-৿\s,.!?।]*[ঀ-৿!?।]|[ঀ-৿])/g, '<span class="bn">$1</span>'); }


  /* =====================================================================
   * 8b. GUIDED TOUR (first run; replay from Stats or the More sheet)
   * ===================================================================== */
  var TOUR = [
    { pose: 'momoHappy', title: 'নমস্কার! Welcome to ভাষা বন্ধু', text: 'I\'m Momo, head of athletics. Penny, Hank and I will show you around. It takes a minute. I could do it in ten seconds, but Penny walks slower.' },
    { sel: '#brand', pose: 'pennyWise', title: 'The logo is the way home', text: 'Bengali above, English below, like this whole project. Tap it from anywhere to come back here.' },
    { sel: '#nav [data-view="lessons"]', mob: '#tabbar [data-tab="lessons"]', pose: 'momoBall', title: 'Lessons', text: 'Learn to <b>speak</b> here, with pictures and sounds. Ten topics, four levels each: five new words at a time, then a real conversation. 🐢 plays a word slowly. Practice earns XP, and streaks make me do laps.' },
    { sel: '#nav [data-view="script"]', mob: '#tabbar [data-tab="more"]', pose: 'pennyWise', title: 'Script School', text: 'Reading is separate, so there is no rush. A few letters at a time, each with a picture, and you trace them with a finger. On a phone it lives under <b>More</b>, next to the Grammar Atlas, Word Roots, Culture, Family and Stats.' },
    { sel: '#nav [data-view="review"]', mob: '#tabbar [data-tab="review"]', pose: 'hankBell', title: 'Review: Hank\'s department', text: 'Words you learn come back just before you would forget them. When some are due, I ring the bell. I will keep ringing it. The schedule is not a suggestion.' },
    { sel: '#nav [data-view="lab"]', mob: '#tabbar [data-tab="lab"]', pose: 'hankWise', title: 'The Lab', text: 'My verb conjugator (16 verbs, every tense), a conjunct trainer and listening drills. Precise. Orderly. Nobody gets muddy in the Lab.' },
    { sel: '.badges', pose: 'pennyHappy', title: 'Daily walks and XP', text: '🐾 counts the days in a row you study; ✨ is your XP. Achievements pile up in Stats, where I guard them. They are mine now. You may visit them.' },
    { sel: '#pup-corner', pose: 'momoHappy', title: 'The Pup Corner', text: 'Tap any of us for a scene and a joke. Usually Penny is napping, Hank is in the woods and I have the ball.' },
    { sel: '#nav [data-view="family"]', mob: '#tabbar [data-tab="more"]', pose: 'pennyWise', title: 'Your family, in Bengali', text: 'Add the real people in both families and the tree tells you what to call each of them, then quizzes you. Names you type stay on this device only.' },
    { pose: 'hankWise', title: 'That\'s the tour', text: 'Start with <b>Lessons → Greetings</b>, or tap a dog. To install on iPhone: open in Safari → <b>Share</b> → <b>Add to Home Screen</b>. You can replay this tour from Stats or More. Hank has logged it.', last: true }
  ];
  var tourState = null;
  function isPhone() { return window.matchMedia && window.matchMedia('(max-width: 720px)').matches; }
  function tourTarget(step) {
    var sel = isPhone() && step.mob ? step.mob : step.sel;
    if (!sel) return null;
    var t = $(sel);
    if (!t) return null;
    var r = t.getBoundingClientRect();
    return r.width && r.height ? t : null;
  }
  function startTour() {
    endTour(true);
    closeSheet();
    if (current.view !== 'home') go('home');
    tourState = { i: 0 };
    var spot = el('<div class="tour-spot" aria-hidden="true"></div>');
    var card = el('<div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-title"></div>');
    var shield = el('<div class="tour-shield"></div>');
    document.body.appendChild(shield); document.body.appendChild(spot); document.body.appendChild(card);
    tourState.spot = spot; tourState.card = card; tourState.shield = shield;
    card.addEventListener('click', function (e) {
      if (e.target.closest('[data-tnext]')) tourGo(tourState.i + 1);
      else if (e.target.closest('[data-tback]')) tourGo(tourState.i - 1);
      else if (e.target.closest('[data-tskip]')) endTour();
    });
    shield.addEventListener('click', function () { tourGo(tourState.i + 1); });
    window.addEventListener('resize', placeTour);
    window.addEventListener('scroll', placeTour, { passive: true });
    document.addEventListener('keydown', tourKeys);
    tourGo(0);
  }
  function tourKeys(e) {
    if (!tourState) return;
    if (e.key === 'Escape') endTour();
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); tourGo(tourState.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); tourGo(tourState.i - 1); }
  }
  function tourGo(i) {
    if (!tourState) return;
    if (i >= TOUR.length) return endTour();
    if (i < 0) i = 0;
    tourState.i = i;
    var step = TOUR[i], card = tourState.card;
    card.innerHTML = '<div class="tour-dog">' + dog(step.pose, 76) + '</div><div class="tour-body"><p class="tour-count">' + (i + 1) + ' of ' + TOUR.length + '</p>' +
      '<h3 id="tour-title">' + bnify(step.title).replace(/&lt;(\/?b)&gt;/g, '<$1>') + '</h3><p>' + bnify(step.text).replace(/&lt;(\/?b)&gt;/g, '<$1>') + '</p>' +
      '<div class="tour-actions">' + (step.last ? '' : '<button type="button" class="link-btn" data-tskip>Skip tour</button>') +
      '<span class="tour-dots">' + TOUR.map(function (s, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</span>' +
      (i ? '<button type="button" class="btn secondary" data-tback>Back</button>' : '') +
      '<button type="button" class="btn" data-tnext>' + (step.last ? 'Let\'s go!' : 'Next') + '</button></div></div>';
    var t = tourTarget(step);
    if (t && !(isPhone() && t.closest('#tabbar'))) {
      var r = t.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 200) t.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
    placeTour();
    var n = $('[data-tnext]', card); if (n) n.focus({ preventScroll: true });
  }
  function placeTour() {
    if (!tourState) return;
    var step = TOUR[tourState.i], t = tourTarget(step), spot = tourState.spot, card = tourState.card;
    var vw = window.innerWidth, vh = window.innerHeight, pad = 6;
    card.style.left = card.style.top = card.style.bottom = '';
    card.classList.remove('centered');
    if (!t) {
      spot.classList.add('none');
      card.classList.add('centered');
      return;
    }
    var r = t.getBoundingClientRect();
    spot.classList.remove('none');
    spot.style.left = (r.left - pad) + 'px'; spot.style.top = (r.top - pad) + 'px';
    spot.style.width = (r.width + pad * 2) + 'px'; spot.style.height = (r.height + pad * 2) + 'px';
    var cw = Math.min(380, vw - 24), ch = card.offsetHeight;
    var left = Math.max(12, Math.min(vw - cw - 12, r.left + r.width / 2 - cw / 2));
    var below = r.bottom + 14, above = r.top - 14 - ch;
    var top = (below + ch < vh - 8) ? below : (above > 8 ? above : Math.max(8, (vh - ch) / 2));
    card.style.left = left + 'px'; card.style.top = top + 'px';
  }
  function endTour(silent) {
    if (!tourState) return;
    ['spot', 'card', 'shield'].forEach(function (k) { if (tourState[k]) tourState[k].remove(); });
    window.removeEventListener('resize', placeTour);
    window.removeEventListener('scroll', placeTour);
    document.removeEventListener('keydown', tourKeys);
    tourState = null;
    if (!silent && !state.tour.done) { state.tour.done = true; save(); }
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-tour-start]')) { e.preventDefault(); startTour(); }
  });

  /* =====================================================================
   * 8. VIEWS
   * ===================================================================== */
  function stub(title, text) {
    return function (root) {
      root.innerHTML = '<div class="card"><h1>' + esc(title) + '</h1><p class="muted">' + esc(text) + '</p></div>';
    };
  }

  /* ---------- Grammar Atlas ---------- */
  views.grammar = function (root) {
    var G = window.DATA_GRAMMAR;
    root.innerHTML =
      '<div class="section-head"><h1>Grammar Atlas</h1></div>' +
      hostBubble('hankWise', bnify(pick(G.hankLines)), 'hank') +
      '<div class="card article-list stack">' +
      G.articles.map(function (a, i) {
        return '<div class="item"><span class="num">' + (i + 1) + '</span><div><h3><button type="button" class="link-btn" data-article="' + a.id + '">' + esc(a.title) + '</button></h3><p class="muted small">' + bnify(a.blurb) + '</p></div></div>';
      }).join('') + '</div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-article]');
      if (b) go('article', b.getAttribute('data-article'));
    });
  };
  views.article = function (root, id) {
    var G = window.DATA_GRAMMAR;
    var i = G.articles.findIndex(function (a) { return a.id === id; });
    if (i < 0) return go('grammar');
    renderArticle(root, G.articles, i, 'article', '← Grammar Atlas', 'grammar');
  };
  function renderArticle(root, list, i, view, backLabel, backView) {
    var a = list[i], prev = list[i - 1], next = list[i + 1];
    root.innerHTML =
      '<p><button type="button" class="link-btn" data-go="' + backView + '">' + backLabel + '</button></p>' +
      '<article class="card article"><h1>' + (a.emoji ? a.emoji + ' ' : '') + esc(a.title) + '</h1>' + a.body + '</article>' +
      '<div class="row" style="justify-content:space-between">' +
      (prev ? '<button type="button" class="btn secondary small" data-art="' + prev.id + '">← ' + esc(prev.title) + '</button>' : '<span></span>') +
      (next ? '<button type="button" class="btn secondary small" data-art="' + next.id + '">' + esc(next.title) + ' →</button>' : '') + '</div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-art]');
      if (b) go(view, b.getAttribute('data-art'));
      var g = e.target.closest('[data-go]');
      if (g) go(g.getAttribute('data-go'));
    });
  }

  /* ---------- Culture Corner ---------- */
  views.culture = function (root) {
    var C = window.DATA_CULTURE;
    root.innerHTML =
      '<div class="section-head"><h1>Culture Corner</h1></div>' +
      '<p class="muted">Seven field guides for an American marrying into a Kolkata family.</p>' +
      '<div class="grid wide">' + C.articles.map(function (a) {
        return '<button type="button" class="card section-card" data-carticle="' + a.id + '"><span class="emoji">' + a.emoji + '</span><h3>' + esc(a.title) + '</h3><p>' + bnify(a.blurb) + '</p></button>';
      }).join('') + '</div>' +
      '<div class="card scene-card">' + dog('neighborhoodWatch', 560) + '<p class="caption">' + bnify(C.sceneCaption) + '</p></div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-carticle]');
      if (b) go('culturearticle', b.getAttribute('data-carticle'));
    });
  };
  views.culturearticle = function (root, id) {
    var C = window.DATA_CULTURE;
    var i = C.articles.findIndex(function (a) { return a.id === id; });
    if (i < 0) return go('culture');
    renderArticle(root, C.articles, i, 'culturearticle', '← Culture Corner', 'culture');
  };

  /* ---------- Lessons ---------- */
  // Speaking and reading are separate tracks: lessons show sounds, spelled in English letters, and
  // Bengali letters appear only when this switch is on. Letters are taught in Script School.
  function scriptSwitch() {
    return '<button type="button" class="script-switch" role="switch" aria-checked="' + scriptOn() + '" data-script-switch><span class="knob"></span>Show Bengali letters</button>';
  }
  document.addEventListener('click', function (e) {
    if (!(e.target.closest && e.target.closest('[data-script-switch]'))) return;
    state.settings.script = !state.settings.script;
    save();
    var y = window.scrollY; render(); window.scrollTo(0, y);
  });
  function wordFace(w, cls) {   // the word as shown to the learner
    return scriptOn() ? '<div class="' + (cls || 'prompt-bn') + '">' + esc(w.bn) + '</div>' : '<div class="prompt-roman">' + esc(w.roman) + '</div>';
  }
  function wordInline(w) { return (scriptOn() ? '<span class="bn">' + esc(w.bn) + '</span> ' : '') + '<i>' + esc(w.roman) + '</i> — ' + esc(w.gloss); }
  function levelPips(u) {
    return '<span class="pips">' + [1, 2, 3, 4].map(function (lv) {
      var L = levelInfo(u, lv);
      return '<span class="pip' + (L.done ? ' done' : L.open ? ' open' : '') + '" title="Level ' + lv + ': ' + LEVELS[lv][1] + (L.done ? ' (done)' : '') + '">' + LEVELS[lv][0] + '</span>';
    }).join('') + '</span>';
  }
  function nextCard() {
    var n = nextStep();
    if (!n) return '';
    return '<div class="card next-card"><div><p class="exercise-kind">Up next</p><h2>' + n.u.emoji + ' ' + esc(n.u.title) + '</h2><p class="small muted">Level ' + n.lv + ' · ' + LEVELS[n.lv][1] + ' · ' + esc(n.label) + '</p></div><button type="button" class="btn" data-start-step="' + n.arg + '">Start →</button></div>';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-start-step]');
    if (b) go('practice', b.getAttribute('data-start-step'));
  });

  views.lessons = function (root) {
    var total = units().reduce(function (n, u) { return n + u.vocab.length; }, 0);
    root.innerHTML =
      '<div class="section-head"><h1>Lessons</h1><span class="muted small">' + learnedKeys().length + ' of ' + total + ' words learned</span></div>' +
      '<div class="row lesson-tools">' + scriptSwitch() + '<button type="button" class="link-btn small" data-goto="voice">🔊 Sound &amp; voice</button></div>' + nextCard() +
      '<div class="grid">' + units().map(function (u, i) {
        var p = unitProgress(u), pct = Math.round(100 * p.learned / p.total), all = [1, 2, 3, 4].every(function (lv) { return levelInfo(u, lv).done; });
        return '<button type="button" class="card section-card unit-card" data-unit="' + u.id + '">' +
          (all ? '<span class="done">✓ done</span>' : '') +
          '<span class="emoji">' + u.emoji + '</span><h3>' + (i + 1) + '. ' + esc(u.title) + '</h3><p>' + esc(u.desc) + '</p>' + levelPips(u) +
          '<div class="meter" title="' + p.learned + ' of ' + p.total + ' words learned"><span style="width:' + pct + '%"></span></div>' +
          '<p class="small" style="margin-top:6px">' + p.learned + '/' + p.total + ' learned' + (p.mastered ? ' · ' + p.mastered + ' mastered' : '') + '</p></button>';
      }).join('') + '</div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-unit]');
      if (b) go('unit', b.getAttribute('data-unit'));
      if (e.target.closest('[data-goto]')) go('voice');
    });
  };

  var NERD_HEADINGS = [['morph', 'Morphology & grammar'], ['etym', 'Etymology'], ['cog', 'Cognates'], ['use', 'Usage & culture'], ['bd', '🇧🇩 Bangladesh']];
  function nerdPanel(nerd) {
    if (!nerd) return '';
    return NERD_HEADINGS.filter(function (h) { return nerd[h[0]]; }).map(function (h) {
      return '<h4>' + h[1] + '</h4><p>' + bnify(nerd[h[0]]) + '</p>';
    }).join('');
  }
  function firstNerd(w) {
    var n = w.nerd || {};
    return n.morph || n.use || n.etym || '';
  }
  function xrayHtml(s) {
    return '<div class="xray">' + s.x.map(function (m) {
      return '<span class="xray-word">' + (scriptOn() ? '<span class="w">' + esc(m[0]) + '</span>' : '') + '<span class="m">' + esc(m[1]) + '</span><span class="g">' + esc(m[2]) + '</span></span>';
    }).join('') + '</div>';
  }

  views.unit = function (root, id) {
    var u = unitById(id);
    if (!u) return go('lessons');
    var idx = units().indexOf(u);
    var focus = [1, 2, 3, 4].find(function (lv) { return !levelInfo(u, lv).done; }) || 1;   // this level starts unfolded
    function head(L, extra) {
      return '<div class="level-head"><span class="level-badge' + (L.done ? ' done' : '') + '">' + LEVELS[L.lv][0] + '</span><div><h2>Level ' + L.lv + ': ' + LEVELS[L.lv][1] + '</h2><p class="small muted">' + extra + '</p></div>' + (L.done ? '<span class="done-tag">✓ done</span>' : '') + '</div>';
    }
    function levelCard(lv) {
      var L = levelInfo(u, lv);
      var known = L.words.filter(function (i) { return state.srs[srsKey(u.id, i)]; }).length;
      return '<div class="card level' + (L.open ? '' : ' locked') + '">' + head(L, known + ' of ' + L.words.length + ' words learned') +
        '<div class="steps">' + L.steps.map(function (st, k) {
          return '<button type="button" class="btn' + (L.flags[k] ? ' secondary' : '') + ' small" data-start-step="' + u.id + ':' + lv + ':' + k + '"' + (L.open ? '' : ' disabled') + '>' + (L.flags[k] ? '✓ ' : '') + 'Step ' + (k + 1) + ' <span class="step-n">' + st.length + ' words</span></button>';
        }).join('') +
        (L.done ? '' : '<button type="button" class="link-btn small" data-start-step="' + u.id + ':' + lv + ':check">I know these: test out</button>') + '</div>' +
        (L.open ? '' : '<p class="small muted">🔒 Finish level ' + (lv - 1) + ' first, or test out of this one.</p>') +
        '<details class="word-list"' + (lv === focus ? ' open' : '') + '><summary>Words and sentences</summary>' +
        L.words.map(wordRow).join('') + '<h3 class="group-title">Example sentences</h3>' +
        u.sentences.map(function (s, i) { return s.lv === lv ? sentenceRow(s, i) : ''; }).join('') + '</details></div>';
    }
    function talkCard() {
      var L = levelInfo(u, 4);
      return '<div class="card level' + (L.open ? '' : ' locked') + '">' + head(L, esc(u.talk.title)) +
        '<div class="steps"><button type="button" class="btn small' + (L.done ? ' secondary' : '') + '" data-start-step="' + u.id + ':talk"' + (L.open ? '' : ' disabled') + '>' + (L.done ? 'Talk again' : 'Start talking') + '</button></div>' +
        (L.open ? '' : '<p class="small muted">🔒 Opens after level 3.</p>') + '</div>';
    }
    function wordRow(i) {
      var w = u.vocab[i], learned = !!state.srs[srsKey(u.id, i)];
      return '<div class="vocab-row"><div class="vocab-bn">' + (scriptOn() ? esc(w.bn) : '<span class="pic" aria-hidden="true">' + w.pic + '</span>') + '</div>' +
        '<div class="vocab-meta"><span class="roman">' + esc(w.roman) + '</span> · <span class="gloss">' + esc(w.gloss) + '</span>' + (learned ? ' <span class="small muted" title="In your review deck">⭐</span>' : '') + '<br><span class="small muted">say: ' + esc(sayLike(w.roman)) + '</span></div>' +
        '<div class="vocab-actions">' + speakBtn(sayable(w.bn), 'Play ' + w.roman, true) +
        (w.nerd ? '<button type="button" class="nerd-toggle" aria-expanded="false" data-nerd="' + i + '">nerd</button>' : '') + '</div>' +
        '<div class="nerd-panel hidden" id="nerd-' + i + '">' + nerdPanel(w.nerd) + '</div></div>';
    }
    function sentenceRow(s, i) {
      return '<div class="sentence"><div class="row">' + (scriptOn() ? '<span class="bnline">' + esc(s.bn.join(' ')) + '</span>' : '<span class="romanline">' + esc(s.roman) + '</span>') + speakBtn(s.bn.join(' '), 'Play sentence', true) +
        '<button type="button" class="nerd-toggle" aria-expanded="false" data-xray="' + i + '">Sentence X-ray</button></div>' +
        '<div class="small">' + (scriptOn() ? '<i>' + esc(s.roman) + '</i> — ' : '') + esc(s.gloss) + '</div>' +
        '<div class="hidden" id="xray-' + i + '">' + xrayHtml(s) + '</div></div>';
    }
    root.innerHTML =
      '<p><button type="button" class="link-btn" data-go="lessons">← All lessons</button></p>' +
      '<div class="section-head"><h1>' + u.emoji + ' ' + esc(u.title) + '</h1><button type="button" class="btn secondary" data-practice>Practice this unit</button></div>' +
      '<div class="row lesson-tools">' + scriptSwitch() + '</div>' +
      hostBubble(u.host.dog, bnify(u.host.text)) +
      [1, 2, 3].map(levelCard).join('') + (u.talk ? talkCard() : '') +
      '<div class="capsule card"><h3>' + esc(u.nerdCapsule.title) + '</h3><div class="article">' + u.nerdCapsule.body + '</div></div>' +
      '<div class="row" style="justify-content:space-between">' +
      (idx > 0 ? '<button type="button" class="btn secondary small" data-unitnav="' + units()[idx - 1].id + '">← ' + esc(units()[idx - 1].title) + '</button>' : '<span></span>') +
      '<button type="button" class="btn" data-practice>Practice this unit</button>' +
      (idx < units().length - 1 ? '<button type="button" class="btn secondary small" data-unitnav="' + units()[idx + 1].id + '">' + esc(units()[idx + 1].title) + ' →</button>' : '<span></span>') + '</div>';
    root.addEventListener('click', function (e) {
      var t = e.target;
      var n = t.closest('[data-nerd]'), x = t.closest('[data-xray]');
      if (n || x) {
        var panel = $(n ? '#nerd-' + n.getAttribute('data-nerd') : '#xray-' + x.getAttribute('data-xray'), root);
        var open = panel.classList.toggle('hidden') === false;
        (n || x).setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      if (t.closest('[data-practice]')) go('practice', u.id);
      var un = t.closest('[data-unitnav]');
      if (un) go('unit', un.getAttribute('data-unitnav'));
      if (t.closest('[data-go]')) go(t.closest('[data-go]').getAttribute('data-go'));
    });
  };

  /* ---------- Practice session ----------
   * go('practice', arg):  "unit"            mixed review of what you know in that unit, weakest first
   *                       "unit:LEVEL:STEP" learn ~5 new words, then use them
   *                       "unit:LEVEL:check" test out of a level (75% passes)
   *                       "unit:talk"       the level 4 conversation                                  */
  function wordTypes(lv) {
    // Harder levels lean less on recognizing and more on recalling.
    var t = lv === 1 ? ['mcBnEn', 'mcEnBn'] : lv === 2 ? ['mcEnBn', 'typed'] : ['typed', 'mcEnBn'];
    if (hasVoice()) t.splice(1, 0, 'listen');
    return t;
  }
  function sentenceEx(u, lv, n) {
    var list = [];
    u.sentences.forEach(function (s, i) { if (s.lv === lv) list.push(i); });
    return shuffle(list).slice(0, n).map(function (si, k) { return { type: lv > 1 && k % 2 ? 'sentence' : 'builder', si: si }; });
  }
  function weakFirst(u, list) {
    return shuffle(list).sort(function (a, b) { return state.srs[srsKey(u.id, a)].streak - state.srs[srsKey(u.id, b)].streak; });
  }
  function known(u) { return u.vocab.map(function (_, i) { return i; }).filter(function (i) { return state.srs[srsKey(u.id, i)]; }); }

  function buildSession(u) {
    var have = known(u), lv = 1;
    have.forEach(function (i) { lv = Math.max(lv, u.vocab[i].lv); });
    var pool = have.length >= 5 ? weakFirst(u, have) : shuffle(levelInfo(u, 1).words), types = ['mcBnEn', 'mcEnBn', 'typed'];
    if (hasVoice()) types.push('listen');
    var ex = [], n = Math.max(6, Math.min(10, pool.length));
    for (var i = 0; i < n; i++) ex.push({ type: types[i % types.length], wi: pool[i % pool.length] });
    ex = shuffle(ex);
    sentenceEx(u, lv, 2).forEach(function (s, k) { ex.splice(Math.min(ex.length, 3 + k * 4), 0, s); });
    return ex;
  }
  // Meet two words, use them, meet the next... then everything again, harder, with a few old friends.
  function buildStep(u, lv, k) {
    var fresh = levelInfo(u, lv).steps[k], t = wordTypes(lv), ex = [], n = 0;
    fresh.forEach(function (wi, i) {
      ex.push({ type: 'meet', wi: wi });
      if (i > 0) ex.push({ type: lv === 1 && !hasVoice() ? 'mcBnEn' : t[lv === 1 ? 0 : 1] === 'typed' ? 'mcEnBn' : t[n++ % 2], wi: fresh[i - 1] });
    });
    var old = weakFirst(u, known(u).filter(function (i) { return fresh.indexOf(i) < 0; })).slice(0, 3);
    var second = shuffle(fresh).map(function (wi, i) { return { type: t[(i + 1) % t.length], wi: wi }; });
    ex = ex.concat(second, old.map(function (wi) { return { type: pick(t), wi: wi, old: true }; }), sentenceEx(u, lv, 2));
    var last = fresh[fresh.length - 1];   // the newest word gets an extra turn, not straight after it is met
    ex.push({ type: 'mcEnBn', wi: last });
    return ex;
  }
  function buildCheck(u, lv) {
    var t = lv === 1 ? ['mcEnBn', 'mcBnEn'] : ['mcEnBn', 'typed'];
    return shuffle(levelInfo(u, lv).words).slice(0, 10).map(function (wi, i) { return { type: t[i % 2], wi: wi }; }).concat(sentenceEx(u, lv, 2));
  }
  function buildTalk(u) {
    return u.talk.lines.map(function (l, i) { return { type: l[0] === 'You' ? 'reply' : 'line', li: i }; })
      .concat(u.talk.quiz.map(function (q, i) { return { type: 'quiz', qi: i }; }));
  }
  function readable(note) { return note && (scriptOn() || !/[\u0980-\u09ff]/.test(note)) ? note : ''; }   // no surprise letters
  // "love" and "romantic love" side by side is a coin toss, not a question.
  function tooClose(a, b) { a = ' ' + a.toLowerCase().replace(/[^a-z']+/g, ' ') + ' '; b = ' ' + b.toLowerCase().replace(/[^a-z']+/g, ' ') + ' '; return a.trim() && b.trim() && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0); }
  function distractors(u, wi, n) {
    var lv = u.vocab[wi].lv;
    return shuffle(u.vocab.map(function (_, i) { return i; }).filter(function (i) {
      return i !== wi && u.vocab[i].lv <= lv && u.vocab[i].gloss !== u.vocab[wi].gloss && !tooClose(u.vocab[i].gloss, u.vocab[wi].gloss) && u.vocab[i].bn !== u.vocab[wi].bn && u.vocab[i].roman !== u.vocab[wi].roman;
    })).slice(0, n);
  }

  views.practice = function (root, id) {
    var bits = String(id || '').split(':'), u = unitById(bits[0]);
    if (!u) return go('lessons');
    var mode = bits[1] === 'talk' && u.talk ? 'talk' : bits[2] === 'check' ? 'check' : bits[1] && bits[2] ? 'step' : 'mix';
    var lv = +bits[1] || 0;
    if (mode === 'step' && !(lv >= 1 && lv <= 3 && levelInfo(u, lv).steps[+bits[2]])) return go('unit', u.id);
    if (mode === 'check' && !(lv >= 1 && lv <= 3)) return go('unit', u.id);
    if ((mode === 'step' && !levelOpen(u, lv)) || (mode === 'talk' && !levelOpen(u, 4))) return go('unit', u.id);
    var ex = mode === 'talk' ? buildTalk(u) : mode === 'check' ? buildCheck(u, lv) : mode === 'step' ? buildStep(u, lv, +bits[2]) : buildSession(u);
    var scored = ex.filter(function (e) { return e.type !== 'meet' && e.type !== 'line'; }).length;
    var pos = 0, right = 0, answered = false, run = 0;
    var where = mode === 'talk' ? esc(u.talk.title) : u.emoji + ' ' + esc(u.title) + (lv ? ' · Level ' + lv : '');
    root.innerHTML = '<div class="practice"><div class="row" style="justify-content:space-between;margin-bottom:8px"><button type="button" class="link-btn" data-quit>✕ Quit</button><span class="small muted">' + where + '</span></div>' +
      '<div class="progress"><span style="width:0"></span></div><div class="card" id="ex"></div></div>';
    var box = $('#ex', root), bar = $('.progress span', root);
    $('[data-quit]', root).addEventListener('click', function () { go('unit', u.id); });

    function choiceBtn(o, label, cls) { return '<button type="button" class="choice' + (cls || '') + '" data-opt="' + o + '">' + label + '</button>'; }
    function wordLabel(o) { return scriptOn() ? esc(u.vocab[o].bn) : esc(u.vocab[o].roman); }
    function transcript(upTo) {
      if (!upTo) return '';
      return '<div class="talk">' + u.talk.lines.slice(0, upTo).map(function (l) {
        return '<div class="talk-line' + (l[0] === 'You' ? ' you' : '') + '"><span class="who">' + esc(l[0]) + '</span>' + (scriptOn() ? '<span class="bn">' + esc(l[1]) + '</span>' : '') + '<i>' + esc(l[2]) + '</i> ' + speakBtn(l[1], 'Play line') + '<span class="small muted">' + esc(l[3]) + '</span></div>';
      }).join('') + '</div>';
    }

    function show() {
      answered = false;
      bar.style.width = (100 * pos / ex.length) + '%';
      var e = ex[pos], w = e.wi != null ? u.vocab[e.wi] : null, html = '', bnc = scriptOn() ? ' bnc' : ' romanc', auto = null;
      if (e.type === 'meet') {
        html = '<div class="exercise-kind">New word</div><div class="meet-pic" aria-hidden="true">' + w.pic + '</div>' +
          '<div class="prompt-roman">' + esc(w.roman) + '</div>' + (scriptOn() ? '<div class="prompt-bn">' + esc(w.bn) + '</div>' : '') +
          '<p class="center muted">say: <b>' + esc(sayLike(w.roman)) + '</b></p><div class="prompt-en">' + esc(w.gloss) + '</div>' +
          '<div class="meet-tools">' + speakBtn(sayable(w.bn), 'Play', true) + (canRecord() ? '<button type="button" class="icon-btn" data-try aria-label="Record yourself saying it" title="Record yourself saying it">🎤</button>' : '') + '</div><p class="center small muted" data-try-note></p>' +
          (w.nerd && readable(firstNerd(w)) ? '<p class="small muted">' + bnify(firstNerd(w)) + '</p>' : '') +
          '<div class="center"><button type="button" class="btn" data-next>Got it →</button></div>';
        auto = sayable(w.bn);
      } else if (e.type === 'mcBnEn' || e.type === 'listen') {
        var opts = shuffle([e.wi].concat(distractors(u, e.wi, 3)));
        html = (e.type === 'mcBnEn'
          ? '<div class="exercise-kind">What does this mean?</div>' + wordFace(w) + '<div class="center">' + speakBtn(sayable(w.bn), 'Play', true) + '</div>'
          : '<div class="exercise-kind">Listen. What does it mean?</div><div class="center" style="margin:18px 0"><button type="button" class="btn teal" data-say="' + esc(sayable(w.bn)) + '">🔊 Play again</button> <button type="button" class="btn secondary" data-say="' + esc(sayable(w.bn)) + '" data-slow>🐢 Slowly</button></div>') +
          '<div class="choices">' + opts.map(function (o) { return choiceBtn(o, (scriptOn() ? '' : '<span class="opt-pic" aria-hidden="true">' + u.vocab[o].pic + '</span> ') + esc(u.vocab[o].gloss)); }).join('') + '</div>';
        if (e.type === 'listen' || !scriptOn()) auto = sayable(w.bn);
      } else if (e.type === 'mcEnBn') {
        html = '<div class="exercise-kind">Pick the Bengali</div>' + (scriptOn() ? '' : '<div class="meet-pic small-pic" aria-hidden="true">' + w.pic + '</div>') + '<div class="prompt-en">' + esc(w.gloss) + '</div>' +
          '<div class="choices">' + shuffle([e.wi].concat(distractors(u, e.wi, 3))).map(function (o) { return choiceBtn(o, wordLabel(o), bnc); }).join('') + '</div>';
      } else if (e.type === 'typed') {
        html = (scriptOn() ? '<div class="exercise-kind">Type the romanization</div><div class="prompt-bn">' + esc(w.bn) + '</div><p class="center small muted">' + esc(w.gloss) + ' · accents optional, one typo forgiven</p>'
          : '<div class="exercise-kind">How do you say it?</div><div class="meet-pic small-pic" aria-hidden="true">' + w.pic + '</div><div class="prompt-en">' + esc(w.gloss) + '</div><p class="center small muted">Type it in English letters · accents optional, one typo forgiven</p>') +
          '<form data-typed class="row" style="flex-wrap:nowrap"><input class="type-input" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Romanization" placeholder="e.g. bhalo"><button class="btn" type="submit">Check</button></form>';
      } else if (e.type === 'builder') {
        var s = u.sentences[e.si], ro = romanTokens(s);
        var chips = shuffle(s.bn.map(function (t, i) { return i; }));
        html = '<div class="exercise-kind">Build the sentence</div><div class="prompt-en">' + esc(s.gloss) + '</div>' +
          '<div class="chips answer" data-answer></div><div class="chips" data-pool>' + chips.map(function (i) { return '<button type="button" class="chip' + (scriptOn() ? '' : ' romanc') + '" data-chip="' + i + '">' + esc(scriptOn() ? s.bn[i] : ro[i]) + '</button>'; }).join('') + '</div>' +
          '<div class="center" style="margin-top:12px"><button type="button" class="btn" data-check disabled>Check</button></div>';
      } else if (e.type === 'sentence') {
        var st = u.sentences[e.si];
        html = '<div class="exercise-kind">What does this sentence mean?</div>' + (scriptOn() ? '<div class="prompt-bn long">' + esc(st.bn.join(' ')) + '</div>' : '<div class="prompt-roman long">' + esc(st.roman) + '</div>') +
          '<div class="center">' + speakBtn(st.bn.join(' '), 'Play sentence', true) + '</div><div class="choices one">' +
          shuffle([e.si].concat(shuffle(u.sentences.map(function (_, i) { return i; }).filter(function (i) { return i !== e.si && u.sentences[i].gloss !== st.gloss; })).slice(0, 2))).map(function (i) { return choiceBtn(i, esc(u.sentences[i].gloss)); }).join('') + '</div>';
        auto = st.bn.join(' ');
      } else if (e.type === 'line') {
        var l = u.talk.lines[e.li];
        html = transcript(e.li) + '<div class="exercise-kind">' + esc(l[0]) + ' says</div>' + (scriptOn() ? '<div class="prompt-bn long">' + esc(l[1]) + '</div>' : '') + '<div class="prompt-roman long">' + esc(l[2]) + '</div>' +
          '<div class="center">' + speakBtn(l[1], 'Play line', true) + '</div><details class="center"><summary>Show English</summary><p>' + esc(l[3]) + '</p></details><div class="center" style="margin-top:12px"><button type="button" class="btn" data-next>Continue →</button></div>';
        auto = l[1];
      } else if (e.type === 'reply') {
        var mine = []; u.talk.lines.forEach(function (x, i) { if (x[0] === 'You') mine.push(i); });
        html = transcript(e.li) + '<div class="exercise-kind">Your turn. Say:</div><div class="prompt-en">' + esc(u.talk.lines[e.li][3]) + '</div><div class="choices one">' +
          shuffle(mine).map(function (i) { return choiceBtn(i, esc(scriptOn() ? u.talk.lines[i][1] : u.talk.lines[i][2]), bnc); }).join('') + '</div>';
      } else if (e.type === 'quiz') {
        var q = u.talk.quiz[e.qi];
        html = transcript(u.talk.lines.length) + '<div class="exercise-kind">What happened?</div><div class="prompt-en">' + bnify(q[0]) + '</div><div class="choices one">' + shuffle([1, 2, 3]).map(function (i) { return choiceBtn(i, bnify(q[i])); }).join('') + '</div>';
      }
      box.innerHTML = html + '<div data-fb></div>';
      if (auto) { var at = pos; setTimeout(function () { if (at === pos && !answered && box.isConnected) speak(auto); }, 250); }
      var inp = $('.type-input', box);
      if (inp) inp.focus();
    }
    // Which option is right, and how to explain it.
    function answerKey(e) {
      if (e.wi != null) { var w = u.vocab[e.wi]; return { ok: e.wi, html: "It's " + wordInline(w) + '.', note: readable(firstNerd(w)), say: sayable(w.bn) }; }
      if (e.type === 'sentence') { var s = u.sentences[e.si]; return { ok: e.si, html: 'It means: ' + esc(s.gloss) + '.', say: s.bn.join(' ') }; }
      if (e.type === 'reply') { var l = u.talk.lines[e.li]; return { ok: e.li, html: 'You would say <i>' + esc(l[2]) + '</i>', say: l[1] }; }
      return { ok: 1, html: 'It was: ' + bnify(u.talk.quiz[e.qi][1]) + '.' };
    }

    function finishAnswer(correct, correctHtml, note) {
      answered = true;
      var e = ex[pos];
      if (correct) { right++; run++; addXP(5); } else { run = 0; touchStreak(); }
      buzz(correct ? 12 : [30, 40, 30]);
      if (run > state.pup.bestRun) state.pup.bestRun = run;
      var cheer = correct && PUPS().momo.run[run];
      // Now and then, a pup chimes in: Penny boops on a right answer, clumsy Momo consoles on a wrong one.
      var aside = !cheer && Math.random() < (correct ? 0.18 : 0.3) ? pick(correct ? PUPS().penny.boop || [] : PUPS().momo.oops || []) : null;
      if (e.wi != null) gradeSRS(srsKey(u.id, e.wi), correct);
      if (correct && e.type === 'typed') state.counters.typedCorrect++;
      save();
      var heard = e.type === 'builder' ? u.sentences[e.si].bn.join(' ') : e.type === 'quiz' || e.type === 'listen' ? null : answerKey(e).say;
      if (heard) speak(heard);   // every answer ends with the right sound
      var happy = pick(['momoHappy', 'pennyHappy']);
      $('[data-fb]', box).innerHTML = '<div class="feedback ' + (correct ? 'good' : 'bad') + (cheer ? ' cheer' : '') + '"><div class="fb-dog">' + dog(cheer ? 'momoBall' : aside ? (correct ? 'pennyHappy' : 'momoHappy') : correct ? happy : 'momoSeal', 64) + '</div><div class="fb-text">' +
        (correct ? '<b>' + pick(['Correct!', 'ঠিক! Correct!', 'Excellent!', 'খুব ভালো!', 'Nailed it.']) + '</b> +5 XP' + (cheer || aside ? '<p class="small" style="margin:6px 0 0">' + bnify(cheer || aside) + '</p>' : '') :
          '<b>Not quite.</b> ' + correctHtml + (note ? '<p class="small" style="margin:6px 0 0">' + bnify(note) + '</p>' : '') + (aside ? '<p class="small muted" style="margin:6px 0 0">' + bnify(aside) + '</p>' : '')) +
        '</div><button type="button" class="btn" data-next>Continue →</button></div>';
      $('[data-next]', box).focus();
    }

    box.addEventListener('click', function (ev) {
      var t = ev.target, e = ex[pos];
      if (t.closest('[data-next]')) { pos++; if (pos >= ex.length) finish(); else show(); return; }
      if (t.closest('[data-try]')) { tryIt(t.closest('[data-try]')); return; }
      if (answered) return;
      var opt = t.closest('[data-opt]');
      if (opt) {
        var K = answerKey(e), ok = +opt.getAttribute('data-opt') === K.ok;
        $all('[data-opt]', box).forEach(function (b) {
          b.disabled = true;
          if (+b.getAttribute('data-opt') === K.ok) b.classList.add('correct');
        });
        if (!ok) opt.classList.add('wrong');
        finishAnswer(ok, K.html, K.note);
        return;
      }
      var chip = t.closest('[data-chip]');
      if (chip && e.type === 'builder') {
        var ans = $('[data-answer]', box), pool = $('[data-pool]', box);
        if (chip.parentNode === pool) {
          chip.classList.add('used');
          var c = el('<button type="button" class="' + chip.className.replace(' used', '') + '" data-placed="' + chip.getAttribute('data-chip') + '">' + chip.innerHTML + '</button>');
          ans.appendChild(c);
        }
        $('[data-check]', box).disabled = ans.children.length !== u.sentences[e.si].bn.length;
        return;
      }
      var placed = t.closest('[data-placed]');
      if (placed) {
        var i = placed.getAttribute('data-placed');
        $('[data-pool] [data-chip="' + i + '"]', box).classList.remove('used');
        placed.remove();
        $('[data-check]', box).disabled = true;
        return;
      }
      if (t.closest('[data-check]')) {
        var s = u.sentences[e.si];
        var built = $all('[data-placed]', box).map(function (b) { return s.bn[+b.getAttribute('data-placed')]; }).join(' ');
        var okB = built === s.bn.join(' ');
        $all('.chip', box).forEach(function (b) { b.disabled = true; });
        finishAnswer(okB, 'The order is ' + (scriptOn() ? '<span class="bn">' + esc(s.bn.join(' ')) + '</span> ' : '') + '<i>' + esc(s.roman) + '</i>.', 'Bengali usually puts the verb last.');
      }
    });
    box.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (answered) return;
      var e = ex[pos], w = u.vocab[e.wi], inp = $('.type-input', box);
      if (!inp.value.trim()) return;
      var ok = romanMatches(inp.value, w.roman);
      inp.disabled = true;
      inp.style.borderColor = ok ? 'var(--teal)' : 'var(--terracotta)';
      finishAnswer(ok, 'It\'s <i>' + esc(w.roman) + '</i> — ' + esc(w.gloss) + '.', firstNerd(w));
    });
    root.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && answered) {
        var n = $('[data-next]', box);
        if (n && document.activeElement !== n) { ev.preventDefault(); n.click(); }
      }
    });

    // Say it yourself, then hear the two back to back. Nothing is kept.
    function tryIt(btn) {
      var w = u.vocab[ex[pos].wi], note = $('[data-try-note]', box);
      toggleRecord(function (st, blob) {
        if (!btn.isConnected) return;
        btn.classList.toggle('recording', st === 'recording');
        note.textContent = st === 'recording' ? 'Listening… tap 🎤 again when you are done.' : st === 'error' ? 'The microphone is not available. Check the permission for this site.' : 'That was you. Tap 🔊 to compare, or 🎤 to try again.';
        if (st === 'done') playBlob(blob);
      });
    }

    function finish() {
      var pct = Math.round(100 * right / Math.max(1, scored)), passed = true, extra = '';
      if (mode === 'check') {
        passed = pct >= 75;
        if (passed) {
          levelInfo(u, lv).words.forEach(function (i) { if (!state.srs[srsKey(u.id, i)]) gradeSRS(srsKey(u.id, i), true); });
          state.unlocked[u.id] = Math.max(state.unlocked[u.id] || 0, lv + 1);
        }
        extra = passed ? 'Level ' + lv + ' passed. Its words are in your review deck and level ' + (lv + 1) + ' is open.' : 'You need 75% to skip a level. The steps will get you there.';
      } else if (mode === 'talk') {
        state.talks[u.id] = true;
        extra = 'You held a whole conversation in Bengali.';
      } else if (mode === 'step' && levelInfo(u, lv).done) extra = 'Level ' + lv + ' is complete. ' + (lv < 3 ? 'Level ' + (lv + 1) + ' is open.' : 'The conversation is open.');
      addXP(10);
      recordStudyTime();
      state.counters.practices++;
      state.practicedUnits[u.id] = (state.practicedUnits[u.id] || 0) + 1;
      var L = state.lessons[u.id] || {};
      L.completed = true; L.best = Math.max(L.best || 0, pct);
      state.lessons[u.id] = L;
      save();
      var verdict = pct === 100 ? ['momoTrustFall', 'A perfect score. Momo celebrates with a trust fall onto Penny. Penny was not consulted.']
        : pct >= 80 ? ['momoChaseBall', 'Momo is doing full ball-chasing zoomies… the highest honor she can bestow.']
          : pct >= 50 ? ['pennyLegPush', 'Penny gives you the head-push of approval.']
            : ['momoSeal', "Momo has gone full seal with concern — but she'll recover the moment you practice again."];
      bar.style.width = '100%';
      var n = nextStep();
      if (n && mode !== 'mix') n = nextIn(u) || n;   // stay with this lesson while it still has an open step
      box.innerHTML = '<div class="finish"><p class="exercise-kind">Session complete</p><p class="score">' + pct + '%</p><p>' + right + ' of ' + scored + ' right · +' + (right * 5 + 10) + ' XP</p>' + (extra ? '<p><b>' + esc(extra) + '</b></p>' : '') +
        '<div class="scene">' + dog(verdict[0], pct >= 50 && pct < 100 && verdict[0] !== 'pennyLegPush' ? 420 : 300) + '</div><p><i>' + esc(verdict[1]) + '</i></p>' +
        '<div class="row" style="justify-content:center">' + (n ? '<button type="button" class="btn" data-start-step="' + n.arg + '">Next: ' + esc(n.u.title) + ', level ' + n.lv + ' →</button>' : '') + '<button type="button" class="btn secondary" data-again>Practice again</button><button type="button" class="btn secondary" data-all>All lessons</button></div></div>';
      $('[data-again]', box).addEventListener('click', function () { go('practice', id); });
      $('[data-all]', box).addEventListener('click', function () { go('lessons'); });
    }
    show();
  };

  /* ---------- Home ---------- */
  var SECTIONS = [
    ['lessons', '📖', 'Lessons', 'Learn to speak: ten topics, four levels each. No Bengali letters needed.'],
    ['script', '🔤', 'Script School', 'Learn to read, separately: a few letters at a time, with pictures.'],
    ['lab', '🧪', 'The Lab', "Hank's conjugator, conjunct trainer and minimal pairs."],
    ['grammar', '🗺️', 'Grammar Atlas', 'Eight articles on how Bengali actually works.'],
    ['roots', '🌳', 'Word Roots', 'Etymology chains from PIE to Portuguese.'],
    ['culture', '🪔', 'Culture Corner', 'Adda, pujo, mishti and the wedding.'],
    ['family', '👪', 'Family', 'Build your Bengali family tree and get quizzed on it.'],
    ['review', '🎬', 'Review', 'Spaced repetition as reality TV, plus cue cards.'],
    ['voice', '🔊', 'Sound & voice', 'Pick a voice, slow it down, or record a real one.'],
    ['stats', '📊', 'Stats', 'Daily walks, XP, mastery and achievements.']
  ];
  function rootCard(c, big) {
    return '<div class="' + (big ? '' : 'card ') + 'root-card"><div class="row" style="align-items:baseline"><span class="vocab-bn" style="font-size:' + (big ? '2rem' : '1.6rem') + '">' + esc(c.word) + '</span><span class="roman" style="font-style:italic;color:var(--terracotta-dark)">' + esc(c.roman) + '</span><span>· ' + esc(c.gloss) + '</span></div>' +
      '<div class="chain">' + c.chain.map(function (s, i) {
        return (i ? '<span class="arrow">→</span>' : '') + '<span class="stage' + (i === c.chain.length - 1 ? ' last' : '') + '">' + esc(s) + '</span>';
      }).join('') + '</div>' +
      '<p class="cognates"><b>Cognates:</b> ' + c.cognates.map(esc).join(', ') + '</p><p class="small">' + bnify(c.note) + '</p></div>';
  }
  function heroWordmark() {
    var wm = $('#brand .wordmark');
    if (!wm) return 'ভাষা বন্ধু';
    return wm.outerHTML;
  }
  views.home = function (root) {
    var due = dueKeys().length, learned = learnedKeys().length;
    var R = window.DATA_ROOTS, wotd = R.cards[((dayNumber() % R.cards.length) + R.cards.length) % R.cards.length];
    var hank = homeGreeting(due, learned);
    root.innerHTML =
      '<section class="card hero"><h1 class="hero-title">' + heroWordmark() + '</h1><h2>Bengali for the grammar-curious</h2>' +
      '<div class="hero-dogs">' + dog('momoHappy', 130) + dog('pennyWise', 130) + '</div>' +
      '<p class="caption">Your guides: <span class="bn">মোমো</span> Momo (enthusiasm) &amp; <span class="bn">পেনি</span> Penny (wisdom)</p>' +
      '<p class="pitch">Learn Kolkata Bengali the way a child does: <b>speak first</b>, with pictures and sounds, and learn the letters separately in Script School whenever you like. Ten topics, four levels each, a verb lab, a grammar atlas and a family tree, supervised by three dogs.</p>' +
      '<div class="row"><button type="button" class="btn" data-go="lessons">Start speaking</button><button type="button" class="btn secondary" data-go="script">Learn to read</button>' +
      (due > 0 ? '<button type="button" class="btn teal" data-go="review">Review ' + plural(due, 'due word') + '</button>' : '') + '</div></section>' +
      nextCard() + hank +
      '<div class="card"><div class="section-head" style="margin-bottom:6px"><h2 style="font-size:1.15rem">🌱 Word of the day</h2><button type="button" class="link-btn small" data-go="roots">More roots →</button></div>' + rootCard(wotd, true) + '</div>' +
      '<div class="grid">' + SECTIONS.map(function (s) {
        return '<button type="button" class="card section-card" data-go="' + s[0] + '"><span class="emoji">' + s[1] + '</span><h3>' + s[2] + '</h3><p>' + bnify(s[3]) + '</p></button>';
      }).join('') + '</div>' +
      pupCorner();
    bindPupCorner(root);
    root.addEventListener('click', function (e) {
      var g = e.target.closest('[data-go]');
      if (g) go(g.getAttribute('data-go'));
    });
  };

  /* ---------- Script School ---------- */
  var SIGN_VOWEL = { 'া': 'আ', 'ি': 'ই', 'ী': 'ঈ', 'ু': 'উ', 'ে': 'এ', 'ো': 'ও', 'ৌ': 'ঔ' };
  var RARE_LETTER_WORDS = { 'ঊ': 'ঊষা', 'ঙ': 'ব্যাঙ', 'ণ': 'হরিণ', 'ষ': 'ষাঁড়', 'ঢ়': 'আষাঢ়', 'ৎ': 'শরৎ', 'ঃ': 'দুঃখ', 'ং': 'বাংলা', 'ঁ': 'চাঁদ' };
  // A lone vowel is over before the ear catches it, so letters are said twice and then used in a word.
  function sayLetter(g, word) {
    g = g.replace('◌', '');
    if (!word) {
      word = RARE_LETTER_WORDS[g];
      (window.DATA_SCRIPT_PATH || []).forEach(function (st) { st.letters.forEach(function (l) { if (!word && l[0] === g) word = l[2]; }); });
    }
    var alone = SIGN_VOWEL[g] || (/^[ৎংঃঁ]$/.test(g) || g.indexOf('্') > 0 ? '' : g);
    return (alone ? alone + '|' + alone + (word ? '|' : '') : '') + (word || '');
  }
  function letterFace(g) { return g.replace('◌', 'ক').replace(/^ক([ংঁ])$/, 'আ$1'); }

  function scriptStep(root, k) {
    var P = window.DATA_SCRIPT_PATH, st = P[k], seen = [], pos = 0, right = 0, asked = 0, done = false;
    for (var i = 0; i <= k; i++) seen = seen.concat(P[i].letters);
    function others(l, n) {   // letters that sound different: স and শ cannot be told apart by ear
      var sounds = [l[1]];
      return shuffle(seen).filter(function (x) { if (sounds.indexOf(x[1]) >= 0) return false; sounds.push(x[1]); return true; }).slice(0, n);
    }
    var ex = [];
    st.letters.forEach(function (l, i) { ex.push({ t: 'letter', l: l }); if (i % 2) ex.push({ t: 'pickLetter', l: st.letters[i - 1] }); });
    ex = ex.concat(shuffle(st.letters).map(function (l, i) { return { t: i % 2 ? 'pickLetter' : 'pickSound', l: l }; }), shuffle(st.read).map(function (w) { return { t: 'read', w: w }; }));
    root.innerHTML = '<div class="practice"><div class="row" style="justify-content:space-between;margin-bottom:8px"><button type="button" class="link-btn" data-quit>✕ Quit</button><span class="small muted">🔤 ' + esc(st.title) + '</span></div><div class="progress"><span style="width:0"></span></div><div class="card" id="ex"></div></div>';
    var box = $('#ex', root), bar = $('.progress span', root);
    $('[data-quit]', root).onclick = function () { go('script'); };
    function opt(ok, label, cls) { return '<button type="button" class="choice ' + (cls || '') + '" data-ok="' + (ok ? 1 : 0) + '">' + label + '</button>'; }
    function show() {
      done = false;
      bar.style.width = 100 * pos / ex.length + '%';
      var e = ex[pos], l = e.l, w = e.w, html, say = null;
      if (e.t === 'letter') {
        say = sayLetter(l[0], l[2]);
        html = '<div class="exercise-kind">New ' + (l[0][0] === '◌' ? 'vowel sign' : 'letter') + '</div><div class="letter-meet"><div class="trace-wrap"><canvas class="trace" width="440" height="440" aria-label="Trace the letter"></canvas><button type="button" class="link-btn small" data-clear>Clear</button></div>' +
          '<div class="center"><div class="prompt-roman">' + esc(l[1]) + '</div><div class="meet-pic" aria-hidden="true">' + l[5] + '</div><p>as in <span class="bn">' + esc(l[2]) + '</span> <i>' + esc(l[3]) + '</i>, ' + esc(l[4]) + '</p>' + speakBtn(say, 'Play letter', true) + (l[6] ? '<p class="small muted">' + bnify(l[6]) + '</p>' : '') + '</div></div>' +
          '<p class="center small muted" data-tracemsg>Trace it with your finger, saying it out loud.</p><div class="center"><button type="button" class="btn" data-next>Got it →</button></div>';
      } else if (e.t === 'pickLetter') {
        say = sayLetter(l[0], l[2]);
        html = '<div class="exercise-kind">Which one says this?</div><div class="prompt-roman">' + esc(l[1]) + '</div><p class="center">as in <i>' + esc(l[3]) + '</i> <span aria-hidden="true">' + l[5] + '</span> ' + speakBtn(say, 'Play letter') + '</p><div class="choices">' +
          shuffle([l].concat(others(l, 3))).map(function (x) { return opt(x === l, esc(letterFace(x[0])), 'bnc glyphc'); }).join('') + '</div>';
      } else if (e.t === 'pickSound') {
        html = '<div class="exercise-kind">What sound is this?</div><div class="prompt-bn glyph-big">' + esc(letterFace(l[0])) + '</div>' + (l[0][0] === '◌' && !/[ংঁ]/.test(l[0]) ? '<p class="center small muted">the vowel riding on ক (k)</p>' : '') + '<div class="choices">' +
          shuffle([l].concat(others(l, 3))).map(function (x) { return opt(x === l, esc(x[1]), 'romanc'); }).join('') + '</div>';
      } else {
        var opts = shuffle([w].concat(shuffle(st.read.concat(k ? P[k - 1].read : [])).filter(function (x, i, a) { return x[2] !== w[2] && a.findIndex(function (y) { return y[2] === x[2]; }) === i; }).slice(0, 3)));
        html = '<div class="exercise-kind">You can read this. What is it?</div><div class="prompt-bn glyph-big">' + esc(w[0]) + '</div><div class="choices">' + opts.map(function (x) { return opt(x === w, '<span class="opt-pic" aria-hidden="true">' + x[3] + '</span> ' + esc(x[2])); }).join('') + '</div>';
      }
      box.innerHTML = html + '<div data-fb></div>';
      if (e.t === 'letter') traceable($('.trace', box), letterFace(l[0]), $('[data-tracemsg]', box), $('[data-clear]', box));
      var at = pos;
      if (say) setTimeout(function () { if (at === pos && !done && box.isConnected) speak(say); }, 250);
    }
    box.onclick = function (ev) {
      if (ev.target.closest('[data-next]')) { pos++; if (pos < ex.length) show(); else finish(); return; }
      var b = ev.target.closest('[data-ok]');
      if (!b || done) return;
      done = true; asked++;
      var ok = b.getAttribute('data-ok') === '1', e = ex[pos];
      $all('[data-ok]', box).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-ok') === '1') x.classList.add('correct'); });
      if (!ok) b.classList.add('wrong'); else { right++; addXP(3); }
      buzz(ok ? 12 : [30, 40, 30]);
      touchStreak(); save();
      speak(e.w ? e.w[0] : sayLetter(e.l[0], e.l[2]));
      var why = e.w ? '<span class="bn">' + esc(e.w[0]) + '</span> <i>' + esc(e.w[1]) + '</i>, ' + esc(e.w[2]) : '<span class="bn">' + esc(letterFace(e.l[0])) + '</span> has the sound <i>' + esc(e.l[1]) + '</i>, as in <i>' + esc(e.l[3]) + '</i>';
      $('[data-fb]', box).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fb-dog">' + dog(ok ? pick(['momoHappy', 'pennyHappy']) : 'momoSeal', 60) + '</div><div class="fb-text"><b>' + (ok ? 'Yes!' : 'Not quite.') + '</b> ' + why + '</div><button type="button" class="btn" data-next>Continue →</button></div>';
      $('[data-next]', box).focus();
    };
    function finish() {
      state.scriptSteps[k] = true;
      addXP(10); recordStudyTime(); save();
      bar.style.width = '100%';
      box.innerHTML = '<div class="finish"><p class="exercise-kind">Step ' + (k + 1) + ' complete</p><p class="score">' + right + ' of ' + asked + '</p><p>You can now read: ' + st.read.map(function (w) { return '<span class="bn">' + esc(w[0]) + '</span>'; }).join(', ') + '</p><div class="scene">' + dog(k + 1 === P.length ? 'momoTrustFall' : 'pennyLegPush', 260) + '</div>' +
        '<div class="row" style="justify-content:center">' + (k + 1 < P.length ? '<button type="button" class="btn" data-n>Next letters →</button>' : '') + '<button type="button" class="btn secondary" data-b>Back to Script School</button></div></div>';
      if ($('[data-n]', box)) $('[data-n]', box).onclick = function () { go('script', k + 1); };
      $('[data-b]', box).onclick = function () { go('script'); };
    }
    show();
  }
  // Finger tracing: a pale letter to draw over. Praise when most of it is covered; it never blocks.
  function traceable(cv, glyph, msg, clearBtn) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, mask = null, drawing = false, last = null;
    function base() {
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = 'source-over';
      var size = glyph.length > 2 ? 190 : 270;
      c.font = '600 ' + size + 'px "Noto Serif Bengali", "Kohinoor Bangla", serif';
      c.fillStyle = '#eadfce';
      c.textBaseline = 'alphabetic'; c.textAlign = 'left';
      var m = c.measureText(glyph);   // centre the ink itself: Bengali letters sit high in their line box
      c.fillText(glyph, (W + m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, (H + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      mask = c.getImageData(0, 0, W, H).data;
    }
    function covered() {
      var now = c.getImageData(0, 0, W, H).data, all = 0, hit = 0;
      for (var y = 0; y < H; y += 4) for (var x = 0; x < W; x += 4) {
        var i = (y * W + x) * 4;
        if (mask[i + 3] > 128) { all++; if (now[i] < 215 && now[i + 2] < 120) hit++; }
      }
      return all ? hit / all : 0;
    }
    function at(e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; }
    cv.onpointerdown = function (e) { drawing = true; last = at(e); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } e.preventDefault(); };
    cv.onpointermove = function (e) {
      if (!drawing) return;
      var p = at(e);
      c.strokeStyle = '#c1502e'; c.lineWidth = 26; c.lineCap = 'round';
      c.beginPath(); c.moveTo(last[0], last[1]); c.lineTo(p[0], p[1]); c.stroke(); last = p;
    };
    cv.onpointerup = cv.onpointercancel = function () {
      if (!drawing) return;
      drawing = false;
      if (covered() > 0.6) msg.innerHTML = '<b>Lovely handwriting!</b> Penny would like it framed.';
    };
    clearBtn.onclick = function () { base(); msg.textContent = 'Trace it with your finger, saying it out loud.'; };
    base();
    if (document.fonts && document.fonts.load) document.fonts.load('600 100px "Noto Serif Bengali"', glyph).then(function () { if (cv.isConnected && !drawing && !last) base(); }).catch(function () {});
  }

  views.script = function (root, arg) {
    var S = window.DATA_SCRIPT, P = window.DATA_SCRIPT_PATH || [];
    if (!state.visited.script) { state.visited.script = true; save(); }
    var stepsDone = P.filter(function (_, i) { return state.scriptSteps[i]; }).length;
    var nextK = P.findIndex(function (_, i) { return !state.scriptSteps[i]; });
    if (arg != null && P[+arg]) return scriptStep(root, +arg);
    root.addEventListener('click', function (e) { var b = e.target.closest('[data-sstep]'); if (b) go('script', b.getAttribute('data-sstep')); });
    function tile(l, withMatra) {
      return '<button type="button" class="tile" data-say="' + esc(sayLetter(l.g)) + '"' + (hasVoice() ? '' : ' title="' + esc(NO_VOICE_TIP) + '"') + '><span class="glyph">' + l.g + '</span><span class="rom">' + esc(l.r) + '</span><span class="ipa">/' + esc(l.i) + '/</span>' +
        (withMatra ? '<span class="matra">sign: ' + (l.m === '(none)' ? '—' : '◌' + l.m) + '</span>' : '') + '<span class="note">' + bnify(l.n) + '</span></button>';
    }
    root.innerHTML =
      '<div class="section-head"><h1>Script School</h1>' + (hasVoice() ? '' : '<span class="voice-note">🔇 No Bengali voice on this device — tiles are silent.</span>') + '</div>' +
      '<div class="card"><h2>Learn to read, a few letters at a time</h2><p class="muted">Separate from the lessons, so go at any pace. Each step has a few letters to hear and trace, then real words you can already read. ' + stepsDone + ' of ' + P.length + ' done.</p>' +
      '<div class="script-path">' + P.map(function (st, i) {
        return '<button type="button" class="path-step' + (state.scriptSteps[i] ? ' done' : i === nextK ? ' next' : '') + '" data-sstep="' + i + '"><span class="n">' + (state.scriptSteps[i] ? '✓' : i + 1) + '</span><span class="bn">' + st.letters.map(function (l) { return esc(l[0]); }).join(' ') + '</span><small>' + esc(st.title) + '</small></button>';
      }).join('') + '</div></div>' +
      '<details class="all-letters"><summary>All the letters, for reference</summary>' +
      '<div class="card"><p>' + S.intro + '</p></div>' +
      '<div class="card"><h2>Vowels <span class="muted small">(স্বরবর্ণ)</span></h2><div class="tiles">' + S.vowels.map(function (v) { return tile(v, true); }).join('') + '</div></div>' +
      '<div class="card"><h2>Consonants <span class="muted small">(ব্যঞ্জনবর্ণ)</span></h2>' + S.consonantGroups.map(function (g) {
        return '<h3 class="group-title">' + esc(g.title) + '</h3><div class="tiles">' + g.letters.map(function (l) { return tile(l); }).join('') + '</div>';
      }).join('') + '</div>' +
      '<div class="card"><h2>Vowel signs in action</h2><p class="muted small">One consonant, <span class="bn">ক</span>, wearing every vowel sign. Notice which signs sit before, after, below — or around — the letter.</p><div class="tiles">' +
      S.matraDemo.map(function (m) { return '<button type="button" class="tile" data-say="' + esc(m.s) + '"><span class="glyph">' + m.s + '</span><span class="rom">' + esc(m.r) + '</span></button>'; }).join('') + '</div></div>' +
      '<div class="card"><h2>Twelve common conjuncts <span class="muted small">(যুক্তাক্ষর)</span></h2><p class="muted small">When two consonants meet with no vowel between them, they fuse into one shape. Practise them in the Lab\'s Conjunct Trainer.</p><div class="tiles">' +
      S.conjuncts.map(function (c) {
        return '<button type="button" class="tile" data-say="' + esc(c.ex.split(' ')[0]) + '"><span class="glyph">' + c.g + '</span><span class="rom">' + c.parts.join(' + ') + '</span><span class="ipa">' + esc(c.r) + '</span><span class="note">' + bnify(c.ex) + '. ' + bnify(c.n) + '</span></button>';
      }).join('') + '</div></div>' +
      '<div class="card"><h2>Digits</h2><div class="tiles">' + S.digits.map(function (d) {
        return '<button type="button" class="tile" data-say="' + d.g + '"><span class="glyph">' + d.g + '</span><span class="rom">' + d.v + '</span><span class="ipa">' + esc(d.r) + '</span></button>';
      }).join('') + '</div><p class="small" style="margin-top:12px">' + esc(S.digitNote) + '</p></div></details>';
  };

  /* ---------- Sound & voice ----------
   * Choose and slow down the device voice, or record a real one. Recordings live in this browser only
   * (IndexedDB) and travel to another phone as a file: they are never part of the public site. */
  function voiceGroups() {
    var g = [];
    units().forEach(function (u) {
      [1, 2, 3].forEach(function (lv) {
        var it = levelInfo(u, lv).words.map(function (i) { var w = u.vocab[i]; return [sayable(w.bn), w.roman, w.gloss]; });
        u.sentences.forEach(function (s) { if (s.lv === lv) it.push([s.bn.join(' '), s.roman, s.gloss]); });
        g.push({ id: u.id + ':' + lv, name: u.title + ', level ' + lv, items: it });
      });
      if (u.talk) g.push({ id: u.id + ':talk', name: u.title + ', conversation', items: u.talk.lines.map(function (l) { return [l[1], l[2], l[3]]; }) });
    });
    var seen = {}, letters = [];
    (window.DATA_SCRIPT_PATH || []).forEach(function (st) {
      st.letters.forEach(function (l) { sayLetter(l[0], l[2]).split('|').concat([l[2]]).forEach(function (t) { if (!seen[t]) { seen[t] = 1; letters.push([t, t === l[2] ? l[3] : l[1], t === l[2] ? l[4] : 'the letter alone, held a little long']); } }); });
      st.read.forEach(function (w) { if (!seen[w[0]]) { seen[w[0]] = 1; letters.push([w[0], w[1], w[2]]); } });
    });
    g.push({ id: 'letters', name: 'Script School letters and words', items: letters });
    g.push({ id: 'pairs', name: 'Lab: sound pairs', items: [].concat.apply([], window.DATA_LAB.minimalPairs.map(function (p) { return [[p.a.bn, p.a.r, p.a.g], [p.b.bn, p.b.r, p.b.g]]; })) });
    return g;
  }
  views.voice = function (root, arg) {
    var vs = bnVoices(), groups = voiceGroups(), g = groups.find(function (x) { return x.id === arg; }) || groups[0], all = {};
    groups.forEach(function (x) { x.items.forEach(function (i) { all[clipKey(i[0])] = 1; }); });
    function count(items) { return items.filter(function (i) { return clips[clipKey(i[0])]; }).length; }
    function haveAll() { return Object.keys(all).filter(function (k) { return clips[k]; }).length; }
    var test = 'বিয়ে|বাড়ি|আমি ভালো আছি';
    root.innerHTML = '<div class="section-head"><h1>Sound &amp; voice</h1></div>' +
      '<div class="card"><h2>The voice on this device</h2>' + (vs.length
        ? '<div class="row"><label>Voice <select id="voicesel">' + vs.map(function (v) { return '<option value="' + esc(v.name) + '"' + (bnVoice && v.name === bnVoice.name ? ' selected' : '') + '>' + esc(v.name + ' (' + v.lang + ')') + '</option>'; }).join('') + '</select></label>' +
          '<label>Speed <select id="ratesel">' + [[0.55, 'Very slow'], [0.75, 'Slow'], [0.9, 'Normal'], [1, 'Fast']].map(function (r) { return '<option value="' + r[0] + '"' + (state.settings.rate === r[0] ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></label>' +
          '<button type="button" class="btn teal small" data-test>🔊 Test</button></div><p class="small muted">The test says <i>biye</i> (bee-yeh), <i>baṛi</i> (bah-ree), <i>ami bhalo achhi</i>. If a voice still swallows sounds, try another one here, or download a better one below.</p>'
        : '<p>🔇 There is no Bengali voice on this device yet.</p>') +
      '<details' + (vs.length ? '' : ' open') + '><summary><b>How to add a better Bengali voice</b></summary><ul>' + window.DATA_LAB.voiceHelp.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></details></div>' +
      '<div class="card"><h2>👂 The vowels, by ear</h2><p class="muted small">Bengali vowels are short and clean. Hear each one alone, then inside a word.</p><div class="ear">' +
      [['অ', 'ô', 'aw, as in "saw"', 'জল', 'jôl', 'water'], ['আ', 'a', 'ah, as in "father"', 'মা', 'ma', 'mother'], ['ই', 'i', 'ee, as in "see"', 'দিদি', 'didi', 'older sister'], ['উ', 'u', 'oo, as in "moon"', 'দুধ', 'dudh', 'milk'], ['এ', 'e', 'ay without the glide, like "bed"', 'কে', 'ke', 'who'], ['অ্যা', 'æ', 'a, as in "cat"', 'এক', 'æk', 'one'], ['ও', 'o', 'oh, cut short', 'বোন', 'bon', 'sister']].map(function (v) {
        return '<div class="ear-row"><b>' + v[1] + '</b><span>' + v[2] + '<br><small class="muted">' + v[4] + ', ' + v[5] + '</small></span>' + speakBtn(v[0] + '|' + v[0] + '|' + v[3], 'Play ' + v[1], true) + '</div>';
      }).join('') + '</div></div>' +
      '<div class="card"><h2>🎙️ Record a real voice</h2><p>A native speaker beats any computer. Record words here and the app plays them instead of the device voice, everywhere. Then send the file to the other phone and import it there. Recordings stay on the devices you put them on.</p>' +
      '<p class="small"><b data-total></b></p><div class="row"><button type="button" class="btn secondary small" data-vexport>⬇ Save voice file</button><label class="btn secondary small file-btn">⬆ Import voice file<input type="file" accept=".json,application/json" data-vimport></label></div><p class="small" data-vmsg role="status"></p>' +
      (canRecord() ? '' : '<p class="small muted">This browser cannot record here. Importing a voice file still works.</p>') +
      '<label>Words to record <select id="vgroup">' + groups.map(function (x) { return '<option value="' + x.id + '"' + (x === g ? ' selected' : '') + '>' + esc(x.name) + ' (' + count(x.items) + '/' + x.items.length + ')</option>'; }).join('') + '</select></label>' +
      '<div data-vlist></div></div>';
    var msg = $('[data-vmsg]', root), list = $('[data-vlist]', root);
    function row(i) {
      var it = g.items[i], has = !!clips[clipKey(it[0])];
      return '<div class="rec-row" data-row="' + i + '"><div><span class="bn">' + esc(it[0]) + '</span><br><span class="small"><i>' + esc(it[1]) + '</i> · ' + esc(it[2]) + '</span></div><div class="rec-btns">' +
        (canRecord() ? '<button type="button" class="icon-btn" data-rec aria-label="Record ' + esc(it[1]) + '">' + (has ? '🔴' : '🎙️') + '</button>' : '') +
        (has ? '<button type="button" class="icon-btn" data-play aria-label="Play recording">▶</button><button type="button" class="icon-btn" data-del aria-label="Delete recording">🗑</button>' : '') + '</div></div>';
    }
    function draw() { list.innerHTML = g.items.map(function (_, i) { return row(i); }).join(''); total(); }
    function total() { $('[data-total]', root).textContent = haveAll() + ' of ' + Object.keys(all).length + ' recorded on this device'; }
    function redraw(i) { var r = $('[data-row="' + i + '"]', list); if (r) r.outerHTML = row(i); total(); }
    list.onclick = function (e) {
      var r = e.target.closest('[data-row]');
      if (!r) return;
      var i = +r.getAttribute('data-row'), text = g.items[i][0];
      if (e.target.closest('[data-play]')) return playBlob(clips[clipKey(text)]);
      if (e.target.closest('[data-del]')) return saveClip(text, null, function () { redraw(i); });
      if (!e.target.closest('[data-rec]')) return;
      toggleRecord(function (st, blob) {
        var b = $('[data-row="' + i + '"] [data-rec]', list);
        if (b) { b.classList.toggle('recording', st === 'recording'); b.textContent = st === 'recording' ? '⏹' : '🎙️'; }
        if (st === 'error') msg.textContent = 'The microphone is not available. Check the permission for this site.';
        if (st === 'done') saveClip(text, blob, function (ok) { if (!ok) { msg.textContent = 'That recording could not be saved on this device.'; return; } redraw(i); playBlob(blob); });
      });
    };
    $('#vgroup', root).onchange = function () { go('voice', this.value); };
    if (vs.length) {
      $('#voicesel', root).onchange = function () { state.settings.voice = this.value; save(); findVoice(); };
      $('#ratesel', root).onchange = function () { state.settings.rate = +this.value; save(); };
      $('[data-test]', root).onclick = function () { speak(test); };
    }
    $('[data-vexport]', root).onclick = function () {
      var keys = Object.keys(clips), out = { app: 'bhasha-bondhu-voice', version: 1, clips: {} }, left = keys.length;
      if (!left) { msg.textContent = 'Nothing is recorded yet.'; return; }
      keys.forEach(function (k) {
        var fr = new FileReader();
        fr.onload = function () { out.clips[k] = fr.result; if (!--left) ship(); };
        fr.onerror = function () { if (!--left) ship(); };
        fr.readAsDataURL(clips[k]);
      });
      function ship() {
        var a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(out)], { type: 'application/json' }));
        a.href = url; a.download = 'bhasha-bondhu-voice.json'; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
        msg.textContent = 'Saved ' + plural(Object.keys(out.clips).length, 'recording') + '. Send the file to the other phone, then choose Import voice file there.';
      }
    };
    $('[data-vimport]', root).onchange = function () {
      if (!this.files[0]) return;
      var fr = new FileReader();
      fr.onload = function () {
        var d; try { d = JSON.parse(fr.result); } catch (e) { d = null; }
        if (!d || d.app !== 'bhasha-bondhu-voice' || !d.clips) { msg.textContent = 'That is not a Bhasha Bondhu voice file.'; return; }
        var keys = Object.keys(d.clips), left = keys.length, good = 0;
        if (!left) msg.textContent = 'That voice file is empty.';
        function one(ok) { if (ok) good++; if (!--left) { if (current.view === 'voice') render(); toast('🎙️', 'Imported ' + good + ' of ' + plural(keys.length, 'recording') + '.'); } }
        keys.forEach(function (k) {
          var blob = null;
          try {
            var m = /^data:(audio\/[^,]*);base64,(.+)$/.exec(d.clips[k]), raw = atob(m[2]), u8 = new Uint8Array(raw.length);
            for (var i = 0; i < raw.length; i++) u8[i] = raw.charCodeAt(i);
            blob = new Blob([u8], { type: m[1] });
          } catch (e) { /* counted as not imported */ }
          if (blob) saveClip(k, blob, one); else one(false);
        });
      };
      fr.readAsText(this.files[0]);
    };
    draw();
  };

  /* ---------- The Lab ---------- */
  // Rule-based conjugation engine (SPEC §7).
  function pickStem(v, t, p) {
    if (v.cls === 'C') {
      if (t === 'perfect') return { s: v.perf, high: true };
      if (v.vowel === 'a') return { s: v.low, high: false };         // a-roots only raise in the perfect
      if (t === 'present' && p >= 2) return { s: v.low, high: false }; // তুমি/সে/আপনি keep the low stem
      return { s: v.high, high: true };
    }
    // vowel-final roots
    if (t === 'present' || t === 'future') return { s: v.low, high: false };
    if (t === 'continuous') return { s: v.cont || v.low, high: !!v.cont };
    if (t === 'perfect') return { s: v.perf, high: v.perf[1] !== v.low[1] };
    return { s: v.high, high: v.high[1] !== v.low[1] };              // past, habitual
  }
  function conjugate(v, t, p) {
    var stem = pickStem(v, t, p);
    if (v.over && v.over[t]) {
      var o = v.over[t][p];
      var high = (v.overHigh && v.overHigh[t]) || (v.high[0] !== v.low[0] && o[0].indexOf(v.high[0]) === 0);
      return { bn: o[0], ro: o[1], high: !!high, irregular: true };
    }
    var e = window.DATA_LAB.endings[v.cls][t][p];
    return { bn: stem.s[0] + e[0], ro: stem.s[1] + e[1], high: stem.high };
  }
  function runSelfTests() {
    var L = window.DATA_LAB, pids = L.persons.map(function (p) { return p.id; }), fails = [];
    L.selfTests.forEach(function (tc) {
      var v = L.verbs.find(function (x) { return x.inf === tc[0]; });
      var got = v ? conjugate(v, tc[1], pids.indexOf(tc[2])).bn : '(no verb)';
      if (got !== tc[3]) fails.push(tc[0] + ' ' + tc[1] + ' ' + tc[2] + ': expected ' + tc[3] + ', got ' + got);
    });
    return { total: L.selfTests.length, fails: fails };
  }
  window.BB_selfTest = runSelfTests;

  views.lab = function (root, tab) {
    var L = window.DATA_LAB;
    tab = tab || 'conj';
    var header = Math.random() < 0.6
      ? hostBubble('hankBell', bnify(pick(L.hankLines)), 'hank')
      : '<div class="card scene-card">' + dog('hankPounce', 420) + '<p class="caption">' + esc(L.hankPounceCaption) + '</p></div>';
    root.innerHTML = '<div class="section-head"><h1>The Lab</h1><span class="muted small">hosted by Hank</span></div>' + header +
      '<div class="pills" role="tablist">' +
      [['conj', '⚙️ Verb Conjugator'], ['conjunct', '🧱 Conjunct Trainer'], ['pairs', '👂 Minimal Pairs']].map(function (t) {
        return '<button type="button" class="pill' + (t[0] === tab ? ' active' : '') + '" data-tab="' + t[0] + '" role="tab" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</button>';
      }).join('') + '</div><div id="labtool"></div>';
    var tool = $('#labtool', root);
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]');
      if (b) {
        $all('[data-tab]', root).forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
        try { history.replaceState(null, '', '#/lab/' + b.getAttribute('data-tab')); } catch (err) { /* file:// */ }
        current.arg = b.getAttribute('data-tab');
        showTool(b.getAttribute('data-tab'));
      }
    });
    function showTool(t) { tool.innerHTML = ''; var div = document.createElement('div'); tool.appendChild(div); ({ conj: labConjugator, conjunct: labConjunct, pairs: labPairs })[t](div); }
    showTool(tab);
  };

  function labConjugator(box) {
    var L = window.DATA_LAB, st = runSelfTests();
    box.innerHTML = '<div class="card"><div class="row" style="justify-content:space-between"><label class="row">Verb: <select id="verbsel">' +
      L.verbs.map(function (v, i) { return '<option value="' + i + '">' + v.inf + ' — ' + esc(v.roman) + ' (' + esc(v.gloss) + ')</option>'; }).join('') + '</select></label>' +
      '<span class="selftest ' + (st.fails.length ? 'fail' : 'pass') + '" title="' + esc(st.fails.join('\n')) + '">' + (st.fails.length ? '✗ ' + st.fails.length + ' of ' + st.total + ' self-tests failing' : '✓ ' + st.total + '/' + st.total + ' self-tests pass') + '</span></div>' +
      '<div id="conjout" style="margin-top:14px"></div></div>';
    function showVerb(i) {
      var v = L.verbs[i];
      state.counters.conjViews++; save();
      $('#conjout', box).innerHTML =
        '<p><span class="bn" style="font-size:1.4rem;font-weight:700">' + v.inf + '</span> <i>' + esc(v.roman) + '</i> — ' + esc(v.gloss) + ' · <span class="small muted">' + (v.cls === 'C' ? 'consonant-final root' : 'vowel-final root') + '</span></p>' +
        '<div class="table-wrap"><table class="conj-table"><tr><th>Tense</th>' + L.persons.map(function (p) { return '<th><span class="bn">' + p.bn + '</span><br><span class="muted">' + esc(p.en) + '</span></th>'; }).join('') + '</tr>' +
        L.tenses.map(function (t) {
          return '<tr><th>' + esc(t.en) + '</th>' + L.persons.map(function (p, pi) {
            var f = conjugate(v, t.id, pi);
            return '<td class="' + (f.high ? 'high' : '') + '"><span class="bn">' + f.bn + '</span><span class="rom">' + esc(f.ro) + (f.irregular ? ' *' : '') + '</span></td>';
          }).join('') + '</tr>';
        }).join('') + '</table></div>' +
        '<p class="small" style="margin-top:10px"><span class="legend-swatch"></span> raised ("high") stem — vowel harmony at work. ' + (v.over ? '* irregular form. ' : '') + '</p>' +
        '<div class="capsule" style="margin-top:8px"><p style="margin:0">' + bnify(v.note) + '</p></div>';
    }
    $('#verbsel', box).addEventListener('change', function (e) { showVerb(+e.target.value); });
    showVerb(0);
  }

  function labConjunct(box) {
    var S = window.DATA_SCRIPT, letters = [];
    S.consonantGroups.forEach(function (g) { g.letters.forEach(function (l) { if (!/[ংঃঁৎ]/.test(l.g)) letters.push(l.g); }); });
    var order = shuffle(S.conjuncts), i = 0, score = 0, tries = 0;
    function show() {
      var c = order[i % order.length], picked = [];
      var opts = shuffle(c.parts.concat(shuffle(letters.filter(function (l) { return c.parts.indexOf(l) < 0; })).slice(0, 6)));
      box.innerHTML = '<div class="card center"><p class="exercise-kind">Which two letters make this conjunct?</p><div class="big-conjunct">' + c.g + '</div>' +
        '<p class="muted small">as in ' + bnify(c.ex) + '</p><div class="choices" style="grid-template-columns:repeat(4,1fr)">' +
        opts.map(function (o) { return '<button type="button" class="choice bnc" data-l="' + o + '">' + o + '</button>'; }).join('') + '</div>' +
        '<div data-fb></div><p class="small muted" style="margin-top:10px">Score this round: ' + score + '/' + tries + ' · total correct: ' + state.counters.conjunctsCorrect + '</p></div>';
      box.onclick = function (e) {
        var b = e.target.closest('[data-l]');
        if (e.target.closest('[data-next]')) { i++; show(); return; }
        if (!b || b.disabled || picked.length >= 2) return;
        b.disabled = true; b.classList.add('correct'); picked.push(b.getAttribute('data-l'));
        if (picked.length === 2) {
          var ok = picked.slice().sort().join() === c.parts.slice().sort().join();
          tries++;
          if (ok) { score++; state.counters.conjunctsCorrect++; addXP(2); save(); }
          $all('[data-l]', box).forEach(function (x) {
            x.disabled = true;
            var isPart = c.parts.indexOf(x.getAttribute('data-l')) >= 0;
            x.classList.toggle('correct', isPart);
            x.classList.toggle('wrong', !isPart && picked.indexOf(x.getAttribute('data-l')) >= 0);
          });
          $('[data-fb]', box).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fb-dog">' + dog(ok ? 'hankWise' : 'momoSeal', 56) + '</div><div class="fb-text"><b>' + (ok ? 'Ding! Correct.' : 'Two dings: not quite.') + '</b> <span class="bn">' + c.g + '</span> = <span class="bn">' + c.parts.join(' + ') + '</span>. ' + bnify(c.n) + '</div><button type="button" class="btn" data-next>Next →</button></div>';
        }
      };
    }
    show();
  }

  function labPairs(box) {
    var L = window.DATA_LAB;
    if (!L.minimalPairs.every(function (p) { return canSay(p.a.bn) && canSay(p.b.bn); })) {
      box.innerHTML = '<div class="card"><h3>🔇 No Bengali voice on this device</h3><p>Minimal pairs need a Bengali text-to-speech voice. Until you install one, here are the pairs as study cards — say each one aloud, exaggerating the puff of air on the aspirated sound. Hold a tissue in front of your mouth: it should flutter for <i>kh</i>, <i>bh</i>, <i>dh</i>… and stay still for <i>k</i>, <i>b</i>, <i>d</i>.</p>' +
        '<details><summary><b>How to install a Bengali voice</b></summary><ul>' + L.voiceHelp.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></details></div>' +
        '<div class="grid wide">' + L.minimalPairs.map(function (p) {
          return '<div class="card tight"><p class="exercise-kind">' + esc(p.contrast) + '</p><div class="pair-cards"><div class="pair-card"><span class="bn">' + p.a.bn + '</span><i>' + esc(p.a.r) + '</i><br><span class="small">' + esc(p.a.g) + '</span></div><div class="pair-card"><span class="bn">' + p.b.bn + '</span><i>' + esc(p.b.r) + '</i><br><span class="small">' + esc(p.b.g) + '</span></div></div>' + (p.joke ? '<p class="small muted center" style="margin:8px 0 0">' + esc(p.joke) + '</p>' : '') + '</div>';
        }).join('') + '</div>';
      return;
    }
    var order = shuffle(L.minimalPairs), i = 0;
    function show() {
      var p = order[i % order.length], target = Math.random() < 0.5 ? 'a' : 'b', done = false;
      box.innerHTML = '<div class="card center"><p class="exercise-kind">' + esc(p.contrast) + ' — which one did you hear?</p><p><button type="button" class="btn teal" data-say="' + p[target].bn + '">🔊 Play again</button></p>' +
        '<div class="pair-cards">' + ['a', 'b'].map(function (k) { return '<button type="button" class="pair-card" data-k="' + k + '"><span class="bn">' + p[k].bn + '</span><i>' + esc(p[k].r) + '</i><br><span class="small">' + esc(p[k].g) + '</span></button>'; }).join('') + '</div>' +
        '<div data-fb></div><p class="small muted">Total correct: ' + state.counters.pairsCorrect + '</p></div>';
      setTimeout(function () { speak(p[target].bn); }, 200);
      box.onclick = function (e) {
        if (e.target.closest('[data-next]')) { i++; show(); return; }
        var b = e.target.closest('[data-k]');
        if (!b || done) return;
        done = true;
        var ok = b.getAttribute('data-k') === target;
        if (ok) { state.counters.pairsCorrect++; addXP(2); save(); }
        $all('[data-k]', box).forEach(function (x) { x.classList.add(x.getAttribute('data-k') === target ? 'correct' : 'wrong'); });
        $('[data-fb]', box).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fb-text"><b>' + (ok ? 'Golden ear!' : 'It was ' + p[target].bn + ' ' + p[target].r + '.') + '</b>' + (p.joke ? ' (' + esc(p.joke) + ')' : '') + '</div><button type="button" class="btn" data-next>Next →</button></div>';
      };
    }
    show();
  }

  /* ---------- Word Roots ---------- */
  views.roots = function (root, strand) {
    var R = window.DATA_ROOTS;
    strand = strand || R.strands[0].id;
    if (!state.visited.roots) { state.visited.roots = true; save(); }
    root.innerHTML = '<div class="section-head"><h1>Word Roots</h1></div><div class="card"><p>' + R.intro + '</p></div>' +
      hostBubble('hankWise', esc(R.hank), 'hank') +
      '<div class="pills">' + R.strands.map(function (s) { return '<button type="button" class="pill' + (s.id === strand ? ' active' : '') + '" data-strand="' + s.id + '">' + s.emoji + ' ' + esc(s.title) + '</button>'; }).join('') + '</div>' +
      '<div class="grid wide" id="rootcards"></div>';
    function showStrand(id) {
      $('#rootcards', root).innerHTML = R.cards.filter(function (c) { return c.strand === id; }).map(function (c) { return rootCard(c); }).join('');
      $all('[data-strand]', root).forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-strand') === id); });
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-strand]');
      if (b) { showStrand(b.getAttribute('data-strand')); try { history.replaceState(null, '', '#/roots/' + b.getAttribute('data-strand')); } catch (err) { /* */ } current.arg = b.getAttribute('data-strand'); }
    });
    showStrand(strand);
  };

  /* ---------- Review ---------- */
  var EPISODE_TITLES = ['The Classifier Clash', 'A Very Vowel-Harmony Reunion', 'Conjuncts & Consequences', 'The Monsoon of Memory',
    'Love Island: Genitive Villa', 'The Great Bengali Bake-Off', 'Survivor: Sundarbans', 'Keeping Up with the Kinship Terms',
    'The Real Housewords of Kolkata', '90 Day Fiancé: তুমি Edition', 'The Masked Lemma', 'Too Hot to Conjugate'];
  var CONFESSIONALS = ['The judges exchange a look.', 'Penny raises one frosted eyebrow.', 'Momo is rooting for you from the couch.',
    'Dramatic zoom. Tense music.', 'The studio audience holds its breath.', 'Somewhere, a tail stops mid-wag.',
    'This word came here to WIN.', "Confessional cam: 'I just don't know who to trust.'"];

  views.review = function (root, tab) {
    tab = tab === 'cards' ? 'cards' : 'series';
    root.innerHTML = '<div class="section-head"><h1>Review</h1></div><div class="pills">' +
      '<button type="button" class="pill' + (tab === 'series' ? ' active' : '') + '" data-rtab="series">🎬 The Series</button>' +
      '<button type="button" class="pill' + (tab === 'cards' ? ' active' : '') + '" data-rtab="cards">🃏 Cue Cards</button></div><div id="rbody"></div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rtab]');
      if (b) go('review', b.getAttribute('data-rtab') === 'cards' ? 'cards' : null);
    });
    var body = $('#rbody', root);
    if (tab === 'cards') cueCards(body); else theSeries(body);
  };

  function glossPool() {
    var all = [];
    units().forEach(function (u) { u.vocab.forEach(function (w) { if (all.indexOf(w.gloss) < 0) all.push(w.gloss); }); });
    return all;
  }

  function theSeries(body) {
    var due = dueKeys(), learned = learnedKeys().length;
    if (!due.length) {
      body.innerHTML = '<div class="card center">' + dog('pennyStretch', 240) +
        (learned ? '<h2>No episode tonight</h2><p>All ' + plural(learned, 'word') + ' are resting between seasons. Hank will ring the bell when the next one is due.</p>'
          : '<h2>No contestants yet</h2><p>The villa is empty. Learn some words in Lessons and they will be cast in the next season.</p>') +
        '<div class="row" style="justify-content:center"><button type="button" class="btn" data-gocards>🃏 Practice with cue cards</button><button type="button" class="btn secondary" data-golessons>Go to lessons</button></div></div>';
      body.querySelector('[data-gocards]').onclick = function () { go('review', 'cards'); };
      body.querySelector('[data-golessons]').onclick = function () { go('lessons'); };
      return;
    }
    var cast = due.slice(0, 15), epNo = state.counters.episodes + 1, title = EPISODE_TITLES[(epNo - 1) % EPISODE_TITLES.length];
    var survivors = [], eliminated = [], i = 0;
    body.innerHTML = '<div class="card episode-banner"><p class="ep">Episode ' + epNo + '</p><h2>' + bnify(title) + '</h2><p>Tonight: ' + plural(cast.length, 'word') + ' re-enter the villa…</p>' +
      '<div class="hero-dogs" style="min-height:0">' + dog('momoHappy', 90) + dog('pennyWise', 90) + '</div><p class="small" style="opacity:.8">Your hosts: Momo &amp; Penny</p>' +
      '<button type="button" class="btn" data-start>Roll the tape ▶</button></div>';
    body.querySelector('[data-start]').onclick = showCard;
    var pool = glossPool();
    function showCard() {
      var item = wordByKey(cast[i]), w = item.word, done = false;
      var opts = shuffle([w.gloss].concat(shuffle(item.unit.vocab.map(function (v) { return v.gloss; }).concat(pool).filter(function (g, k, a) { return g !== w.gloss && a.indexOf(g) === k; })).slice(0, 3)));
      body.innerHTML = '<div class="practice"><div class="progress"><span style="width:' + (100 * i / cast.length) + '%"></span></div><p class="confessional">' + esc(pick(CONFESSIONALS)) + '</p>' +
        '<div class="card"><p class="exercise-kind">Contestant ' + (i + 1) + ' of ' + cast.length + ' · ' + item.unit.emoji + ' ' + esc(item.unit.title) + '</p>' + wordFace(w) + '<div class="center">' + speakBtn(sayable(w.bn), 'Play', true) + '</div>' +
        '<div class="choices">' + opts.map(function (o) { return '<button type="button" class="choice" data-g="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><div data-fb></div></div></div>';
      body.onclick = function (e) {
        if (e.target.closest('[data-next]')) { i++; if (i < cast.length) showCard(); else ceremony(); return; }
        var b = e.target.closest('[data-g]');
        if (!b || done) return;
        done = true;
        var ok = b.getAttribute('data-g') === w.gloss;
        $all('[data-g]', body).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-g') === w.gloss) x.classList.add('correct'); });
        if (!ok) b.classList.add('wrong');
        gradeSRS(cast[i], ok);
        state.counters.reviews++;
        if (ok) { addXP(3); survivors.push(w); } else { touchStreak(); eliminated.push(w); }
        save();
        $('[data-fb]', body).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fb-dog">' + dog(ok ? pick(['momoHappy', 'pennyHappy']) : 'momoSeal', 60) + '</div><div class="fb-text"><b>' +
          (ok ? 'Survivor! +3 XP' : 'Eliminated.') + '</b> ' + wordInline(w) + (ok ? '' : '<br><span class="small">Back in the villa in 10 minutes.</span>') +
          '</div><button type="button" class="btn" data-next>' + (i + 1 < cast.length ? 'Next contestant →' : 'To the ceremony 🌹') + '</button></div>';
        $('[data-next]', body).focus();
      };
    }
    function ceremony() {
      state.counters.episodes++;
      touchStreak();
      save();
      function li(w) { return '<li>' + wordInline(w) + '</li>'; }
      body.onclick = null;
      body.innerHTML = '<div class="card ceremony"><h2 class="center">🌹 The Elimination Ceremony</h2><p class="center muted">Episode ' + state.counters.episodes + ': ' + bnify(title) + '</p>' +
        '<div class="grid wide"><div><h3>Survivors (' + survivors.length + ')</h3><ul>' + (survivors.map(li).join('') || '<li class="muted">Nobody. Dramatic.</li>') + '</ul></div>' +
        '<div><h3>Eliminated (' + eliminated.length + ')</h3><ul>' + (eliminated.map(li).join('') || '<li class="muted">A clean sweep!</li>') + '</ul></div></div>' +
        '<div class="center" style="margin-top:14px">' + dog('pennyNap', 220) + '<p class="small muted"><i>Penny is asleep at the reunion.</i></p></div>' +
        '<div class="row" style="justify-content:center"><button type="button" class="btn" data-more>Next episode</button><button type="button" class="btn secondary" data-home>Home</button></div></div>';
      body.querySelector('[data-more]').onclick = function () { go('review'); };
      body.querySelector('[data-home]').onclick = function () { go('home'); };
    }
  }

  // Cue Cards: pure practice, NEVER touches state.srs.
  function cueCards(body) {
    var learned = learnedKeys().map(wordByKey);
    var decks = [];
    if (learned.length) decks.push({ id: 'learned', emoji: '⭐', title: 'My learned words', words: learned.map(function (x) { return x.word; }) });
    units().forEach(function (u) { decks.push({ id: u.id, emoji: u.emoji, title: u.title, words: u.vocab.slice() }); });
    var everything = [];
    units().forEach(function (u) { u.vocab.forEach(function (w) { everything.push(w); }); });
    decks.push({ id: 'all', emoji: '🎲', title: 'Everything, shuffled', words: everything });
    var chosen = null, side = 'bn';

    function setup() {
      body.innerHTML = hostBubble('pennyWise', "Penny's study hall. No scores, no schedule, no elimination ceremony. Hank has been asked to wait outside. He is ringing the bell from the hallway.") +
        '<div class="card"><h3>1. Pick a deck</h3><div class="grid">' + decks.map(function (d) {
          return '<button type="button" class="card tight deck-tile' + (chosen === d ? ' selected' : '') + '" data-deck="' + d.id + '"><span style="font-size:1.4rem">' + d.emoji + '</span> <b>' + esc(d.title) + '</b><div class="count">' + plural(d.words.length, 'card') + '</div></button>';
        }).join('') + '</div></div>' +
        '<div class="card"><h3>2. Which side up?</h3><div class="pills">' +
        [['bn', 'বাংলা → English'], ['en', 'English → বাংলা'], ['mix', '🔀 Mixed']].map(function (s) { return '<button type="button" class="pill' + (side === s[0] ? ' active' : '') + '" data-side="' + s[0] + '">' + bnify(s[1]) + '</button>'; }).join('') +
        '</div><button type="button" class="btn" data-go2' + (chosen ? '' : ' disabled') + '>Shuffle &amp; start</button></div>';
      body.onclick = function (e) {
        var d = e.target.closest('[data-deck]'), s = e.target.closest('[data-side]');
        if (d) { chosen = decks.find(function (x) { return x.id === d.getAttribute('data-deck'); }); setup(); }
        if (s) { side = s.getAttribute('data-side'); setup(); }
        if (e.target.closest('[data-go2]') && chosen) run(chosen.words);
      };
    }

    function backNote(w) {
      var n = w.nerd || {}, t = n.etym || n.use || n.morph || '';
      var m = /^.*?[.!?](\s|$)/.exec(t);
      return m ? m[0] : t;
    }

    function run(words) {
      var queue = shuffle(words).map(function (w) { return { w: w, up: side === 'mix' ? (Math.random() < 0.5 ? 'bn' : 'en') : side }; });
      var total = queue.length, got = 0, again = 0, tricky = [], flipped = false;
      function card() {
        if (!queue.length) return end();
        var c = queue[0], w = c.w;
        flipped = false;
        body.innerHTML = '<p class="card-progress">' + plural(queue.length, 'card') + ' left · ✓ ' + got + ' got it · ↺ ' + again + ' to revisit</p>' +
          '<div class="flashcard-wrap"><button type="button" class="flashcard" aria-label="Flip card"><div class="face front">' +
          (c.up === 'bn' ? (scriptOn() ? '<div class="big-bn">' + esc(w.bn) + '</div>' : '<div class="big-en">' + esc(w.roman) + '</div>') : '<div class="big-en">' + esc(w.gloss) + '</div>') +
          '<div class="hint">tap or press Space to flip</div></div><div class="face back"><div class="big-en">' + esc(w.gloss) + '</div>' + (scriptOn() ? '<div class="big-bn" style="font-size:1.9rem">' + esc(w.bn) + '</div>' : '<div class="meet-pic small-pic" aria-hidden="true">' + w.pic + '</div>') + '<div><i>' + esc(w.roman) + '</i> ' + speakBtn(sayable(w.bn), 'Play') + '</div>' +
          '<p class="small muted" style="margin-top:8px">' + bnify(backNote(w)) + '</p></div></button></div>' +
          '<div class="row" style="justify-content:center"><button type="button" class="btn secondary" data-again disabled>↺ Again</button><button type="button" class="btn teal" data-got disabled>✓ Got it</button></div>' +
          '<p class="center small muted keys-hint" style="margin-top:8px"><kbd>Space</kbd> flip · <kbd>←</kbd> again · <kbd>→</kbd> got it</p>' +
          '<p class="center small muted touch-hint" style="margin-top:8px">Tap to flip · swipe → got it · swipe ← again</p>';
      }
      function flip() {
        var f = $('.flashcard', body);
        if (!f) return;
        flipped = !flipped;
        f.classList.toggle('flipped', flipped);
        $('[data-again]', body).disabled = $('[data-got]', body).disabled = false;
        if (flipped && queue[0].up === 'en') speak(sayable(queue[0].w.bn));
      }
      function answer(ok) {
        if ($('[data-got]', body).disabled) return;
        var c = queue.shift();
        if (ok) got++; else { again++; queue.push(c); if (tricky.indexOf(c.w) < 0) tricky.push(c.w); }
        card();
      }
      function end() {
        var perfect = tricky.length === 0, xp = Math.max(1, Math.round(total / 3));
        addXP(xp);
        state.counters.cueCards += total;
        save();
        document.removeEventListener('keydown', keys);
        body.innerHTML = '<div class="card center">' + dog(perfect ? 'momoChaseBall' : 'pennyHappy', perfect ? 420 : 160) +
          '<h2>' + (perfect ? 'A perfect run!' : 'Deck complete') + '</h2><p>' + plural(total, 'card') + ' · +' + xp + ' XP</p>' +
          (tricky.length ? '<div class="card tight" style="text-align:left"><h3>Tricky words</h3><ul>' + tricky.map(function (w) { return '<li>' + wordInline(w) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="row" style="justify-content:center">' + (tricky.length ? '<button type="button" class="btn" data-drill>Drill the tricky ones</button>' : '') +
          '<button type="button" class="btn secondary" data-reshuffle>Reshuffle this deck</button><button type="button" class="btn secondary" data-choose>Choose another deck</button></div></div>';
        body.onclick = function (e) {
          if (e.target.closest('[data-drill]')) run(tricky.slice());
          if (e.target.closest('[data-reshuffle]')) run(words);
          if (e.target.closest('[data-choose]')) setup();
        };
      }
      function keys(e) {
        if (!document.body.contains(body)) { document.removeEventListener('keydown', keys); return; }
        if (!$('.flashcard', body)) return;
        if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); flip(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); answer(true); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); answer(false); }
      }
      document.addEventListener('keydown', keys);
      // Phones: swipe a flipped card right for "got it", left for "again".
      var sx = null, sy = null;
      body.ontouchstart = function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } };
      body.ontouchend = function (e) {
        if (sx == null || !$('.flashcard', body)) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        sx = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (!flipped) { flip(); return; }
          var f = $('.flashcard', body);
          f.classList.add(dx > 0 ? 'swipe-right' : 'swipe-left');
          setTimeout(function () { answer(dx > 0); }, 160);
        }
      };
      body.onclick = function (e) {
        if (e.target.closest('[data-say]')) return;
        if (e.target.closest('.flashcard')) { flip(); return; }
        if (e.target.closest('[data-got]')) answer(true);
        if (e.target.closest('[data-again]')) answer(false);
      };
      card();
    }
    setup();
  }

  /* ---------- Family ---------- */
  function relById(id) { return window.DATA_FAMILY.relations.find(function (r) { return r.id === id; }); }
  views.family = function (root, mode) {
    var F = window.DATA_FAMILY;
    mode = mode === 'quiz' ? 'quiz' : 'tree';
    root.innerHTML = '<div class="section-head"><h1>Family</h1></div>' +
      hostBubble('pennyWise', 'Penny advises: in a Bengali family you address elders by relationship, not by name. Add the real people in your life and the tree will tell you what to call them.') +
      (state.family.some(function (p) { return p.relationId === 'her-mother'; }) ? hostBubble('hankWise', bnify(fill(PUPS().hank.mom)), 'hank') : '') +
      '<div class="pills"><button type="button" class="pill' + (mode === 'tree' ? ' active' : '') + '" data-fmode="tree">🌳 Family tree</button><button type="button" class="pill' + (mode === 'quiz' ? ' active' : '') + '" data-fmode="quiz">❓ Quiz me</button></div><div id="fbody"></div>';
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fmode]');
      if (b) go('family', b.getAttribute('data-fmode') === 'quiz' ? 'quiz' : null);
    });
    var body = $('#fbody', root);
    if (mode === 'quiz') familyQuiz(body); else familyTree(body);
  };

  function kinCard(p, r) {
    return '<div class="kin-card ' + r.side + '"><button type="button" class="icon-btn remove" title="Remove" aria-label="Remove ' + esc(p.name) + '" data-remove="' + p.id + '">✕</button>' +
      '<div class="name">' + esc(p.name) + '</div><div class="term">' + esc(r.bn) + ' <span class="small" style="font-family:var(--font-ui);font-weight:400"><i>' + esc(r.roman) + '</i></span></div>' +
      '<div class="small">' + esc(r.en) + '</div><div class="addr">Call them: ' + bnify(r.address) + '</div>' +
      (r.id === 'shala' ? '<div class="warning small">⚠️ শালা is also a common swear word — address him by name.</div>' : '') +
      '<div class="note">' + bnify(r.note) + '</div></div>';
  }
  function familyTree(body) {
    var F = window.DATA_FAMILY;
    var opts = F.groups.map(function (g) {
      return '<optgroup label="' + g.emoji + ' ' + esc(g.title) + '">' + F.relations.filter(function (r) { return r.group === g.id; }).map(function (r) {
        return '<option value="' + r.id + '">' + esc(r.en) + ' — ' + r.bn + ' (' + esc(r.roman) + ')</option>';
      }).join('') + '</optgroup>';
    }).join('');
    body.innerHTML = '<div class="card"><h3>Add a person</h3><form class="form-row" data-add><select required aria-label="Relationship" id="relsel">' + opts + '</select><input type="text" id="relname" required placeholder="Their name, e.g. Ruma" aria-label="Name" maxlength="40"><button class="btn" type="submit">Add</button></form>' +
      '<div id="relhint" class="small" style="margin-top:8px"></div></div>' +
      '<div class="side-legend" style="margin-bottom:12px"><span class="his">Arpan\'s side</span><span class="hers">Your side</span><span class="shared">Shared</span></div><div id="tree"></div>';
    function hint() {
      var r = relById($('#relsel', body).value);
      $('#relhint', body).innerHTML = r ? '<b>' + esc(r.bn) + '</b> <i>' + esc(r.roman) + '</i> · address: ' + bnify(r.address) +
        (r.id === 'shala' ? '<div class="warning" style="margin-top:8px">⚠️ Careful: <span class="bn">শালা</span> (shala) is also a common swear word. Arpan should address him by name.</div>' : '') : '';
    }
    function drawTree() {
      var people = state.family.map(function (p) { return { p: p, r: relById(p.relationId) }; }).filter(function (x) { return x.r; });
      $('#tree', body).innerHTML = F.generations.map(function (g) {
        var row = people.filter(function (x) { return x.r.gen === g.gen; });
        var honorary = g.gen === 1 ? F.honorary.map(function (h) {
          return '<div class="kin-card shared"><div class="name">' + bnify(h.name) + ' <span class="small muted">🐾 honorary daughter</span></div><div class="addr">Call her: <span class="bn">মা</span>, or her name</div><div class="note">' + esc(h.note) + '</div></div>';
        }).join('') : '';
        if (!row.length && !honorary) return '';
        return '<div class="gen-row"><h3>' + esc(g.title) + '</h3><div class="kin-cards">' + row.map(function (x) { return kinCard(x.p, x.r); }).join('') + honorary + '</div></div>';
      }).join('') + (people.length ? '' : '<p class="muted center">Your tree is empty so far — add Arpan\'s parents to begin. (Momo and Penny have already moved in.)</p>');
    }
    $('#relsel', body).addEventListener('change', hint);
    body.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#relname', body).value.trim();
      if (!name) return;
      state.family.push({ id: Date.now() + Math.floor(Math.random() * 1000), relationId: $('#relsel', body).value, name: name });
      save();
      $('#relname', body).value = '';
      drawTree();
    });
    body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-remove]');
      if (b) {
        var id = +b.getAttribute('data-remove');
        state.family = state.family.filter(function (p) { return p.id !== id; });
        save(); drawTree();
      }
    });
    hint(); drawTree();
  }

  function familyQuiz(body) {
    var F = window.DATA_FAMILY;
    var people = state.family.map(function (p) { return { p: p, r: relById(p.relationId) }; }).filter(function (x) { return x.r; });
    if (!people.length) {
      body.innerHTML = '<div class="card center"><p>The quiz asks about <b>your</b> family, so add some people to the tree first.</p><button type="button" class="btn" data-tree>Open the family tree</button></div>';
      body.querySelector('[data-tree]').onclick = function () { go('family'); };
      return;
    }
    var score = 0, asked = 0;
    function question() {
      var target = pick(people), q, answer, opts;
      var otherNames = people.filter(function (x) { return x.r.id !== target.r.id; }).map(function (x) { return x.p.name; });
      if (otherNames.length >= 1 && Math.random() < 0.5) {
        q = 'Who is your <span class="bn">' + esc(target.r.bn) + '</span> <i>' + esc(target.r.roman) + '</i>?';
        answer = target.p.name;
        opts = shuffle([answer].concat(shuffle(otherNames.filter(function (n, i, a) { return n !== answer && a.indexOf(n) === i; })).slice(0, 3)));
      } else {
        q = 'What do you call <b>' + esc(target.p.name) + '</b>? <span class="small muted">(' + esc(target.r.en) + ')</span>';
        answer = target.r.bn + ' (' + target.r.roman + ')';
        opts = shuffle([answer].concat(shuffle(F.relations.filter(function (r) { return r.bn !== target.r.bn; }).map(function (r) { return r.bn + ' (' + r.roman + ')'; })).slice(0, 3)));
      }
      var done = false;
      body.innerHTML = '<div class="card practice"><p class="exercise-kind">Family quiz · ' + score + '/' + asked + '</p><p class="prompt-en" style="font-size:1.3rem">' + q + '</p>' +
        '<div class="choices">' + opts.map(function (o) { return '<button type="button" class="choice" data-a="' + esc(o) + '">' + bnify(o) + '</button>'; }).join('') + '</div><div data-fb></div></div>';
      body.onclick = function (e) {
        if (e.target.closest('[data-next]')) { question(); return; }
        var b = e.target.closest('[data-a]');
        if (!b || done) return;
        done = true; asked++;
        var ok = b.getAttribute('data-a') === answer;
        $all('[data-a]', body).forEach(function (x) { x.disabled = true; if (x.getAttribute('data-a') === answer) x.classList.add('correct'); });
        if (!ok) b.classList.add('wrong');
        if (ok) { score++; state.counters.familyQuizCorrect++; addXP(2); } else touchStreak();
        save();
        $('[data-fb]', body).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="fb-dog">' + dog(ok ? 'pennyHappy' : 'momoSeal', 56) + '</div><div class="fb-text"><b>' + (ok ? 'Correct!' : 'Not quite.') + '</b> ' +
          esc(target.p.name) + ' is your <span class="bn">' + esc(target.r.bn) + '</span> (' + esc(target.r.en) + ') — call them ' + bnify(target.r.address) + '.' +
          (target.r.id === 'shala' ? '<br><span class="small">⚠️ Remember: শালা is also a swear word — use his name.</span>' : '') + '</div><button type="button" class="btn" data-next>Next →</button></div>';
      };
    }
    question();
  }

  /* ---------- Stats ---------- */
  views.stats = function (root) {
    var learned = learnedKeys().length;
    // 12-week heatmap, columns = weeks ending this week
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var start = new Date(today); start.setDate(start.getDate() - (7 * 11 + today.getDay()));
    var cells = [];
    for (var d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
      var k = dateKey(d), xp = state.activity[k] || 0;
      var lvl = xp === 0 ? 0 : xp < 15 ? 1 : xp < 40 ? 2 : xp < 80 ? 3 : 4;
      cells.push('<span class="day' + (lvl ? ' l' + lvl : '') + '" title="' + k + ': ' + xp + ' XP"></span>');
    }
    root.innerHTML = '<div class="section-head"><h1>Stats</h1></div>' +
      '<div class="stat-tiles" style="margin-bottom:18px">' +
      [[state.xp, 'XP earned ✨'], [state.streak, 'daily walks in a row 🐾'], [learned, 'words learned'], [state.counters.practices, 'practice sessions'], [state.counters.episodes, 'review episodes'], [state.achievements.length + '/' + ACHIEVEMENTS.length, 'achievements']].map(function (t) {
        return '<div class="stat-tile"><div class="v">' + t[0] + '</div><div class="l">' + t[1] + '</div></div>';
      }).join('') + '</div>' +
      '<div class="card"><h2>Activity — last 12 weeks</h2><div class="heatmap" aria-label="Daily XP heatmap">' + cells.join('') + '</div>' +
      '<div class="heat-legend">less <i style="background:#efe7da"></i><i style="background:#f6e7bd"></i><i style="background:#e5bf6a"></i><i style="background:#d98a4a"></i><i style="background:#c1502e"></i> more</div></div>' +
      '<div class="card"><h2>Mastery by unit</h2>' + units().map(function (u) {
        var p = unitProgress(u), pct = Math.round(100 * p.learned / p.total);
        return '<div class="mastery-row"><span>' + u.emoji + ' ' + esc(u.title) + '</span><div class="bar" title="' + p.learned + ' learned, ' + p.mastered + ' mastered of ' + p.total + '"><span style="width:' + pct + '%"></span></div><span class="small">' + pct + '%</span></div>';
      }).join('') + '</div>' +
      '<div class="card"><div class="section-head"><h2>Achievements</h2><button type="button" class="btn secondary" data-tour-start>🐾 Replay the tour</button></div>' + (state.achievements.length ? '<p class="small muted">' + bnify(fill(PUPS().penny.guarding, { n: plural(state.achievements.length, 'achievement') })) + '</p>' : '') + '<div class="ach-grid">' + ACHIEVEMENTS.map(function (a) {
        var got = state.achievements.indexOf(a[0]) >= 0;
        return '<div class="ach' + (got ? '' : ' locked') + '" title="' + (got ? 'Unlocked' : 'Locked') + '"><span class="e">' + a[1] + '</span><div><div class="n">' + bnify(a[2]) + '</div><div class="c">' + esc(a[3]) + '</div></div></div>';
      }).join('') + '</div></div>' +
      '<div class="card"><h2>Backup</h2><p class="small muted">Progress lives in this browser only. Export it to keep a copy or move to another device.</p><div class="row">' +
      '<button type="button" class="btn" data-export>⬇ Export progress</button><label class="btn secondary" style="cursor:pointer">⬆ Import progress<input type="file" accept="application/json,.json" data-import hidden></label></div><p class="small" id="importmsg"></p></div>';
    root.addEventListener('click', function (e) {
      if (!e.target.closest('[data-export]')) return;
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'bhasha-bondhu-progress-' + dateKey() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    root.addEventListener('change', function (e) {
      var inp = e.target.closest('[data-import]');
      if (!inp || !inp.files[0]) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(reader.result);
          if (!isPlainObject(data) || typeof data.xp !== 'number') throw new Error('not a progress file');
          state = mergeDefaults(DEFAULTS, data);
          save();
          go('stats');
          toast('✅', 'Progress imported.');
        } catch (err) {
          $('#importmsg', root).textContent = 'That file could not be imported: ' + err.message + '.';
        }
      };
      reader.readAsText(inp.files[0]);
    });
  };

  /* =====================================================================
   * 9. BOOT
   * ===================================================================== */
  $('#nav').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-view]');
    if (b) go(b.getAttribute('data-view'));
  });
  $('#brand').addEventListener('click', function () { go('home'); });
  updateBadges();
  openClips(function () { if (current.view === 'voice') render(); });
  $('#tabbar').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (!b) return;
    var t = b.getAttribute('data-tab');
    if (t === 'more') { if ($('#more-sheet').hidden) openSheet(); else closeSheet(); } else go(t);
  });
  $('#more-sheet').addEventListener('click', function (e) {
    var b = e.target.closest('[data-more]');
    if (b) go(b.getAttribute('data-more'));
  });
  $('#sheet-backdrop').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  routeFromHash();
  if (!state.tour.done && !/[?&]notour\b/.test(location.search)) {
    setTimeout(function () { if (!state.tour.done && !tourState) startTour(); }, 700);
  }

  window.BB = { go: go, get state() { return state; } };
})();
