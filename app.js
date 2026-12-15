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
    practicedUnits: {}      // unitId: number of finished sessions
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
  var NAV_PARENT = { unit: 'lessons', practice: 'lessons', article: 'grammar', culturearticle: 'culture' };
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
    stopSpeech();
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
  }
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
  var bnVoice = null;
  function findVoice() {
    if (!('speechSynthesis' in window)) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    var v = voices.filter(function (x) { return /^bn/i.test(x.lang); });
    bnVoice = v.find(function (x) { return /IN/i.test(x.lang); }) || v[0] || null;
    return bnVoice;
  }
  function hasVoice() { return !!(bnVoice || findVoice()); }
  if ('speechSynthesis' in window) {
    findVoice();
    try {
      window.speechSynthesis.addEventListener('voiceschanged', function () {
        var had = !!bnVoice; findVoice();
        if (!had && bnVoice) $all('.speak-btn').forEach(enableSpeakButton);
      });
    } catch (e) { /* old Safari */ }
  }
  function speak(text) {
    if (!hasVoice()) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.voice = bnVoice; u.lang = bnVoice.lang; u.rate = 0.85;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function stopSpeech() { try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  var NO_VOICE_TIP = 'No Bengali voice installed on this device. See Lab → Minimal Pairs for how to add one.';
  function speakBtn(text, label) {
    var ok = hasVoice();
    return '<button type="button" class="icon-btn speak-btn" data-say="' + esc(text) + '" aria-label="' + esc(label || 'Play audio') + '"' +
      (ok ? ' title="Listen"' : ' disabled title="' + esc(NO_VOICE_TIP) + '"') + '>🔊</button>';
  }
  function enableSpeakButton(b) { b.disabled = false; b.title = 'Listen'; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b && !b.disabled) { e.stopPropagation(); speak(b.getAttribute('data-say')); }
  }, true);

  /* =====================================================================
   * 6. TOASTS & ACHIEVEMENTS (filled in later phases)
   * ===================================================================== */
  function toast(emoji, html) {
    var t = el('<div class="toast"><span class="e">' + emoji + '</span><div>' + html + '</div></div>');
    $('#toasts').appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 3600);
    setTimeout(function () { t.remove(); }, 4200);
  }
  function checkAchievements() { /* Phase 5 */ }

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
  function dog(pose, size) {
    size = size || 90;
    var fn = window.MASCOTS && window.MASCOTS[pose];
    if (typeof fn === 'function') {
      var svg = fn(size);
      if (reduceMotion && reduceMotion.matches) svg = stripAnimation(svg);
      return '<span class="mascot" data-pose="' + esc(pose) + '">' + svg + '</span>';
    }
    var who = /^momo/.test(pose) ? 'momo' : /^penny/.test(pose) ? 'penny' : /^hank/.test(pose) ? 'hank' : 'pack';
    return '<span class="placeholder-dog" style="font-size:' + Math.round(size * 0.5) + 'px" title="' + esc(pose) + '">' + PLACEHOLDER[who] + '</span>';
  }
  function hostBubble(pose, html, extraClass) {
    return '<div class="host"><div class="host-dog">' + dog(pose, 88) + '</div><div class="bubble ' + (extraClass || '') + '"><p>' + html + '</p></div></div>';
  }
  // Wrap Bengali runs in plain strings so they get the Bengali font.
  function bnify(text) { return esc(text).replace(/([ঀ-৿][ঀ-৿\s,.!?।]*[ঀ-৿!?।]|[ঀ-৿])/g, '<span class="bn">$1</span>'); }

  /* =====================================================================
   * 8. VIEWS
   * ===================================================================== */
  function stub(title, text) {
    return function (root) {
      root.innerHTML = '<div class="card"><h1>' + esc(title) + '</h1><p class="muted">' + esc(text) + '</p></div>';
    };
  }
  views.home = stub('ভাষা বন্ধু', 'Bengali for the grammar-curious.');
  views.script = stub('Script School', 'Coming soon.');
  views.lessons = stub('Lessons', 'Coming soon.');
  views.lab = stub('The Lab', 'Coming soon.');
  views.roots = stub('Word Roots', 'Coming soon.');
  views.family = stub('Family', 'Coming soon.');
  views.review = stub('Review', 'Coming soon.');
  views.stats = stub('Stats', 'Coming soon.');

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

  /* =====================================================================
   * 8. BOOT
   * ===================================================================== */
  $('#nav').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-view]');
    if (b) go(b.getAttribute('data-view'));
  });
  $('#brand').addEventListener('click', function () { go('home'); });
  updateBadges();
  routeFromHash();

  window.BB = { go: go, get state() { return state; } };
})();
