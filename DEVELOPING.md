# Developing Bhasha Bondhu

A plain static site: HTML + CSS + vanilla JavaScript. No framework, no npm, no build step, no
external JS libraries. It must keep working when `index.html` is opened straight from disk (`file://`)
and from GitHub Pages.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Double-clicking `index.html` also works, but the service worker
only registers over http/https.

## Files (one flat folder)

| File | Role |
|---|---|
| `index.html` | Shell: top bar (brand, nav, streak/XP badges), `<main id="app">`, footer strip and alpona corners (inline SVG), script tags in a fixed order. |
| `styles.css` | All styles. Palette in CSS variables at the top. |
| `app.js` | One IIFE: state, SRS, router, every view, exercises, achievements. |
| `mascots.js` | `window.MASCOTS`: `MASCOTS.poseName(px)` returns an `<svg>` string. |
| `data-pups.js` | The dogs' personalities: jokes, scene captions, greetings. `{mom}` is filled from the local family tree; never put real names here (the repo is public). |
| `data-*.js` | Content. Each is a classic script that sets one `window.DATA_*` global (no ES modules, so `file://` works). |
| `sw.js`, `manifest.json`, `icon-*.png`, `apple-touch-icon.png` | PWA. |
| `animations-preview.html` | Gallery of every pose and scene, for mascot work. |
| `SPEC.md` | The full product spec (v3.7). Section numbers are referenced below. |

Script order matters: `data-script, data-script-path, data-lessons, data-levels, data-grammar, data-roots, data-culture, data-lab, data-family, data-pups, mascots, app`.

## State

Saved in `localStorage["bhasha-bondhu-v1"]`. On load the saved object is deep-merged over
`DEFAULTS`, so adding a new field to `DEFAULTS` is backwards compatible. Never rename the key;
if the shape ever has to change incompatibly, migrate inside `load()`.

`save()` also refreshes the badges and checks achievements. Export/import in Stats round-trips the whole object.

## Router

`go(view, arg)` pushes `#/view/arg`. Each render builds a fresh `div.view`, so event listeners can't
pile up. `NAV_PARENT` maps sub-views (e.g. `unit`, `article`) to the nav button that should light up.

## SRS

Simplified SM-2. The interval ladder is `[10 min, 1, 3, 7, 16, 35, 70 days]`, indexed by the word's
correct-answer streak. A miss resets the streak and makes the word due again in 10 minutes. Practice
sessions and The Series grade words; **Cue Cards never touch SRS**.

## Content

- **Lessons** (`data-lessons.js`): `{ id, emoji, title, desc, host:{dog,text}, vocab:[{bn, roman, gloss, nerd:{morph,etym,cog,use,bd}}], sentences:[{bn:[words], roman, gloss, x:[[word, morphemes, gloss]]}], nerdCapsule }`.
  An X-ray `x` must have one entry per word in `bn`.
- **Romanization** (SPEC §1): ô for the inherent vowel, æ for the "cat" vowel, dot-under for retroflex, tilde for nasal.
  Typed answers are lenient: case- and diacritic-insensitive, one typo allowed, `/` separates alternatives.
- **Levels** (`data-levels.js`): `DATA_LEVELS[unitId] = {2:{words,sentences}, 3:{...}, talk:{title,lines,quiz}}`, merged into the
  unit by `units()`. Level 2 and 3 words are APPENDED to `vocab`, because saved progress is keyed by `unit:index`: never reorder.
  `DATA_PICTURES` holds one emoji per level 1 word. Practice args: `unit`, `unit:level:step`, `unit:level:check`, `unit:talk`.
- **Script path** (`data-script-path.js`): letters per step, then words that use only letters already met.
- **Sound** (`speak(text, slow)` in `app.js`): a recording for that text wins, then the best device voice. `a|b` says two things with a
  pause. `spoken()` joins ড় ঢ় য় into single characters first: some engines drop the vowel after the two-part form (বিয়ে → "bee").
  Recordings are in IndexedDB (`bhasha-bondhu-voice`), not in the Stats export; Sound & voice has its own file export/import.
- **Verbs** (`data-lab.js`): rule-based engine with low/high/perfective stems and C/V root classes. Irregular
  cells go in `over`. After editing verbs, run the self-test in the browser console:

  ```js
  BB_selfTest()   // → { pass: 33, fail: 0, failures: [] }
  ```

## Mascots (SPEC §11)

Two rigs in `mascots.js`:

- `sitter(kind, opts)`: front view, sitting, 200×200. Triangular heads, big eyes with catchlights.
  Momo has winged eyeliner on the **upper lid only** and a near-black saddle (matched to her photos).
- `side(kind, opts)`: side view facing **right**, used by every runner so dogs always move the way they face.

`recolor(markup, 'penny', 'hank')` swaps Penny's palette for Hank's. Animation is SMIL only
(`animate`, `animateTransform`, `animateMotion`); `app.js` strips those elements when
`prefers-reduced-motion` is set. Check changes in `animations-preview.html`.

To add a pose: write `M.newPose = function (s) { return svg(w, h, s, markup, 'aria label'); }`, add the
name to `M.poses` or `M.scenes`, and it appears in the gallery.

## Phone layout, tour, personality

- Under 720px the top nav is hidden and `#tabbar` (bottom) plus the `#more-sheet` take over. Views in `FOCUS_VIEWS` hide the tab bar.
- The guided tour is the `TOUR` array in `app.js`: each step has a desktop selector (`sel`) and an optional phone selector (`mob`).
  It runs once (`state.tour.done`); add `?notour` to the URL to suppress it in automated checks. Any element with
  `data-tour-start` replays it.
- Pup logic: `homeGreeting()` (away ≥3 days → muddy Hank; due words → Hank's bell; morning → Penny; usual study hour → Hank),
  `pupCorner()` (Momo, Penny, Hank and the Pack; `state.pup.met`), tappable host dogs (`hostLine()`: Hank's `talkBack` when words are due),
  Momo's streak commentary and occasional Penny `boop` / Momo `oops` asides in practice, and eight pup achievements. Study hours are kept in `state.pup.hours`.
- Reusable rigs in `mascots.js`: `momoOnBack()` (grooming, sunbathing), `waterFront()` (swim scenes), `showDuring()` (discrete visibility windows).
- The header wordmark is inline SVG in `index.html`: ভাষা বন্ধু on top, "Bhasha Bondhu" below with clear space (no overlap),
  underlined by a mustard stroke. The hero reuses the same SVG.

## Service worker

`sw.js` precaches the app files under a versioned cache (`VERSION`). App files are **network-first**
(updates land immediately when online) and fonts are **cache-first**. **Bump `VERSION` on every release** (currently `bb-v3`), and add new files to `APP_FILES`.

## Checking a change

1. Open the app with the browser console open: there should be no errors.
2. Click through every nav button, then do a Lessons practice session and a Review episode.
3. Run `BB_selfTest()` if verbs changed.
4. Check a 375px-wide viewport (phone).
5. Turn on Reduce motion and confirm the dogs stop.
