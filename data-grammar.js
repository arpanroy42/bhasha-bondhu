/* Grammar Atlas: 8 articles (SPEC §6) + Hank grammar lines. Bodies are HTML. */
window.DATA_GRAMMAR = {
  hankLines: [
    "Hank notes that Bengali's three-way formality system is still simpler than his treat-request protocol.",
    'Hank has read the entire Atlas twice. He found one typo. He will not say where.',
    'Hank considers the classifier -খানা criminally underused and dings the bell about it weekly.',
    'Hank wishes to point out that Bengali has no grammatical gender. He finds this efficient. Penny finds it obvious.',
    'Hank has filed a complaint about the zero copula. He believes every sentence deserves a verb, and every verb deserves a snack.',
    'Hank reminds you that the verb goes LAST. So does Hank, at dinner, but only because he is supervising.',
    'Hank once used আপনি with the mail carrier. He has been very polite ever since. The mail carrier remains unconvinced.',
    'Hank observes that নেই means "there isn\'t". He uses it exclusively in reference to his food bowl.'
  ],
  articles: [
    {
      id: 'shape', title: 'The shape of Bengali',
      blurb: 'No gender, verb-final, postpositions, and a missing "is".',
      body: `
<p>Bengali (বাংলা <i>bangla</i>) is the seventh most spoken language on Earth — around 270 million speakers in West Bengal, Bangladesh, Tripura, Assam and a worldwide diaspora. It is an Indo-Aryan language, a great-grandchild of Sanskrit through the Prakrits, and so a distant cousin of English. Four features give it its shape.</p>
<h2>1. No grammatical gender</h2>
<p>Bengali has thrown away grammatical gender completely. Nouns are not masculine or feminine; adjectives never agree; even the pronoun <span class="bn">সে</span> means "he" or "she". Compare Hindi, its close relative, where even "my" changes for gender:</p>
<table><tr><th></th><th>Hindi</th><th>Bengali</th></tr>
<tr><td>my son</td><td>merā beṭā</td><td class="bn">আমার ছেলে</td></tr>
<tr><td>my daughter</td><td>merī beṭī</td><td class="bn">আমার মেয়ে</td></tr>
<tr><td>he went / she went</td><td>vah gayā / vah gayī</td><td class="bn">সে গেল / সে গেল</td></tr></table>
<h2>2. Subject – Object – Verb</h2>
<p>The verb comes last. "I eat rice" is <span class="bn">আমি ভাত খাই</span>, literally "I rice eat". Questions keep the same order; you just add a question word or the particle <span class="bn">কি</span>.</p>
<div class="ex"><span class="bn">আমি তোমাকে ভালোবাসি</span> — I you love.</div>
<p>Because verb endings show the person, the subject is often dropped: <span class="bn">ভালোবাসি</span> alone means "(I) love (you)".</p>
<h2>3. Postpositions, not prepositions</h2>
<p>Where English puts little words before a noun ("with Penny", "for Momo"), Bengali puts them after, usually attached to a case form:</p>
<table><tr><th>English</th><th>Bengali</th><th>Literally</th></tr>
<tr><td>with Penny</td><td class="bn">পেনির সঙ্গে</td><td>Penny's with</td></tr>
<tr><td>for Momo</td><td class="bn">মোমোর জন্য</td><td>Momo's for</td></tr>
<tr><td>in the house</td><td class="bn">বাড়িতে</td><td>house-in</td></tr></table>
<h2>4. The zero copula</h2>
<p>In the present, "is" disappears: <span class="bn">আমার নাম ম্যাগি</span> "my name Maggie". When you need location or existence, use <span class="bn">আছে</span>: <span class="bn">পেনি বাড়িতে আছে</span> "Penny is at home". In past and future the copula returns: <span class="bn">ছিল</span> "was", <span class="bn">হবে</span> "will be".</p>
<blockquote>Mental model: Bengali is a tidy language that trusts context. It drops what can be inferred — gender, subject pronouns, "is" — and spends its complexity on politeness instead.</blockquote>`
    },
    {
      id: 'formality', title: 'The formality system',
      blurb: 'আপনি, তুমি, তুই — and the verb endings that match them.',
      body: `
<p>Every time you say "you" in Bengali you make a social decision. There are three second-person pronouns, and the verb must agree with your choice.</p>
<table><tr><th>Pronoun</th><th>Rank</th><th>Used for</th><th>"How are you?"</th></tr>
<tr><td class="bn">আপনি apni</td><td>respectful</td><td>elders, in-laws, strangers, teachers, officials</td><td class="bn">কেমন আছেন?</td></tr>
<tr><td class="bn">তুমি tumi</td><td>familiar</td><td>partner, friends, younger relatives, colleagues you know</td><td class="bn">কেমন আছো?</td></tr>
<tr><td class="bn">তুই tui</td><td>intimate</td><td>best friends, small children, younger siblings, pets</td><td class="bn">কেমন আছিস?</td></tr></table>
<h2>The third person has ranks too</h2>
<p>"He/she" splits into ordinary <span class="bn">সে</span> (or <span class="bn">ও</span> for someone nearby) and respectful <span class="bn">উনি</span> / <span class="bn">তিনি</span>. Respectful third person shares its verb ending with respectful "you":</p>
<table><tr><th>Subject</th><th>"comes"</th></tr>
<tr><td class="bn">তুই</td><td class="bn">আসিস</td></tr>
<tr><td class="bn">তুমি</td><td class="bn">আসো</td></tr>
<tr><td class="bn">সে</td><td class="bn">আসে</td></tr>
<tr><td class="bn">আপনি / উনি</td><td class="bn">আসেন</td></tr></table>
<h2>Who uses which, in a Kolkata family</h2>
<ul>
<li><b>You → your in-laws:</b> always <span class="bn">আপনি</span>. Refer to them with <span class="bn">উনি</span> and -এন endings.</li>
<li><b>Arpan ↔ you:</b> <span class="bn">তুমি</span>. Couples use তুমি almost universally.</li>
<li><b>Arpan → his own parents:</b> many Kolkata families use <span class="bn">তুমি</span> for parents (warm), others <span class="bn">আপনি</span> (traditional, and more common in Bangladesh). Copy what Arpan does — and note that whatever he uses for his parents, <b>you</b> still use আপনি for them unless they invite you to switch.</li>
<li><b>Anyone → dogs, babies:</b> <span class="bn">তুই</span>. Hence <span class="bn">বোস!</span> and <span class="bn">আয়!</span></li>
<li><b>Old friends:</b> often slide from তুমি to তুই as the friendship deepens. Being "তুই-friends" is a milestone.</li>
</ul>
<h2>Shifting rank</h2>
<p>Rank is a dial, not a switch. A mother may use তুই for her child when scolding and তুমি when being tender; friends may switch to আপনি sarcastically. When in doubt, go one step more polite — nobody has ever been offended by too much আপনি, except perhaps Penny.</p>
<h2>The pronoun is optional; the ending is not</h2>
<p>Because subject pronouns are usually dropped, the verb ending often carries the whole social message on its own. <span class="bn">খেয়েছ?</span> "have (you, familiar) eaten?" and <span class="bn">খেয়েছেন?</span> "have (you, respectful) eaten?" differ only in their last syllable, and that syllable is what your mother-in-law hears. Practise the -এন ending until it comes out automatically: it is the single most useful piece of grammar for family visits.</p>
<table><tr><th>Pronoun</th><th>Object "you"</th><th>Possessive "your"</th></tr>
<tr><td class="bn">আপনি</td><td class="bn">আপনাকে</td><td class="bn">আপনার</td></tr>
<tr><td class="bn">তুমি</td><td class="bn">তোমাকে</td><td class="bn">তোমার</td></tr>
<tr><td class="bn">তুই</td><td class="bn">তোকে</td><td class="bn">তোর</td></tr></table>`
    },
    {
      id: 'conjugation', title: 'Verb conjugation',
      blurb: 'Persons × tenses, and the vowel that rises (vowel harmony).',
      body: `
<p>A Bengali verb = <b>stem</b> + <b>tense marker</b> + <b>person ending</b>. There is no number agreement (I and we take the same ending) and no gender. Endings depend on person and rank: 1st (আমি), 2nd intimate (তুই), 2nd familiar (তুমি), 3rd ordinary (সে) and respectful (আপনি/উনি).</p>
<h2>The six main tenses of করা "do"</h2>
<table><tr><th>Tense</th><th>আমি</th><th>তুই</th><th>তুমি</th><th>সে</th><th>আপনি</th></tr>
<tr><td>Simple present</td><td class="bn">করি</td><td class="bn">করিস</td><td class="bn">করো</td><td class="bn">করে</td><td class="bn">করেন</td></tr>
<tr><td>Present continuous</td><td class="bn">করছি</td><td class="bn">করছিস</td><td class="bn">করছ</td><td class="bn">করছে</td><td class="bn">করছেন</td></tr>
<tr><td>Present perfect</td><td class="bn">করেছি</td><td class="bn">করেছিস</td><td class="bn">করেছ</td><td class="bn">করেছে</td><td class="bn">করেছেন</td></tr>
<tr><td>Simple past</td><td class="bn">করলাম</td><td class="bn">করলি</td><td class="bn">করলে</td><td class="bn">করল</td><td class="bn">করলেন</td></tr>
<tr><td>Habitual past</td><td class="bn">করতাম</td><td class="bn">করতিস</td><td class="bn">করতে</td><td class="bn">করত</td><td class="bn">করতেন</td></tr>
<tr><td>Future</td><td class="bn">করব</td><td class="bn">করবি</td><td class="bn">করবে</td><td class="bn">করবে</td><td class="bn">করবেন</td></tr></table>
<h2>Vowel harmony: the low stem and the high stem</h2>
<p>Many verb roots have two forms. In <span class="bn">করা</span> the vowel is a low <i>ô</i> (kôra) — but in <span class="bn">করি</span>, <span class="bn">করিস</span>, <span class="bn">করছি</span>, <span class="bn">করেছি</span> it rises to <i>o</i> (kori). The same happens with e/æ: <span class="bn">দেখা</span> dækha but <span class="bn">দেখি</span> dekhi, <span class="bn">দেখছি</span> dekhchhi.</p>
<p>The rule of thumb: when the next vowel is high (<i>i</i> or <i>u</i>), or in the continuous and perfect tenses, the stem vowel rises. The low vowel survives where the ending starts with <i>a/e/o</i>: <span class="bn">দেখো</span> dækho, <span class="bn">দেখল</span> dækhlo. For roots with <i>a</i> (খাওয়া, যাওয়া) the "high" stem changes a → e: <span class="bn">খেয়েছি</span>, <span class="bn">খেলাম</span>.</p>
<p>In spelling, the e/æ alternation is sometimes visible (<span class="bn">লেখা</span> → <span class="bn">লিখি</span>) and sometimes not (<span class="bn">দেখা</span> / <span class="bn">দেখি</span> look identical). The Lab highlights high-stem cells in mustard so you can see the pattern.</p>
<h2>Irregulars worth knowing</h2>
<ul><li><span class="bn">যাওয়া</span> "go": past uses a different root — <span class="bn">গেলাম</span> "I went" (like go/went).</li>
<li><span class="bn">দেওয়া</span> "give": <span class="bn">দিই, দাও, দেব</span>.</li>
<li><span class="bn">হওয়া</span> "become": তুই imperative <span class="bn">হোস</span>.</li></ul>
<h2>What each tense is for</h2>
<p>The <b>simple present</b> covers habits and general truths (<span class="bn">আমি চা খাই</span> "I drink tea"). The <b>continuous</b> is for right now and for near-future plans (<span class="bn">কাল যাচ্ছি</span> "I'm going tomorrow"). The <b>present perfect</b> is far more common than in English: Bengalis use it for most recent completed actions, so <span class="bn">খেয়েছি</span> is the natural answer to "have you eaten?" and even to "did you eat?". The <b>simple past</b> narrates events (<span class="bn">তারপর আমরা বাড়ি গেলাম</span> "then we went home"), and the <b>habitual past</b> is "used to" (<span class="bn">ছোটবেলায় আমি গান গাইতাম</span> "as a child I used to sing"). The habitual form also doubles as the conditional: <span class="bn">জানলে বলতাম</span> "if I knew, I would tell".</p>`
    },
    {
      id: 'cases', title: 'Cases & postpositions',
      blurb: '-কে, -এর/-র, -তে/-এ, and postpositions like জন্য and সঙ্গে.',
      body: `
<p>Bengali nouns take a handful of case suffixes. They never change for gender, and plural is marked separately (with -রা, -গুলো), so the system stays small.</p>
<table><tr><th>Case</th><th>Suffix</th><th>Example</th><th>Meaning</th></tr>
<tr><td>Nominative</td><td>—</td><td class="bn">পেনি ঘুমোচ্ছে</td><td>Penny is sleeping</td></tr>
<tr><td>Objective (dative-accusative)</td><td class="bn">-কে</td><td class="bn">পেনিকে ডাকো</td><td>Call Penny</td></tr>
<tr><td>Genitive</td><td class="bn">-র / -এর</td><td class="bn">মোমোর বল</td><td>Momo's ball</td></tr>
<tr><td>Locative-instrumental</td><td class="bn">-তে / -এ / -য়</td><td class="bn">বাড়িতে, মেইনে, বাংলায়</td><td>at home, in Maine, in Bengali</td></tr></table>
<h2>Choosing the variant</h2>
<ul><li>Genitive: <span class="bn">-র</span> after a vowel (<span class="bn">মোমোর</span>), <span class="bn">-এর</span> after a consonant (<span class="bn">ম্যাগির</span> but <span class="bn">অর্পণের</span>).</li>
<li>Locative: <span class="bn">-তে</span> after a vowel (<span class="bn">বাড়িতে</span>) or <span class="bn">-য়</span> after আ (<span class="bn">বাংলায়</span>); <span class="bn">-এ</span> after a consonant (<span class="bn">মেইনে</span>, <span class="bn">রোদে</span>).</li></ul>
<h2>When to use -কে</h2>
<p>-কে marks human (and beloved animal) objects and recipients: <span class="bn">তোমাকে ভালোবাসি</span> "I love you", <span class="bn">মাকে বলো</span> "tell Mother". Inanimate objects usually go bare: <span class="bn">ভাত খাই</span>, not *<span class="bn">ভাতকে খাই</span>. It also marks the experiencer in feelings: <span class="bn">তোমাকে মনে পড়ছে</span>.</p>
<h2>Postpositions</h2>
<p>Most postpositions follow the genitive:</p>
<table><tr><th>Postposition</th><th>Meaning</th><th>Example</th></tr>
<tr><td class="bn">জন্য / জন্যে</td><td>for</td><td class="bn">তোমার জন্য</td></tr>
<tr><td class="bn">সঙ্গে / সাথে</td><td>with</td><td class="bn">অর্পণের সঙ্গে</td></tr>
<tr><td class="bn">কাছে</td><td>near; at (someone's)</td><td class="bn">মায়ের কাছে</td></tr>
<tr><td class="bn">ওপরে</td><td>on top of</td><td class="bn">পেনির ওপরে</td></tr>
<tr><td class="bn">নিচে</td><td>under</td><td class="bn">টেবিলের নিচে</td></tr>
<tr><td class="bn">থেকে</td><td>from</td><td class="bn">মেইন থেকে</td></tr></table>
<p>Note that <span class="bn">থেকে</span> takes the bare noun, and <span class="bn">সাথে</span> is the Bangladeshi-flavoured alternative to <span class="bn">সঙ্গে</span>. Hank\'s favourite postposition is <span class="bn">পেনির ওপরে</span>, "on top of Penny".</p>
<h2>Pronouns in every case</h2>
<p>Pronouns take the same suffixes, with a few stem changes worth memorizing as a set:</p>
<table><tr><th>Pronoun</th><th>Object (-কে)</th><th>Genitive (-র)</th></tr>
<tr><td class="bn">আমি I</td><td class="bn">আমাকে</td><td class="bn">আমার</td></tr>
<tr><td class="bn">আমরা we</td><td class="bn">আমাদের</td><td class="bn">আমাদের</td></tr>
<tr><td class="bn">সে he/she</td><td class="bn">তাকে</td><td class="bn">তার</td></tr>
<tr><td class="bn">উনি (resp.)</td><td class="bn">ওঁকে</td><td class="bn">ওঁর</td></tr></table>
<p>Bengali also has no separate dative for "to": giving and telling both use -কে. <span class="bn">মাকে চা দাও</span> is "give Mother tea", and <span class="bn">পেনিকে বলো</span> is "tell Penny" — though Penny, it must be said, rarely listens.</p>
<p>Notice that plurals use <span class="bn">-দের</span> for both object and possessive: <span class="bn">আমাদের বাড়ি</span> "our house", <span class="bn">আমাদের ডাকো</span> "call us".</p>`
    },
    {
      id: 'classifiers', title: 'Classifiers & "the"',
      blurb: '-টা, -টি, -খানা, -গুলো: how Bengali says "the".',
      body: `
<p>Bengali has no word for "the". Instead it uses <b>classifiers</b>: small suffixes attached to nouns or numbers. On a noun, a classifier makes it definite.</p>
<table><tr><th>Bare noun</th><th>With classifier</th></tr>
<tr><td class="bn">কুকুর</td><td class="bn">কুকুরটা — the dog</td></tr>
<tr><td class="bn">বল</td><td class="bn">বলটা — the ball</td></tr>
<tr><td class="bn">মেয়ে</td><td class="bn">মেয়েটি — the girl (affectionate)</td></tr></table>
<h2>The main classifiers</h2>
<table><tr><th>Classifier</th><th>Flavour</th><th>Example</th></tr>
<tr><td class="bn">-টা / -টো</td><td>general, everyday</td><td class="bn">একটা কুকুর, দুটো ভাই</td></tr>
<tr><td class="bn">-টি</td><td>polite, affectionate, small</td><td class="bn">ছেলেটি, একটি বই</td></tr>
<tr><td class="bn">-খানা / -খানি</td><td>flat or solid objects; emphatic</td><td class="bn">চিঠিখানা "the letter"</td></tr>
<tr><td class="bn">-জন</td><td>people (with numbers)</td><td class="bn">তিনজন বন্ধু "three friends"</td></tr>
<tr><td class="bn">-গুলো / -গুলি</td><td>plural "the …s"</td><td class="bn">কুকুরগুলো "the dogs"</td></tr>
<tr><td class="bn">-টুকু</td><td>a small amount</td><td class="bn">জলটুকু "the bit of water"</td></tr></table>
<h2>With numbers</h2>
<p>Numbers almost always take a classifier: <span class="bn">একটা</span>, <span class="bn">দুটো</span>, <span class="bn">তিনটে</span>, <span class="bn">চারটে</span>. Note the fused forms: দুই + টো → <span class="bn">দুটো</span>. One-plus-classifier also serves as "a/an": <span class="bn">একটা কুকুর আছে</span> "there is a dog".</p>
<h2>Plurals</h2>
<p>For people, add <span class="bn">-রা</span>/<span class="bn">-েরা</span>: <span class="bn">ছেলেরা</span> "the boys". For things and animals, <span class="bn">-গুলো</span>. But after a number, no plural is needed: <span class="bn">তিনটে কুকুর</span> "three dog(s)".</p>
<h2>Classifiers on other words</h2>
<p>Classifiers attach to demonstratives and question words too, which is where learners meet them most: <span class="bn">এটা</span> "this (one)", <span class="bn">ওটা</span> "that (one)", <span class="bn">কোনটা?</span> "which one?", <span class="bn">কটা?</span> "how many?" — as in <span class="bn">এখন কটা বাজে?</span> "what time is it?". And with time and amounts: <span class="bn">একটু</span> "a little", <span class="bn">অনেকটা</span> "quite a lot".</p>
<p>Choosing <span class="bn">-টি</span> over <span class="bn">-টা</span> softens and dignifies: a mother may say <span class="bn">মেয়েটা</span> fondly, a wedding invitation says <span class="bn">মেয়েটি</span>. The classifier, like the pronoun, carries attitude.</p>
<p>A practical tip: when you are unsure which classifier to use, <span class="bn">-টা</span> is almost never wrong in conversation. Save <span class="bn">-খানা</span> for when you want to sound charmingly old-fashioned — Hank recommends it daily.</p>
<blockquote>If English nouns are plain, Bengali nouns wear hats: the hat you pick tells you how definite, how many, and how fond you are of the thing.</blockquote>`
    },
    {
      id: 'negation', title: 'Negation',
      blurb: 'না after the verb, নি for the past, নেই for "there isn\'t".',
      body: `
<p>Bengali has three main negators, and each has its own job.</p>
<h2>1. না — after the verb</h2>
<p>The basic negator follows the verb:</p>
<div class="ex"><span class="bn">আমি জানি না</span> — I know not → I don't know.<br><span class="bn">আমি ঝাল খেতে পারি না</span> — I can't eat spicy food.</div>
<p>In front of the verb, <span class="bn">না</span> appears in subordinate and conditional clauses: <span class="bn">না খেলে</span> "if (you) don't eat", <span class="bn">না জেনে</span> "without knowing".</p>
<h2>2. নি — for the past</h2>
<p>To negate the past, Bengali does something elegant: it uses the <b>present</b> form of the verb plus <span class="bn">নি</span>.</p>
<table><tr><th>Positive</th><th>Negative</th></tr>
<tr><td class="bn">আমি খেলাম — I ate</td><td class="bn">আমি খাইনি — I didn't eat</td></tr>
<tr><td class="bn">আমি খেয়েছি — I have eaten</td><td class="bn">আমি খাইনি — I haven't eaten</td></tr>
<tr><td class="bn">সে এল — she came</td><td class="bn">সে আসেনি — she didn't come</td></tr></table>
<p>So <span class="bn">খাইনি</span> covers both "didn't eat" and "haven't eaten". It is written joined to the verb.</p>
<h2>3. নেই — "there isn't"</h2>
<p>The existence verb <span class="bn">আছে</span> has its own negative, <span class="bn">নেই</span>:</p>
<div class="ex"><span class="bn">বাড়িতে দুধ নেই</span> — There's no milk at home.<br><span class="bn">আমার সময় নেই</span> — I have no time.</div>
<h2>4. নয় / না — "is not"</h2>
<p>Since "is" is invisible, "is not" needs its own word: <span class="bn">নয়</span> (formal) or colloquial <span class="bn">না</span>: <span class="bn">এটা আমার নয়</span> "this isn't mine". Penny says this about nothing; everything is hers.</p>
<table><tr><th>You want to say…</th><th>Use</th></tr>
<tr><td>don't / doesn't / won't</td><td class="bn">verb + না</td></tr>
<tr><td>didn't / haven't</td><td class="bn">present verb + নি</td></tr>
<tr><td>there isn't / I don't have</td><td class="bn">নেই</td></tr>
<tr><td>X isn't Y</td><td class="bn">নয় / না</td></tr></table>
<h2>Commands and "don't"</h2>
<p>Negative commands put <span class="bn">না</span> after the imperative, or use the future form for politeness: <span class="bn">ছুঁয়ো না</span> "don't touch", <span class="bn">যেও না</span> "don't go" (তুমি), <span class="bn">যাবেন না</span> "please don't go" (আপনি). For a dog, the তুই form does the job: <span class="bn">খাস না!</span> "don't eat (that)!" — a phrase Momo hears at least once per walk.</p>
<h2>Never and nothing</h2>
<p>Bengali does not need double negatives to be emphatic, but it happily uses them: <span class="bn">কেউ আসেনি</span> "nobody came" (lit. someone didn't come), <span class="bn">কিছু খাইনি</span> "I didn't eat anything", <span class="bn">কখনো যাইনি</span> "I have never been". The indefinite words <span class="bn">কেউ</span>, <span class="bn">কিছু</span>, <span class="bn">কখনো</span> become "no-one", "nothing", "never" under a negated verb.</p>`
    },
    {
      id: 'compound', title: 'Compound & conjunct verbs',
      blurb: 'ফেলা, দেওয়া, নেওয়া as aspect markers; noun + করা.',
      body: `
<p>Bengali builds many verbs from two pieces. There are two main types.</p>
<h2>1. Conjunct verbs: noun + করা / হওয়া / দেওয়া</h2>
<p>A noun (or English loanword) plus a light verb makes a new verb. This is how Bengali absorbs almost anything:</p>
<table><tr><th>Noun</th><th>Verb</th><th>Meaning</th></tr>
<tr><td class="bn">রান্না</td><td class="bn">রান্না করা</td><td>to cook</td></tr>
<tr><td class="bn">বিয়ে</td><td class="bn">বিয়ে করা</td><td>to marry</td></tr>
<tr><td class="bn">ফোন</td><td class="bn">ফোন করা</td><td>to phone</td></tr>
<tr><td class="bn">মিস</td><td class="bn">মিস করা</td><td>to miss</td></tr>
<tr><td class="bn">শুরু</td><td class="bn">শুরু হওয়া</td><td>to begin (intransitive)</td></tr>
<tr><td class="bn">পাহারা</td><td class="bn">পাহারা দেওয়া</td><td>to guard</td></tr></table>
<h2>2. Compound verbs: conjunctive + vector verb</h2>
<p>A main verb in its "having done" form (ending -এ) is followed by a <b>vector verb</b> that adds aspect — completeness, suddenness, benefit:</p>
<table><tr><th>Vector</th><th>Adds</th><th>Example</th><th>Meaning</th></tr>
<tr><td class="bn">ফেলা "throw"</td><td>completely, irreversibly (often oops)</td><td class="bn">খেয়ে ফেলেছে</td><td>has eaten it up</td></tr>
<tr><td class="bn">দেওয়া "give"</td><td>action directed at others</td><td class="bn">বলে দাও</td><td>tell (them)</td></tr>
<tr><td class="bn">নেওয়া "take"</td><td>action for oneself</td><td class="bn">শিখে নাও</td><td>learn it (for yourself)</td></tr>
<tr><td class="bn">পড়া "fall"</td><td>suddenly, spontaneously</td><td class="bn">শুয়ে পড়ল</td><td>lay down (flopped)</td></tr>
<tr><td class="bn">ওঠা "rise"</td><td>suddenly, upward</td><td class="bn">কেঁদে উঠল</td><td>burst into tears</td></tr></table>
<p>The first verb always takes the conjunctive "having done" form (<span class="bn">খেয়ে</span>, <span class="bn">বলে</span>, <span class="bn">শুয়ে</span>), and only the vector verb is conjugated for tense and person. So the whole system rests on two pieces you already know: the conjunctive and the regular endings.</p>
<p>Compare <span class="bn">মোমো বলটা খেল</span> "Momo ate the ball" (a neutral report) with <span class="bn">মোমো বলটা খেয়ে ফেলল</span> "Momo went and ate the ball" — complete, regrettable, and requiring a vet.</p>
<p>Some pairs differ only in the vector, and the nuance is real: <span class="bn">রেখে দাও</span> "put it away (for later)" versus <span class="bn">রেখে যাও</span> "leave it (and go)"; <span class="bn">বসে পড়ো</span> "sit down (go on, just sit)" versus plain <span class="bn">বসো</span> "sit".</p>
<h2>Why it matters</h2>
<p>Vector verbs carry nuance English expresses with particles (eat <i>up</i>, lie <i>down</i>, burst <i>out</i>). You can be understood without them, but using them makes you sound Bengali. Start with <span class="bn">ফেলা</span>: <span class="bn">বলে ফেলেছি</span> "I've gone and said it" is the perfect confession when you let slip a family secret.</p>`
    },
    {
      id: 'sadhu', title: 'Sadhu vs. cholito — two Bengalis',
      blurb: 'Literary vs colloquial forms, and why old books look different.',
      body: `
<p>Until the twentieth century, written Bengali prose used <b>সাধু ভাষা</b> <i>sadhu bhasha</i>, "the elegant language": a formal style with long Sanskrit-like verb forms and pronouns. Everyday speech — and now almost all writing — uses <b>চলিত ভাষা</b> <i>cholito bhasha</i>, "the current language", based on the speech of Kolkata and its surroundings.</p>
<h2>Side by side</h2>
<table><tr><th></th><th>Sadhu (literary)</th><th>Cholito (colloquial)</th></tr>
<tr><td>he/she</td><td class="bn">তিনি / সে</td><td class="bn">উনি / ও</td></tr>
<tr><td>they</td><td class="bn">তাহারা</td><td class="bn">তারা</td></tr>
<tr><td>this</td><td class="bn">ইহা</td><td class="bn">এটা</td></tr>
<tr><td>I am doing</td><td class="bn">করিতেছি</td><td class="bn">করছি</td></tr>
<tr><td>I did</td><td class="bn">করিলাম</td><td class="bn">করলাম</td></tr>
<tr><td>having done</td><td class="bn">করিয়া</td><td class="bn">করে</td></tr>
<tr><td>I will go</td><td class="bn">যাইব</td><td class="bn">যাব</td></tr></table>
<p>The pattern: cholito contracts sadhu's full forms (<i>koriyā → kore</i>, <i>tāhārā → tārā</i>), dropping vowels and the <i>h</i>. Sadhu also favours Sanskrit vocabulary (<span class="bn">গমন</span> "going" for <span class="bn">যাওয়া</span>).</p>
<h2>A short history</h2>
<p>Sadhu bhasha was standardized in early 19th-century Calcutta, partly in textbooks at Fort William College. Writers like Bankim Chandra Chattopadhyay used it for novels. In the 1910s the writer Pramatha Chaudhuri campaigned for cholito in print, and Rabindranath Tagore — who wrote early prose in sadhu — moved to cholito. By the mid-20th century cholito had won; newspapers in Bangladesh were among the last to switch.</p>
<h2>Where you still meet sadhu</h2>
<ul><li>Older novels and Tagore's early works.</li><li>Legal documents, wedding invitations and some official notices.</li><li>Jokes: switching to sadhu mid-sentence is a classic way to sound pompous — Hank does this when filing complaints.</li></ul>
<h2>Does it matter for you?</h2>
<p>For speaking, no: everything in this app is cholito. For reading, a little: if Arpan\'s grandparents kept letters, diaries or old novels, they may be in sadhu, and the long verb forms will look strange at first. The good news is that the conversion is mechanical. Learn to "squeeze" a sadhu form — drop the <i>i</i> and the <i>h</i>, shorten <i>-iyā</i> to <i>-e</i> — and you can read Bankim with a dictionary and a cup of tea.</p>
<blockquote>The rule of mixing: never combine sadhu and cholito verb or pronoun forms in one text. It is called <span class="bn">গুরুচণ্ডালী</span> — mixing the sacred with the profane — and Bengali teachers mark it in red.</blockquote>`
    }
  ]
};
