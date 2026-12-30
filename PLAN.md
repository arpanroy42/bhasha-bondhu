# Plan: history and backlog

## History

Built from `SPEC.md` (v3.7 "Maggie Edition"), transcribed from photos of the original spec.
Each phase was checked in a headless browser (no console errors) and committed.

| Phase | What landed |
|---|---|
| 0 | `SPEC.md` transcription. |
| 1 | Skeleton: shell, nav, hash router, state with deep-merge, streak/XP badges, speech with graceful no-voice fallback. |
| 2 | All content: 10 lesson units, 8 grammar articles, 7 culture articles, 20 roots cards, 28 family relations, 16 verbs, script tables. |
| 3 | Lessons and practice: nerd panels, sentence X-ray, five exercise types, lenient romanization, SRS, XP. |
| 4 | Script School, the Lab (conjugator with 33 self-tests, conjunct trainer, minimal pairs), Grammar Atlas, Word Roots, Culture. |
| 5 | Review (The Series and Cue Cards), family tree and quiz, Stats with heatmap, 22 achievements, export/import. |
| 6 | SVG mascots: Momo, Penny and Hank in static poses, drawn from photos of the real dogs. |
| 7 | Animated scenes (SMIL) and `animations-preview.html`. |
| 8 | Polish: alpona × Maine corners and footer strip, PWA (manifest, icons, offline service worker), mobile check, docs. |
| 9 | Bengali/English wordmark (Bengali above, English below with clear space); phone tab bar, More sheet, focus mode, swipeable cue cards, bigger tap targets; pup personalities (7 new scenes, Pup Corner, time-aware greetings, streak commentary, 5 achievements); first-run guided tour; বৌদি, ভাগ্নে and ভাইপো added to Family. |
| 10 | More pup personality: 9 new scenes (stick relay, dragon Penny, sunbathing, water-shy Momo, tumble, stinky Momo, Hank's tricks, Hank talking back, the Home Defense Force), a Pack button, tappable host dogs, practice asides, 3 achievements. |
| 11 | Maggie's feedback: pronunciation fix and Sound & voice page (voice choice, speed, 🐢, recordings); speaking separated from reading; three levels plus a conversation per topic (200 new words); Script School path with tracing. |

Decisions taken during the build:
- Real family names stay out of the public code; Maggie enters them in her own tree (device-only).
- On phones a bottom tab bar replaces the wrapping nav (SPEC §3 said the nav wraps; changed at Arpan's request for a better phone experience).
- Momo's saddle is a deep brown-black to match her photos (the spec said "darker brown").
- Hank has no photos, so he is Penny recoloured per the spec.
- Culture text calls Maggie a fiancée rather than a wife, for now.

## Needs Arpan

- **Review all Bengali**: lesson vocab, sentences and X-rays, nerd notes, grammar and culture articles,
  conjugation tables, family terms. Anything wrong can be fixed directly in the `data-*.js` files.
- Mascot feedback: open `animations-preview.html` and say what looks off compared with the real dogs.

## Backlog (SPEC §14)

- Recorded native-speaker audio to replace TTS.
- Handwriting practice for the script.
- Partner mode: custom vocab lists from Arpan.
- Occasion phrasebook (weddings, pujas, visiting in-laws).

Ideas noticed while building:
- More X-ray sentences per unit, and more Hank lines (SPEC §13 prompts).
- A gentle daily-reminder option (would need notifications, which iOS PWAs only partly support).
