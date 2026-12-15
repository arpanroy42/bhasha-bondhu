# BHASHA BONDHU (ভাষা বন্ধু) — REBUILD SPECIFICATION

> Transcribed from photos of `Bhasha-Bondhu-rebuild-spec.txt` (v3.7). Bengali
> spellings were normalised where the photographed editor mis-rendered vowel
> signs; romanizations were used as the cross-check. Arpan: please review the
> Bengali.

Version: v3.7 "Maggie Edition". This file describes the whole app in plain language so
it can be rebuilt from scratch. It contains no code.

## 0. INSTRUCTIONS FOR CLAUDE CODE (read first)

You are rebuilding an existing, finished app from this spec. Work like this:

1. Read this entire file before writing anything.
2. Build in the phase order of Section 12. After each phase, open the app in a browser
   and check the acceptance items for that phase before moving on.
3. Where this spec gives exact content (word lists, titles, character traits, jokes),
   use it verbatim. Where it says GENERATE, write new content in the described style.
4. Ask the user before deviating from a stated decision (Section 1).
5. Commit to git after each phase with a descriptive message.
6. Sections marked ASK lists prompts the user can give you for parts that did not fit.

Glossary used below:
- "Maggie" = the learner (the user's wife). From Maine, USA. English speaker.
- "Arpan" = the user. From Kolkata. Bengali speaker.
- Momo, Penny, Hank = the household dogs, used as cartoon mascots.
- "nerd panel" = expandable linguistics notes attached to a word or phrase.
- SRS = spaced-repetition system.

## 1. FIXED DECISIONS

- Plain static website: HTML + CSS + vanilla JavaScript. No framework, no npm, no build
  step, no external JS libraries. Must work by double-clicking index.html (file://) AND
  when hosted on GitHub Pages.
- Data lives in separate classic script files that each set one global on `window`
  (e.g. window.DATA_LESSONS). No ES modules (they break on file://).
- All progress saved in browser localStorage under the key "bhasha-bondhu-v1". Loading
  must merge the saved object over a DEFAULTS object so old saves never break.
- Language variety: standard Kolkata / West Bengal colloquial (cholito bhasha).
  Bangladeshi differences are flagged in notes, not taught as default.
- Bengali script shown from day one, ALWAYS paired with romanization and English gloss.
  Romanization style: ô for the inherent vowel (kôra), æ for the "a in cat" vowel
  (dækha), dot-under for retroflex (ṭ, ḍ, ṛ), tilde for nasal (hyã, pãch).
- Audience: an English speaker who enjoys grammar, etymology and linguistic history.
  Tone: warm, witty, nerdy. Every screen can have a joke; none should be mean.
- PWA: manifest.json + service worker so it installs on iPhone via Safari
  "Add to Home Screen" and works offline after the first visit.
- Audio: browser built-in speechSynthesis with a Bengali voice (lang starting "bn").
  If no Bengali voice exists, speaker buttons appear disabled with a tooltip; never crash.
- Accessibility: all animations stop when the OS "reduce motion" setting is on.
- Hosting: GitHub Pages at https://arpanroy42.github.io/bhasha-bondhu/ (personal
  account). Uploads happen from a personal device.

## 2. FILE LAYOUT (all files in one flat folder)

- index.html — shell: top bar with brand + nav + stat badges, empty <main id="app">,
  footer, decorative SVG corners, script tags in this order: data-script, data-lessons,
  data-grammar, data-roots, data-culture, data-lab, data-family, mascots, app. Registers
  the service worker only when served over http/https.
- styles.css — all styles.
- app.js — state, SRS, router, every view, exercises, achievements. One IIFE.
- mascots.js — window.MASCOTS: functions returning SVG markup strings for every dog
  pose and animated scene. Signature: MASCOTS.poseName(sizeInPixels) → "<svg ...>".
- data-script.js, data-lessons.js, data-grammar.js, data-roots.js, data-culture.js,
  data-lab.js, data-family.js — content (Sections 5-8).
- sw.js — service worker. manifest.json — PWA manifest.
- icon-192.png, icon-512.png, apple-touch-icon.png (180px) — app icons: terracotta
  rounded square with "ভা" in white/cream.
- README.md (how to use/install), DEVELOPING.md (how to develop), PLAN.md (history and
  backlog). animations-preview.html (gallery that loads mascots.js and shows every pose).

## 3. VISUAL DESIGN

Palette (CSS variables): background #faf6ef (warm paper), surface #ffffff, terracotta
#c1502e (primary, dark #9c3c20), mustard #d9a62e (soft #f6e7bd), teal #2e6e65 (soft
#ddeeea), plus a muted ink brown for secondary text, and a Maine blue #52678f used only
in decorations.

Fonts (Google Fonts): "Noto Serif Bengali" for Bengali, "Inter" for UI text, "Fraunces"
for headings.

Layout: centered column (~960px max), cards with 1px warm border and 14-20px radius,
pill-shaped buttons (primary terracotta, secondary outlined), "pill tabs" for sub-views
(active tab = teal fill). Mobile: nav wraps; must work at 375px wide.

Alpona × Maine decoration layer (keep SUBTLE):
- Two fixed SVG ornaments in the bottom-left and bottom-right corners (right one is a
  mirror image), opacity ~0.14, behind content, ignoring clicks.
- Motifs: a fan of five lotus petals radiating from the corner (alternating mustard-
  filled and outline, terracotta stroke), a dotted circle, a dotted teal arc, a paisley,
  two small Maine pine trees, an alpona fish, a cluster of blueberries, and two
  coastal-wave strokes in Maine blue.
- Footer: a thin repeating border strip (opacity ~0.35) of wave, pine outline, paisley,
  mustard dot, two blueberries.

## 4. NAVIGATION AND VIEWS

Top nav buttons in order: Home, Script School, Lessons, Lab, Grammar Atlas, Word Roots,
Culture, Family, Review, Stats. Clicking the brand goes Home. Stat badges at the right:
"🐾 N" (streak, called "daily walks") and "✨ N XP".

Router: one function go(viewName, optionalArg) that marks the active nav button, clears
<main>, scrolls to top, and calls the view. Example: go("review", "cards").

### 4.1 Home
Top "hero" card, ALL TEXT CENTERED: big "ভাষা বন্ধু" in terracotta, heading "Bengali for
the grammar-curious", Momo (happy) and Penny (wise) side by side, caption "Your guides:
মোমো Momo (enthusiasm) & পেনি Penny (wisdom)", a one-paragraph pitch mentioning the nerd
panel, and centered buttons: "Start learning" (→ Lessons), "Learn the script", and
"Review N due words" only when words are due.
Below the hero:
- Hank's schedule bubble: if review words are due, Hank with his bell: "Hank, keeper of
  the schedule, reports you are N words behind on review. He has rung the bell. He will
  ring it again. The schedule is not a suggestion." If nothing is due but some words are
  learned: Hank (wise): "Hank confirms you are fully on schedule. He is quietly
  disappointed to have nothing to report." If no words learned yet: show nothing (do NOT
  render the word "null" — a known past bug).
- Word of the day: one Word Roots card chosen by day number, showing the word's
  etymology chain with arrows and its English cognates.
- Grid of clickable cards for every section, each with emoji, title, one-line pitch.
- A scene card with the animated pack chase and caption "The pack, in perpetual pursuit.
  Study hard; they're setting the pace."

### 4.2 Script School
Intro paragraph about the abugida and the inherent vowel ô. Sections:
- 11 independent vowels: glyph, romanization, IPA, its vowel-sign (matra), a note.
- Consonants in 9 groups by place of articulation (velars, palatals, retroflexes,
  dentals, labials, semivowels/liquids, sibilants, h, extras like ড় ঢ় য় ৎ ং ঃ ঁ). Each:
  glyph, romanization, IPA, mnemonic note.
- Matra demo: one consonant (ক) shown with every vowel sign.
- 12 common conjuncts (e.g. ক্ষ = ক + ষ, "ক্ষমা khôma 'forgiveness'") with notes.
- Bengali digits ০-৯ with a note that digit shapes share ancestry with the 0-9 we use.
Letters are tiles; clicking a tile speaks it. Visiting marks state.visited.script.
GENERATE the per-letter notes (short, with mnemonics).

### 4.3 Lessons
Grid of 10 unit cards (Section 5) with completion/mastery indication. A unit page shows:
- Host bubble (dog + speech line, Section 5 per unit).
- Vocabulary rows: Bengali, romanization, gloss, 🔊, and a "nerd" toggle that opens the
  nerd panel for that word (headings: Morphology & grammar, Etymology, Cognates, Usage &
  culture, BD Bangladesh — only the ones present).
- Example sentences with 🔊 and a "Sentence X-ray" toggle: interlinear gloss, each word
  split into morphemes (e.g. তোমাকে → tumi + -ke OBJECTIVE).
- A "nerd capsule": a short boxed essay on one linguistic topic of the unit.
- "Practice this unit" button.

Practice session (about 8-12 exercises, mixed, from that unit):
- Multiple choice Bengali → English (4 options from the same unit).
- Multiple choice English → Bengali.
- Typed romanization: show the Bengali, type the romanization. Lenient matching: case-
  and diacritic-insensitive (ô→o, ṭ→t, ã→a), tolerate one small typo.
- Listening: auto-plays the word, pick what you heard. Only included when a Bengali
  voice exists.
- Sentence builder: tap shuffled word chips into order; tap a placed chip to remove it.
Each answer: +5 XP when right, streak touched, the word enters the SRS deck and is
graded. Feedback shows a small dog reaction (right = happy Momo/Penny; wrong = Momo in
"seal mode") and, if wrong, the correct answer plus nerd note.
Finish screen by score: 100% → Momo trust-fall animation ("A perfect score. Momo
celebrates with a trust fall onto Penny. Penny was not consulted."); ≥80% → Momo ball
chase ("full ball-chasing zoomies… the highest honor she can bestow"); ≥50% → Penny leg
push ("Penny gives you the head-push of approval."); below → Momo seal mode ("Momo has
gone full seal with concern — but she'll recover the moment you practice again.").
+10 XP for finishing. Buttons: Practice again, All lessons.

### 4.4 The Lab (hosted by Hank)
Header bubble: 60% chance Hank with bell and a random line from the Hank Lab lines;
40% chance the Hank-pounces-on-Penny animation with "Hank also loves his sisters very
much, especially from above. Penny has filed this under 'tolerated'. Lab business
resumes shortly." Three pill-tab tools:
- ⚙️ Verb Conjugator: pick one of 16 verbs; show a grid of 6 tenses × 5 persons. The
  engine is RULE-BASED, not a lookup table (Section 7). Cells that use the raised
  ("high") stem are highlighted mustard to show vowel harmony. Each verb has a note.
- 🧱 Conjunct Trainer: show a conjunct, pick its two component letters from choices.
- 👂 Minimal Pairs: 8 pairs (e.g. কাল kal "time/tomorrow" vs খাল khal "canal": plain vs
  aspirated). Play one, pick which. Without a Bengali voice, degrade to study cards with
  an explanation of how to install a voice.

### 4.5 Grammar Atlas
List of 8 articles (Section 6), each opens a full article page with tables. A Hank
(wise) bubble shows one random Hank grammar line.

### 4.6 Word Roots
Intro, then pill tabs for 5 strands (Section 6). Each card: the word, romanization,
gloss, an etymology chain (e.g. PIE → Sanskrit → Prakrit → Bengali) drawn with arrows,
English cognates, a note. Hank bubble: "Hank's scoring system: one ding for a tadbhava,
two dings for a tatsama, a long unblinking stare for an English loanword wearing a
Bengali suffix." Visiting marks state.visited.roots.

### 4.7 Culture Corner
List of 7 articles (Section 6). At the bottom, a scene card with the neighborhood-watch
animation and caption: "পাড়া para — the neighborhood: a Bengali institution, and a
patrolled one. No squirrel has ever filed a complaint twice."

### 4.8 Family (family-tree builder)
Maggie adds real people by choosing a relationship slot (Section 8) and typing a name.
The tree renders by generation rows (grandparents, parents/uncles/aunts, own generation,
children). Each person is a "kin card": name, Bengali term, romanization, English
relationship, how Maggie should ADDRESS them (often different from the term), a short
etymology/cultural note. Cards have a colored top border by side: Arpan's side, Maggie's
side, shared. Remove button per card. Momo & Penny appear as "honorary daughters".
Quiz mode: asks about the user's own added people ("What do you call Ruma? / Who is
your ননদ?"), multiple choice; correct answers count toward state.counters
.familyQuizCorrect. Include the warning that শালা (shala) is also a common swear word,
so address him by name.

### 4.9 Review — two pill tabs
Tab 1 "🎬 The Series" (SRS as reality TV):
- If nothing due: Penny stretch animation, message that all N words are "resting between
  seasons", buttons "🃏 Practice with cue cards" and "Go to lessons".
- Else an episode intro banner: "Episode N", a dramatic title from the episode list,
  "Tonight: N words re-enter the villa…", hosts Momo & Penny. Up to 15 due words.
- Each card: Bengali + 🔊, pick meaning from 4; a random "confessional" caption above.
  Right: +3 XP, survivor. Wrong: eliminated (comes back in 10 minutes).
- Ending: "🌹 The Elimination Ceremony" listing survivors and eliminated words; Penny is
  asleep at the reunion. Increments state.counters.episodes.
- Episode titles: The Classifier Clash; A Very Vowel-Harmony Reunion; Conjuncts &
  Consequences; The Monsoon of Memory; Love Island: Genitive Villa; The Great Bengali
  Bake-Off; Survivor: Sundarbans; Keeping Up with the Kinship Terms; The Real Housewords
  of Kolkata; 90 Day Fiancé: তুমি Edition; The Masked Lemma; Too Hot to Conjugate.
- Captions: "The judges exchange a look." / "Penny raises one frosted eyebrow." / "Momo
  is rooting for you from the couch." / "Dramatic zoom. Tense music." / "The studio
  audience holds its breath." / "Somewhere, a tail stops mid-wag." / "This word came here
  to WIN." / "Confessional cam: 'I just don't know who to trust.'"
Tab 2 "🃏 Cue Cards" (pure practice, NEVER changes the SRS schedule):
- Penny bubble: "Penny's study hall. No scores, no schedule, no elimination ceremony.
  Hank has been asked to wait outside. He is ringing the bell from the hallway."
- Step 1 pick a deck (tiles with emoji, title, card count): "⭐ My learned words" (only
  if any), each of the 10 units, "🎲 Everything, shuffled".
- Step 2 which side up: বাংলা → English / English → বাংলা / 🔀 Mixed. Then "Shuffle &
  start".
- Card flips in 3D on tap/Space. Back shows gloss, Bengali, romanization, 🔊 and the first
  sentence of the etymology note. When English was up, flipping speaks the Bengali.
- "↺ Again" (re-queues at end) and "✓ Got it" are disabled until flipped. Keys: → got
  it, ← again. Progress line: "N cards left · ✓ N got it · ↺ N to revisit".
- End: perfect run → Momo ball chase; otherwise Penny happy, list of tricky words, and
  buttons "Drill the tricky ones", "Reshuffle this deck", "Choose another deck". Small XP
  (≈ cards ÷ 3) and touches the streak.

### 4.10 Stats
12-week activity heatmap (XP per day), per-unit mastery bars, streak, XP, achievements
grid (Section 9) with locked/unlocked state and toast pop-ups when earned, and backup:
"⬇ Export progress" (downloads JSON) and "⬆ Import progress" (file picker, replaces state).

## 5. LESSON CONTENT (10 units — use these words verbatim)

Each unit object: id, emoji, title, desc, vocab[] (bn, roman, gloss, optional nerd{morph,
etym, cog, use, bd}), sentences[] (bn as an array of words, roman, gloss, xray morphemes),
nerdCapsule {title, body}. GENERATE nerd notes, xray glosses and capsules in the voice
described; the facts must be accurate (Sanskrit/Prakrit inheritance, Persian/Arabic/
Portuguese/English loans, PIE cognates).

1) greetings 🙏 Greetings & politeness
   Host (Momo happy): "Momo says: নমস্কার! Humans bow with hands; I bow with my whole
   front half. Same energy."
   Words: নমস্কার nômoshkar hello/greetings · কেমন আছো? kemon achho? how are you
   (familiar) · ভালো আছি bhalo achhi I'm well · ভালো bhalo good · হ্যাঁ hyã yes · না na
   no/not · ধন্যবাদ dhonnobad thank you · আচ্ছা achchha okay/I see · ঠিক আছে ṭhik achhe
   it's fine · আবার দেখা হবে abar dækha hôbe see you again
   Sentences: নমস্কার, কেমন আছেন? (polite how are you) · আমি ভালো আছি · ঠিক আছে · আবার
   দেখা হবে. Capsule: why Bengali has no word for "goodbye".

2) pronouns 👥 You & I — pronouns and formality
   Host (Penny wise): "Penny notes: I am addressed as তুই, yet I am clearly the আপনি of
   this household. Learn the three ranks."
   Words: আমি ami I · তুমি tumi you (familiar) · আপনি apni you (respectful) · তুই tui
   you (intimate) · সে she he/she · আমরা amra we · আমার amar my · তোমার tomar your ·
   নাম nam name · কী ki what
   Sentences: তোমার নাম কী? · আমার নাম ম্যাগি (no "is" needed) · সে আমার বন্ধু · আপনি
   কেমন আছেন? Capsule: the zero copula.

3) family 👪 Family & kinship
   Host (Penny wise): "Penny advises: memorize your in-law words. The dog who knows
   শাশুড়ি from শালী gets the extra রুটি."
   Words: মা ma mother · বাবা baba father · দাদা dada older brother · দিদি didi older
   sister · ভাই bhai brother · বোন bon sister · শ্বশুর shôshur father-in-law · শাশুড়ি
   shashuṛi mother-in-law · মামা mama maternal uncle · ছেলে chhele boy/son · পরিবার
   poribar family
   Sentences: আমার মা ভালো আছেন (-en = respect, even for your own mother) · সে আমার দিদি
   · তোমার পরিবার কেমন আছে?

4) food 🍲 Food & the table
   Host (Momo happy): "Momo reports: the kitchen is the best room. This unit explains
   the words raining down from the counter."
   Words: ভাত bhat rice/a meal · মাছ machh fish · খাওয়া khaoa to eat (also drink,
   smoke) · চা cha tea · মিষ্টি mishṭi sweets; cute · জল jôl water (WB) · ঝাল jhal
   spicy-hot · খিদে khide hunger · রান্না ranna cooking · আরেকটু arekṭu a little more
   Sentences: আমি ভাত খাই (SOV order) · তুমি কি চা খাবে? · ঝাল কম, প্লিজ · মিষ্টি খুব ভালো

5) love ❤️ Love & home life
   Host (Momo happy): "Momo confirms: ভালোবাসা means love. I know this because I hear it
   constantly while being a good girl."
   Words: ভালোবাসা bhalobasha love · প্রেম prem romantic love · সোনা shona gold;
   darling · বাড়ি baṛi home · মন mon mind-heart · বিয়ে biye wedding · সুন্দর shundor
   beautiful · মিস করা miss kôra to miss · আদর ador affection/cuddle · স্বপ্ন shôpno dream
   Sentences: আমি তোমাকে ভালোবাসি · তোমাকে মনে পড়ছে (I miss you, lit. "you keep falling
   into mind") · তুমি খুব সুন্দর · আমরা বাড়ি যাচ্ছি

6) verbs ⚙️ Everyday verbs
   Host (Penny wise): "Penny warns: verbs change for rank. Watch the endings bow to
   grandmothers."
   Words: যাওয়া jaoa go · আসা asha come · করা kôra do/make · দেখা dækha see · চাওয়া
   chaoa want · পারা para can · বলা bôla say · জানা jana know · থাকা thaka stay/live ·
   হওয়া hôoa become/happen
   Sentences: আমি বাংলা বলতে পারি · আমি চা চাই · কোথায় যাচ্ছ? · আমি জানি না

7) numbers 🕐 Numbers, time & days
   Host (Penny wise): "Penny counts her toys daily: এক, দুই, তিন… all mine (আমার)."
   Words: এক æk 1 · দুই dui 2 · তিন tin 3 · চার char 4 · পাঁচ pãch 5 · দশ dôsh 10 · কুড়ি
   kuṛi 20 (a score) · একশো æksho 100 · আজ aj today · কাল kal yesterday AND tomorrow ·
   এখন ækhon now · সময় shômoy time · সকাল shôkal morning · বাজে baje o'clock (lit. "it
   rings") · সোমবার shombar Monday
   Sentences: এখন কটা বাজে? · আমার দুটো ভাই আছে · কাল দেখা হবে · আজ সোমবার
   Notes to include: the কাল paradox, no verb "to have", weekdays named after the same
   planets as English.

8) animals 🐾 Animals & the pack
   Host (Momo with ball): "Momo's own unit! Learn বোস and she will consider sitting.
   Learn আয় and she will definitely consider it."
   Words: কুকুর kukur dog · বেড়াল beṛal cat · পাখি pakhi bird · গরু goru cow · হাতি hati
   elephant · বাঘ bagh tiger · লেজ lej tail · থাবা thaba paw · বোস! bosh! sit! · আয়! ay!
   come! · দাঁড়া! dãṛa! stay! · ছাড়! chhaṛ! drop it! · চল! chol! let's go/walkies! · ভালো
   মেয়ে! bhalo meye! good girl!
   Sentences: মোমো, বলটা নিয়ে আয়! · পেনি ঘুমোচ্ছে · মোমো আর পেনি খেলছে · কুকুরটা লেজ
   নাড়ছে · বোস! খাবার চাই? · পেনি খেলনা পাহারা দিচ্ছে
   Teaching point: dog commands are তুই imperatives — use it to teach the imperative
   system across তুই/তুমি/আপনি.

9) outdoors 🏞️ The outdoors: Maine to Bengal
   Host (Momo happy): "Momo announces: চল! It is walk o'clock. It is ALWAYS walk o'clock."
   Words: রোদ rod sunshine · বৃষ্টি brishṭi rain · ঝড় jhoṛ storm · শীত shit winter/cold ·
   গরম gôrom hot · বরফ bôrof snow/ice · নদী nodi river · সমুদ্র shomudro sea · পাহাড়
   pahaṛ mountain · জঙ্গল jôngol forest · গাছ gachh tree · ফুল phul flower · হাঁটা hãṭa
   to walk · বেড়ানো beṛano to stroll/visit around · ঋতু ritu season
   Sentences: আজ বৃষ্টি হচ্ছে · চলো, হাঁটতে যাই · মোমো আর পেনিকে নিয়ে বেড়াতে যাব · মেইনে
   খুব শীত · বাংলায় ছয়টা ঋতু আছে · পেনি রোদে শুয়ে আছে
   Capsule: Bengal's six seasons vs Maine's four; monsoon; lobster ↔ chingri coastal kinship.

10) foodbridge 🍝 The menu decoder
   Host (Penny wise): "Penny supervises both kitchens, Italian and Bengali. Drop rates
   during রান্না: excellent in each cuisine."
   Words: ঝাল jhal spicy · মিষ্টি mishṭi sweet · টক ṭôk sour · নুন nun salt · ভাত bhat
   rice · রুটি ruṭi flatbread · মাংস mangsho meat · চিংড়ি chingṛi shrimp · ইলিশ ilish
   hilsa · ডাল ḍal lentils · পনির ponir paneer · আলু alu potato · টমেটো ṭomeṭo tomato ·
   চা cha tea · রান্না ranna cooking
   Sentences: আমি বেশি ঝাল খেতে পারি না · ম্যাগি পাস্তা রান্না করছে · আর একটু দাও · খুব
   মিষ্টি হয়েছে! · তুমি কি চিংড়ি খাবে? · অর্পণ চা বানাচ্ছে
   Capsule: chai vs tea (the tea isogloss), Portuguese gave Bengal the potato and the
   word for many foods, paneer vs chhana, two food empires (Italian and Indian).

## 6. REFERENCE CONTENT (GENERATE full text in the described style)

Grammar Atlas — 8 articles, each 300-700 words with tables and examples:
1. The shape of Bengali (no grammatical gender, SOV, postpositions, zero copula).
2. The formality system (আপনি/তুমি/তুই, matching verb endings, who uses which).
3. Verb conjugation (persons × tenses, low/high stem vowel harmony).
4. Cases & postpositions (-কে, -এর/-র, -তে/-এ, postpositions like জন্য, সঙ্গে).
5. Classifiers & "the" (-টা, -টি, -খানা, -গুলো; classifier = definite article).
6. Negation (না after the verb, নি for past, নেই for "there isn't").
7. Compound & conjunct verbs (ফেলা, দেওয়া, নেওয়া as aspect markers; noun + করা).
8. Sadhu vs. cholito — two Bengalis (literary vs colloquial forms).

Hank grammar lines (pick one at random; write ~8 total in this style):
"Hank notes that Bengali's three-way formality system is still simpler than his
treat-request protocol." / "Hank has read the entire Atlas twice. He found one typo. He
will not say where." / "Hank considers the classifier -খানা criminally underused and
dings the bell about it weekly."

Hank Lab lines (~8, same style), including: "Hank would like you to know that he heard
the difference between ট and ত from the other room." / "Lab rules, per Hank: one ding =
proceed, two dings = incorrect stem, three dings = he wants a snack."

Word Roots — 5 strands, ~4 cards each (20 total; the same cards feed Word of the Day):
pie "Indo-European cousins" · doublets "Tatsama / tadbhava doublets" · persian "Persian
& Arabic" · portuguese "Portuguese" · english "English & beyond". Card fields: strand,
word, roman, gloss, chain (list of stages like "PIE *méh₂tēr" → "Skt mātṛ" → "Bengali
মা"), cognates (English words), note.

Culture Corner — 7 articles: The kinship map (your in-laws, decoded) · Adda, para, and
the art of hanging out · The festival year (Durga Puja, Poila Baishakh, Kali Puja, Eid,
Christmas in Kolkata, Saraswati Puja) · Eating like a Bengali (meal order, eating with
the hand, fish, mishti) · Tagore, Nazrul & the bookshelf · Two Bengals, one language
(WB vs BD, 21 February Language Movement) · The Bengali wedding you may have been in
(gaye holud, shankha-pola, sindoor, bou-bhat).

## 7. THE LAB DATA

Persons (5, in this order): আমি (I) · তুই (you, intimate) · তুমি (you, familiar) ·
সে (he/she) · আপনি/উনি (respectful). Tenses (6): Simple present · Present continuous ·
Present perfect · Simple past · Habitual past · Future. The 16 verbs: করা kôra, বলা bôla,
দেখা dækha, লেখা lekha, শেখা shekha, বোঝা bojha, শোনা shona, জানা jana, থাকা thaka, পারা
para, আসা asha, খাওয়া khaoa, যাওয়া jaoa (suppletive past গেলাম), দেওয়া deoa (irregular
দিই/দাও/দেব), নেওয়া neoa, হওয়া hôoa (তুই imperative হোস). Each verb stores infinitive,
romanization, gloss, class, low stem, high stem, perfective stem, and a note. The engine
picks the stem (low/high by tense+person rule) and attaches endings per person+tense, with
per-verb overrides for irregulars. Self-test against known forms, e.g. করি…করেন,
লিখি/লেখো, খেলাম, গেলাম, দিই/দাও/দেব.
Minimal pairs (8, verbatim): কাল kal / খাল khal (k vs kh) · বাত bat / ভাত bhat (b vs bh
— "order rice, not arthritis") · দান dan / ধান dhan (d vs dh) · তাক tak / টাক ṭak (dental
ত vs retroflex ট) · টিক ṭik / ঠিক ṭhik (ṭ vs ṭh) · গা ga / ঘা gha (g vs gh) · চাল chal /
ছাল chhal (ch vs chh) · পুল pul / ফুল phul (p vs ph).

## 8. FAMILY DATA (28 relations, verbatim)

Groups: Arpan's parents & grandparents 🏠 · Arpan's siblings & their spouses 👫 ·
Arpan's uncles & aunts 👨‍👩‍👧 · Your side — what Arpan calls them 💐 · Kids, nieces &
nephews 👶. Format: id — English — Bengali term (romanization) — how to address.
- shoshur — Arpan's father — শ্বশুর shôshur — বাবা baba
- shashuri — Arpan's mother — শাশুড়ি shashuṛi — মা ma
- thakurda — Arpan's paternal grandfather — ঠাকুরদা ṭhakurda — দাদু dadu
- thakuma — Arpan's paternal grandmother — ঠাকুমা ṭhakuma — ঠাকুমা
- dadu-m — Arpan's maternal grandfather — দাদু dadu — দাদু
- dida — Arpan's maternal grandmother — দিদা dida — দিদা
- bhashur — Arpan's older brother — ভাসুর bhashur — দাদা dada
- deor — Arpan's younger brother — দেওর deor — by name / ভাই
- nonod — Arpan's sister — ননদ nônod — দিদি (older) / name (younger)
- ja — Arpan's brother's wife — জা ja — দিদি (if older)
- nondai — Arpan's sister's husband — নন্দাই nôndai — by relationship / name
- jethu — Arpan's father's older brother — জেঠু jeṭhu — জেঠু
- jethima — Jethu's wife — জেঠিমা jeṭhima — জেঠিমা
- kaka — Arpan's father's younger brother — কাকা kaka — কাকু kaku
- kakima — Kaka's wife — কাকিমা kakima — কাকিমা
- pishi — Arpan's father's sister — পিসি pishi — পিসি
- mama — Arpan's mother's brother — মামা mama — মামা
- mashi — Arpan's mother's sister — মাসি mashi — মাসি
- her-father — Your father — শ্বশুরমশাই shôshurmôshai — Arpan adds মশাই
- her-mother — Your mother — শাশুড়ি shashuṛi — Arpan's শাশুড়ি
- shombondhi — Your older brother — সম্বন্ধী shômbondhi — দাদা
- shala — Your younger brother — শালা shala — by name (it's also a swear word!)
- shali — Your sister — শালী shali — name / দিদি if older
- bhayra — Your sister's husband — ভায়রাভাই bhayra-bhai — ভাই
- chhele — Son — ছেলে chhele — বাবা (yes, really!)
- meye — Daughter — মেয়ে meye — মা (yes, really!)
- bhaipo / bhaijhi — Brother's son / daughter (his side) — ভাইপো / ভাইঝি — by name
- bonpo / bonjhi — Sister's son / daughter — বোনপো / বোনঝি — by name
Each relation also has: generation (-2 … +1), side (his / hers / shared), and a note
(GENERATE: etymology, e.g. শ্বশুর from Sanskrit śvaśura, cognate with Latin socer;
plus a cultural tip).

## 9. ACHIEVEMENTS (22, verbatim: emoji — name — condition)

🐾 Pack Leader — practice Animals unit ("you now outrank the dogs, grammatically") ·
🌦️ Six-Season Forecaster — practice Outdoors · 🍝 Menu Decoder — practice Menu decoder ·
🎬 Showrunner — finish 10 review episodes · 🌳 Kinship Cartographer — add 8 people to the
family tree · 👨‍👩‍👧 In-Law Whisperer — 20 family-quiz answers right · 👣 প্রথম পদক্ষেপ First
Steps — first practice session · 📚 Regular Student — 5 practice sessions · 🎩 Thou
Historian — practice Pronouns · 🐟 Fish Deboner — practice Food · ❤️ Sweet Talker —
practice Love · 💍 Polyglot-in-Law — practice every unit · 🔤 Abugida Explorer — visit
Script School · 🌳 Licensed Etymologist — visit Word Roots · ⚙️ Conjugation Machine — use
the conjugator · 👂 Golden Ear — 10 minimal pairs right · 🧱 Conjunct Cruncher — 10
conjuncts right · ⌨️ Steady Scribe — 10 typed answers right · 🔁 Memory Gardener — review
50 cards · 💥 Century — 100 XP · 🌟 Pôndit (পণ্ডিত) — 500 XP · 🔥 Week of Fire — 7-day streak.

## 10. STATE, SRS, XP, STREAK

State object (DEFAULTS): xp 0; streak 0; lastActive (date string); lessons {unitId:
{completed}}; srs {"unitId:wordIndex": {due timestamp, interval days, streak}}; family
[ {id, relationId, name} ]; activity {date: xpThatDay}; achievements [ids]; visited
{script, roots}; counters {practices, reviews, episodes, typedCorrect, pairsCorrect,
conjunctsCorrect, conjViews, familyQuizCorrect, cueCards}.
SRS (simplified SM-2): correct → streak+1 and next interval by streak from the ladder
[10 minutes, 1, 3, 7, 16, 35, 70 days]; wrong → streak 0, due again in 10 minutes. Due =
due timestamp ≤ now.
Streak: first activity of a day sets streak+1 if yesterday was active, else 1.
XP: +5 practice answer, +10 finish practice, +3 review answer, cue deck ≈ cards÷3.
Check achievements after every save; show a toast for each newly earned one.

## 11. MASCOTS AND ANIMATIONS (the heart of the app — read carefully)

All mascots are hand-built inline SVG (no images), cute cartoon style, outlined, warm
colors. Heads are TRIANGULAR (tapering toward the muzzle), not round. Eyes are BIG
(dark pupils with white catchlights). Animations use SVG's built-in SMIL elements
(animate, animateTransform with additive="sum") — no JS animation loops. When "reduce
motion" is on, strip all animation elements from the markup.

### Momo (she) — tan hound mix
- Look: tan/caramel coat (#D99C63-ish) with DARKER brown fur on her shoulders (a darker
  patch over the shoulder/upper back), white chest and muzzle, pink tongue sometimes.
  [User decision 2026-12-15: match the photos — the saddle is a deep brown-black.]
- Ears: usually hang to the sides like a little girl's PIGTAILS; triangular and forward
  when alert; folded flat back when concerned ("seal mode" — she looks like a seal).
- Eyes: her signature WINGED EYELINER. A dark line hugging only the UPPER eyelid that
  sweeps out into a small flick at the outer corner. NOT a full ring around the eye
  (that looked like glasses — rejected).
- Personality: sweet and happy most of the time; can become very concerned. Loves fetch
  with her ORANGE ball and chasing her own tail.
- Poses: momoHappy, momoSeal (ears flat back, worried brows), momoBall (ball in mouth or
  at paws).

### Penny (she) — ginger dog
- Look: ginger/orange coat (#C8713C), big upright "satellite" ears, frosted (whitish)
  muzzle, tongue usually sticking out.
- Personality: attentive and wise; often concerned and needs to feel comfortable before
  her sweet side shows. Naps a lot; her belly expands visibly while sleeping. Guards her
  toys. When happy to see you, she pushes her head against your legs.
- Poses: pennyWise, pennyHappy, pennyNap (curled, belly rising and falling).

### Hank (he) — Penny's twin brother
- Look: like Penny but BIGGER and SCRUFFIER: slightly darker ginger, tufts of scruff on
  the head and cheeks, one bent ear tip, heavy brows, purple collar, white blaze.
- Personality: very smart, very vocal, has opinions about everything. Keeps a STRICT
  schedule and loudly calls out anyone who breaks it. Owns a hotel reception CALL BELL
  that he dings when he wants something. Loves his sisters; especially loves to pounce on
  Penny. Lives in the "bonus areas": the Lab, Grammar Atlas, Word Roots, and the Home
  schedule bubble.
- Poses: hankWise, hankBell (paw on bell, bell bounces, "ding!" text flashes).

### Animated scenes (each a MASCOTS function)
- momoWag, pennyWag: sitting, tail wagging.
- momoTailChase: Momo curled into a crescent, spinning about her center, jaws snapping at
  her tail, legs scrambling (must look like chasing the tail, not running in a circle).
- momoChaseBall: side view gallop LEFT→RIGHT after a rolling orange ball (ball spins
  forward). Runners must face the direction they move — a past bug looked "backwards".
- packChase: Momo and Penny gallop left→right chasing each other, seamless loop.
- wrestleCloud: cartoon dust cloud with paws/tails poking out; Penny's face pops out the
  right, then Momo's from the top, then Hank's from bottom-left (mouth open mid-
  complaint), staggered in turn.
- pennyLegPush: a human shin; Penny leans in and pushes her head against it (real
  contact), leg rocks, golden push-lines flash, tail wags, two hearts float up.
- momoTrustFall: Momo tips backward stiffly and lands on Penny.
- pennyStretch: big downward-dog stretch, tail up.
- pennyGroomsMomo: Momo lying on her BACK, belly up, all four paws in the air wiggling
  at different angles with floppy wrists, head tipped back with blissfully closed winged
  eyes; Penny leaning in licking her ear.
- hankPounce: Hank launches in an arc (dotted trajectory) and lands on a sitting Penny,
  who tilts and absorbs it; impact puff and "pounce!" flash; loops.
- neighborhoodWatch: all three dogs galloping on patrol past a scrolling picket fence
  with pines, Hank leading, "bork! bork!" flashes, a squirrel fleeing ahead.
Reusable building blocks worth creating: a sitting-Momo rig, a sitting-Penny rig, a
side-view galloping "runner" rig parameterized by color scheme (Momo / Penny / Hank),
and a recolor helper that turns Penny artwork into Hank.

Personal touches throughout: names in Bengali script (ম্যাগি Maggie, অর্পণ Arpan, মোমো
Momo, পেনি Penny) appear in example sentences; streak is "daily walks" with 🐾.

## 12. BUILD PHASES (do in order; verify each in a browser)

Phase 1 — Skeleton. index.html, styles.css (palette, fonts, cards, buttons, nav), app.js
with state/DEFAULTS/save/load, router, empty views, stat badges.
Accept: every nav button switches views; reload keeps state; no console errors.

Phase 2 — Content data. All data-*.js files from Sections 5-8 (generate prose parts).
Accept: every unit has its words; every Grammar/Culture article opens.

Phase 3 — Lessons and practice. Unit page, nerd panels, X-ray, 5 exercise types, SRS,
XP, streak, finish screen (use placeholder dog emoji until Phase 6).
Accept: complete a practice session; words appear as learned; XP and 🐾 increase.

Phase 4 — Script School, Lab (rule-based conjugator with self-tests), Grammar Atlas,
Word Roots, Culture, word of the day.
Accept: conjugator self-tests pass; minimal pairs degrade gracefully without a voice.

Phase 5 — Review (The Series + Cue Cards), Family tree + quiz, Stats + achievements +
export/import.
Accept: cue cards never change srs; family quiz uses the user's own people; export then
import restores state exactly.

Phase 6 — Mascots. Static poses for Momo, Penny, Hank exactly per Section 11; hosts,
reactions, verdicts wired in.
Accept: Momo shows winged eyeliner (upper lid only) and dark shoulders; heads triangular.

Phase 7 — Animations (Section 11 scene list) + reduce-motion stripping + an
animations-preview.html gallery.
Accept: runners move in the direction they face; all loops are seamless.

Phase 8 — Polish. Alpona corners and footer strip, hero centered, PWA (manifest, icons,
service worker with a versioned cache name, network-first for own files, cache-first for
fonts), mobile layout check at 375px.
Accept: Lighthouse-installable; works offline after one visit; README/DEVELOPING/PLAN
written.

## 13. ASK — prompts for things that did not fit

The user can paste these to Claude Code to fill gaps:
- "Write the nerd notes (morphology, etymology, cognates, usage, Bangladesh) for every
  word in unit X, accurate and witty, 1-3 sentences each."
- "Write the Sentence X-ray morpheme glosses for every sentence in all 10 units."
- "Write the 8 Grammar Atlas articles from Section 6 with tables."
- "Write the 7 Culture Corner articles from Section 6 for an American marrying into a
  Kolkata family."
- "Write 20 Word Roots cards across the 5 strands with accurate etymology chains."
- "Build the 16-verb conjugation engine and self-test it against known forms."
- "Draw Momo/Penny/Hank as SVG following Section 11; show me all poses in
  animations-preview.html so I can give feedback." (Expect iterations; compare against
  photos of the real dogs if available.)
- "Write 8 more Hank lines for the Lab and Grammar Atlas in his voice."
Accuracy note: have a Bengali speaker (Arpan) review language content.

## 14. BACKLOG (not built yet)
Recorded native-speaker audio (replace TTS) · handwriting practice for script ·
partner mode: custom vocab lists from Arpan · occasion phrasebook (weddings, pujas,
visiting in-laws).
