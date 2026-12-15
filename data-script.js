/* Script School content (SPEC §4.2). g=glyph r=romanization i=IPA m=matra n=note */
window.DATA_SCRIPT = {
  intro: 'Bengali script is an <b>abugida</b>: every consonant letter carries a built-in vowel, the inherent <b>ô</b> (as in "awe", often closer to "o"). So ক alone is read <i>kô</i>. To get another vowel you attach a <b>vowel sign</b> (matra) — before, after, above or below the consonant: কা ka, কি ki, কু ku. Letters hang from a horizontal headline (মাত্রা) like laundry on a line. Tap any tile to hear it (if your device has a Bengali voice).',
  vowels: [
    { g: 'অ', r: 'ô', i: 'ɔ', m: '(none)', n: 'The inherent vowel. Mouth round like "awe". Every consonant already has it.' },
    { g: 'আ', r: 'a', i: 'a', m: 'া', n: 'অ plus a post: the vertical stroke is the long "a" — a flagpole for "aaah".' },
    { g: 'ই', r: 'i', i: 'i', m: 'ি', n: 'Its sign sits BEFORE the consonant but is read after: কি = k + i.' },
    { g: 'ঈ', r: 'ī', i: 'i', m: 'ী', n: 'Historically long i; today sounds like ই. Its sign hooks AFTER the consonant.' },
    { g: 'উ', r: 'u', i: 'u', m: 'ু', n: 'Sign hangs below like a little hook: কু ku.' },
    { g: 'ঊ', r: 'ū', i: 'u', m: 'ূ', n: 'Long u, now same sound as উ. Spelling remembers what speech forgot.' },
    { g: 'ঋ', r: 'ri', i: 'ri', m: 'ৃ', n: 'A vowel letter that says "ri" — a Sanskrit syllabic r, as in ঋতু ritu "season".' },
    { g: 'এ', r: 'e / æ', i: 'e ~ æ', m: 'ে', n: 'Two sounds: e in দেশ desh, æ in দেখা dækha. Sign sits before the consonant.' },
    { g: 'ঐ', r: 'oi', i: 'oi̯', m: 'ৈ', n: 'A diphthong "oi", as in বই "book". Looks like এ with a curly hat.' },
    { g: 'ও', r: 'o', i: 'o', m: 'ো', n: 'Its sign WRAPS the consonant: ে before + া after = কো ko.' },
    { g: 'ঔ', r: 'ou', i: 'ou̯', m: 'ৌ', n: 'Diphthong "ou", as in "go". Like ও with a tail flick: কৌ kou.' }
  ],
  consonantGroups: [
    { title: 'Velars (back of the tongue)', letters: [
      { g: 'ক', r: 'k', i: 'k', n: 'Plain k with no puff of air. Looks like a person sitting with a knee up: "k-neel".' },
      { g: 'খ', r: 'kh', i: 'kʰ', n: 'Aspirated k — hold a hand to your mouth and feel the puff. খাওয়া "eat".' },
      { g: 'গ', r: 'g', i: 'g', n: 'Hard g as in "go". Two hooks hanging: a goal post.' },
      { g: 'ঘ', r: 'gh', i: 'gʱ', n: 'Breathy g — a "g" with a sigh. ঘর "house, room".' },
      { g: 'ঙ', r: 'ng', i: 'ŋ', n: 'The "ng" of sing. Rare at the start of words; lives inside conjuncts like ঙ্গ.' }
    ] },
    { title: 'Palatals', letters: [
      { g: 'চ', r: 'ch', i: 'tʃ', n: 'Unaspirated ch, crisp. চা "tea" — a cup with a handle on the left.' },
      { g: 'ছ', r: 'chh', i: 'tʃʰ', n: 'Aspirated ch, with a puff. ছেলে "boy".' },
      { g: 'জ', r: 'j', i: 'dʒ', n: 'j as in "jam". জল "water".' },
      { g: 'ঝ', r: 'jh', i: 'dʒʱ', n: 'Breathy j. ঝাল "spicy" — the letter itself looks like it caught fire.' },
      { g: 'ঞ', r: 'ñ', i: 'n', n: 'A palatal n, almost only found in conjuncts (ঞ্চ, জ্ঞ).' }
    ] },
    { title: 'Retroflexes (tongue curled back)', letters: [
      { g: 'ট', r: 'ṭ', i: 'ʈ', n: 'Curl the tongue tip back: this is how Bengali hears English "t". টমেটো ṭomeṭo.' },
      { g: 'ঠ', r: 'ṭh', i: 'ʈʰ', n: 'Aspirated retroflex. ঠিক "right" — a round belly: a thick ṭh.' },
      { g: 'ড', r: 'ḍ', i: 'ɖ', n: 'Retroflex d: English "d" to a Bengali ear. ডাল "lentils".' },
      { g: 'ঢ', r: 'ḍh', i: 'ɖʱ', n: 'Breathy retroflex d. ঢাকা Dhaka (properly Ḍhaka).' },
      { g: 'ণ', r: 'ṇ', i: 'n', n: 'Historically retroflex n; in Bengali it sounds just like ন. A spelling fossil.' }
    ] },
    { title: 'Dentals (tongue on the teeth)', letters: [
      { g: 'ত', r: 't', i: 't̪', n: 'Tongue touching the teeth — softer than English t. তুমি "you".' },
      { g: 'থ', r: 'th', i: 't̪ʰ', n: 'Aspirated dental t — NOT the "th" of "think". থাকা "stay".' },
      { g: 'দ', r: 'd', i: 'd̪', n: 'Dental d, like Spanish d. দাদা "older brother".' },
      { g: 'ধ', r: 'dh', i: 'd̪ʱ', n: 'Breathy dental d. ধন্যবাদ "thank you".' },
      { g: 'ন', r: 'n', i: 'n', n: 'Plain n. না "no" — the most useful letter for a dog trainer.' }
    ] },
    { title: 'Labials (lips)', letters: [
      { g: 'প', r: 'p', i: 'p', n: 'p without a puff. পাখি "bird". Looks like a little flag.' },
      { g: 'ফ', r: 'ph', i: 'pʰ ~ f', n: 'Aspirated p, often said as f: ফুল phul/ful "flower". প with a curl.' },
      { g: 'ব', r: 'b', i: 'b', n: 'b. A triangle hanging from the line: a "b"ell.' },
      { g: 'ভ', r: 'bh', i: 'bʱ', n: 'Breathy b. ভাত "rice", ভালো "good", ভাষা "language".' },
      { g: 'ম', r: 'm', i: 'm', n: 'm. মা "mother" — the first word, the first letter learned.' }
    ] },
    { title: 'Semivowels & liquids', letters: [
      { g: 'য', r: 'j', i: 'dʒ', n: 'At the start of a word sounds like জ: যাওয়া jaoa. As য-ফলা (্য) it doubles a consonant or makes æ.' },
      { g: 'র', r: 'r', i: 'r', n: 'A tapped r. Note the dot below — without it you have ব.' },
      { g: 'ল', r: 'l', i: 'l', n: 'Clear l. লেজ "tail".' }
    ] },
    { title: 'Sibilants', letters: [
      { g: 'শ', r: 'sh', i: 'ʃ', n: 'sh. The default s-sound of Bengali: শীত shit "winter".' },
      { g: 'ষ', r: 'sh', i: 'ʃ', n: 'Also sh in Bengali (was retroflex in Sanskrit). Look for it in ষ্ট: মিষ্টি.' },
      { g: 'স', r: 'sh / s', i: 'ʃ ~ s', n: 'Usually sh too! A true s only before ত, থ, র, ল, ন: স্টেশন, স্নান.' }
    ] },
    { title: 'The breath', letters: [
      { g: 'হ', r: 'h', i: 'h ~ ɦ', n: 'h. হ্যাঁ "yes". In conjuncts like হ্ম it can take surprising forms.' }
    ] },
    { title: 'Extras & diacritics', letters: [
      { g: 'ড়', r: 'ṛ', i: 'ɽ', n: 'A flapped r: tongue curls back and flicks forward. বাড়ি baṛi "home". ড with a dot.' },
      { g: 'ঢ়', r: 'ṛh', i: 'ɽʱ', n: 'Breathy flap. Rare: আষাঢ় (a monsoon month).' },
      { g: 'য়', r: 'y', i: 'e̯ / j', n: 'A glide between vowels: যাওয়া, নয়. Often barely heard.' },
      { g: 'ৎ', r: 't', i: 't̪', n: 'খণ্ড ত "half t": a t with no vowel after it, at word end. শরৎ "autumn".' },
      { g: 'ং', r: 'ng', i: 'ŋ', n: 'অনুস্বার: an "ng" after a vowel. বাংলা Bangla.' },
      { g: 'ঃ', r: 'h', i: 'ʰ', n: 'বিসর্গ: a breath; mid-word it doubles the next consonant: দুঃখ dukkho "sorrow".' },
      { g: 'ঁ', r: '~', i: '̃', n: 'চন্দ্রবিন্দু "moon-dot": nasalizes the vowel. চাঁদ chãd "moon" — it even looks like a moon.' }
    ] }
  ],
  matraBase: 'ক',
  matraDemo: [
    { s: 'ক', r: 'kô' }, { s: 'কা', r: 'ka' }, { s: 'কি', r: 'ki' }, { s: 'কী', r: 'ki' }, { s: 'কু', r: 'ku' },
    { s: 'কূ', r: 'ku' }, { s: 'কৃ', r: 'kri' }, { s: 'কে', r: 'ke' }, { s: 'কৈ', r: 'koi' }, { s: 'কো', r: 'ko' }, { s: 'কৌ', r: 'kou' }
  ],
  conjuncts: [
    { g: 'ক্ষ', parts: ['ক', 'ষ'], r: 'khô', ex: 'ক্ষমা khôma "forgiveness"', n: 'Looks nothing like its parts — memorize it as its own letter. Said "kh", not "ksh".' },
    { g: 'জ্ঞ', parts: ['জ', 'ঞ'], r: 'gô', ex: 'জ্ঞান gæn "knowledge"', n: 'Sanskrit jña became Bengali "gy". Same root as English know.' },
    { g: 'ন্ত', parts: ['ন', 'ত'], r: 'ntô', ex: 'শান্ত shanto "calm"', n: 'n stacked over a tiny t.' },
    { g: 'ন্দ', parts: ['ন', 'দ'], r: 'ndô', ex: 'সুন্দর shundor "beautiful"', n: 'The heart of সুন্দর.' },
    { g: 'ন্ধ', parts: ['ন', 'ধ'], r: 'ndhô', ex: 'বন্ধু bondhu "friend"', n: 'The friend conjunct — it\'s in this app\'s name, ভাষা বন্ধু.' },
    { g: 'স্ত', parts: ['স', 'ত'], r: 'stô', ex: 'রাস্তা rasta "road"', n: 'Here স is a true s (before ত).' },
    { g: 'ষ্ট', parts: ['ষ', 'ট'], r: 'shṭô', ex: 'মিষ্টি mishṭi "sweet"', n: 'The sweetest conjunct.' },
    { g: 'ঙ্গ', parts: ['ঙ', 'গ'], r: 'ngô', ex: 'জঙ্গল jôngol "forest"', n: 'ঙ finally gets to work.' },
    { g: 'চ্ছ', parts: ['চ', 'ছ'], r: 'chchhô', ex: 'আচ্ছা achchha "okay"', n: 'A double ch with a puff — also every present continuous: যাচ্ছি.' },
    { g: 'স্ব', parts: ['স', 'ব'], r: 'shô', ex: 'স্বপ্ন shôpno "dream"', n: 'ব-ফলা: the little ব under স is silent here.' },
    { g: 'প্র', parts: ['প', 'র'], r: 'prô', ex: 'প্রেম prem "love"', n: 'র-ফলা: r after a consonant is a small slash below.' },
    { g: 'ত্র', parts: ['ত', 'র'], r: 'trô', ex: 'মাত্র matro "only"', n: 'ত plus র-ফলা — the shape shifts a lot, so learn it whole.' }
  ],
  digits: [
    { g: '০', r: 'shunno', v: 0 }, { g: '১', r: 'æk', v: 1 }, { g: '২', r: 'dui', v: 2 }, { g: '৩', r: 'tin', v: 3 }, { g: '৪', r: 'char', v: 4 },
    { g: '৫', r: 'pãch', v: 5 }, { g: '৬', r: 'chhôy', v: 6 }, { g: '৭', r: 'shat', v: 7 }, { g: '৮', r: 'aṭ', v: 8 }, { g: '৯', r: 'nôy', v: 9 }
  ],
  digitNote: 'Bengali digits and the "Arabic" 0–9 you use are cousins: both descend from the Brahmi numerals of ancient India. Arab mathematicians called them "Hindu numerals" and carried them to Europe. Look at ২ (2), ৩ (3) and ৯ (9) sideways and you can see the family resemblance. Zero itself — শূন্য shunno "empty" — is an Indian invention.'
};
