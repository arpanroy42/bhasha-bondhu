/* Lesson content: 10 units (SPEC §5). Words & sentences verbatim from the spec;
 * nerd notes, X-ray glosses and capsules generated. x = [word, morphemes, gloss]. */
window.DATA_LESSONS = [
  {
    id: 'greetings', emoji: '🙏', title: 'Greetings & politeness',
    desc: 'Hello, how are you, thank you — and why nobody says goodbye.',
    host: { dog: 'momoHappy', text: 'Momo says: nômoshkar! Humans bow with hands; I bow with my whole front half. Same energy.' },
    vocab: [
      { bn: 'নমস্কার', roman: 'nômoshkar', gloss: 'hello / greetings', nerd: {
        morph: 'নমস্ (bow, homage) + কার (making): literally "making a bow". Said with palms pressed together.',
        etym: 'Sanskrit namaskāra, from namas "bending, homage" + kāra "doing". The same namas is in namaste.',
        use: 'Works for hello AND for a formal farewell. Use it with elders and in-laws; with friends just jump to কেমন আছো?',
        bd: 'Marked as Hindu usage. Most Bangladeshis (and many West Bengal Muslims) greet with আসসালামু আলাইকুম assalamu alaikum.' } },
      { bn: 'কেমন আছো?', roman: 'kæmon achho?', gloss: 'how are you? (familiar)', nerd: {
        morph: 'কেমন "how, what kind" + আছ- "be, exist" + -ও (the তুমি ending). Swap the ending for rank: আছিস (তুই), আছেন (আপনি).',
        use: 'The default greeting between friends and partners. The expected answer is ভালো আছি, whatever the truth.' } },
      { bn: 'ভালো আছি', roman: 'bhalo achhi', gloss: "I'm well", nerd: {
        morph: 'No "I" needed: the ending -ই on আছি already means "I". Adding আমি adds emphasis: "*I* am fine (and you?)".',
        use: 'Softer variants: এই চলছে ei cholchhe "it\'s going along" — the Bengali "can\'t complain".' } },
      { bn: 'ভালো', roman: 'bhalo', gloss: 'good', nerd: {
        etym: 'From Prakrit bhalla, generally traced to Sanskrit bhadra "auspicious, good".',
        morph: 'Adjectives never change for gender or number: ভালো ছেলে, ভালো মেয়ে, ভালো কুকুর.',
        use: 'Older spelling ভাল (no ো) is still common in print; both are pronounced bhalo.' } },
      { bn: 'হ্যাঁ', roman: 'hyã', gloss: 'yes', nerd: {
        morph: 'য-ফলা + আ makes the "a in cat" vowel; চন্দ্রবিন্দু ঁ nasalizes it: hyã.',
        use: 'In conversation you will hear হুঁ hũ "mm-hm" far more often. A head wobble can also mean yes.',
        bd: 'Polite "yes" in Bangladesh is often জি ji.' } },
      { bn: 'না', roman: 'na', gloss: 'no / not', nerd: {
        morph: 'As a negator it goes AFTER the verb: আমি জানি না "I know not".',
        etym: 'Sanskrit na, from Proto-Indo-European *ne.',
        cog: 'English no, not, never; Latin ne-; Russian ne.' } },
      { bn: 'ধন্যবাদ', roman: 'dhonnobad', gloss: 'thank you', nerd: {
        morph: 'ধন্য (blessed, fortunate) + বাদ (saying). The য-ফলা doubles the n: dhon-no-bad.',
        etym: 'A Sanskrit-based coinage that spread as a formal "thank you".',
        use: 'Formal! Thanking family members out loud can sound oddly distant — gratitude is shown by action (or by eating seconds).' } },
      { bn: 'আচ্ছা', roman: 'achchha', gloss: 'okay / I see', nerd: {
        use: 'A Swiss-army word: "okay", "I see", "really?", "well then…", and (with a long falling tone) "we shall discuss this later".',
        etym: 'Shared with Hindi accha "good"; from Sanskrit accha "clear, pure".' } },
      { bn: 'ঠিক আছে', roman: 'ṭhik achhe', gloss: "it's fine", nerd: {
        morph: 'ঠিক "right, correct" + আছে "is". Literally "(it) is right".',
        use: 'The all-purpose OK. Question intonation turns it into "OK?": ঠিক আছে?' } },
      { bn: 'আবার দেখা হবে', roman: 'abar dækha hôbe', gloss: 'see you again', nerd: {
        morph: 'আবার "again" + দেখা "seeing" (verbal noun) + হবে "will happen". "Seeing will happen again."',
        use: 'A warm way to part. See the capsule for why Bengali avoids a plain "goodbye".' } }
    ],
    sentences: [
      { bn: ['নমস্কার,', 'কেমন', 'আছেন?'], roman: 'nômoshkar, kæmon achhen?', gloss: 'Hello, how are you? (polite)',
        x: [['নমস্কার', 'nômoshkar', 'greeting'], ['কেমন', 'kæmon', 'how'], ['আছেন', 'achh- + -en', 'be + 2/3.POLITE']] },
      { bn: ['আমি', 'ভালো', 'আছি'], roman: 'ami bhalo achhi', gloss: "I'm well",
        x: [['আমি', 'ami', 'I'], ['ভালো', 'bhalo', 'good'], ['আছি', 'achh- + -i', 'be + 1st person']] },
      { bn: ['ঠিক', 'আছে'], roman: 'ṭhik achhe', gloss: "It's fine / OK",
        x: [['ঠিক', 'ṭhik', 'right'], ['আছে', 'achh- + -e', 'be + 3rd person']] },
      { bn: ['আবার', 'দেখা', 'হবে'], roman: 'abar dækha hôbe', gloss: 'See you again',
        x: [['আবার', 'abar', 'again'], ['দেখা', 'dækh- + -a', 'see + VERBAL NOUN'], ['হবে', 'hô- + -be', 'happen + FUTURE.3']] }
    ],
    nerdCapsule: { title: 'Why Bengali has no word for "goodbye"',
      body: '<p>There is no everyday Bengali word that does the job of "goodbye". When you leave a Bengali home you say <b class="bn">আসি</b> <i>ashi</i> — literally "I\'m coming" — and your hosts answer <b class="bn">এসো</b> <i>esho</i>, "come (again)".</p><p>Why not the logical <b class="bn">যাই</b> <i>jai</i>, "I\'m going"? Because going has a ring of finality, and a polite household does not let a guest leave for good. Leaving is reframed as a promise to return. The formal <b class="bn">বিদায়</b> <i>biday</i> (a Perso-Arabic loan) exists, but it belongs to weddings, retirements and the last scene of a tragic film.</p><p>So when you leave your in-laws, say <b class="bn">আসি</b> — and expect to be fed once more on the way out.</p>' }
  },
  {
    id: 'pronouns', emoji: '👥', title: 'You & I — pronouns and formality',
    desc: 'Three ranks of "you", and a sentence with no "is".',
    host: { dog: 'pennyWise', text: 'Penny notes: I am addressed as tui, yet I am clearly the apni of this household. Learn the three ranks.' },
    vocab: [
      { bn: 'আমি', roman: 'ami', gloss: 'I', nerd: {
        etym: 'Descends from a Middle Indo-Aryan PLURAL (amhe "we"). Bengali "I" began life as a royal "we".',
        cog: 'Sanskrit asmad- "we/us"; distantly English us and Latin nos.',
        morph: 'Object আমাকে amake "me", possessive আমার amar "my".' } },
      { bn: 'তুমি', roman: 'tumi', gloss: 'you (familiar)', nerd: {
        etym: 'Also an old plural (MIA tumhe "you all") that became a polite singular — exactly what French vous and English you did.',
        cog: 'Ultimately the same PIE *tu- as English thou and Latin tu.',
        use: 'For partners, friends, younger relatives. Couples almost always use তুমি.' } },
      { bn: 'আপনি', roman: 'apni', gloss: 'you (respectful)', nerd: {
        etym: 'From Sanskrit ātman "self" via Prakrit appaṇa: politeness by addressing "your self".',
        use: 'For elders, strangers, shopkeepers, and — crucially — your in-laws. When unsure, use আপনি.',
        bd: 'Same in Bangladesh; some BD families even use আপনি for their own parents.' } },
      { bn: 'তুই', roman: 'tui', gloss: 'you (intimate)', nerd: {
        etym: 'Continues the old singular "you" (Sanskrit tvam), cognate with English thou.',
        use: 'For very close friends, children, younger siblings — and dogs. Used to an elder it is an insult; used by a best friend it is love.' } },
      { bn: 'সে', roman: 'she', gloss: 'he / she', nerd: {
        morph: 'No grammatical gender anywhere in Bengali: সে is he or she. Respectful version: উনি uni (near) / তিনি tini (formal).',
        etym: 'From Sanskrit sa(ḥ) "that one, he".' } },
      { bn: 'আমরা', roman: 'amra', gloss: 'we', nerd: {
        morph: 'আমি + plural -রা. The same -রা pluralizes people: ছেলেরা "the boys".' } },
      { bn: 'আমার', roman: 'amar', gloss: 'my', nerd: {
        morph: 'Genitive (possessive) -র: আমি → আমার. Also means "I have" in আমার … আছে (see unit 7).' } },
      { bn: 'তোমার', roman: 'tomar', gloss: 'your', nerd: {
        morph: 'তুমি + -র, with the stem shifting to তোমা-. Rank is kept: তোর (তুই), আপনার (আপনি).' } },
      { bn: 'নাম', roman: 'nam', gloss: 'name', nerd: {
        etym: 'Sanskrit nāman, from PIE *h₁nómn̥.',
        cog: 'English name, Latin nomen, Greek onoma — one of the most stable words in the family.' } },
      { bn: 'কী', roman: 'ki', gloss: 'what', nerd: {
        morph: 'Modern spelling distinguishes কী (long ী) "what" from কি (short ি), the yes/no question particle: তুমি কি চা খাবে? "Will you have tea?"',
        use: 'Same sound, different job — spelling reformers\' gift to learners.' } }
    ],
    sentences: [
      { bn: ['তোমার', 'নাম', 'কী?'], roman: 'tomar nam ki?', gloss: "What's your name?",
        x: [['তোমার', 'tumi + -r', 'you.FAM + GENITIVE'], ['নাম', 'nam', 'name'], ['কী', 'ki', 'what']] },
      { bn: ['আমার', 'নাম', 'ম্যাগি'], roman: 'amar nam Maggie', gloss: 'My name is Maggie (no "is" needed)',
        x: [['আমার', 'ami + -r', 'I + GENITIVE'], ['নাম', 'nam', 'name'], ['ম্যাগি', 'Maggie', '(name) — no verb!']] },
      { bn: ['সে', 'আমার', 'বন্ধু'], roman: 'she amar bondhu', gloss: 'He/she is my friend',
        x: [['সে', 'she', 'he/she'], ['আমার', 'ami + -r', 'my'], ['বন্ধু', 'bondhu', 'friend']] },
      { bn: ['আপনি', 'কেমন', 'আছেন?'], roman: 'apni kæmon achhen?', gloss: 'How are you? (respectful)',
        x: [['আপনি', 'apni', 'you.RESP'], ['কেমন', 'kæmon', 'how'], ['আছেন', 'achh- + -en', 'be + RESPECTFUL']] }
    ],
    nerdCapsule: { title: 'The zero copula',
      body: '<p>In the present tense Bengali simply leaves out "is": <b class="bn">আমার নাম ম্যাগি</b> is literally "my name Maggie". Russian, Arabic, Hungarian and Sanskrit do the same. Equational sentences (X = Y) need no verb at all.</p><p>The verb <b class="bn">আছে</b> <i>achhe</i> is not "is" in this sense: it means "exists, is present, is located" — <b class="bn">মা বাড়িতে আছেন</b> "Mother is at home". And in the past and future the equation verb reappears as <b class="bn">ছিল</b> <i>chhilo</i> "was" and <b class="bn">হবে</b> <i>hôbe</i> "will be".</p><p>Rule of thumb: <em>X is Y</em> → no verb. <em>X is (somewhere / in some state)</em> → আছে.</p>' }
  },
  {
    id: 'family', emoji: '👪', title: 'Family & kinship',
    desc: 'Mothers, fathers, older siblings — and the all-important in-laws.',
    host: { dog: 'pennyWise', text: 'Penny advises: memorize your in-law words. The dog who knows shashuṛi from shali gets the extra ruṭi.' },
    vocab: [
      { bn: 'মা', roman: 'ma', gloss: 'mother', nerd: {
        etym: 'Sanskrit mātṛ → Prakrit māā → মা.', cog: 'English mother, Latin mater, Greek mētēr (PIE *méh₂tēr).',
        use: 'Also the respectful way to address any older woman, a goddess (দুর্গা মা), and — affectionately — a little girl.' } },
      { bn: 'বাবা', roman: 'baba', gloss: 'father', nerd: {
        etym: 'A Persian/Turkic word (bābā) that replaced older Indic forms.',
        use: 'Fathers call their sons বাবা too — yes, really. See the Family tree for more reversals.' } },
      { bn: 'দাদা', roman: 'dada', gloss: 'older brother', nerd: {
        use: 'Also the polite address for any slightly older man — the shopkeeper, the taxi driver, your husband\'s friend.',
        bd: 'Careful: in Bangladesh দাদা often means paternal GRANDFATHER; older brother is ভাইয়া bhaiya.' } },
      { bn: 'দিদি', roman: 'didi', gloss: 'older sister', nerd: {
        use: 'Like দাদা, used for any older woman of your generation. Short forms: দি di after a name — "Ruma-di".',
        bd: 'In Bangladesh older sister is usually আপা apa or আপু apu.' } },
      { bn: 'ভাই', roman: 'bhai', gloss: 'brother', nerd: {
        etym: 'Sanskrit bhrātṛ → Prakrit bhāī.', cog: 'English brother, Latin frater, Russian brat (PIE *bʰréh₂tēr).',
        use: 'Unmarked for age; also "bro" between friends. দাদা is specifically older.' } },
      { bn: 'বোন', roman: 'bon', gloss: 'sister', nerd: {
        etym: 'Sanskrit bhaginī → Prakrit bahiṇī → বোন — the gh and i wore away over two thousand years.',
        use: 'Younger sister in practice; older sisters are দিদি.' } },
      { bn: 'শ্বশুর', roman: 'shoshur', gloss: 'father-in-law', nerd: {
        etym: 'Sanskrit śvaśura.', cog: 'Latin socer, Old English swēor, German Schwiegervater — PIE *swéḱuros.',
        use: 'You never call him this to his face: you call him বাবা.' } },
      { bn: 'শাশুড়ি', roman: 'shashuṛi', gloss: 'mother-in-law', nerd: {
        etym: 'Sanskrit śvaśrū.', cog: 'Latin socrus, German Schwieger- (PIE *sweḱrúh₂).',
        use: 'Addressed as মা. The single most important word in this unit, per Penny.' } },
      { bn: 'মামা', roman: 'mama', gloss: 'maternal uncle', nerd: {
        morph: 'Specifically your MOTHER\'s brother. Father\'s brothers are কাকা (younger) and জেঠু (older).',
        use: 'Traditionally the fun uncle. "মামাবাড়ি" (the maternal uncle\'s home) is a childhood paradise in Bengali stories.' } },
      { bn: 'ছেলে', roman: 'chhele', gloss: 'boy / son', nerd: {
        use: 'Both "boy" and "son": আমার ছেলে "my son", ভালো ছেলে "good boy". Female counterpart মেয়ে meye.' } },
      { bn: 'পরিবার', roman: 'poribar', gloss: 'family', nerd: {
        etym: 'Sanskrit parivāra "surroundings, retinue", from pari- "around" + vṛ "to cover".',
        use: 'In older and rural speech পরিবার can also mean "wife". Context, as always, is everything.' } }
    ],
    sentences: [
      { bn: ['আমার', 'মা', 'ভালো', 'আছেন'], roman: 'amar ma bhalo achhen', gloss: 'My mother is well (-en = respect, even for your own mother)',
        x: [['আমার', 'ami + -r', 'my'], ['মা', 'ma', 'mother'], ['ভালো', 'bhalo', 'well'], ['আছেন', 'achh- + -en', 'be + RESPECTFUL']] },
      { bn: ['সে', 'আমার', 'দিদি'], roman: 'she amar didi', gloss: "She's my older sister",
        x: [['সে', 'she', 'she'], ['আমার', 'ami + -r', 'my'], ['দিদি', 'didi', 'older sister']] },
      { bn: ['তোমার', 'পরিবার', 'কেমন', 'আছে?'], roman: 'tomar poribar kæmon achhe?', gloss: 'How is your family?',
        x: [['তোমার', 'tumi + -r', 'your'], ['পরিবার', 'poribar', 'family'], ['কেমন', 'kæmon', 'how'], ['আছে', 'achh- + -e', 'be + 3rd person']] }
    ],
    nerdCapsule: { title: 'A language that counts your uncles',
      body: '<p>English has one "uncle". Bengali has at least five: <b class="bn">জেঠু</b> (father\'s older brother), <b class="bn">কাকা</b> (father\'s younger brother), <b class="bn">মামা</b> (mother\'s brother), <b class="bn">মেসো</b> (mother\'s sister\'s husband) and <b class="bn">পিসেমশাই</b> (father\'s sister\'s husband). Each term encodes <em>side</em> (mother\'s or father\'s), <em>relative age</em>, and whether the link is by blood or marriage.</p><p>Anthropologists call this a <em>descriptive</em> kinship system. It mattered in a world of joint families, where who sat where, who inherited what and who could tease whom was settled by these words.</p><p>Practical upshot: you will rarely use names for elders. You will use the relationship. Build your own tree in the <b>Family</b> section and the app will quiz you on it.</p>' }
  },
  {
    id: 'food', emoji: '🍲', title: 'Food & the table',
    desc: 'Rice, fish, tea, sweets — and a verb that eats everything.',
    host: { dog: 'momoHappy', text: 'Momo reports: the kitchen is the best room. This unit explains the words raining down from the counter.' },
    vocab: [
      { bn: 'ভাত', roman: 'bhat', gloss: 'rice / a meal', nerd: {
        etym: 'Sanskrit bhakta "portion, apportioned food".',
        use: 'Cooked rice only (uncooked is চাল chal). Because rice IS the meal, ভাত খেয়েছ? "have you eaten rice?" means "have you eaten?" — a caring greeting.' } },
      { bn: 'মাছ', roman: 'machh', gloss: 'fish', nerd: {
        etym: 'Sanskrit matsya → Prakrit maccha → মাছ.',
        use: 'মাছে-ভাতে বাঙালি "a Bengali is made of fish and rice" — the proverb that defines a people.' } },
      { bn: 'খাওয়া', roman: 'khaoa', gloss: 'to eat (also drink, smoke)', nerd: {
        etym: 'Sanskrit khād- "to chew, eat".',
        morph: 'Bengali EATS everything that goes into the mouth: চা খাওয়া (drink tea), জল খাওয়া (drink water), সিগারেট খাওয়া (smoke). Even scolding: বকা খাওয়া "eat a telling-off".' } },
      { bn: 'চা', roman: 'cha', gloss: 'tea', nerd: {
        etym: 'From Chinese chá via the overland trade routes.', cog: 'chai, Russian chai, Portuguese chá — versus the sea-route "tea" (see unit 10).',
        use: 'Served sweet and milky in small clay cups (ভাঁড় bhãṛ) at street stalls. Refusing a cup is a negotiation, not a decision.' } },
      { bn: 'মিষ্টি', roman: 'mishṭi', gloss: 'sweets; cute', nerd: {
        etym: 'Sanskrit miṣṭa "sweet, delicious".',
        use: 'Both the food (রসগোল্লা, সন্দেশ) and the adjective "sweet/cute": মিষ্টি মেয়ে "a sweet girl" — i.e. Momo.' } },
      { bn: 'জল', roman: 'jôl', gloss: 'water (WB)', nerd: {
        etym: 'Sanskrit jala.',
        bd: 'In Bangladesh (and among many Muslim families) water is পানি pani, from Sanskrit pānīya "drinkable". Which word you use can signal community.' } },
      { bn: 'ঝাল', roman: 'jhal', gloss: 'spicy-hot', nerd: {
        morph: 'Chili heat only. Temperature-hot is গরম gôrom; ঝাল খাবার is spicy food, গরম খাবার is hot food.',
        use: 'Also a dish: মাছের ঝাল "fish in a mustard-chili gravy".' } },
      { bn: 'খিদে', roman: 'khide', gloss: 'hunger', nerd: {
        etym: 'Sanskrit kṣudhā "hunger".',
        morph: 'Hunger happens TO you: আমার খিদে পেয়েছে "to-me hunger has-got" = I\'m hungry. See unit 5\'s capsule.',
        bd: 'Bangladesh: খিদা or ক্ষুধা.' } },
      { bn: 'রান্না', roman: 'ranna', gloss: 'cooking', nerd: {
        etym: 'Sanskrit randhana "cooking".',
        morph: 'Make it a verb with করা: রান্না করা "to cook". Kitchen = রান্নাঘর "cooking-room".' } },
      { bn: 'আরেকটু', roman: 'arekṭu', gloss: 'a little more', nerd: {
        morph: 'আর "more" + এক "one" + -টু, the diminutive classifier: "one more little bit".',
        use: 'What every Bengali host says while already serving. Saying না once is not considered a real answer.' } }
    ],
    sentences: [
      { bn: ['আমি', 'ভাত', 'খাই'], roman: 'ami bhat khai', gloss: 'I eat rice (SOV order)',
        x: [['আমি', 'ami', 'I (subject)'], ['ভাত', 'bhat', 'rice (object)'], ['খাই', 'kha- + -i', 'eat + 1st person (verb last)']] },
      { bn: ['তুমি', 'কি', 'চা', 'খাবে?'], roman: 'tumi ki cha khabe?', gloss: 'Will you have tea?',
        x: [['তুমি', 'tumi', 'you.FAM'], ['কি', 'ki', 'YES/NO QUESTION'], ['চা', 'cha', 'tea'], ['খাবে', 'kha- + -be', 'eat + FUTURE.2.FAM']] },
      { bn: ['ঝাল', 'কম,', 'প্লিজ'], roman: 'jhal kôm, pliz', gloss: 'Less spicy, please',
        x: [['ঝাল', 'jhal', 'spice-heat'], ['কম', 'kôm', 'less (Persian kam)'], ['প্লিজ', 'pliz', 'please (English loan)']] },
      { bn: ['মিষ্টি', 'খুব', 'ভালো'], roman: 'mishṭi khub bhalo', gloss: 'The sweets are very good',
        x: [['মিষ্টি', 'mishṭi', 'sweets'], ['খুব', 'khub', 'very (Persian khub)'], ['ভালো', 'bhalo', 'good']] }
    ],
    nerdCapsule: { title: 'One verb to eat them all',
      body: '<p>English distinguishes eating, drinking and smoking. Bengali mostly doesn\'t: <b class="bn">খাওয়া</b> covers anything that goes in through the mouth — <span class="bn">ভাত খাওয়া</span>, <span class="bn">চা খাওয়া</span>, <span class="bn">জল খাওয়া</span>, <span class="bn">সিগারেট খাওয়া</span>. A separate verb <b class="bn">পান করা</b> "to drink" exists, but it is bookish.</p><p>Metaphor runs wild from there: <span class="bn">বকা খাওয়া</span> "to eat a scolding", <span class="bn">ঘুষ খাওয়া</span> "to eat a bribe", <span class="bn">মার খাওয়া</span> "to eat a beating", and <span class="bn">হাওয়া খাওয়া</span> "to eat the air" — to go out for a breeze. Momo would like it noted that she eats the air enthusiastically on every walk.</p>' }
  },
  {
    id: 'love', emoji: '❤️', title: 'Love & home life',
    desc: 'I love you, I miss you, you are beautiful — the essentials.',
    host: { dog: 'momoHappy', text: 'Momo confirms: bhalobasha means love. I know this because I hear it constantly while being a good girl.' },
    vocab: [
      { bn: 'ভালোবাসা', roman: 'bhalobasha', gloss: 'love', nerd: {
        morph: 'ভালো "good" + বাসা "to feel, consider": to love is "to feel good about". Verb: ভালোবাসি "I love".',
        use: 'Covers romantic love, family love and loving mustard oil. The noun and the verb are the same word.' } },
      { bn: 'প্রেম', roman: 'prem', gloss: 'romantic love', nerd: {
        etym: 'Sanskrit preman "affection", from prī- "to please, delight".',
        cog: 'Same PIE root (*preyH- "to love") as English friend and free.',
        use: 'Romantic and a little literary. প্রেম করা "to be in a relationship / dating".' } },
      { bn: 'সোনা', roman: 'shona', gloss: 'gold; darling', nerd: {
        etym: 'Sanskrit suvarṇa "of good colour" → gold.',
        use: 'The Bengali "honey": আমার সোনা "my darling". Also used for children and, inevitably, dogs.' } },
      { bn: 'বাড়ি', roman: 'baṛi', gloss: 'home', nerd: {
        morph: 'No "to" needed for home: বাড়ি যাওয়া "go home". With location: বাড়িতে "at home".',
        use: 'Also one\'s ancestral home: দেশের বাড়ি "the home in the native place", wherever you currently live.' } },
      { bn: 'মন', roman: 'mon', gloss: 'mind-heart', nerd: {
        etym: 'Sanskrit manas.', cog: 'English mind, mental, Latin mens (PIE *men- "to think").',
        use: 'Thought and feeling in one organ: মন খারাপ "mind is bad" = I\'m sad; মন দিয়ে "giving the mind" = attentively.' } },
      { bn: 'বিয়ে', roman: 'biye', gloss: 'wedding', nerd: {
        etym: 'Sanskrit vivāha → Prakrit vivāha → বিয়ে (with the v-sounds softening away).',
        use: 'Formal word বিবাহ appears on invitations. বিয়ে করা "to marry".' } },
      { bn: 'সুন্দর', roman: 'shundor', gloss: 'beautiful', nerd: {
        etym: 'Sanskrit sundara.',
        use: 'Beautiful for people, places, handwriting and good ideas. The Sundarbans may be named for the sundari tree.' } },
      { bn: 'মিস করা', roman: 'miss kôra', gloss: 'to miss', nerd: {
        morph: 'English "miss" + করা "do": a conjunct verb, the standard way to absorb English verbs (চেক করা, ফোন করা).',
        use: 'Colloquial and modern. The native, more poetic way is মনে পড়া (see the sentences).' } },
      { bn: 'আদর', roman: 'ador', gloss: 'affection / cuddle', nerd: {
        etym: 'Sanskrit ādara "respect, care" — Bengali warmed it into physical affection.',
        use: 'আদর করা "to cuddle, pet, spoil". What Penny demands after a head-push.' } },
      { bn: 'স্বপ্ন', roman: 'shôpno', gloss: 'dream', nerd: {
        etym: 'Sanskrit svapna.', cog: 'Latin somnus, Greek hypnos, Old English swefn (PIE *swep- "to sleep").',
        morph: 'The ব-ফলা after স is silent here: shôpno, not *shvopno.' } }
    ],
    sentences: [
      { bn: ['আমি', 'তোমাকে', 'ভালোবাসি'], roman: 'ami tomake bhalobashi', gloss: 'I love you',
        x: [['আমি', 'ami', 'I'], ['তোমাকে', 'tumi + -ke', 'you.FAM + OBJECTIVE'], ['ভালোবাসি', 'bhalobash- + -i', 'love + 1st person']] },
      { bn: ['তোমাকে', 'মনে', 'পড়ছে'], roman: 'tomake mone poṛchhe', gloss: 'I miss you (lit. "you keep falling into mind")',
        x: [['তোমাকে', 'tumi + -ke', 'you + OBJECTIVE'], ['মনে', 'mon + -e', 'mind + LOCATIVE "in"'], ['পড়ছে', 'pôṛ- + -chhe', 'fall + PRESENT CONTINUOUS.3']] },
      { bn: ['তুমি', 'খুব', 'সুন্দর'], roman: 'tumi khub shundor', gloss: 'You are very beautiful',
        x: [['তুমি', 'tumi', 'you.FAM'], ['খুব', 'khub', 'very'], ['সুন্দর', 'shundor', 'beautiful (no "are")']] },
      { bn: ['আমরা', 'বাড়ি', 'যাচ্ছি'], roman: 'amra baṛi jachchhi', gloss: "We're going home",
        x: [['আমরা', 'ami + -ra', 'I + PLURAL = we'], ['বাড়ি', 'baṛi', 'home (no "to")'], ['যাচ্ছি', 'ja- + -chchhi', 'go + PRESENT CONTINUOUS.1']] }
    ],
    nerdCapsule: { title: 'Feelings that happen to you',
      body: '<p>English speakers <em>do</em> feelings: I miss, I am hungry, I like. Bengali often lets feelings <em>happen to</em> the person, who appears in the object or possessive form. Linguists call these <em>dative experiencer</em> constructions.</p><table><tr><th>Bengali</th><th>Literally</th><th>Meaning</th></tr><tr><td class="bn">তোমাকে মনে পড়ছে</td><td>you are falling into (my) mind</td><td>I miss you</td></tr><tr><td class="bn">আমার খিদে পেয়েছে</td><td>to me hunger has arrived</td><td>I\'m hungry</td></tr><tr><td class="bn">আমার ভালো লাগে</td><td>to me (it) strikes well</td><td>I like it</td></tr><tr><td class="bn">আমার ঘুম পাচ্ছে</td><td>to me sleep is coming</td><td>I\'m sleepy</td></tr></table><p>It is a gentler worldview: you are not the agent of your longing, it simply arrives. Penny, who is frequently visited by sleep, endorses this grammar.</p>' }
  },
  {
    id: 'verbs', emoji: '⚙️', title: 'Everyday verbs',
    desc: 'Go, come, do, see, want — and endings that bow to rank.',
    host: { dog: 'pennyWise', text: 'Penny warns: verbs change for rank. Watch the endings bow to grandmothers.' },
    vocab: [
      { bn: 'যাওয়া', roman: 'jaoa', gloss: 'go', nerd: {
        etym: 'Sanskrit yā- "to go".', morph: 'Irregular past: গেলাম gelam "I went" — borrowed from a different root (suppletion, like English go/went).' } },
      { bn: 'আসা', roman: 'asha', gloss: 'come', nerd: {
        morph: 'আসি "I come" — also the polite way to say goodbye (unit 1). Imperative for তুই is আয় — Momo\'s favourite word.' } },
      { bn: 'করা', roman: 'kôra', gloss: 'do / make', nerd: {
        etym: 'Sanskrit kṛ- "to do, make" (as in karma).',
        morph: 'The workhorse: noun + করা makes new verbs — রান্না করা "cook", ফোন করা "phone", বিয়ে করা "marry".' } },
      { bn: 'দেখা', roman: 'dækha', gloss: 'see', nerd: {
        etym: 'Sanskrit dṛś- / dekh- "to see".',
        morph: 'Vowel harmony in action: দেখি dekhi "I see" (high e) but দেখা dækha (low æ). The Lab shows the pattern.' } },
      { bn: 'চাওয়া', roman: 'chaoa', gloss: 'want', nerd: {
        morph: 'আমি চাই "I want". Also "to ask for": জল চাওয়া "ask for water".',
        use: 'Bare চাই "(I) want" is direct; softer: পেলে ভালো হয় "it would be good if I got…".' } },
      { bn: 'পারা', roman: 'para', gloss: 'can', nerd: {
        morph: 'Takes an infinitive in -তে: বলতে পারি "I can speak", খেতে পারি না "I can\'t eat".' } },
      { bn: 'বলা', roman: 'bôla', gloss: 'say', nerd: {
        morph: 'বলি boli "I say" but বলা bôla: inherent ô rises to o before i. Also "to speak (a language)": বাংলা বলা.' } },
      { bn: 'জানা', roman: 'jana', gloss: 'know', nerd: {
        etym: 'Sanskrit jñā- "to know".', cog: 'English know, Latin (g)noscere, Greek gignōskein (PIE *ǵneh₃-).',
        use: 'Knowing facts and how-to: সাঁতার জানি "I know swimming".' } },
      { bn: 'থাকা', roman: 'thaka', gloss: 'stay / live', nerd: {
        etym: 'Sanskrit sthā- "to stand".', cog: 'English stand, Latin stare (PIE *steh₂-).',
        use: 'কোথায় থাকো? "Where do you live?" Also the future/habitual of "to be": থাকবে "will be (there)".' } },
      { bn: 'হওয়া', roman: 'hôoa', gloss: 'become / happen', nerd: {
        etym: 'Sanskrit bhū- "to be, become".', cog: 'English be, Latin fui (PIE *bʰuH-).',
        use: 'Weather and events "happen": বৃষ্টি হচ্ছে "rain is happening".' } }
    ],
    sentences: [
      { bn: ['আমি', 'বাংলা', 'বলতে', 'পারি'], roman: 'ami bangla bolte pari', gloss: 'I can speak Bengali',
        x: [['আমি', 'ami', 'I'], ['বাংলা', 'bangla', 'Bengali'], ['বলতে', 'bôl- + -te', 'speak + INFINITIVE'], ['পারি', 'par- + -i', 'can + 1st person']] },
      { bn: ['আমি', 'চা', 'চাই'], roman: 'ami cha chai', gloss: 'I want tea',
        x: [['আমি', 'ami', 'I'], ['চা', 'cha', 'tea'], ['চাই', 'cha- + -i', 'want + 1st person']] },
      { bn: ['কোথায়', 'যাচ্ছ?'], roman: 'kothay jachchho?', gloss: 'Where are you going?',
        x: [['কোথায়', 'kotha + -y', 'where + LOCATIVE'], ['যাচ্ছ', 'ja- + -chchho', 'go + PRES.CONT.2.FAM (no pronoun needed)']] },
      { bn: ['আমি', 'জানি', 'না'], roman: 'ami jani na', gloss: "I don't know",
        x: [['আমি', 'ami', 'I'], ['জানি', 'jan- + -i', 'know + 1st person'], ['না', 'na', 'NOT (after the verb)']] }
    ],
    nerdCapsule: { title: 'Endings that bow',
      body: '<p>A Bengali verb ending tells you the person AND the social rank of the subject. Gender and number? Irrelevant. Rank? Essential.</p><table><tr><th>Subject</th><th>"go" (present)</th><th>"do" (present)</th></tr><tr><td><span class="bn">আমি</span> I</td><td class="bn">যাই</td><td class="bn">করি</td></tr><tr><td><span class="bn">তুই</span> you (intimate)</td><td class="bn">যাস</td><td class="bn">করিস</td></tr><tr><td><span class="bn">তুমি</span> you (familiar)</td><td class="bn">যাও</td><td class="bn">করো</td></tr><tr><td><span class="bn">সে</span> he/she</td><td class="bn">যায়</td><td class="bn">করে</td></tr><tr><td><span class="bn">আপনি / উনি</span> respectful</td><td class="bn">যান</td><td class="bn">করেন</td></tr></table><p>Note that respectful "you" and respectful "he/she" share the -এন ending: grandmother and the polite stranger are grammatically the same person. Try every verb in the <b>Lab</b>.</p>' }
  },
  {
    id: 'numbers', emoji: '🕐', title: 'Numbers, time & days',
    desc: 'Counting, telling time, and a word that means both yesterday and tomorrow.',
    host: { dog: 'pennyWise', text: 'Penny counts her toys daily: æk, dui, tin… all mine (amar).' },
    vocab: [
      { bn: 'এক', roman: 'æk', gloss: '1', nerd: { etym: 'Sanskrit eka.', morph: 'With classifier: একটা ækṭa "one (thing)", also used as "a/an".' } },
      { bn: 'দুই', roman: 'dui', gloss: '2', nerd: { etym: 'Sanskrit dvi.', cog: 'English two, twin; Latin duo (PIE *dwóh₁).', morph: 'Counted form: দুটো duṭo "two (things)".' } },
      { bn: 'তিন', roman: 'tin', gloss: '3', nerd: { etym: 'Sanskrit trīṇi.', cog: 'English three, Latin tres.' } },
      { bn: 'চার', roman: 'char', gloss: '4', nerd: { etym: 'Sanskrit catvāri.', cog: 'Latin quattuor, English four, Welsh pedwar — all from PIE *kʷetwóres.' } },
      { bn: 'পাঁচ', roman: 'pãch', gloss: '5', nerd: { etym: 'Sanskrit pañca.', cog: 'English five, Greek pente (punch = a five-ingredient drink).' } },
      { bn: 'দশ', roman: 'dôsh', gloss: '10', nerd: { etym: 'Sanskrit daśa.', cog: 'Latin decem, English ten, Greek deka.' } },
      { bn: 'কুড়ি', roman: 'kuṛi', gloss: '20 (a score)', nerd: {
        etym: 'Probably borrowed from an Austroasiatic (Munda) language — a trace of counting in twenties.',
        use: 'Also বিশ bish (from Sanskrit viṃśati). Like English "score", কুড়ি is a unit: দু-কুড়ি "two score" = 40.' } },
      { bn: 'একশো', roman: 'æksho', gloss: '100', nerd: { morph: 'এক + শো (from Sanskrit śata).', cog: 'Sanskrit śata ~ Latin centum ~ English hundred (PIE *ḱm̥tóm).' } },
      { bn: 'আজ', roman: 'aj', gloss: 'today', nerd: { etym: 'Sanskrit adya "on this day".', morph: 'আজকে ajke and আজকাল ajkal "nowadays" (today-yesterday/tomorrow).' } },
      { bn: 'কাল', roman: 'kal', gloss: 'yesterday AND tomorrow', nerd: {
        etym: 'Sanskrit kāla "time".',
        morph: 'The tense of the verb tells you which: কাল দেখা হবে (will) = tomorrow; কাল দেখা হয়েছিল (had) = yesterday.',
        use: 'Disambiguators exist: গতকাল "last kal" = yesterday, আগামীকাল "coming kal" = tomorrow.' } },
      { bn: 'এখন', roman: 'ækhon', gloss: 'now', nerd: { morph: 'এ- "this" + খন "moment". Compare তখন tôkhon "then", কখন kôkhon "when?".' } },
      { bn: 'সময়', roman: 'shômoy', gloss: 'time', nerd: { etym: 'Sanskrit samaya "coming together, appointed time".', use: 'Hank keeps a strict সময়.' } },
      { bn: 'সকাল', roman: 'shôkal', gloss: 'morning', nerd: { etym: 'Sanskrit sakāla "early, at the proper time".', use: 'সুপ্রভাত is "good morning" in books; in life you say নমস্কার or nothing until after tea.' } },
      { bn: 'বাজে', roman: 'baje', gloss: "o'clock (lit. \"it rings\")", nerd: {
        morph: 'From বাজা "to sound, ring": তিনটে বাজে "three (strokes) ring" = it\'s 3 o\'clock — from the days of striking gongs.',
        use: 'বাজে as an adjective also means "bad, rubbish". Context!' } },
      { bn: 'সোমবার', roman: 'shombar', gloss: 'Monday', nerd: {
        morph: 'সোম (the Moon, Soma) + বার (day). Moon-day, exactly like Monday and lunes.',
        use: 'All seven weekdays follow the same planets as English: see the capsule.' } }
    ],
    sentences: [
      { bn: ['এখন', 'কটা', 'বাজে?'], roman: 'ækhon kôṭa baje?', gloss: 'What time is it now?',
        x: [['এখন', 'ækhon', 'now'], ['কটা', 'kô + -ṭa', 'how many + CLASSIFIER'], ['বাজে', 'baj- + -e', 'ring + 3rd person']] },
      { bn: ['আমার', 'দুটো', 'ভাই', 'আছে'], roman: 'amar duṭo bhai achhe', gloss: 'I have two brothers (lit. "of me two brothers exist")',
        x: [['আমার', 'ami + -r', 'of me'], ['দুটো', 'dui + -ṭo', 'two + CLASSIFIER'], ['ভাই', 'bhai', 'brother(s)'], ['আছে', 'achh- + -e', 'exist + 3rd']] },
      { bn: ['কাল', 'দেখা', 'হবে'], roman: 'kal dækha hôbe', gloss: 'See you tomorrow',
        x: [['কাল', 'kal', 'tomorrow (future verb!)'], ['দেখা', 'dækha', 'seeing'], ['হবে', 'hô- + -be', 'happen + FUTURE']] },
      { bn: ['আজ', 'সোমবার'], roman: 'aj shombar', gloss: 'Today is Monday',
        x: [['আজ', 'aj', 'today'], ['সোমবার', 'shom + bar', 'moon + day']] }
    ],
    nerdCapsule: { title: 'The কাল paradox, a missing "have", and planets',
      body: '<p><b>কাল</b> means both yesterday and tomorrow — literally "time (adjacent to today)". The verb\'s tense decides. Hindi কল <i>kal</i> does exactly the same.</p><p><b>No verb "to have".</b> Possession is existence: <span class="bn">আমার একটা কুকুর আছে</span> "of-me a dog exists" = I have a dog. Latin did the same with <i>mihi est</i>.</p><p><b>Weekdays</b> are named after the same seven celestial bodies as English, via the Hellenistic astrology that reached India:</p><table><tr><th>Bengali</th><th>Body</th><th>English</th></tr><tr><td class="bn">রবিবার</td><td>Sun</td><td>Sunday</td></tr><tr><td class="bn">সোমবার</td><td>Moon</td><td>Monday</td></tr><tr><td class="bn">মঙ্গলবার</td><td>Mars</td><td>Tuesday (Tiw ≈ Mars)</td></tr><tr><td class="bn">বুধবার</td><td>Mercury</td><td>Wednesday (Woden ≈ Mercury)</td></tr><tr><td class="bn">বৃহস্পতিবার</td><td>Jupiter</td><td>Thursday (Thor ≈ Jupiter)</td></tr><tr><td class="bn">শুক্রবার</td><td>Venus</td><td>Friday (Frigg ≈ Venus)</td></tr><tr><td class="bn">শনিবার</td><td>Saturn</td><td>Saturday</td></tr></table>' }
  },
  {
    id: 'animals', emoji: '🐾', title: 'Animals & the pack',
    desc: 'Dogs, cats, tigers — and every command Momo pretends not to know.',
    host: { dog: 'momoBall', text: "Momo's own unit! Learn bosh and she will consider sitting. Learn ay and she will definitely consider it." },
    vocab: [
      { bn: 'কুকুর', roman: 'kukur', gloss: 'dog', nerd: { etym: 'Sanskrit kukkura, likely imitative of barking.', use: 'Street dogs are নেড়ি কুকুর neṛi kukur — Kolkata\'s semi-official neighbourhood watch.' } },
      { bn: 'বেড়াল', roman: 'beṛal', gloss: 'cat', nerd: { etym: 'Sanskrit biḍāla.', use: 'Also বিড়াল biṛal, especially in Bangladesh.' } },
      { bn: 'পাখি', roman: 'pakhi', gloss: 'bird', nerd: { etym: 'Sanskrit pakṣin "winged one", from pakṣa "wing".', use: 'Also a pet name for a girl.' } },
      { bn: 'গরু', roman: 'goru', gloss: 'cow', nerd: { use: 'Also the standard insult "idiot": গরু! Do not call your শাশুড়ি this.' } },
      { bn: 'হাতি', roman: 'hati', gloss: 'elephant', nerd: { etym: 'Sanskrit hastin "the one with a hand (trunk)", from hasta "hand".' } },
      { bn: 'বাঘ', roman: 'bagh', gloss: 'tiger', nerd: { etym: 'Sanskrit vyāghra.', use: 'The Royal Bengal Tiger lives in the Sundarbans. বাঘ is also a compliment for a brave person.' } },
      { bn: 'লেজ', roman: 'lej', gloss: 'tail', nerd: { use: 'লেজ নাড়া "to wag the tail". Momo also chases hers.' } },
      { bn: 'থাবা', roman: 'thaba', gloss: 'paw', nerd: { use: 'Also a grabbing swipe: থাবা মারা "to swipe with a paw". Penny\'s method of claiming toys.' } },
      { bn: 'বোস!', roman: 'bosh!', gloss: 'sit!', nerd: { morph: 'তুই imperative of বসা "sit". তুমি: বসো bôsho; আপনি: বসুন bôshun — what you say to a guest.' } },
      { bn: 'আয়!', roman: 'ay!', gloss: 'come!', nerd: { morph: 'তুই imperative of আসা "come". তুমি: এসো esho; আপনি: আসুন ashun.' } },
      { bn: 'দাঁড়া!', roman: 'dãṛa!', gloss: 'stay!', nerd: { morph: 'তুই imperative of দাঁড়ানো "stand, wait". Literally "stand!". তুমি: দাঁড়াও.' } },
      { bn: 'ছাড়!', roman: 'chhaṛ!', gloss: 'drop it!', nerd: { morph: 'তুই imperative of ছাড়া "release, let go". Also "let it go, forget it": ছাড় তো!' } },
      { bn: 'চল!', roman: 'chôl!', gloss: "let's go / walkies!", nerd: { morph: 'তুই imperative of চলা "move, go". চলো (তুমি) is the everyday "let\'s go!".', use: 'The single most exciting word in Momo\'s vocabulary.' } },
      { bn: 'ভালো মেয়ে!', roman: 'bhalo meye!', gloss: 'good girl!', nerd: { morph: 'ভালো "good" + মেয়ে "girl, daughter".' } }
    ],
    sentences: [
      { bn: ['মোমো,', 'বলটা', 'নিয়ে', 'আয়!'], roman: 'Momo, bôlṭa niye ay!', gloss: 'Momo, bring the ball! (lit. "having taken the ball, come")',
        x: [['মোমো', 'Momo', 'Momo (vocative)'], ['বলটা', 'bôl + -ṭa', 'ball + THE'], ['নিয়ে', 'ni- + -ye', 'take + HAVING (conjunctive)'], ['আয়', 'ay', 'come! (তুই)']] },
      { bn: ['পেনি', 'ঘুমোচ্ছে'], roman: 'Peni ghumochchhe', gloss: 'Penny is sleeping',
        x: [['পেনি', 'Peni', 'Penny'], ['ঘুমোচ্ছে', 'ghumo- + -chchhe', 'sleep + PRES.CONT.3']] },
      { bn: ['মোমো', 'আর', 'পেনি', 'খেলছে'], roman: 'Momo ar Peni khelchhe', gloss: 'Momo and Penny are playing',
        x: [['মোমো', 'Momo', 'Momo'], ['আর', 'ar', 'and'], ['পেনি', 'Peni', 'Penny'], ['খেলছে', 'khel- + -chhe', 'play + PRES.CONT.3']] },
      { bn: ['কুকুরটা', 'লেজ', 'নাড়ছে'], roman: 'kukurṭa lej naṛchhe', gloss: 'The dog is wagging its tail',
        x: [['কুকুরটা', 'kukur + -ṭa', 'dog + THE'], ['লেজ', 'lej', 'tail'], ['নাড়ছে', 'naṛ- + -chhe', 'shake + PRES.CONT.3']] },
      { bn: ['বোস!', 'খাবার', 'চাই?'], roman: 'bosh! khabar chai?', gloss: 'Sit! Want food?',
        x: [['বোস', 'bos', 'sit! (তুই)'], ['খাবার', 'kha- + -bar', 'eat + THING-FOR = food'], ['চাই', 'cha- + -i', 'want']] },
      { bn: ['পেনি', 'খেলনা', 'পাহারা', 'দিচ্ছে'], roman: 'Peni khælna pahara dichchhe', gloss: 'Penny is guarding the toys',
        x: [['পেনি', 'Peni', 'Penny'], ['খেলনা', 'khel- + -na', 'play + THING = toy'], ['পাহারা', 'pahara', 'guard (noun)'], ['দিচ্ছে', 'di- + -chchhe', 'give + PRES.CONT.3']] }
    ],
    nerdCapsule: { title: 'Dog commands are তুই imperatives',
      body: '<p>Every command you give a dog is in the intimate তুই form — the same form you use with a small child or your closest friend. The imperative changes with rank:</p><table><tr><th>Verb</th><th>তুই (dog, child)</th><th>তুমি (partner, friend)</th><th>আপনি (guest, elder)</th></tr><tr><td>sit</td><td class="bn">বোস</td><td class="bn">বসো</td><td class="bn">বসুন</td></tr><tr><td>come</td><td class="bn">আয়</td><td class="bn">এসো</td><td class="bn">আসুন</td></tr><tr><td>go / let\'s go</td><td class="bn">চল</td><td class="bn">চলো</td><td class="bn">চলুন</td></tr><tr><td>eat</td><td class="bn">খা</td><td class="bn">খাও</td><td class="bn">খান</td></tr></table><p>So: tell Momo <span class="bn">বোস!</span>, tell Arpan <span class="bn">বসো</span>, and tell your father-in-law <span class="bn">বসুন</span>. Mixing these up is the classic learner mistake — and telling your শ্বশুর <span class="bn">বোস!</span> is how you become a family legend.</p>' }
  },
  {
    id: 'outdoors', emoji: '🏞️', title: 'The outdoors: Maine to Bengal',
    desc: 'Rain, snow, rivers, forests — and six seasons instead of four.',
    host: { dog: 'momoHappy', text: "Momo announces: chôl! It is walk o'clock. It is ALWAYS walk o'clock." },
    vocab: [
      { bn: 'রোদ', roman: 'rod', gloss: 'sunshine', nerd: { use: 'Sunlight on the ground, not the sun itself (সূর্য shurjo). রোদে শুয়ে থাকা "lying in the sun" — Penny\'s profession.' } },
      { bn: 'বৃষ্টি', roman: 'brishṭi', gloss: 'rain', nerd: { etym: 'Sanskrit vṛṣṭi.', use: 'Rain "happens": বৃষ্টি হচ্ছে. Rain in Bengali poetry is always romantic, never an inconvenience.' } },
      { bn: 'ঝড়', roman: 'jhoṛ', gloss: 'storm', nerd: { use: 'কালবৈশাখী kalboishakhi: the violent spring storms of the month Boishakh.' } },
      { bn: 'শীত', roman: 'shit', gloss: 'winter / cold', nerd: { etym: 'Sanskrit śīta "cold".', morph: 'Cold happens to you: আমার শীত করছে "to me cold is doing" = I\'m cold.', use: 'Kolkata\'s শীত is 12°C. Maine\'s requires a new word.' } },
      { bn: 'গরম', roman: 'gôrom', gloss: 'hot', nerd: { etym: 'Persian garm "warm".', cog: 'Distantly English warm (PIE *gʷʰerm-).', use: 'Also "summer": গরমকাল.' } },
      { bn: 'বরফ', roman: 'bôrof', gloss: 'snow / ice', nerd: { etym: 'Persian barf "snow".', use: 'One word for snow AND ice — a language from a place where neither is common. Maine may need several.' } },
      { bn: 'নদী', roman: 'nodi', gloss: 'river', nerd: { etym: 'Sanskrit nadī.', use: 'Bengal is a delta of rivers; rivers are feminine in myth: গঙ্গা মা.' } },
      { bn: 'সমুদ্র', roman: 'shomudro', gloss: 'sea', nerd: { etym: 'Sanskrit samudra "gathering of waters".', use: 'Colloquially also সাগর shagor. Kolkata\'s sea is the Bay of Bengal at Digha and Puri.' } },
      { bn: 'পাহাড়', roman: 'pahaṛ', gloss: 'mountain', nerd: { use: 'Hill or mountain alike. For Kolkatans, "going to the পাহাড়" means Darjeeling.' } },
      { bn: 'জঙ্গল', roman: 'jôngol', gloss: 'forest', nerd: { etym: 'Sanskrit jaṅgala "arid, wild land".', cog: 'English jungle — borrowed from this very word.' } },
      { bn: 'গাছ', roman: 'gachh', gloss: 'tree', nerd: { etym: 'Sanskrit gaccha.', use: 'Also any plant: a potted plant is still a গাছ.' } },
      { bn: 'ফুল', roman: 'phul', gloss: 'flower', nerd: { etym: 'Sanskrit phulla "blossomed".', use: 'Pronounced with a soft f by many speakers.' } },
      { bn: 'হাঁটা', roman: 'hãṭa', gloss: 'to walk', nerd: { morph: 'হাঁটতে যাওয়া "go walking". The infinitive-of-purpose: verb-তে + যাওয়া.' } },
      { bn: 'বেড়ানো', roman: 'beṛano', gloss: 'to stroll / visit around', nerd: { use: 'Leisure travel, an outing, or visiting relatives: বেড়াতে যাওয়া "go on an outing". Not the same as a purposeful walk.' } },
      { bn: 'ঋতু', roman: 'ritu', gloss: 'season', nerd: { etym: 'Sanskrit ṛtu "fixed time, season".', cog: 'Related to ṛta "cosmic order" and possibly English rite, ritual.', morph: 'ঋ is a vowel letter pronounced ri.' } }
    ],
    sentences: [
      { bn: ['আজ', 'বৃষ্টি', 'হচ্ছে'], roman: 'aj brishṭi hochchhe', gloss: "It's raining today (lit. rain is happening)",
        x: [['আজ', 'aj', 'today'], ['বৃষ্টি', 'brishṭi', 'rain'], ['হচ্ছে', 'hô- + -chchhe', 'happen + PRES.CONT.3']] },
      { bn: ['চলো,', 'হাঁটতে', 'যাই'], roman: 'chôlo, hãṭte jai', gloss: "Let's go for a walk",
        x: [['চলো', 'chôl- + -o', "go + IMPERATIVE.FAM (let's)"], ['হাঁটতে', 'hãṭ- + -te', 'walk + INFINITIVE (purpose)'], ['যাই', 'ja- + -i', 'go + 1st person']] },
      { bn: ['মোমো', 'আর', 'পেনিকে', 'নিয়ে', 'বেড়াতে', 'যাব'], roman: 'Momo ar Penike niye beṛate jabo', gloss: "I'll take Momo and Penny out for a stroll",
        x: [['মোমো', 'Momo', 'Momo'], ['আর', 'ar', 'and'], ['পেনিকে', 'Peni + -ke', 'Penny + OBJECTIVE'], ['নিয়ে', 'ni- + -ye', 'having taken'], ['বেড়াতে', 'beṛa- + -te', 'stroll + INFINITIVE'], ['যাব', 'ja- + -bo', 'go + FUTURE.1']] },
      { bn: ['মেইনে', 'খুব', 'শীত'], roman: 'Meine khub shit', gloss: "It's very cold in Maine",
        x: [['মেইনে', 'Mein + -e', 'Maine + LOCATIVE "in"'], ['খুব', 'khub', 'very'], ['শীত', 'shit', 'cold']] },
      { bn: ['বাংলায়', 'ছয়টা', 'ঋতু', 'আছে'], roman: 'Banglay chhôyṭa ritu achhe', gloss: 'Bengal has six seasons',
        x: [['বাংলায়', 'Bangla + -y', 'Bengal + LOCATIVE'], ['ছয়টা', 'chhôy + -ṭa', 'six + CLASSIFIER'], ['ঋতু', 'ritu', 'season(s)'], ['আছে', 'achh- + -e', 'exist']] },
      { bn: ['পেনি', 'রোদে', 'শুয়ে', 'আছে'], roman: 'Peni rode shuye achhe', gloss: 'Penny is lying in the sun',
        x: [['পেনি', 'Peni', 'Penny'], ['রোদে', 'rod + -e', 'sunshine + LOCATIVE'], ['শুয়ে', 'shu- + -ye', 'lie down + HAVING'], ['আছে', 'achh- + -e', 'be (state)']] }
    ],
    nerdCapsule: { title: "Bengal's six seasons vs Maine's four",
      body: '<p>The Bengali year has six ঋতু of two months each:</p><table><tr><th>Season</th><th>Roughly</th><th>What happens</th></tr><tr><td class="bn">গ্রীষ্ম grishshô</td><td>mid-Apr – mid-Jun</td><td>blazing heat, mangoes</td></tr><tr><td class="bn">বর্ষা bôrsha</td><td>mid-Jun – mid-Aug</td><td>the monsoon; hilsa season</td></tr><tr><td class="bn">শরৎ shôrot</td><td>mid-Aug – mid-Oct</td><td>white clouds, kash flowers, Durga Puja</td></tr><tr><td class="bn">হেমন্ত hemonto</td><td>mid-Oct – mid-Dec</td><td>harvest, misty evenings</td></tr><tr><td class="bn">শীত shit</td><td>mid-Dec – mid-Feb</td><td>"winter" (a light sweater)</td></tr><tr><td class="bn">বসন্ত bôshonto</td><td>mid-Feb – mid-Apr</td><td>spring, Holi, the cuckoo</td></tr></table><p><b>Monsoon</b> comes from Arabic <i>mawsim</i> "season" via Portuguese <i>monção</i>. Maine has no monsoon, but it does have mud season, which Momo considers a seventh ঋতু.</p><p><b>Coastal kinship:</b> Maine has lobster; Bengal has <span class="bn">গলদা চিংড়ি</span> <i>golda chingṛi</i>, the giant river prawn, cooked in coconut milk as <span class="bn">চিংড়ির মালাইকারি</span>. Two coasts, one devotion to crustaceans.</p>' }
  },
  {
    id: 'foodbridge', emoji: '🍝', title: 'The menu decoder',
    desc: 'Tastes, staples and dishes — from pasta night to a Bengali thali.',
    host: { dog: 'pennyWise', text: 'Penny supervises both kitchens, Italian and Bengali. Drop rates during ranna: excellent in each cuisine.' },
    vocab: [
      { bn: 'ঝাল', roman: 'jhal', gloss: 'spicy', nerd: { use: 'The essential restaurant word: কম ঝাল "less spicy". "A little" ঝাল in Kolkata is a lot in Maine.' } },
      { bn: 'মিষ্টি', roman: 'mishṭi', gloss: 'sweet', nerd: { use: 'Bengalis put a pinch of sugar in savoury dishes too — a West Bengal signature that East Bengal (BD) cooks tease about.' } },
      { bn: 'টক', roman: 'ṭôk', gloss: 'sour', nerd: { use: 'Also a sweet-sour chutney course near the end of a meal. টক দই = plain (sour) yogurt.' } },
      { bn: 'নুন', roman: 'nun', gloss: 'salt', nerd: { etym: 'Sanskrit lavaṇa → Prakrit loṇa → নুন.', use: 'Formal: লবণ lôbon. নুন খাওয়া "to eat someone\'s salt" = to owe them loyalty.' } },
      { bn: 'ভাত', roman: 'bhat', gloss: 'rice', nerd: { use: 'Cooked rice. A Bengali meal without ভাত is a snack, no matter how large.' } },
      { bn: 'রুটি', roman: 'ruṭi', gloss: 'flatbread', nerd: { use: 'Unleavened wheat flatbread. Fried and puffed it becomes লুচি luchi, the pride of Bengali breakfasts.' } },
      { bn: 'মাংস', roman: 'mangsho', gloss: 'meat', nerd: { etym: 'Sanskrit māṃsa.', use: 'By default means goat/mutton. Sunday lunch = মাংস-ভাত, a sacred institution.' } },
      { bn: 'চিংড়ি', roman: 'chingṛi', gloss: 'shrimp', nerd: { use: 'Prawns and shrimp of all sizes. Coconut-milk চিংড়ির মালাইকারি is the wedding-feast star.' } },
      { bn: 'ইলিশ', roman: 'ilish', gloss: 'hilsa', nerd: { use: 'The king of fish, bony and beloved, best in monsoon. Its bones are why Bengalis eat with their hands.', bd: 'National fish of Bangladesh. WB vs BD hilsa is a matter of fierce pride.' } },
      { bn: 'ডাল', roman: 'ḍal', gloss: 'lentils', nerd: { etym: 'Sanskrit dala "split".', use: 'Thin and soupy in Bengal, eaten early in the meal with rice.' } },
      { bn: 'পনির', roman: 'ponir', gloss: 'paneer', nerd: { etym: 'Persian panīr "cheese".', use: 'Pressed cheese. Bengal\'s own soft fresh cheese is ছানা chhana, the base of রসগোল্লা — see the capsule.' } },
      { bn: 'আলু', roman: 'alu', gloss: 'potato', nerd: { etym: 'Sanskrit āluka "an edible root". The word is old; the potato is new (brought by the Portuguese).', use: 'In Kolkata biryani a whole potato is mandatory. Do not argue this point.' } },
      { bn: 'টমেটো', roman: 'ṭomeṭo', gloss: 'tomato', nerd: { etym: 'English tomato ← Spanish tomate ← Nahuatl tomatl.', morph: 'English t becomes retroflex ট ṭ: Bengali hears English t as retroflex.' } },
      { bn: 'চা', roman: 'cha', gloss: 'tea', nerd: { use: 'Bengal grows some of the world\'s best (Darjeeling) and drinks it boiled with milk and sugar anyway.' } },
      { bn: 'রান্না', roman: 'ranna', gloss: 'cooking', nerd: { use: 'রান্না করা "to cook". রান্নার বই "cookbook".' } }
    ],
    sentences: [
      { bn: ['আমি', 'বেশি', 'ঝাল', 'খেতে', 'পারি', 'না'], roman: 'ami beshi jhal khete pari na', gloss: "I can't eat very spicy food",
        x: [['আমি', 'ami', 'I'], ['বেশি', 'beshi', 'much, too'], ['ঝাল', 'jhal', 'spicy'], ['খেতে', 'kha- + -te', 'eat + INFINITIVE'], ['পারি', 'par- + -i', 'can + 1st'], ['না', 'na', 'not']] },
      { bn: ['ম্যাগি', 'পাস্তা', 'রান্না', 'করছে'], roman: 'Maggie pasta ranna korchhe', gloss: 'Maggie is cooking pasta',
        x: [['ম্যাগি', 'Maggie', 'Maggie'], ['পাস্তা', 'pasta', 'pasta'], ['রান্না', 'ranna', 'cooking (noun)'], ['করছে', 'kôr- + -chhe', 'do + PRES.CONT.3']] },
      { bn: ['আর', 'একটু', 'দাও'], roman: 'ar ekṭu dao', gloss: 'Give (me) a little more',
        x: [['আর', 'ar', 'more'], ['একটু', 'æk + -ṭu', 'one + little bit'], ['দাও', 'da- + -o', 'give + IMPERATIVE.FAM']] },
      { bn: ['খুব', 'মিষ্টি', 'হয়েছে!'], roman: 'khub mishṭi hoyechhe!', gloss: 'It turned out very sweet!',
        x: [['খুব', 'khub', 'very'], ['মিষ্টি', 'mishṭi', 'sweet'], ['হয়েছে', 'hô- + -yechhe', 'become + PRESENT PERFECT.3']] },
      { bn: ['তুমি', 'কি', 'চিংড়ি', 'খাবে?'], roman: 'tumi ki chingṛi khabe?', gloss: 'Will you have shrimp?',
        x: [['তুমি', 'tumi', 'you.FAM'], ['কি', 'ki', 'YES/NO QUESTION'], ['চিংড়ি', 'chingṛi', 'shrimp'], ['খাবে', 'kha- + -be', 'eat + FUTURE.2']] },
      { bn: ['অর্পণ', 'চা', 'বানাচ্ছে'], roman: 'Ôrpon cha banachchhe', gloss: 'Arpan is making tea',
        x: [['অর্পণ', 'Ôrpon', 'Arpan'], ['চা', 'cha', 'tea'], ['বানাচ্ছে', 'bana- + -chchhe', 'make + PRES.CONT.3']] }
    ],
    nerdCapsule: { title: 'Chai vs tea, Portuguese gifts, and two food empires',
      body: '<p><b>The tea isogloss.</b> Languages that got tea overland from China say a form of <i>cha</i> (Bengali <span class="bn">চা</span>, Russian, Persian, Turkish <i>çay</i>, Portuguese <i>chá</i>). Those that got it by sea via Dutch traders from the Min-speaking coast say <i>te</i> (English tea, French thé). Portuguese is the odd one out because they traded through Macau, where it was <i>cha</i>.</p><p><b>Portuguese gifts.</b> Portuguese traders in Bengal (16th–17th c.) brought the potato, chili, pineapple and papaya — and the words: <span class="bn">পাউরুটি</span> bread (pão), <span class="bn">আনারস</span> pineapple (ananás), <span class="bn">কাজু</span> cashew (caju), <span class="bn">বালতি</span> bucket (balde), <span class="bn">চাবি</span> key (chave), <span class="bn">আলমারি</span> cupboard (armário). A popular theory credits them with teaching Bengal to split milk with acid into <span class="bn">ছানা</span> chhana — without which there is no রসগোল্লা.</p><p><b>Paneer vs chhana.</b> Paneer is pressed firm; chhana is kneaded soft into sweets. Same milk, two destinies.</p><p><b>Two food empires.</b> Italian and Bengali cooking agree on the essentials: the meal is a sequence, the cook is in charge, and refusing a second helping is not an option. Penny supervises both.</p>' }
  }
];
