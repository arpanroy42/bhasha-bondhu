/* The Lab data (SPEC §7). The conjugation ENGINE lives in app.js and is rule-based:
 * it picks a stem (low / high / perfective) by tense+person and attaches endings.
 * Each verb: inf, roman, gloss, cls ('C' consonant-final root, 'V' vowel-final root),
 * vowel (the root vowel family: 'o' = ô/o, 'e' = æ/e, 'u' = o/u, 'a' = a/e),
 * low / high / perf stems as [bengali, roman], optional overrides, note. */
window.DATA_LAB = {
  persons: [
    { id: 'ami', bn: 'আমি', en: 'I' },
    { id: 'tui', bn: 'তুই', en: 'you (intimate)' },
    { id: 'tumi', bn: 'তুমি', en: 'you (familiar)' },
    { id: 'she', bn: 'সে', en: 'he/she' },
    { id: 'apni', bn: 'আপনি/উনি', en: 'you/he/she (respectful)' }
  ],
  tenses: [
    { id: 'present', en: 'Simple present' },
    { id: 'continuous', en: 'Present continuous' },
    { id: 'perfect', en: 'Present perfect' },
    { id: 'past', en: 'Simple past' },
    { id: 'habitual', en: 'Habitual past' },
    { id: 'future', en: 'Future' }
  ],
  // Endings per class and tense, in person order [ami, tui, tumi, she, apni]: [bengali, roman]
  endings: {
    C: {
      present: [['ি', 'i'], ['িস', 'ish'], ['ো', 'o'], ['ে', 'e'], ['েন', 'en']],
      continuous: [['ছি', 'chhi'], ['ছিস', 'chhish'], ['ছ', 'chho'], ['ছে', 'chhe'], ['ছেন', 'chhen']],
      perfect: [['েছি', 'echhi'], ['েছিস', 'echhish'], ['েছ', 'echho'], ['েছে', 'echhe'], ['েছেন', 'echhen']],
      past: [['লাম', 'lam'], ['লি', 'li'], ['লে', 'le'], ['ল', 'lo'], ['লেন', 'len']],
      habitual: [['তাম', 'tam'], ['তিস', 'tish'], ['তে', 'te'], ['ত', 'to'], ['তেন', 'ten']],
      future: [['ব', 'bo'], ['বি', 'bi'], ['বে', 'be'], ['বে', 'be'], ['বেন', 'ben']]
    },
    V: {
      present: [['ই', 'i'], ['স', 'sh'], ['ও', 'o'], ['য়', 'y'], ['ন', 'n']],
      continuous: [['চ্ছি', 'chchhi'], ['চ্ছিস', 'chchhish'], ['চ্ছ', 'chchho'], ['চ্ছে', 'chchhe'], ['চ্ছেন', 'chchhen']],
      perfect: [['য়েছি', 'yechhi'], ['য়েছিস', 'yechhish'], ['য়েছ', 'yechho'], ['য়েছে', 'yechhe'], ['য়েছেন', 'yechhen']],
      past: [['লাম', 'lam'], ['লি', 'li'], ['লে', 'le'], ['ল', 'lo'], ['লেন', 'len']],
      habitual: [['তাম', 'tam'], ['তিস', 'tish'], ['তে', 'te'], ['ত', 'to'], ['তেন', 'ten']],
      future: [['ব', 'bo'], ['বি', 'bi'], ['বে', 'be'], ['বে', 'be'], ['বেন', 'ben']]
    }
  },
  verbs: [
    { inf: 'করা', roman: 'kôra', gloss: 'do, make', cls: 'C', vowel: 'o', low: ['কর', 'kôr'], high: ['কর', 'kor'], perf: ['কর', 'kor'],
      note: 'The model verb. Spelling never changes, but pronunciation does: kôro (you do) vs kori (I do). Mustard cells say "ko-", white cells "kô-".' },
    { inf: 'বলা', roman: 'bôla', gloss: 'say, speak', cls: 'C', vowel: 'o', low: ['বল', 'bôl'], high: ['বল', 'bol'], perf: ['বল', 'bol'],
      note: 'Patterns exactly like করা. বাংলা বলতে পারি "I can speak Bengali".' },
    { inf: 'দেখা', roman: 'dækha', gloss: 'see', cls: 'C', vowel: 'e', low: ['দেখ', 'dækh'], high: ['দেখ', 'dekh'], perf: ['দেখ', 'dekh'],
      note: 'Invisible vowel harmony: the spelling stays দেখ but the vowel flips between æ (dækho) and e (dekhi).' },
    { inf: 'লেখা', roman: 'lekha', gloss: 'write', cls: 'C', vowel: 'e', low: ['লেখ', 'lekh'], high: ['লিখ', 'likh'], perf: ['লিখ', 'likh'],
      note: 'Here harmony is visible in spelling: লেখো "you write" but লিখি "I write", লিখেছি "I have written".' },
    { inf: 'শেখা', roman: 'shekha', gloss: 'learn', cls: 'C', vowel: 'e', low: ['শেখ', 'shekh'], high: ['শিখ', 'shikh'], perf: ['শিখ', 'shikh'],
      note: 'Like লেখা. What you are doing right now: আমি বাংলা শিখছি.' },
    { inf: 'বোঝা', roman: 'bojha', gloss: 'understand', cls: 'C', vowel: 'u', low: ['বোঝ', 'bojh'], high: ['বুঝ', 'bujh'], perf: ['বুঝ', 'bujh'],
      note: 'o rises to u: বোঝো "you understand" vs বুঝি "I understand". বুঝেছি? "Got it?" — the teacher\'s favourite question.' },
    { inf: 'শোনা', roman: 'shona', gloss: 'hear, listen', cls: 'C', vowel: 'u', low: ['শোন', 'shon'], high: ['শুন', 'shun'], perf: ['শুন', 'shun'],
      note: 'Like বোঝা. শোনো! "Listen!" (তুমি) — but আমি শুনছি "I\'m listening".' },
    { inf: 'জানা', roman: 'jana', gloss: 'know', cls: 'C', vowel: 'a', low: ['জান', 'jan'], high: ['জান', 'jan'], perf: ['জেন', 'jen'],
      note: 'a-roots resist harmony everywhere except the perfect: জেনেছি "I have come to know".' },
    { inf: 'থাকা', roman: 'thaka', gloss: 'stay, live, be (located)', cls: 'C', vowel: 'a', low: ['থাক', 'thak'], high: ['থাক', 'thak'], perf: ['থেক', 'thek'],
      note: 'Perfect থেকেছি. Also the "be" of future and habitual states: থাকবে "will be there".' },
    { inf: 'পারা', roman: 'para', gloss: 'be able, can', cls: 'C', vowel: 'a', low: ['পার', 'par'], high: ['পার', 'par'], perf: ['পের', 'per'],
      note: 'Takes an infinitive: খেতে পারি "I can eat". Perfect পেরেছি "I managed".' },
    { inf: 'আসা', roman: 'asha', gloss: 'come', cls: 'C', vowel: 'a', low: ['আস', 'ash'], high: ['আস', 'ash'], perf: ['এস', 'esh'],
      over: { past: [['এলাম', 'elam'], ['এলি', 'eli'], ['এলে', 'ele'], ['এল', 'elo'], ['এলেন', 'elen']] }, overHigh: { past: true },
      note: 'Irregular past from a shortened stem: এলাম "I came" (colloquial আসলাম is also heard). তুই imperative: আয়!' },
    { inf: 'খাওয়া', roman: 'khaoa', gloss: 'eat, drink', cls: 'V', vowel: 'a', low: ['খা', 'kha'], high: ['খে', 'khe'], perf: ['খে', 'khe'],
      note: 'Vowel root: a → e in past, habitual and perfect: খাই, but খেলাম, খেতাম, খেয়েছি.' },
    { inf: 'যাওয়া', roman: 'jaoa', gloss: 'go', cls: 'V', vowel: 'a', low: ['যা', 'ja'], high: ['যে', 'je'], perf: ['গি', 'gi'],
      over: { past: [['গেলাম', 'gelam'], ['গেলি', 'geli'], ['গেলে', 'gele'], ['গেল', 'gelo'], ['গেলেন', 'gelen']] },
      note: 'Suppletive: the past borrows another root — গেলাম "I went", perfect গিয়েছি (colloquially গেছি). Like English go / went.' },
    { inf: 'দেওয়া', roman: 'deoa', gloss: 'give', cls: 'V', vowel: 'e', low: ['দে', 'de'], high: ['দি', 'di'], perf: ['দি', 'di'], cont: ['দি', 'di'],
      over: {
        present: [['দিই', 'dii'], ['দিস', 'dish'], ['দাও', 'dao'], ['দেয়', 'dey'], ['দেন', 'den']],
        future: [['দেব', 'debo'], ['দিবি', 'dibi'], ['দেবে', 'debe'], ['দেবে', 'debe'], ['দেবেন', 'deben']]
      },
      note: 'Irregular: দিই / দাও / দেব — three different vowels in three common forms. Also the aspect verb "for someone else": বলে দাও.' },
    { inf: 'নেওয়া', roman: 'neoa', gloss: 'take', cls: 'V', vowel: 'e', low: ['নে', 'ne'], high: ['নি', 'ni'], perf: ['নি', 'ni'], cont: ['নি', 'ni'],
      over: {
        present: [['নিই', 'nii'], ['নিস', 'nish'], ['নাও', 'nao'], ['নেয়', 'ney'], ['নেন', 'nen']],
        future: [['নেব', 'nebo'], ['নিবি', 'nibi'], ['নেবে', 'nebe'], ['নেবে', 'nebe'], ['নেবেন', 'neben']]
      },
      note: 'The mirror image of দেওয়া. As an aspect verb, "for oneself": শিখে নাও "learn it (for yourself)".' },
    { inf: 'হওয়া', roman: 'hôoa', gloss: 'become, happen, be', cls: 'V', vowel: 'o', low: ['হ', 'hô'], high: ['হ', 'ho'], perf: ['হ', 'hô'],
      over: { present: [['হই', 'hoi'], ['হস', 'hosh'], ['হও', 'hôo'], ['হয়', 'hôy'], ['হন', 'hôn']] },
      note: 'The verb of events and weather: বৃষ্টি হচ্ছে. Its তুই imperative is the odd হোস ("be!"), as in ভালো হোস "be good".' }
  ],
  // Self-test: [infinitive, tense, person, expected]
  selfTests: [
    ['করা', 'present', 'ami', 'করি'], ['করা', 'present', 'apni', 'করেন'], ['করা', 'past', 'ami', 'করলাম'],
    ['লেখা', 'present', 'ami', 'লিখি'], ['লেখা', 'present', 'tumi', 'লেখো'], ['লেখা', 'perfect', 'ami', 'লিখেছি'],
    ['খাওয়া', 'past', 'ami', 'খেলাম'], ['খাওয়া', 'present', 'she', 'খায়'], ['খাওয়া', 'perfect', 'tumi', 'খেয়েছ'], ['খাওয়া', 'continuous', 'ami', 'খাচ্ছি'],
    ['যাওয়া', 'past', 'ami', 'গেলাম'], ['যাওয়া', 'habitual', 'ami', 'যেতাম'], ['যাওয়া', 'perfect', 'ami', 'গিয়েছি'],
    ['দেওয়া', 'present', 'ami', 'দিই'], ['দেওয়া', 'present', 'tumi', 'দাও'], ['দেওয়া', 'future', 'ami', 'দেব'], ['দেওয়া', 'continuous', 'she', 'দিচ্ছে'],
    ['নেওয়া', 'present', 'she', 'নেয়'], ['শোনা', 'present', 'tumi', 'শোনো'], ['শোনা', 'continuous', 'ami', 'শুনছি'],
    ['বোঝা', 'past', 'ami', 'বুঝলাম'], ['জানা', 'perfect', 'ami', 'জেনেছি'], ['জানা', 'present', 'ami', 'জানি'],
    ['আসা', 'past', 'she', 'এল'], ['আসা', 'perfect', 'ami', 'এসেছি'], ['হওয়া', 'perfect', 'she', 'হয়েছে'], ['হওয়া', 'present', 'she', 'হয়'],
    ['থাকা', 'future', 'apni', 'থাকবেন'], ['পারা', 'perfect', 'ami', 'পেরেছি'], ['শেখা', 'past', 'ami', 'শিখলাম'],
    ['দেখা', 'habitual', 'tumi', 'দেখতে'], ['বলা', 'future', 'tui', 'বলবি'], ['বলা', 'present', 'tui', 'বলিস']
  ],
  minimalPairs: [
    { a: { bn: 'কাল', r: 'kal', g: 'time / tomorrow' }, b: { bn: 'খাল', r: 'khal', g: 'canal' }, contrast: 'k vs kh' },
    { a: { bn: 'বাত', r: 'bat', g: 'arthritis' }, b: { bn: 'ভাত', r: 'bhat', g: 'rice' }, contrast: 'b vs bh', joke: 'order rice, not arthritis' },
    { a: { bn: 'দান', r: 'dan', g: 'donation' }, b: { bn: 'ধান', r: 'dhan', g: 'paddy (unhusked rice)' }, contrast: 'd vs dh' },
    { a: { bn: 'তাক', r: 'tak', g: 'shelf' }, b: { bn: 'টাক', r: 'ṭak', g: 'bald patch' }, contrast: 'dental ত vs retroflex ট' },
    { a: { bn: 'টিক', r: 'ṭik', g: 'tick mark' }, b: { bn: 'ঠিক', r: 'ṭhik', g: 'right, correct' }, contrast: 'ṭ vs ṭh' },
    { a: { bn: 'গা', r: 'ga', g: 'body' }, b: { bn: 'ঘা', r: 'gha', g: 'wound, sore' }, contrast: 'g vs gh' },
    { a: { bn: 'চাল', r: 'chal', g: 'uncooked rice' }, b: { bn: 'ছাল', r: 'chhal', g: 'bark, peel' }, contrast: 'ch vs chh' },
    { a: { bn: 'পুল', r: 'pul', g: 'bridge' }, b: { bn: 'ফুল', r: 'phul', g: 'flower' }, contrast: 'p vs ph' }
  ],
  voiceHelp: [
    '<b>iPhone / iPad:</b> Settings → Accessibility → Spoken Content ("Read & Speak" on newer versions) → Voices → Bengali (বাংলা) → download a voice, the Enhanced one if it is offered. Then reload this app. Hearing nothing at all? Check the silent switch on the side of the phone.',
    '<b>Mac:</b> System Settings → Accessibility → Spoken Content → System voice → Manage Voices… → Bengali. Restart the browser.',
    '<b>Android:</b> Settings → System → Languages → Text-to-speech → Google speech engine → Install voice data → Bengali (India).',
    '<b>Windows:</b> Settings → Time & language → Speech → Add voices → Bengali. Edge and Chrome pick it up after a restart.'
  ],
  hankLines: [
    'Hank would like you to know that he heard the difference between ট and ত from the other room.',
    'Lab rules, per Hank: one ding = proceed, two dings = incorrect stem, three dings = he wants a snack.',
    'Hank has conjugated all sixteen verbs in all six tenses. He would now like a seventh tense: the snack-ative.',
    'Hank reminds visitors that safety goggles are optional but correct stems are mandatory.',
    'Hank considers aspirated consonants a form of barking and therefore approves of them.',
    'Hank has tested the vowel-harmony rule on Penny. Penny did not harmonize. The experiment continues.',
    'Hank notes that গেলাম comes from a different root entirely. He respects a verb with a secret past.',
    'Hank is supervising this Lab from the windowsill. He is not napping. He is reviewing the data with his eyes closed.'
  ],
  hankPounceCaption: "Hank also loves his sisters very much, especially from above. Penny has filed this under 'tolerated'. Lab business resumes shortly."
};
