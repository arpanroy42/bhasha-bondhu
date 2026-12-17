/* window.MASCOTS — hand-built inline SVG for Momo, Penny and Hank (SPEC §11).
 * Every pose/scene: MASCOTS.name(sizeInPixels) → "<svg …>".
 * Animations use SMIL only (animate / animateTransform / animateMotion); app.js strips
 * them when the OS asks for reduced motion. Rigs: sitter (front view, sitting),
 * side (side view, facing RIGHT), plus recolor() which turns Penny artwork into Hank. */
(function () {
  'use strict';
  var OUT = '#3a2a21';     // outline
  var INK = '#1c1310';     // eyeliner / pupils
  var TONGUE = '#e8768a';
  var BALL = '#f28c28';
  var SCHEMES = {
    momo: { coat: '#D99C63', shade: '#c0814a', ear: '#b9733f', saddle: '#2f2622', white: '#fbf1e3', muzzle: '#f6e6d0', nose: '#2a1d18', inner: '#e9b48a' },
    penny: { coat: '#C8713C', shade: '#ad5d2c', ear: '#b8642f', saddle: '#C8713C', white: '#fbf1e3', muzzle: '#f2e4d6', nose: '#2a1d18', inner: '#f0c7a6' },
    hank: { coat: '#A85A2A', shade: '#8c4a20', ear: '#97501f', saddle: '#A85A2A', white: '#fbf1e3', muzzle: '#efe0d2', nose: '#2a1d18', inner: '#e9b893', collar: '#7b4fa0' }
  };
  var MUD = '#4a2f1b';
  function mud(spots) {
    return spots.map(function (m) { return '<ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="' + m[2] + '" ry="' + m[3] + '" fill="' + MUD + '" stroke="#8a6440" stroke-width="1.2" opacity=".9"/>'; }).join('');
  }
  var uid = 0;
  function nid(p) { uid += 1; return p + uid; }

  function svg(w, h, size, inner, label, top) {
    top = top || 0;
    var hh = Math.round(size * h / w);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ' + (-top) + ' ' + w + ' ' + (h + top) + '" width="' + size + '" height="' + Math.round(size * (h + top) / w) +
      '" role="img" aria-label="' + label + '" style="max-width:100%;height:auto">' + inner + '</svg>';
  }
  function P(d, fill, sw, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + OUT + '" stroke-width="' + (sw == null ? 2.4 : sw) +
      '" stroke-linejoin="round" stroke-linecap="round"' + (extra || '') + '/>';
  }
  function L(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  // Outlined thick stroke (a "limb" or tail): outline underneath, colour on top.
  function limb(d, color, w) { return L(d, OUT, w + 4.5) + L(d, color, w); }
  function E(cx, cy, rx, ry, fill, sw) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + OUT + '" stroke-width="' + (sw == null ? 2.4 : sw) + '"/>'; }
  function C(cx, cy, r, fill) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"/>'; }
  // SMIL helpers (additive so they compose with static transforms)
  function rot(angles, cx, cy, dur, begin, extra) {
    return '<animateTransform attributeName="transform" type="rotate" additive="sum" values="' +
      angles.map(function (a) { return a + ' ' + cx + ' ' + cy; }).join(';') + '" dur="' + dur + '" begin="' + (begin || '0s') + '" repeatCount="indefinite"' + (extra || '') + '/>';
  }
  function tr(values, dur, begin, extra) {
    return '<animateTransform attributeName="transform" type="translate" additive="sum" values="' + values + '" dur="' + dur + '" begin="' + (begin || '0s') + '" repeatCount="indefinite"' + (extra || '') + '/>';
  }
  function op(values, dur, begin, extra) {
    return '<animate attributeName="opacity" values="' + values + '" dur="' + dur + '" begin="' + (begin || '0s') + '" repeatCount="indefinite"' + (extra || '') + '/>';
  }
  // Scale around a point: wrap content.
  function scaleAround(cx, cy, values, dur, content, begin) {
    return '<g transform="translate(' + cx + ' ' + cy + ')"><g><animateTransform attributeName="transform" type="scale" values="' + values + '" dur="' + dur +
      '" begin="' + (begin || '0s') + '" repeatCount="indefinite"/><g transform="translate(' + (-cx) + ' ' + (-cy) + ')">' + content + '</g></g></g>';
  }
  function heart(x, y, s) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0,4 C0,-2 8,-3 8,3 C8,-3 16,-2 16,4 C16,10 8,14 8,17 C8,14 0,10 0,4 Z" fill="#e0526a" stroke="' + OUT + '" stroke-width="1.4"/>';
  }
  function text(x, y, s, size, fill) {
    return '<text x="' + x + '" y="' + y + '" font-family="Fraunces, Georgia, serif" font-weight="700" font-size="' + size + '" fill="' + (fill || '#c1502e') +
      '" stroke="#fff" stroke-width="3" paint-order="stroke" text-anchor="middle">' + s + '</text>';
  }

  /* ------------------------------------------------------------------
   * RECOLOR: turn Penny artwork into Hank (swap every scheme colour).
   * ------------------------------------------------------------------ */
  function recolor(markup, from, to) {
    var a = SCHEMES[from], b = SCHEMES[to];
    Object.keys(a).forEach(function (k) {
      if (!b[k] || a[k] === b[k]) return;
      markup = markup.split(a[k]).join(b[k]);
    });
    return markup;
  }

  /* ------------------------------------------------------------------
   * FRONT-VIEW SITTING RIG (200 × 200). Heads are TRIANGULAR: wide
   * cranium tapering to the muzzle. Eyes big with catchlights.
   * o: { mood: happy|wise|seal|closed|alert, ears: down|alert|flat|up,
   *      tongue, wag, ball: paws|mouth, bell, noLegR }
   * ------------------------------------------------------------------ */
  var HEAD = 'M100,28 C127,28 147,41 147,63 C147,81 129,98 117,111 C110,119 90,119 83,111 C71,98 53,81 53,63 C53,41 73,28 100,28 Z';
  function eyes(kind, mood, anim) {
    var s = '', momo = kind === 'momo';
    [[83, 66, -1], [117, 66, 1]].forEach(function (e) {
      var x = e[0], y = e[1], d = e[2]; // d: -1 left eye (outer corner to the left), +1 right eye
      if (mood === 'happy') {
        s += L('M' + (x - 7) + ',' + (y + 3) + ' Q' + x + ',' + (y - 6) + ' ' + (x + 7) + ',' + (y + 3), INK, 3.6);
        if (momo) s += L('M' + (x + d * 7) + ',' + (y + 3) + ' L' + (x + d * 12) + ',' + (y - 3), INK, 3);
      } else if (mood === 'closed') {
        s += L('M' + (x - 7) + ',' + y + ' Q' + x + ',' + (y + 6) + ' ' + (x + 7) + ',' + y, INK, 3.2);
        if (momo) s += L('M' + (x + d * 7) + ',' + y + ' Q' + (x + d * 10) + ',' + (y - 2) + ' ' + (x + d * 12) + ',' + (y - 6), INK, 3);
      } else {
        s += '<g>' + (anim || '') + '<ellipse cx="' + x + '" cy="' + y + '" rx="8.5" ry="9.5" fill="' + INK + '"/>' + C(x - 2.8, y - 3.4, 2.8, '#fff') + C(x + 2.6, y + 2.8, 1.2, '#fff') + '</g>';
        if (mood === 'wise') {
          // calm, half-lidded: a coat-coloured lid over the top third
          s += P('M' + (x - 10) + ',' + y + ' Q' + x + ',' + (y - 15) + ' ' + (x + 10) + ',' + y + ' Q' + x + ',' + (y - 5) + ' ' + (x - 10) + ',' + y + ' Z', 'LIDFILL', 1.6);
        }
        if (momo) {
          // WINGED EYELINER: hugs only the upper lid, flicks out at the outer corner
          s += L('M' + (x - d * 9) + ',' + (y - 5) + ' Q' + x + ',' + (y - 12) + ' ' + (x + d * 9) + ',' + (y - 5) + ' Q' + (x + d * 12) + ',' + (y - 7) + ' ' + (x + d * 15) + ',' + (y - 12), INK, 3);
        }
      }
    });
    return s;
  }
  function sitter(kind, o) {
    o = o || {};
    var c = SCHEMES[kind], g = '', mood = o.mood || 'happy';
    var ears = o.ears || (kind === 'momo' ? 'down' : 'up');
    // tail (behind body)
    var tail = kind === 'momo' ? 'M140,182 C166,180 178,162 172,140' : 'M140,182 C170,184 184,160 168,142 C162,136 156,142 160,148';
    g += '<g>' + (o.wag ? rot([-14, 18, -14], 140, 182, '0.45s') : '') + limb(tail, c.coat, kind === 'momo' ? 8 : 11) + '</g>';
    // body, haunches
    g += P('M68,104 C52,132 48,166 56,190 L144,190 C152,166 148,132 132,104 Z', c.coat);
    g += E(60, 178, 22, 15, c.coat) + E(140, 178, 22, 15, c.coat);
    if (kind === 'momo') g += P('M60,120 C64,104 82,96 100,96 C118,96 136,104 140,120 C132,128 122,124 116,116 C108,108 92,108 84,116 C78,124 68,128 60,120 Z', c.saddle);
    g += P('M86,108 C84,132 90,152 100,162 C110,152 116,132 114,108 Z', c.white, 1.6);
    // front legs + paws
    g += P('M80,132 L80,186 Q80,193 87,193 L90,193 Q96,193 96,186 L96,136 Z', c.coat);
    if (!o.noLegR) g += P('M104,136 L104,186 Q104,193 110,193 L113,193 Q120,193 120,186 L120,132 Z', c.coat);
    g += L('M85,188 L85,192 M90,188 L90,192', OUT, 1.4) + (o.noLegR ? '' : L('M110,188 L110,192 M115,188 L115,192', OUT, 1.4));
    // collar (Hank)
    if (c.collar) g += P('M74,110 Q100,126 126,110 L127,119 Q100,136 73,119 Z', c.collar) + '<circle cx="100" cy="129" r="4.5" fill="#e3b93c" stroke="' + OUT + '" stroke-width="1.5"/>';
    // ears that sit behind the head
    if (ears === 'up') {
      g += P('M64,50 C54,32 50,12 56,0 C70,8 86,24 90,34 Z', c.coat) + P('M66,42 C60,30 58,18 61,9 C70,17 79,26 83,34 Z', c.inner, 1.2);
      if (kind === 'hank') {
        g += P('M136,50 C146,34 150,22 148,14 L134,19 C124,23 114,27 110,34 Z', c.coat) + P('M134,42 C140,32 142,24 141,19 L132,22 C124,26 120,28 117,34 Z', c.inner, 1.2) +
          P('M148,14 L161,21 L145,24 Z', c.ear, 2); // bent ear tip
      } else {
        g += P('M136,50 C146,32 150,12 144,0 C130,8 114,24 110,34 Z', c.coat) + P('M134,42 C140,30 142,18 139,9 C130,17 121,26 117,34 Z', c.inner, 1.2);
      }
    } else if (ears === 'alert') {
      g += P('M66,46 L60,10 L92,32 Z', c.ear) + P('M134,46 L140,10 L108,32 Z', c.ear);
    }
    // head
    g += P(HEAD, c.coat);
    if (kind === 'momo') g += P('M78,34 C88,28 112,28 122,34 C114,38 86,38 78,34 Z', c.shade, 0); // darker crown
    if (kind === 'hank') {
      g += P('M96,29 Q100,26 104,29 L103,62 Q100,66 97,62 Z', c.white, 1.2); // white blaze
      g += P('M86,32 L90,19 L95,30 L100,16 L105,30 L110,19 L114,32 Z', c.coat, 2);  // head scruff
      g += P('M57,70 L44,73 L55,79 L45,86 L60,86 Z', c.coat, 2) + P('M143,70 L156,73 L145,79 L155,86 L140,86 Z', c.coat, 2); // cheek tufts
    }
    // pigtail / flat ears drawn over the head sides
    if (ears === 'down') {
      g += P('M66,40 C50,38 36,52 37,74 C38,88 50,92 56,82 C60,72 60,56 70,48 Z', c.ear) + P('M134,40 C150,38 164,52 163,74 C162,88 150,92 144,82 C140,72 140,56 130,48 Z', c.ear);
    } else if (ears === 'flat') {
      g += P('M60,50 C46,48 38,58 42,68 C50,62 56,60 62,61 Z', c.ear) + P('M140,50 C154,48 162,58 158,68 C150,62 144,60 138,61 Z', c.ear);
    }
    // muzzle, eyes, brows
    g += P('M82,88 C86,78 114,78 118,88 C122,100 113,116 100,118 C87,116 78,100 82,88 Z', c.muzzle, 1.6);
    if (kind !== 'momo') g += E(80, 52, 6, 3, c.muzzle, 0) + E(120, 52, 6, 3, c.muzzle, 0); // frosted brows
    g += eyes(kind, mood, o.eyeAnim).split('LIDFILL').join(c.coat);
    if (mood === 'seal') g += L('M73,51 Q80,50 91,44', INK, 3) + L('M127,51 Q120,50 109,44', INK, 3);
    if (kind === 'hank') g += L(mood === 'seal' ? 'M71,52 Q81,48 93,43' : 'M70,52 Q82,44 94,50', c.shade, 6.5) + L(mood === 'seal' ? 'M129,52 Q119,48 107,43' : 'M130,52 Q118,44 106,50', c.shade, 6.5);
    // nose + mouth
    g += P('M91,92 Q100,86 109,92 Q108,101 100,103 Q92,101 91,92 Z', c.nose, 1.6) + '<ellipse cx="96.5" cy="91" rx="3" ry="1.4" fill="#fff" opacity=".55"/>';
    if (mood === 'seal') {
      g += L('M93,111 Q100,107 107,111', OUT, 2.2);
    } else if (o.ball === 'mouth') {
      g += '';
    } else {
      g += L('M88,104 Q94,111 100,105 Q106,111 112,104', OUT, 2.2);
      if (o.tongue !== false && (o.tongue || mood === 'happy' || kind === 'penny')) {
        var tl = kind === 'momo' ? 120 : (mood === 'wise' ? 116 : 128);
        g += P('M95,107 C94,' + (tl - 4) + ' 98,' + tl + ' 100.5,' + tl + ' C103,' + tl + ' 107,' + (tl - 4) + ' 106,107 Z', TONGUE, 1.6) + L('M100.5,109 L100.5,' + (tl - 5), '#c9566b', 1.2);
      }
    }
    // the ball
    if (o.ball === 'paws') g += '<g>' + E(100, 182, 13, 13, BALL) + L('M89,177 Q100,190 111,177', '#fff', 2) + '</g>';
    if (o.ball === 'mouth') g += E(100, 110, 13, 12, BALL) + L('M89,106 Q100,118 111,106', '#fff', 2);
    if (o.mud) g += mud([[68, 178, 14, 9], [136, 182, 12, 7], [88, 170, 7, 10], [116, 160, 6, 9], [120, 44, 9, 6], [70, 140, 8, 6], [134, 128, 7, 5]]);
    return '<g>' + g + '</g>';
  }

  /* ------------------------------------------------------------------
   * SIDE-VIEW RIG (150 × 100), facing RIGHT. o.legs: run|stand.
   * Runners face the direction they move (left → right).
   * ------------------------------------------------------------------ */
  function side(kind, o) {
    o = o || {};
    var c = SCHEMES[kind], g = '', run = o.legs === 'run', dur = o.dur || '0.5s';
    function leg(x, y, color, angles, begin) {
      return '<g>' + (run ? rot(angles, x, y, dur, begin) : '') + limb('M' + x + ',' + y + ' L' + (x + 1) + ',' + (y + 25), color, 7) +
        E(x + 3, y + 27, 5.5, 3.2, color, 2) + '</g>';
    }
    var tail = kind === 'momo' ? 'M27,44 C15,40 8,30 5,22' : 'M27,42 C10,40 4,26 13,15';
    g += '<g>' + rot([-10, 12, -10], 27, 44, run ? '0.3s' : '0.9s') + limb(tail, c.coat, kind === 'momo' ? 5 : 7.5) + '</g>';
    // far legs (darker), then body, then near legs
    g += leg(80, 56, c.shade, [-40, 32, -40], '-0.12s') + leg(36, 56, c.shade, [32, -34, 32], '-0.12s');
    g += E(62, 48, 39, 17.5, c.coat);
    if (kind === 'momo') g += P('M30,40 C40,27 74,26 93,36 C96,41 90,45 84,42 C70,37 48,43 30,40 Z', c.saddle, 1.6);
    g += P('M84,50 C92,55 97,61 93,65 C86,67 79,63 79,57 Z', c.white, 1.4);
    g += leg(86, 56, c.coat, [-40, 32, -40]) + leg(42, 56, c.coat, [32, -34, 32]);
    // neck + head (triangular snout)
    g += P('M84,44 C89,33 96,27 103,25 L111,44 C104,52 92,58 84,58 Z', c.coat, 2);
    if (kind === 'momo') g += P('M86,40 C90,32 96,27 103,25 L106,31 C98,33 92,38 88,44 Z', c.saddle, 0);
    if (c.collar) g += limb('M95,33 L102,51', c.collar, 4);
    g += P('M96,24 C98,14 108,10 116,12 C122,13 126,18 128,24 L142,30 C145,33 143,38 138,39 L122,41 C114,44 104,42 98,36 C95,32 95,28 96,24 Z', c.coat);
    g += P('M124,32 L140,31 C143,34 141,38 137,39 L122,41 C120,38 121,34 124,32 Z', c.muzzle, 1.2);
    if (kind === 'hank') g += P('M103,12 L106,4 L108,11 L111,3 L113,12 Z', c.coat, 1.6);
    g += E(141.5, 31.8, 3.4, 2.7, c.nose, 1.2) + L('M131,40 Q126,41.5 122,40.5', OUT, 1.6);
    if (o.tongue !== false) g += P('M126,40.5 C126,47 129,51 131.5,50 C133,48 131,43 130,40.5 Z', TONGUE, 1.2);
    g += C(114, 24, 3.8, INK) + C(112.8, 22.7, 1.3, '#fff');
    if (kind === 'momo') g += L('M118,22 Q114,18.6 110,21.6 L106.5,17.6', INK, 2);
    if (kind === 'hank') g += L('M108.5,19.5 Q114,15.5 119.5,19', c.shade, 3.4);
    // ear
    if (kind === 'momo') g += P('M103,14 C96,14 92,23 95,33 C100,33 104,26 109,16 Z', c.ear, 2);
    else g += P('M101,17 L98,-5 L113,12 Z', c.coat, 2) + P('M102,13 L100.5,1 L109.5,11.5 Z', c.inner, 1);
    var bob = run ? tr('0 0;0 -3.5;0 0', '0.25s') : '';
    if (o.mud) g += mud([[50, 52, 12, 8], [76, 58, 9, 6], [44, 78, 5, 7], [88, 80, 5, 6], [110, 22, 5, 4], [22, 36, 5, 4]]);
    return '<g>' + bob + g + '</g>';
  }

  /* ---------------- Static poses ---------------- */
  var M = {};
  M.momoHappy = function (s) { return svg(200, 200, s, sitter('momo', { mood: 'open', ears: 'down', tongue: true }), 'Momo, happy', 4); };
  M.momoSeal = function (s) { return svg(200, 200, s, sitter('momo', { mood: 'seal', ears: 'flat', tongue: false }), 'Momo in seal mode, concerned', 4); };
  M.momoBall = function (s) { return svg(200, 205, s, sitter('momo', { mood: 'happy', ears: 'alert', ball: 'paws' }), 'Momo with her orange ball', 8); };
  M.pennyWise = function (s) { return svg(200, 200, s, sitter('penny', { mood: 'wise', tongue: true }), 'Penny, wise', 10); };
  M.pennyHappy = function (s) { return svg(200, 200, s, sitter('penny', { mood: 'happy', tongue: true }), 'Penny, happy', 10); };
  M.hankWise = function (s) { return svg(200, 200, s, '<g transform="translate(100 196) scale(1.06) translate(-100 -196)">' + sitter('hank', { mood: 'wise', tongue: false }) + '</g>', 'Hank, wise', 22); };
  M.hankBell = function (s) {
    var bell = '<g>' + tr('0 0;0 2.5;0 0;0 0', '1.6s') +
      P('M148,192 L196,192 L191,182 L153,182 Z', '#c9a227') + P('M156,182 Q172,146 188,182 Z', '#e8c246') + '<circle cx="172" cy="152" r="3.5" fill="#c9a227" stroke="' + OUT + '" stroke-width="1.6"/></g>';
    var paw = '<g>' + rot([0, -5, 0, 0], 118, 136, '1.6s') + limb('M116,136 C134,128 152,134 166,146', SCHEMES.hank.coat, 13) + E(168, 147, 9, 6, SCHEMES.hank.coat) + '</g>';
    var ding = '<g opacity="0">' + op('0;1;1;0;0', '1.6s', '0s', ' keyTimes="0;0.08;0.3;0.45;1"') + text(176, 136, 'ding!', 18) + '</g>';
    return svg(210, 205, s, '<g transform="translate(96 196) scale(1.04) translate(-100 -196)">' + sitter('hank', { mood: 'happy', tongue: false, noLegR: true }) + '</g>' + bell + paw + ding, 'Hank ringing his bell', 22);
  };
  M.pennyNap = function (s) {
    var c = SCHEMES.penny;
    var body = E(100, 82, 64, 30, c.coat) + P('M60,98 C80,108 124,108 146,96 C130,104 80,104 60,98 Z', c.shade, 0);
    var g = limb('M44,92 C30,100 40,116 70,112', c.coat, 10);           // tail wrapped round
    g += scaleAround(100, 106, '1 1;1.04 1.09;1 1', '3.2s', body);       // belly rises and falls
    g += P('M128,66 C130,52 142,44 156,46 C168,48 176,58 178,68 L184,80 C184,88 176,92 168,92 L150,92 C138,92 128,82 128,66 Z', c.coat);
    g += P('M138,54 C136,40 138,28 144,22 C150,32 152,42 150,52 Z', c.coat) + P('M140,52 C139,42 140,34 144,28 C147,36 148,44 147,51 Z', c.inner, 1);
    g += P('M162,74 C170,72 182,76 184,82 C184,88 176,92 168,92 L156,92 C156,84 158,78 162,74 Z', c.muzzle, 1.2);
    g += E(182, 79, 3.6, 3, c.nose, 1.2) + L('M150,66 Q155,70 160,66', INK, 2.8);
    g += limb('M120,104 L170,104', c.coat, 9);                            // front paws tucked
    var zzz = '<g opacity="0">' + op('0;1;0', '3.2s') + tr('0 0;6 -14', '3.2s') + text(168, 36, 'z', 16, '#52678f') + text(178, 22, 'z', 12, '#52678f') + '</g>';
    return svg(200, 130, s, g + zzz, 'Penny napping, belly rising and falling');
  };

  /* ---------------- Animated scenes ---------------- */
  M.momoWag = function (s) { return svg(200, 200, s, sitter('momo', { mood: 'open', ears: 'down', tongue: true, wag: true }), 'Momo wagging her tail', 4); };
  M.pennyWag = function (s) { return svg(200, 200, s, sitter('penny', { mood: 'happy', wag: true }), 'Penny wagging her tail', 10); };

  M.momoTailChase = function (s) {
    var c = SCHEMES.momo;
    // Top-down crescent around (100,100): head at the upper-right end, tail at the upper-left end,
    // a gap between them. The crescent spins anticlockwise, so the head keeps chasing the tail.
    var arc = 'M136,64 A50,50 0 1 1 64,64';
    var legs = '';
    [[150, 116, 0], [118, 148, -0.1], [72, 146, -0.05], [50, 108, -0.15]].forEach(function (p) {
      legs += '<g>' + rot([-25, 25, -25], p[0], p[1], '0.2s', p[2] + 's') + limb('M' + p[0] + ',' + p[1] + ' l' + ((p[0] - 100) * 0.34) + ',' + ((p[1] - 100) * 0.34), c.coat, 7) + '</g>';
    });
    var body = limb(arc, c.coat, 30) + L('M150,96 A50,50 0 0 1 120,146', c.saddle, 12);
    var tail = '<g>' + rot([-14, 14, -14], 64, 64, '0.25s') + limb('M64,64 C64,50 72,42 84,40', c.coat, 6) + '</g>';
    // head at the right end, muzzle pointing up-left toward the tail
    var head = '<g transform="rotate(-35 140 58)">' +
      '<g>' + rot([0, 18, 0], 122, 60, '0.25s') + P('M124,58 L102,62 L106,66 L126,64 Z', c.muzzle, 1.6) + '</g>' +
      P('M156,58 C156,46 146,40 136,44 L104,50 C99,53 100,58 104,59 L126,64 C142,68 156,66 156,58 Z', c.coat) +
      P('M110,51 L104,50 C99,53 100,58 104,59 L114,60 Z', c.muzzle, 1.2) + E(102, 54, 3, 2.6, c.nose, 1.2) +
      C(130, 51, 3.6, INK) + C(129, 50, 1.2, '#fff') + L('M135,49 Q131,46 127,48 L124,45', INK, 2) +
      P('M146,46 C150,52 154,64 148,72 C144,66 142,56 140,48 Z', c.ear, 1.8) + '</g>';
    var spin = '<animateTransform attributeName="transform" type="rotate" values="0 100 100;-360 100 100" dur="1.6s" repeatCount="indefinite"/>';
    return svg(200, 200, s, '<g>' + spin + legs + body + tail + head + '</g>', 'Momo chasing her own tail');
  };

  // Runner sweeping left→right across a scene (seamless: exits right, re-enters left)
  function across(markup, w, from, to, dur, begin, y) {
    return '<g transform="translate(0 ' + (y || 0) + ')"><g>' + tr(from + ' 0;' + to + ' 0', dur, begin) + markup + '</g></g>';
  }
  function frame(w, h, inner, ground) {
    var id = nid('clip');
    return '<defs><clipPath id="' + id + '"><rect x="0" y="0" width="' + w + '" height="' + h + '" rx="14"/></clipPath></defs><g clip-path="url(#' + id + ')">' +
      (ground ? '<rect x="0" y="' + (h - 22) + '" width="' + w + '" height="22" fill="#efe4d0"/>' + L('M0,' + (h - 22) + ' L' + w + ',' + (h - 22), '#d9c7a8', 2) : '') + inner + '</g>';
  }
  M.momoChaseBall = function (s) {
    var ball = '<g transform="translate(200 125)"><g>' + rot([0, 360], 0, 0, '0.6s') + E(0, 0, 13, 13, BALL) + L('M-9,-5 Q0,6 9,-5', '#fff', 2) + '</g></g>';
    var inner = across('<g transform="translate(0 10) scale(1.3)">' + side('momo', { legs: 'run', dur: '0.42s' }) + '</g>' + '<g transform="translate(20 0)">' + ball + '</g>', 420, -240, 440, '2.6s');
    return svg(420, 160, s, frame(420, 160, inner, true), 'Momo galloping after her orange ball');
  };
  M.packChase = function (s) {
    var momo = '<g transform="translate(0 18) scale(1.25)">' + side('momo', { legs: 'run', dur: '0.42s' }) + '</g>';
    var penny = '<g transform="translate(0 14) scale(1.28)">' + side('penny', { legs: 'run', dur: '0.4s' }) + '</g>';
    var inner = across(momo, 560, -200, 560, '4s', '0s') + across(penny, 560, -200, 560, '4s', '-1.25s');
    return svg(560, 160, s, frame(560, 160, inner, true), 'Momo and Penny chasing each other');
  };

  M.wrestleCloud = function (s) {
    var cloud = '';
    var puffs = [[150, 100, 46], [110, 112, 36], [192, 112, 36], [128, 76, 34], [176, 78, 32], [150, 128, 34]];
    puffs.forEach(function (p) { cloud += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] + 1.2) + '" fill="' + OUT + '"/>'; });
    puffs.forEach(function (p) { cloud += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (p[2] - 1.2) + '" fill="#f3ece2"/>'; });
    cloud += L('M120,96 q8,-6 16,0 M164,120 q8,-6 16,0 M140,140 q6,-4 12,0', '#cdbfae', 2.4);
    cloud = '<g>' + rot([-2, 2, -2], 150, 100, '0.3s') + cloud + '</g>';
    var bits = '<g>' + tr('0 0;6 -4;0 0', '0.35s') + limb('M92,138 l-18,10', SCHEMES.momo.coat, 8) + E(72, 149, 6, 4, SCHEMES.momo.coat) + '</g>' +
      '<g>' + tr('0 0;-5 -6;0 0', '0.4s') + limb('M206,134 l18,8', SCHEMES.penny.coat, 8) + E(226, 143, 6, 4, SCHEMES.penny.coat) + '</g>' +
      '<g>' + rot([-20, 20, -20], 120, 60, '0.25s') + limb('M120,60 C110,44 114,32 122,26', SCHEMES.penny.coat, 7) + '</g>' +
      '<g>' + rot([15, -15, 15], 196, 132, '0.3s') + limb('M196,132 C212,140 222,132 222,122', SCHEMES.momo.coat, 5) + '</g>';
    function face(kind, x, y, sc, mood, begin) {
      var f = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ') translate(-100 -70)">' + sitterHead(kind, mood) + '</g>';
      return '<g opacity="0">' + op('0;0;1;1;0;0', '6s', begin, ' keyTimes="0;0.02;0.08;0.3;0.36;1"') + f + '</g>';
    }
    var inner = cloud + bits + face('penny', 206, 80, 0.42, 'happy', '0s') + face('momo', 150, 46, 0.42, 'open', '2s') + face('hank', 98, 128, 0.42, 'complain', '4s');
    return svg(300, 180, s, inner, 'Momo, Penny and Hank wrestling in a dust cloud');
  };
  // Head-only version of the sitter (for pop-out faces)
  function sitterHead(kind, mood) {
    var c = SCHEMES[kind], g = '';
    if (kind !== 'momo') {
      g += P('M64,50 C54,32 50,12 56,0 C70,8 86,24 90,34 Z', c.coat) + P('M136,50 C146,32 150,12 144,0 C130,8 114,24 110,34 Z', c.coat);
    }
    g += P(HEAD, c.coat);
    if (kind === 'momo') g += P('M66,40 C50,38 36,52 37,74 C38,88 50,92 56,82 C60,72 60,56 70,48 Z', c.ear) + P('M134,40 C150,38 164,52 163,74 C162,88 150,92 144,82 C140,72 140,56 130,48 Z', c.ear);
    if (kind === 'hank') g += P('M96,29 Q100,26 104,29 L103,62 Q100,66 97,62 Z', c.white, 1.2) + P('M86,32 L90,19 L95,30 L100,16 L105,30 L110,19 L114,32 Z', c.coat, 2);
    g += P('M82,88 C86,78 114,78 118,88 C122,100 113,116 100,118 C87,116 78,100 82,88 Z', c.muzzle, 1.6);
    g += eyes(kind, mood === 'complain' ? 'open' : mood);
    if (kind === 'hank') g += L('M71,52 Q81,46 93,44', c.shade, 6.5) + L('M129,52 Q119,46 107,44', c.shade, 6.5);
    g += P('M91,92 Q100,86 109,92 Q108,101 100,103 Q92,101 91,92 Z', c.nose, 1.6);
    if (mood === 'complain') g += E(100, 110, 8, 6, '#7a2e3a', 2);           // mouth open mid-complaint
    else g += L('M88,104 Q94,111 100,105 Q106,111 112,104', OUT, 2.2) + P('M95,107 C94,118 98,122 100.5,122 C103,122 107,118 106,107 Z', TONGUE, 1.6);
    return g;
  }

  M.pennyLegPush = function (s) {
    var shin = '<g>' + rot([0, 0, 4, 0, 0], 196, 186, '1.8s') + P('M186,0 L210,0 L212,160 C213,174 206,182 196,182 L186,182 C180,182 180,176 184,170 Z', '#f2c7a5') +
      P('M180,0 L214,0 L215,70 L181,70 Z', '#52678f', 2.4) + P('M178,176 C178,168 196,166 214,170 L224,184 L176,186 Z', '#7a5a46') + '</g>';
    var wiggle = '<animateTransform attributeName="transform" type="rotate" additive="sum" values="0 100 170;0 100 170;-3 100 170;3 100 170;-3 100 170;3 100 170;0 100 170;0 100 170" keyTimes="0;0.4;0.47;0.54;0.61;0.68;0.75;1" dur="1.8s" repeatCount="indefinite"/>';
    var penny = '<g>' + tr('0 0;0 0;8 0;8 0;0 0', '1.8s', '0s', ' keyTimes="0;0.25;0.45;0.75;1"') + '<g>' + wiggle + '<g transform="translate(36 86)">' + side('penny', { legs: 'stand', tongue: false }) + '</g></g></g>';
    var lines = '<g opacity="0">' + op('0;0;1;1;0', '1.8s', '0s', ' keyTimes="0;0.4;0.5;0.7;0.85"') + L('M176,96 L166,88 M178,110 L164,110 M176,124 L166,132', '#d9a62e', 3.5) + '</g>';
    var hearts = '';
    [[150, 0], [168, -0.9]].forEach(function (h) {
      hearts += '<g opacity="0">' + op('0;1;1;0', '1.8s', h[1] + 's') + tr('0 0;-6 -50', '1.8s', h[1] + 's') + heart(h[0], 80, 0.9) + '</g>';
    });
    return svg(240, 200, s, frame(240, 200, shin + penny + lines + hearts, true), 'Penny pushing her head into your leg and wiggling');
  };

  M.momoTrustFall = function (s) {
    // Penny stands on the left; Momo stands just right of her, back to Penny, facing right.
    // Momo tips backward stiffly (pivoting on her hind feet) and lands across Penny's back.
    var penny = '<g transform="translate(20 96)">' + side('penny', { legs: 'stand', tongue: true }) + '</g>';
    var momo = '<g transform="translate(150 96)"><g>' +
      '<animateTransform attributeName="transform" type="rotate" values="0 38 84;0 38 84;-58 38 84;-58 38 84;0 38 84" keyTimes="0;0.3;0.45;0.8;1" calcMode="spline" keySplines="0 0 1 1;0.6 0 1 0.8;0 0 1 1;0.3 0 0.3 1" dur="4s" repeatCount="indefinite"/>' +
      side('momo', { legs: 'stand', tongue: false }) + '</g></g>';
    var thud = '<g opacity="0">' + op('0;0;1;0;0', '4s', '0s', ' keyTimes="0;0.44;0.48;0.62;1"') + text(110, 70, 'flump!', 20) + '</g>';
    return svg(320, 200, s, frame(320, 200, penny + momo + thud, true), 'Momo does a trust fall onto Penny');
  };

  M.pennyStretch = function (s) {
    // Downward-dog: chest dips and front legs reach forward, tail up; then back to standing.
    var c = SCHEMES.penny;
    var inner = '<g transform="translate(40 70)"><g>' +
      '<animateTransform attributeName="transform" type="rotate" values="0 40 56;14 40 56;14 40 56;0 40 56;0 40 56" keyTimes="0;0.3;0.6;0.85;1" dur="4s" repeatCount="indefinite"/>' +
      side('penny', { legs: 'stand', tongue: true }) + '</g>' +
      '<g opacity="0">' + op('0;1;1;0;0', '4s', '0s', ' keyTimes="0;0.3;0.6;0.85;1"') + limb('M92,74 L128,80', c.coat, 7) + E(131, 81, 5.5, 3.2, c.coat) + '</g></g>';
    return svg(240, 170, s, frame(240, 170, inner, true), 'Penny doing a big downward-dog stretch');
  };

  // Momo on her BACK: belly up, four floppy-wristed paws in the air; head on the right, upside down,
  // eyes blissfully closed (winged). o.glasses adds sunglasses.
  function momoOnBack(o) {
    o = o || {};
    var m = SCHEMES.momo, g = '';
    [[78, 102, '0.9s', 0], [96, 98, '1.1s', -0.3], [140, 98, '0.8s', -0.5], [158, 102, '1.3s', -0.2]].forEach(function (l, i) {
      var tipX = l[0] + (i < 2 ? -3 : 3), tipY = l[1] - 30;
      g += '<g>' + rot([-12, 14, -12], l[0], l[1], l[2], l[3] + 's') + limb('M' + l[0] + ',' + l[1] + ' L' + tipX + ',' + tipY, i % 3 ? m.coat : m.shade, 8) +
        '<g>' + rot([10, 50, 10], tipX, tipY, l[2], l[3] + 's') + E(tipX + 5, tipY - 2, 6.5, 4, m.coat) + '</g></g>';
    });
    g += limb('M66,118 C50,122 40,114 36,104', m.coat, 6);
    g += P('M64,118 C64,98 90,94 118,94 C148,94 172,100 172,118 C172,134 150,138 118,138 C88,138 64,136 64,118 Z', m.coat);
    g += P('M76,108 C90,98 146,98 160,108 C146,104 90,104 76,108 Z', m.white, 1.4);
    g += P('M70,128 C86,138 150,138 166,128 C150,140 86,140 70,128 Z', m.saddle, 0); // dark saddle peeks out underneath
    var shades = o.glasses ? E(83, 66, 14, 10, '#1c1310', 2) + E(117, 66, 14, 10, '#1c1310', 2) + L('M97,64 L103,64', OUT, 3) +
      L('M76,62 L84,60 M110,62 L118,60', '#fff', 2) : '';
    g += '<g transform="translate(194 116) rotate(170) scale(0.54) translate(-100 -72)">' + P(HEAD, m.coat) +
      P('M66,40 C50,38 36,52 37,74 C38,88 50,92 56,82 C60,72 60,56 70,48 Z', m.ear) + P('M134,40 C150,38 164,52 163,74 C162,88 150,92 144,82 C140,72 140,56 130,48 Z', m.ear) +
      P('M82,88 C86,78 114,78 118,88 C122,100 113,116 100,118 C87,116 78,100 82,88 Z', m.muzzle, 1.6) + eyes('momo', 'closed') + shades +
      P('M91,92 Q100,86 109,92 Q108,101 100,103 Q92,101 91,92 Z', m.nose, 1.6) + L('M88,104 Q94,111 100,105 Q106,111 112,104', OUT, 2.2) + '</g>';
    return g;
  }

  M.pennyGroomsMomo = function (s) {
    var g = momoOnBack();
    var penny = '<g transform="translate(206 30) rotate(-16 55 110) scale(0.56)">' + sitter('penny', { mood: 'closed', tongue: false }) + '</g>';
    var lick = scaleAround(222, 92, '1 0.3;1 1.15;1 0.3', '0.6s', P('M219,90 C217,102 222,108 225,106 C228,104 227,96 226,90 Z', TONGUE, 1.4));
    var hearts = '<g opacity="0">' + op('0;1;0', '2.4s') + tr('0 0;0 -26', '2.4s') + heart(170, 50, 0.8) + '</g>';
    return svg(290, 160, s, frame(290, 160, g + penny + lick + hearts, true), 'Penny grooming Momo, who lies on her back in bliss');
  };

  M.hankPounce = function (s) {
    var path = 'M40,140 Q150,-10 250,96';
    var penny = '<g transform="translate(222 52) scale(0.62)"><g>' +
      '<animateTransform attributeName="transform" type="rotate" values="0 100 190;0 100 190;-10 100 190;0 100 190;0 100 190" keyTimes="0;0.5;0.6;0.75;1" dur="3s" repeatCount="indefinite"/>' +
      sitter('penny', { mood: 'wise', tongue: true }) + '</g></g>';
    var hank = '<g><animateMotion path="' + path + '" dur="3s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.1;0.52;1" calcMode="linear" rotate="0"/>' +
      '<g opacity="1">' + op('1;1;1;0;0', '3s', '0s', ' keyTimes="0;0.5;0.7;0.75;1"') +
      '<g transform="translate(-70 -60) scale(0.8)">' + recolor(side('penny', { legs: 'stand', tongue: false }), 'penny', 'hank') + '</g></g></g>';
    var trail = '<path d="' + path + '" fill="none" stroke="#a18a74" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round" opacity=".7"/>';
    var puff = '<g opacity="0">' + op('0;0;1;0;0', '3s', '0s', ' keyTimes="0;0.5;0.56;0.75;1"') +
      '<circle cx="250" cy="86" r="22" fill="#f3ece2" stroke="' + OUT + '" stroke-width="2"/><circle cx="226" cy="98" r="14" fill="#f3ece2" stroke="' + OUT + '" stroke-width="2"/><circle cx="276" cy="98" r="14" fill="#f3ece2" stroke="' + OUT + '" stroke-width="2"/>' +
      text(250, 40, 'pounce!', 22) + '</g>';
    return svg(330, 190, s, frame(330, 190, trail + penny + hank + puff, true), 'Hank pounces on Penny');
  };

  M.neighborhoodWatch = function (s) {
    var fence = '', W = 200;
    for (var x = 0; x < 3 * W; x += 20) {
      fence += P('M' + (x + 4) + ',148 L' + (x + 4) + ',112 L' + (x + 10) + ',104 L' + (x + 16) + ',112 L' + (x + 16) + ',148 Z', '#fffaf1', 1.8);
    }
    fence += L('M0,120 L' + 3 * W + ',120 M0,138 L' + 3 * W + ',138', '#d8ccb8', 3);
    var pines = '';
    for (var px = 30; px < 3 * W; px += W) {
      pines += P('M' + px + ',110 L' + (px + 22) + ',40 L' + (px + 44) + ',110 Z', '#2e6e65', 2) + P('M' + (px + 100) + ',110 L' + (px + 116) + ',58 L' + (px + 132) + ',110 Z', '#3f8076', 2);
    }
    var scroll = '<g>' + tr('0 0;' + (-W) + ' 0', '1.6s') + pines + fence + '</g>';
    var squirrel = '<g transform="translate(540 128)"><g>' + tr('0 0;6 -10;12 0', '0.36s') +
      P('M0,0 C-8,-14 -2,-30 10,-26 C16,-24 14,-14 8,-12 C14,-16 10,-22 6,-20', '#8a6a52', 2) + E(14, -2, 10, 7, '#9b7a5f') + E(24, -8, 6, 5, '#9b7a5f') + C(26, -9, 1.3, INK) + '</g></g>';
    var momo = '<g transform="translate(130 92) scale(0.8)">' + side('momo', { legs: 'run', dur: '0.4s' }) + '</g>';
    var penny = '<g transform="translate(250 90) scale(0.8)">' + side('penny', { legs: 'run', dur: '0.38s' }) + '</g>';
    var hank = '<g transform="translate(372 84) scale(0.88)">' + recolor(side('penny', { legs: 'run', dur: '0.36s' }), 'penny', 'hank') + '</g>';
    var bork = '<g opacity="0">' + op('0;1;0;0', '1.4s') + text(500, 70, 'bork!', 18) + '</g><g opacity="0">' + op('0;0;1;0', '1.4s') + text(530, 52, 'bork!', 16) + '</g>';
    var sky = '<rect x="0" y="0" width="600" height="200" fill="#f4efe6"/>';
    return svg(600, 200, s, frame(600, 200, sky + scroll + momo + penny + hank + squirrel + bork, true), 'Momo, Penny and Hank on neighborhood patrol, chasing a squirrel');
  };


  /* ---------- Personality scenes (Momo the athlete, Penny the guardian/napper, Hank the scheduler) ---------- */
  function pine(x, base, hgt, fill) {
    return P('M' + x + ',' + base + ' L' + (x + hgt * 0.32) + ',' + (base - hgt) + ' L' + (x + hgt * 0.64) + ',' + base + ' Z', fill || '#2e6e65', 2) +
      L('M' + (x + hgt * 0.32) + ',' + base + ' L' + (x + hgt * 0.32) + ',' + (base + 8), '#6b4a2e', 4);
  }
  function hurdle(x, base) {
    return limb('M' + x + ',' + base + ' L' + x + ',' + (base - 46), '#fffaf1', 3) + limb('M' + (x + 40) + ',' + base + ' L' + (x + 40) + ',' + (base - 46), '#fffaf1', 3) +
      P('M' + (x - 4) + ',' + (base - 50) + ' L' + (x + 44) + ',' + (base - 50) + ' L' + (x + 44) + ',' + (base - 42) + ' L' + (x - 4) + ',' + (base - 42) + ' Z', '#c1502e', 2) +
      '<path d="M' + (x + 6) + ',' + (base - 50) + ' l6,0 l-4,8 l-6,0 Z M' + (x + 22) + ',' + (base - 50) + ' l6,0 l-4,8 l-6,0 Z M' + (x + 38) + ',' + (base - 50) + ' l5,0 l-4,8 l-5,0 Z" fill="#fff"/>';
  }

  // Momo, athlete: gallops left→right with her ball and clears two hurdles; the judges' card flashes 10.0.
  M.momoAgility = function (s) {
    var D = '3.2s';
    var jump = '<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 0;0 -58;0 0;0 0;0 -58;0 0;0 0" keyTimes="0;0.33;0.425;0.52;0.55;0.645;0.74;1" calcMode="spline" keySplines="0 0 1 1;0.2 0.6 0.4 1;0.6 0 0.8 0.4;0 0 1 1;0.2 0.6 0.4 1;0.6 0 0.8 0.4;0 0 1 1" dur="' + D + '" repeatCount="indefinite"/>';
    var momo = '<g>' + jump + '<g transform="translate(0 64)">' + side('momo', { legs: 'run', dur: '0.4s', tongue: false }) + E(134, 44, 9, 9, BALL) + L('M127,41 Q134,49 141,41', '#fff', 1.6) + '</g></g>';
    var inner = hurdle(150, 158) + hurdle(290, 158) + across(momo, 440, -200, 460, D) +
      '<g opacity="0">' + op('0;0;1;1;0', D, '0s', ' keyTimes="0;0.74;0.78;0.95;1"') +
      P('M346,22 L410,22 L410,62 L346,62 Z', '#fffaf1', 2.4) + text(378, 52, '10.0', 24, '#2e6e65') + '</g>';
    return svg(440, 190, s, frame(440, 190, inner, true), 'Momo clearing hurdles with her ball');
  };

  // Penny guards her toys: eyes slide side to side; a sneaky Momo paw reaches in and retreats at "MINE."
  M.pennyGuard = function (s) {
    var D = '4s';
    var look = tr('0 0;-3 0;-3 0;3 0;3 0;-4 0;-4 0;0 0', D, '0s', ' keyTimes="0;0.1;0.3;0.4;0.55;0.62;0.85;1"');
    var penny = '<g transform="translate(70 0)">' + sitter('penny', { mood: 'open', tongue: false, eyeAnim: look }) + '</g>';
    var toys = E(146, 190, 14, 13, BALL) + L('M134,185 Q146,198 158,185', '#fff', 2) +
      P('M168,196 C176,180 196,180 204,196 Z', '#e3b93c') + E(198, 182, 8, 7, '#e3b93c') + P('M205,181 L213,183 L205,186 Z', '#f28c28', 1.4) + C(200, 180, 1.4, INK) +
      limb('M100,196 C110,186 122,198 132,190', '#52678f', 5) + E(98, 196, 5, 4, '#52678f') + E(134, 189, 5, 4, '#52678f') +
      P('M212,198 C214,190 222,190 224,194 L238,194 C240,190 248,190 250,198 C248,204 240,204 238,200 L224,200 C222,204 214,204 212,198 Z', '#fffaf1', 1.8);
    var paw = '<g>' + tr('0 0;0 0;34 0;34 0;0 0;0 0', D, '0s', ' keyTimes="0;0.5;0.62;0.68;0.76;1"') + limb('M-20,186 L58,186', SCHEMES.momo.coat, 12) + E(62, 186, 10, 7, SCHEMES.momo.coat) + '</g>';
    var mine = '<g opacity="0">' + op('0;0;1;1;0;0', D, '0s', ' keyTimes="0;0.63;0.65;0.76;0.8;1"') + text(268, 60, 'MINE.', 22, '#9c3c20') + '</g>';
    return svg(300, 210, s, frame(300, 210, penny + toys + paw + mine, false), 'Penny guarding her toys from Momo', 10);
  };

  // Penny does not do mornings: the sun rises, one eye opens, considers the day, closes again.
  M.pennySlowMorning = function (s) {
    var c = SCHEMES.penny, D = '6s';
    var sky = '<rect x="20" y="14" width="120" height="90" rx="6" fill="#ddeeea" stroke="' + OUT + '" stroke-width="2.4"/>' +
      '<g><animateTransform attributeName="transform" type="translate" values="0 40;0 0;0 0;0 40" keyTimes="0;0.4;0.9;1" dur="' + D + '" repeatCount="indefinite"/>' +
      '<circle cx="80" cy="66" r="16" fill="#f6c84a" stroke="#d9a62e" stroke-width="2"/></g>' +
      '<rect x="20" y="88" width="120" height="16" fill="#cfe3dc"/>' + L('M80,14 L80,104 M20,58 L140,58', OUT, 3) +
      '<rect x="18" y="12" width="124" height="94" rx="7" fill="none" stroke="' + OUT + '" stroke-width="3"/>';
    var bed = P('M120,170 C120,150 140,140 170,140 L300,140 C312,140 316,150 316,160 L316,178 L120,178 Z', '#f6e7bd');
    var head = P('M190,128 C192,114 204,106 218,108 C230,110 238,120 240,130 L246,142 C246,150 238,154 230,154 L212,154 C200,154 190,144 190,128 Z', c.coat) +
      P('M200,116 C198,102 200,90 206,84 C212,94 214,104 212,114 Z', c.coat) + P('M202,114 C201,104 202,96 206,90 C209,98 210,106 209,113 Z', c.inner, 1) +
      P('M224,136 C232,134 244,138 246,144 C246,150 238,154 230,154 L218,154 C218,146 220,140 224,136 Z', c.muzzle, 1.2) + E(244, 141, 3.6, 3, c.nose, 1.2);
    var eyeShut = '<g>' + op('1;1;0;0;1;1', D, '0s', ' keyTimes="0;0.45;0.46;0.72;0.73;1"') + L('M210,128 Q215,132 220,128', INK, 2.8) + '</g>';
    var eyeOpen = '<g opacity="0">' + op('0;0;1;1;0;0', D, '0s', ' keyTimes="0;0.45;0.46;0.72;0.73;1"') + C(215, 128, 4.2, INK) + C(213.6, 126.6, 1.4, '#fff') + L('M209,122 Q215,119 221,123', c.shade, 2.4) + '</g>';
    var blanket = P('M150,150 C170,132 200,148 222,154 C250,160 290,148 314,150 L316,178 L136,178 C134,166 140,156 150,150 Z', '#52678f') +
      L('M170,160 L176,176 M200,158 L204,177 M240,160 L242,177 M276,156 L278,177', '#7e8fb3', 3);
    var bubble = '<g opacity="0">' + op('0;0;1;1;0;0', D, '0s', ' keyTimes="0;0.5;0.53;0.68;0.71;1"') +
      P('M222,62 C222,44 316,44 316,62 C316,80 222,80 222,62 Z', '#fff', 2) + P('M244,76 L238,90 L254,76 Z', '#fff', 2) +
      '<text x="266" y="67" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="' + OUT + '" text-anchor="middle">5 more min.</text></g>';
    var zz = '<g>' + op('1;1;0;0;1', D, '0s', ' keyTimes="0;0.44;0.45;0.75;1"') + '<g>' + tr('0 0;8 -18', '2s') + op('0;1;0', '2s') + text(256, 104, 'z', 16, '#52678f') + '</g></g>';
    return svg(330, 190, s, frame(330, 190, sky + bed + head + eyeShut + eyeOpen + blanket + bubble + zz, true), 'Penny refusing to get up in the morning');
  };

  // Hank, keeper of the schedule: clock hand sweeps, checklist ticks itself off, tail wags.
  M.hankSchedule = function (s) {
    var D = '4s';
    var clock = '<circle cx="232" cy="52" r="34" fill="#fffaf1" stroke="' + OUT + '" stroke-width="3"/>' +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var a = k * Math.PI / 6; return L('M' + (232 + 27 * Math.sin(a)).toFixed(1) + ',' + (52 - 27 * Math.cos(a)).toFixed(1) + ' L' + (232 + 31 * Math.sin(a)).toFixed(1) + ',' + (52 - 31 * Math.cos(a)).toFixed(1), OUT, 2); }).join('') +
      L('M232,52 L232,34', OUT, 4) + '<g>' + rot([0, 360], 232, 52, D) + L('M232,52 L252,52', '#c1502e', 3) + '</g>' + C(232, 52, 3.5, OUT);
    var rows = ['7:00 breakfast', '7:05 walk', '7:30 bengali', '8:00 mom?'];
    var board = P('M182,104 L282,104 L282,196 L182,196 Z', '#fffaf1') + P('M214,98 L250,98 L250,110 L214,110 Z', '#8a6a52', 2);
    rows.forEach(function (r, i) {
      var y = 128 + i * 18, t0 = (0.15 + i * 0.18).toFixed(2);
      board += L('M190,' + (y - 4) + ' l8,0 l0,8 l-8,0 Z', OUT, 1.4) +
        '<text x="204" y="' + (y + 4) + '" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="' + OUT + '">' + r + '</text>' +
        '<g opacity="0">' + op('0;0;1;1;0', D, '0s', ' keyTimes="0;' + t0 + ';' + (+t0 + 0.02).toFixed(2) + ';0.95;1"') + L('M189,' + y + ' l4,4 l8,-10', '#2e6e65', 2.6) + '</g>';
    });
    var hank = '<g transform="translate(-6 6) scale(0.92)">' + sitter('hank', { mood: 'open', tongue: false, wag: true }) + '</g>';
    return svg(300, 210, s, frame(300, 210, clock + board + hank, false), "Hank checking the day's schedule", 12);
  };

  // Hank runs off into the woods, mud flies, he trots back (facing the way he goes) delighted and filthy.
  M.hankWoods = function (s) {
    var D = '6s';
    var back = pine(300, 160, 90, '#3f8076') + pine(372, 162, 110, '#2e6e65') + pine(430, 160, 80, '#3f8076');
    var front = pine(330, 172, 70, '#2e6e65') + pine(400, 174, 86, '#3f8076');
    var out = '<g><g>' +
      tr('-170 0;360 0;620 0;620 0', D, '0s', ' keyTimes="0;0.34;0.341;1"') + '<g transform="translate(0 66)">' + side('hank', { legs: 'run', dur: '0.38s' }) + '</g></g></g>';
    var home = '<g><g>' +
      tr('620 0;620 0;360 0;-190 0;-190 0', D, '0s', ' keyTimes="0;0.599;0.6;0.97;1"') + '<g transform="translate(150 66) scale(-1 1)">' + side('hank', { legs: 'run', dur: '0.38s', mud: true }) + '</g></g></g>';
    var shake = '<g opacity="0">' + op('0;1;0', D, '0s', ' keyTimes="0;0.37;0.57" calcMode="discrete"') +
      '<g>' + rot([-4, 4, -4], 392, 172, '0.2s') + front + '</g></g>';
    var splats = '';
    [[360, 120, -40, -60], [380, 130, 30, -70], [400, 126, -10, -80], [370, 140, 50, -40]].forEach(function (m, i) {
      splats += '<g opacity="0">' + op('0;0;1;0;0', D, '0s', ' keyTimes="0;' + (0.38 + i * 0.04).toFixed(2) + ';' + (0.42 + i * 0.04).toFixed(2) + ';' + (0.52 + i * 0.04).toFixed(2) + ';1"') +
        '<g>' + tr('0 0;0 0;' + m[2] + ' ' + m[3], D, '0s', ' keyTimes="0;' + (0.38 + i * 0.04).toFixed(2) + ';1"') + E(m[0], m[1], 6, 4.5, MUD) + '</g></g>';
    });
    var still = '<g>' + op('1;0;1', D, '0s', ' keyTimes="0;0.37;0.57" calcMode="discrete"') + front + '</g>';
    var squelch = '<g opacity="0">' + op('0;0;1;0;0', D, '0s', ' keyTimes="0;0.4;0.43;0.55;1"') + text(300, 50, 'squelch!', 20, '#6b4a2e') + '</g>';
    return svg(480, 200, s, frame(480, 200, back + out + still + shake + splats + home + squelch, true), 'Hank runs into the woods and comes back covered in mud');
  };

  // Hank's great love: his mom (app.js swaps in her name from Maggie's own tree). He waits by the door; hearts rise; the tail cannot be stopped.
  M.hankMom = function (s) {
    var D = '3s';
    var door = P('M196,28 L284,28 L284,200 L196,200 Z', '#9c6b45') + P('M208,40 L272,40 L272,96 L208,96 Z', '#ddeeea', 2) +
      P('M208,112 L272,112 L272,186 L208,186 Z', '#8a5a38', 2) + C(206 + 66, 140, 0, '') + '<circle cx="268" cy="150" r="4.5" fill="#e3b93c" stroke="' + OUT + '" stroke-width="1.6"/>' +
      '<g opacity=".9">' + op('0.4;0.9;0.4', D) + '<rect x="196" y="198" width="88" height="4" fill="#f6c84a"/></g>';
    var hank = '<g transform="translate(-2 40) scale(0.84)">' + sitter('hank', { mood: 'open', tongue: true, wag: true }) + '</g>';
    var thought = C(170, 52, 0, '') + '<circle cx="150" cy="62" r="3.5" fill="#fff" stroke="' + OUT + '" stroke-width="1.6"/><circle cx="160" cy="52" r="5" fill="#fff" stroke="' + OUT + '" stroke-width="1.6"/>' +
      '<g>' + scaleAround(124, 24, '1 1;1.06 1.06;1 1', '1.5s', P('M78,24 C78,4 172,4 172,24 C172,44 78,44 78,24 Z', '#fff', 2) +
        heart(86, 15, 0.8) + '<text x="132" y="30" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="700" font-size="16" fill="#c1502e" text-anchor="middle">Mom</text>') + '</g>';
    var hearts = '';
    [[60, 0], [150, -1], [110, -2]].forEach(function (h) {
      hearts += '<g opacity="0">' + op('0;1;0', D, h[1] + 's') + tr('0 0;0 -60', D, h[1] + 's') + heart(h[0], 120, 0.7) + '</g>';
    });
    return svg(300, 210, s, frame(300, 210, door + hank + thought + hearts, false), 'Hank waiting by the door for his mom', 8);
  };

  M.hankMuddy = function (s) { return svg(200, 200, s, '<g transform="translate(100 196) scale(1.06) translate(-100 -196)">' + sitter('hank', { mood: 'happy', tongue: true, mud: true }) + '</g>', 'Hank, back from the woods and very muddy', 22); };


  /* ---------- More personality: water, sun, tricks, and the Home Defense Force ---------- */
  var WATER = '#8cc3d6', WATER_D = '#5f9fb8', SAND = '#efdcb4';
  function waterFront(x, y, w, h) {
    // translucent water surface drawn IN FRONT of swimmers, with a drifting wave line
    var id = nid('wv');
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + WATER + '" opacity=".72"/>' +
      '<defs><clipPath id="' + id + '"><rect x="' + x + '" y="' + (y - 6) + '" width="' + w + '" height="' + (h + 6) + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')"><g>' + tr('0 0;-40 0', '2s') +
      L('M' + (x - 40) + ',' + y + ' q10,-5 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0', WATER_D, 2.4) + '</g></g></g>';
  }
  function stick(x1, y1, x2, y2) { return limb('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, '#8a5a38', 4) + L('M' + ((x1 + x2) / 2) + ',' + ((y1 + y2) / 2) + ' l4,-7', '#8a5a38', 2.4); }
  function flip(markup, w) { return '<g transform="translate(' + w + ' 0) scale(-1 1)">' + markup + '</g>'; }
  function showDuring(from, to, D, markup) {
    // visible only between keyTimes from..to (discrete), seamless across the loop
    var vals = from > 0 ? '0;1;0' : '1;0', kt = from > 0 ? '0;' + from + ';' + to : '0;' + to;
    if (to >= 1) { vals = from > 0 ? '0;1' : '1'; kt = from > 0 ? '0;' + from : '0'; }
    return '<g opacity="' + (from > 0 ? 0 : 1) + '">' + (vals === '1' ? '' : op(vals, D, '0s', ' keyTimes="' + kt + '" calcMode="discrete"')) + markup + '</g>';
  }

  // Penny swims out for the stick; Hank (no swimming, thank you) takes it at the shore and delivers it to you.
  M.stickRelay = function (s) {
    var D = '7s';
    var lake = '<rect x="0" y="0" width="480" height="200" fill="#f4efe6"/>' + P('M250,200 C262,160 280,150 300,148 L480,148 L480,200 Z', SAND, 2);
    var pennyIn = showDuring(0, 0.5, D, '<g>' + tr('-160 0;112 0;112 0', D, '0s', ' keyTimes="0;0.4;1"') +
      '<g transform="translate(0 88)"><g>' + tr('0 0;0 2;0 0', '0.8s') + side('penny', { legs: 'stand', tongue: false }) + '</g></g>' +
      '<g>' + showDuring(0, 0.45, D, stick(118, 125, 156, 131)) + '</g></g>');
    var pennyOut = showDuring(0.5, 1, D, '<g>' + tr('112 0;112 0;-220 0;-220 0', D, '0s', ' keyTimes="0;0.5;0.92;1"') +
      '<g transform="translate(0 88)">' + flip(side('penny', { legs: 'stand', tongue: true }), 150) + '</g></g>');
    var hankWait = showDuring(0, 0.5, D, '<g transform="translate(262 70)">' + flip(side('hank', { legs: 'stand', tongue: false }), 150) +
      showDuring(0.43, 0.5, D, stick(-6, 40, 30, 44)) + '</g>');
    var hankRun = showDuring(0.5, 1, D, '<g>' + tr('262 0;262 0;520 0;520 0', D, '0s', ' keyTimes="0;0.5;0.8;1"') +
      '<g transform="translate(0 70)">' + side('hank', { legs: 'run', dur: '0.36s', tongue: false }) + stick(118, 40, 154, 44) + '</g></g>');
    var water = waterFront(0, 132, 268, 68);
    var label = showDuring(0.5, 0.78, D, text(390, 50, 'for you!', 20, '#2e6e65'));
    var splash = showDuring(0.38, 0.5, D, L('M252,126 l-6,-10 M260,124 l0,-12 M268,126 l6,-10', WATER_D, 2.6));
    return svg(480, 200, s, frame(480, 200, lake + pennyIn + pennyOut + water + hankWait + hankRun + splash + label, false), 'Penny swims out for a stick and Hank takes it at the shore to bring to you');
  };

  // Penny the dragon: perched on her hoard, little wings flapping, smoke puffs, fierce brows. Still sweet.
  M.pennyDragon = function (s) {
    var D = '1.4s', c = SCHEMES.penny;
    var wing = function (side) {
      var x = side < 0 ? 72 : 128, d = side < 0
        ? 'M72,120 C50,92 24,80 8,86 C18,94 20,104 14,112 C26,110 32,118 30,128 C42,122 52,128 56,138 Z'
        : 'M128,120 C150,92 176,80 192,86 C182,94 180,104 186,112 C174,110 168,118 170,128 C158,122 148,128 144,138 Z';
      return '<g>' + rot([0, side * -14, 0], x, 124, D) + P(d, '#9c3c20') + L(side < 0 ? 'M70,120 L22,96 M66,126 L28,118' : 'M130,120 L178,96 M134,126 L172,118', '#c1502e', 2) + '</g>';
    };
    var penny = '<g transform="translate(40 4)">' + wing(-1) + wing(1) + sitter('penny', { mood: 'open', tongue: false }) +
      L('M72,52 L94,60', INK, 4.5) + L('M128,52 L106,60', INK, 4.5) + P('M95,105 L98,112 L101,105 Z', '#fff', 1.2) + '</g>';
    var smoke = '';
    [[206, 0], [214, -0.7]].forEach(function (p) {
      smoke += '<g opacity="0">' + op('0;.9;0', D, p[1] + 's') + tr('0 0;14 -34', D, p[1] + 's') + '<circle cx="' + p[0] + '" cy="104" r="6" fill="#d8d2c8" stroke="#a89f92" stroke-width="1.4"/></g>';
    });
    var hoard = E(84, 206, 16, 14, BALL) + L('M70,200 Q84,214 98,200', '#fff', 2) + P('M110,214 C118,196 140,196 148,214 Z', '#e3b93c') + E(142, 198, 9, 8, '#e3b93c') +
      P('M150,197 L159,199 L150,203 Z', '#f28c28', 1.4) + limb('M168,212 C178,200 192,214 204,204', '#52678f', 5) +
      P('M196,216 C198,208 206,208 208,212 L222,212 C224,208 232,208 234,216 C232,222 224,222 222,218 L208,218 C206,222 198,222 196,216 Z', '#fffaf1', 1.8) +
      '<g>' + op('.4;1;.4', '1s') + L('M60,190 l4,-4 M228,192 l4,-6 M176,186 l3,-5', '#d9a62e', 2.4) + '</g>';
    var rawr = '<g>' + op('0;1;0', D) + text(238, 52, 'RAWR', 22, '#9c3c20') + '</g>';
    return svg(280, 230, s, frame(280, 230, penny + smoke + hoard + rawr, false), 'Penny as a small fierce dragon guarding her hoard of toys', 6);
  };

  // Momo sunbathing belly-up on a towel, sunglasses on: রোদ পোহানো.
  M.momoSunbathe = function (s) {
    var rays = '';
    for (var k = 0; k < 10; k++) { var a = k * Math.PI / 5; rays += L('M' + (40 + 26 * Math.cos(a)).toFixed(1) + ',' + (38 + 26 * Math.sin(a)).toFixed(1) + ' L' + (40 + 36 * Math.cos(a)).toFixed(1) + ',' + (38 + 36 * Math.sin(a)).toFixed(1), '#e8a91c', 3); }
    var sun = '<g>' + rot([0, 36], 40, 38, '6s') + rays + '</g><circle cx="40" cy="38" r="19" fill="#f6c84a" stroke="#d9a62e" stroke-width="2.4"/>';
    var beam = '<path d="M30,40 L200,150 L280,150 L60,30 Z" fill="#fff3c4" opacity=".55"/>';
    var towel = P('M44,138 L256,138 L262,152 L38,152 Z', '#fff') + L('M70,139 L66,151 M110,139 L108,151 M150,139 L150,151 M190,139 L192,151 M230,139 L234,151', '#c1502e', 6);
    var momo = '<g transform="translate(20 4)">' + momoOnBack({ glasses: true }) + '</g>';
    return svg(300, 170, s, frame(300, 170, beam + sun + towel + momo, true), 'Momo sunbathing belly-up in sunglasses');
  };

  // Momo loves water right up until it gets deep: paw in, paw out, "nope". Penny paddles past, unbothered.
  M.momoWaterFear = function (s) {
    var D = '4s';
    var penny = '<g>' + tr('380 0;240 0;380 0', '8s') + '<g transform="translate(0 70)"><g>' + tr('0 0;0 2;0 0', '0.9s') + flip(side('penny', { legs: 'stand', tongue: true }), 150) + '</g></g></g>';
    var water = waterFront(196, 120, 184, 80);
    var momo = '<g>' + tr('0 0;0 0;14 0;14 0;-6 0;0 0', D, '0s', ' keyTimes="0;0.2;0.35;0.45;0.55;1"') +
      '<g transform="translate(40 66)">' + side('momo', { legs: 'stand', tongue: false }) + '</g></g>';
    var ripple = showDuring(0.35, 0.6, D, '<ellipse cx="206" cy="122" rx="6" ry="2" fill="none" stroke="#fff" stroke-width="2">' +
      '<animate attributeName="rx" values="6;26" dur="' + D + '" repeatCount="indefinite"/></ellipse>');
    var nope = showDuring(0.45, 0.85, D, text(130, 46, 'nope.', 22, '#9c3c20'));
    return svg(380, 190, s, frame(380, 190, '<rect width="380" height="190" fill="#f4efe6"/>' + P('M0,190 L0,132 L210,132 L196,190 Z', SAND, 0) + penny + water + momo + ripple + nope, false), 'Momo tests the water with one paw and decides against swimming');
  };

  // Momo the athlete, also slightly clumsy: gallops, trips, forward roll, lands sitting proudly. "Meant that."
  M.momoTumble = function (s) {
    var D = '3.6s';
    var roll = '<animateTransform attributeName="transform" type="rotate" additive="sum" values="0 75 110;0 75 110;360 75 110;360 75 110" keyTimes="0;0.42;0.6;1" dur="' + D + '" repeatCount="indefinite"/>';
    var hop = '<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 0;0 -40;0 0;0 0" keyTimes="0;0.42;0.5;0.6;1" dur="' + D + '" repeatCount="indefinite"/>';
    var momo = '<g>' + tr('-170 0;150 0;270 0;270 0;520 0', D, '0s', ' keyTimes="0;0.42;0.6;0.8;1"') + '<g>' + hop + '<g>' + roll +
      '<g transform="translate(0 60)">' + side('momo', { legs: 'run', dur: '0.4s', tongue: true }) + '</g></g></g></g>';
    var rock = E(262, 156, 12, 6, '#b5a58e');
    var meant = showDuring(0.6, 0.82, D, text(330, 48, 'meant that.', 18, '#2e6e65'));
    var stars = showDuring(0.45, 0.62, D, text(250, 80, '✦ ✦', 16, '#d9a62e'));
    return svg(420, 180, s, frame(420, 180, rock + momo + stars + meant, true), 'Momo trips over a rock, rolls, and pretends she meant it');
  };

  // Momo, elegant in every way but one: stink lines rise, a fly orbits, Momo looks innocent.
  M.momoStinky = function (s) {
    var D = '2.4s', stink = '';
    [[40, 0], [52, -0.8], [30, -1.6]].forEach(function (p) {
      stink += '<g opacity="0">' + op('0;.9;0', D, p[1] + 's') + tr('0 0;-6 -46', D, p[1] + 's') +
        L('M' + p[0] + ',118 q-6,-8 0,-16 t0,-16', '#7fae4c', 3) + '</g>';
    });
    var fly = '<g><animateMotion dur="1.6s" repeatCount="indefinite" path="M40,92 C70,70 70,120 40,104 C10,88 10,70 40,92 Z"/>' +
      '<circle r="3" fill="' + INK + '"/><ellipse cx="-2" cy="-4" rx="3" ry="2" fill="#fff" stroke="' + OUT + '" stroke-width=".8"/><ellipse cx="3" cy="-4" rx="3" ry="2" fill="#fff" stroke="' + OUT + '" stroke-width=".8"/></g>';
    var momo = '<g transform="translate(50 80)">' + side('momo', { legs: 'stand', tongue: false }) + '</g>';
    var who = '<g>' + op('0;0;1;1;0', '4.8s', '0s', ' keyTimes="0;0.3;0.35;0.8;1"') + text(224, 52, 'who, me?', 18, '#9c3c20') + '</g>';
    return svg(300, 190, s, frame(300, 190, momo + stink + fly + who, true), 'Momo looking innocent while stink lines rise from her rear');
  };

  // Hank's tricks: sit, spin, high five, ta-da; each command ticks off.
  M.hankTricks = function (s) {
    var D = '4.8s';
    var spin = '<g transform="translate(100 0)"><g><animateTransform attributeName="transform" type="scale" values="1 1;1 1;-1 1;1 1;1 1" keyTimes="0;0.3;0.4;0.5;1" dur="' + D + '" repeatCount="indefinite"/>' +
      '<g transform="translate(-100 0)">' + sitter('hank', { mood: 'open', tongue: false, noLegR: true }) +
      showDuring(0, 0.55, D, P('M104,136 L104,186 Q104,193 110,193 L113,193 Q120,193 120,186 L120,132 Z', SCHEMES.hank.coat)) +
      showDuring(0.55, 0.85, D, limb('M114,134 C128,120 138,104 144,88', SCHEMES.hank.coat, 13) + E(146, 84, 9, 8, SCHEMES.hank.coat)) +
      showDuring(0.85, 1, D, P('M104,136 L104,186 Q104,193 110,193 L113,193 Q120,193 120,186 L120,132 Z', SCHEMES.hank.coat)) + '</g></g></g>';
    var rows = [['বস · sit', 0.15], ['ঘোরো · spin', 0.45], ['high five', 0.65]], list = P('M194,64 L286,64 L286,150 L194,150 Z', '#fffaf1');
    rows.forEach(function (r, i) {
      var y = 90 + i * 22;
      list += '<text x="214" y="' + y + '" font-family="Noto Serif Bengali, Inter, sans-serif" font-size="12" font-weight="600" fill="' + OUT + '">' + r[0] + '</text>' +
        L('M200,' + (y - 9) + ' l9,0 l0,9 l-9,0 Z', OUT, 1.3) + showDuring(r[1], 0.98, D, L('M199,' + (y - 4) + ' l4,5 l9,-12', '#2e6e65', 2.6));
    });
    var taDa = showDuring(0.8, 0.98, D, text(240, 46, 'ta-da!', 20, '#c1502e'));
    return svg(300, 210, s, frame(300, 210, '<g transform="translate(-6 8) scale(0.94)">' + spin + '</g>' + list + taDa, false), 'Hank performing tricks: sit, spin, high five', 14);
  };

  // Hank talks back: an empty bowl, a mouth that will not stop, three rotating complaints.
  M.hankTalksBack = function (s) {
    var D = '3.6s';
    var mouth = scaleAround(100, 110, '1 0.2;1 1;1 0.3;1 1;1 0.2', '0.6s', E(100, 110, 8, 7, '#7a2e3a', 1.8));
    var hank = '<g transform="translate(-8 14) scale(0.92)">' + sitter('hank', { mood: 'open', tongue: false }) + mouth + '</g>';
    var bowl = P('M196,196 L262,196 L254,176 L204,176 Z', '#52678f') + E(229, 176, 25, 5, '#3f5275', 1.8) +
      '<text x="229" y="192" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#fff" text-anchor="middle">HANK</text>';
    function bubble(t, a, b) { return showDuring(a, b, D, P('M150,22 C150,6 286,6 286,22 C286,40 150,40 150,22 Z', '#fff', 2) + P('M164,36 L150,52 L178,38 Z', '#fff', 2) + '<text x="218" y="28" font-family="Fraunces, Noto Serif Bengali, Georgia, serif" font-weight="700" font-size="16" fill="#9c3c20" text-anchor="middle">' + t + '</text>'); }
    var talk = bubble('AROO?', 0, 0.33) + bubble('WOO-woo-WOO!', 0.33, 0.66) + bubble('ঘেউ! ঘেউ!', 0.66, 1);
    return svg(300, 210, s, frame(300, 210, hank + bowl + talk, false), 'Hank talking back beside his empty bowl', 8);
  };

  // The Home Defense Force: three faces in the window, barking at the intruder (a leaf).
  M.houseDefense = function (s) {
    var D = '3s', clip = nid('win');
    var house = '<rect width="340" height="220" fill="#f4efe6"/>' + P('M20,92 L170,24 L320,92 Z', '#9c3c20') + P('M36,90 L304,90 L304,220 L36,220 Z', '#f6e7bd') +
      L('M36,120 L304,120 M36,150 L304,150 M36,180 L304,180', '#e6cf9a', 2);
    var win = '<rect x="62" y="98" width="216" height="86" rx="6" fill="#ddeeea"/>';
    function head(kind, x, begin) {
      return '<g>' + tr('0 30;0 0;0 0;0 30', D, begin, ' keyTimes="0;0.15;0.75;1"') + '<g>' + tr('0 0;0 -3;0 0', '0.3s') +
        '<g transform="translate(' + x + ' 104) scale(0.4)">' + sitterHead(kind, 'complain') + '</g></g></g>';
    }
    var heads = '<defs><clipPath id="' + clip + '"><rect x="62" y="98" width="216" height="86" rx="6"/></clipPath></defs><g clip-path="url(#' + clip + ')">' +
      head('momo', 66, '0s') + head('penny', 130, '-0.4s') + head('hank', 194, '-0.8s') + '</g>';
    var frameBars = '<rect x="62" y="98" width="216" height="86" rx="6" fill="none" stroke="' + OUT + '" stroke-width="4"/>' + L('M170,98 L170,184', OUT, 4) + P('M56,184 L284,184 L288,194 L52,194 Z', '#fffaf1', 2.4);
    var leaf = '<g><animateMotion dur="6s" repeatCount="indefinite" path="M-20,204 C60,190 120,214 180,200 C240,186 300,212 380,198"/>' +
      '<g>' + rot([0, 360], 0, 0, '2s') + P('M-8,0 C-4,-8 4,-8 8,0 C4,8 -4,8 -8,0 Z', '#d9a62e', 1.6) + L('M-8,0 L8,0', '#9c6b45', 1.2) + '</g></g>';
    function bork(t, x, y, b) { return '<g opacity="0">' + op('0;1;0', '1.2s', b) + text(x, y, t, 17, '#9c3c20') + '</g>'; }
    var borks = bork('ঘেউ!', 54, 44, '0s') + bork('ঘেউ ঘেউ!', 170, 16, '-0.4s') + bork('BORK!', 290, 44, '-0.8s');
    return svg(340, 220, s, frame(340, 220, house + win + heads + frameBars + leaf + borks, false), 'Momo, Penny and Hank defending the house from a leaf');
  };

  // Three faces in a row: the Pack's portrait (for buttons).
  M.packFaces = function (s) {
    return svg(390, 124, s, '<g transform="translate(-34 6)">' + sitterHead('momo', 'open') + '</g><g transform="translate(95 0)">' + sitterHead('penny', 'happy') + '</g>' +
      '<g transform="translate(224 2)">' + sitterHead('hank', 'open') + '</g>', 'Momo, Penny and Hank', 0);
  };

  M.recolor = recolor;
  M.schemes = SCHEMES;
  M.poses = ['momoHappy', 'momoSeal', 'momoBall', 'pennyWise', 'pennyHappy', 'pennyNap', 'hankWise', 'hankBell', 'hankMuddy', 'packFaces'];
  M.scenes = ['momoWag', 'pennyWag', 'momoTailChase', 'momoChaseBall', 'packChase', 'wrestleCloud', 'pennyLegPush', 'momoTrustFall', 'pennyStretch', 'pennyGroomsMomo', 'hankPounce', 'neighborhoodWatch', 'momoAgility', 'pennyGuard', 'pennySlowMorning', 'hankSchedule', 'hankWoods', 'hankMom', 'stickRelay', 'pennyDragon', 'momoSunbathe', 'momoWaterFear', 'momoTumble', 'momoStinky', 'hankTricks', 'hankTalksBack', 'houseDefense'];
  window.MASCOTS = M;
})();
