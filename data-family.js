/* Family data: 28 relations (SPEC §8). gen: -2 grandparents … +1 children. side: his / hers / shared. */
window.DATA_FAMILY = {
  groups: [
    { id: 'parents', title: "Arpan's parents & grandparents", emoji: '🏠' },
    { id: 'siblings', title: "Arpan's siblings & their spouses", emoji: '👫' },
    { id: 'uncles', title: "Arpan's uncles & aunts", emoji: '👨‍👩‍👧' },
    { id: 'yours', title: 'Your side — what Arpan calls them', emoji: '💐' },
    { id: 'kids', title: 'Kids, nieces & nephews', emoji: '👶' }
  ],
  generations: [
    { gen: -2, title: 'Grandparents' },
    { gen: -1, title: 'Parents, uncles & aunts' },
    { gen: 0, title: 'Our generation' },
    { gen: 1, title: 'Children' }
  ],
  relations: [
    { id: 'shoshur', group: 'parents', gen: -1, side: 'his', en: "Arpan's father", bn: 'শ্বশুর', roman: 'shôshur', address: 'বাবা baba',
      note: 'From Sanskrit śvaśura, cognate with Latin socer and Old English swēor. Tip: call him বাবা from day one — it is the warmest thing you can do.' },
    { id: 'shashuri', group: 'parents', gen: -1, side: 'his', en: "Arpan's mother", bn: 'শাশুড়ি', roman: 'shashuṛi', address: 'মা ma',
      note: 'Sanskrit śvaśrū, Latin socrus. Tip: ask her to teach you one family recipe; it is the fastest route to her heart.' },
    { id: 'thakurda', group: 'parents', gen: -2, side: 'his', en: "Arpan's paternal grandfather", bn: 'ঠাকুরদা', roman: 'ṭhakurda', address: 'দাদু dadu',
      note: 'ঠাকুর "lord, deity" + দা "elder brother": a respectful elder. Tip: grandfathers love being asked about the old days.' },
    { id: 'thakuma', group: 'parents', gen: -2, side: 'his', en: "Arpan's paternal grandmother", bn: 'ঠাকুমা', roman: 'ṭhakuma', address: 'ঠাকুমা ṭhakuma',
      note: 'ঠাকুর + মা. Tip: grandmothers are the keepers of rituals and recipes — and the most indulgent judges of your Bengali.' },
    { id: 'dadu-m', group: 'parents', gen: -2, side: 'his', en: "Arpan's maternal grandfather", bn: 'দাদু', roman: 'dadu', address: 'দাদু dadu',
      note: 'দাদু is a general, affectionate word for grandfather. Some families say দাদামশাই for the maternal one.' },
    { id: 'dida', group: 'parents', gen: -2, side: 'his', en: "Arpan's maternal grandmother", bn: 'দিদা', roman: 'dida', address: 'দিদা dida',
      note: 'From দিদি + মা, "grandmother" on the mother\'s side. The মামাবাড়ি (maternal grandparents\' home) is a childhood paradise.' },

    { id: 'bhashur', group: 'siblings', gen: 0, side: 'his', en: "Arpan's older brother", bn: 'ভাসুর', roman: 'bhashur', address: 'দাদা dada',
      note: 'Traditionally the most formal relationship for a bou: older brothers-in-law were treated with reserve. Modern families are relaxed — but use আপনি until told otherwise.' },
    { id: 'deor', group: 'siblings', gen: 0, side: 'his', en: "Arpan's younger brother", bn: 'দেওর', roman: 'deor', address: 'by name / ভাই',
      note: 'From Sanskrit devṛ, cognate with Latin levir and Old English tācor (brother-in-law). The opposite of ভাসুর: the joking relationship — দেওর and বউদি tease each other endlessly.' },
    { id: 'nonod', group: 'siblings', gen: 0, side: 'his', en: "Arpan's sister", bn: 'ননদ', roman: 'nônod', address: 'দিদি (older) / name (younger)',
      note: 'From Sanskrit nanāndṛ. The ননদ–বউদি relationship is a staple of Bengali comedy. You will be her বউদি boudi.' },
    { id: 'ja', group: 'siblings', gen: 0, side: 'his', en: "Arpan's brother's wife", bn: 'জা', roman: 'ja', address: 'দিদি (if older)',
      note: 'Sanskrit yātṛ, cognate with Latin ianitrices "wives of brothers". Two জা are natural allies in a joint family.' },
    { id: 'nondai', group: 'siblings', gen: 0, side: 'his', en: "Arpan's sister's husband", bn: 'নন্দাই', roman: 'nôndai', address: 'by relationship / name',
      note: 'ননদ + জামাই "son-in-law". As the family\'s জামাই he gets VIP treatment at every visit, especially on জামাইষষ্ঠী.' },

    { id: 'jethu', group: 'uncles', gen: -1, side: 'his', en: "Arpan's father's older brother", bn: 'জেঠু', roman: 'jeṭhu', address: 'জেঠু jeṭhu',
      note: 'From Sanskrit jyeṣṭha "eldest". Formal: জ্যাঠামশাই. Traditionally the head of the joint family.' },
    { id: 'jethima', group: 'uncles', gen: -1, side: 'his', en: "Jethu's wife", bn: 'জেঠিমা', roman: 'jeṭhima', address: 'জেঠিমা jeṭhima',
      note: 'জেঠু + মা. Often the senior woman of the household after the grandmother.' },
    { id: 'kaka', group: 'uncles', gen: -1, side: 'his', en: "Arpan's father's younger brother", bn: 'কাকা', roman: 'kaka', address: 'কাকু kaku',
      note: 'কাকু is the affectionate form. Also how children address any man of their father\'s age.' },
    { id: 'kakima', group: 'uncles', gen: -1, side: 'his', en: "Kaka's wife", bn: 'কাকিমা', roman: 'kakima', address: 'কাকিমা kakima',
      note: 'Also used for any friend\'s mother of a certain age.' },
    { id: 'pishi', group: 'uncles', gen: -1, side: 'his', en: "Arpan's father's sister", bn: 'পিসি', roman: 'pishi', address: 'পিসি pishi',
      note: 'Formal পিসিমা; her husband is পিসেমশাই. Bengali literature is full of formidable, loving পিসিমা.' },
    { id: 'mama', group: 'uncles', gen: -1, side: 'his', en: "Arpan's mother's brother", bn: 'মামা', roman: 'mama', address: 'মামা mama',
      note: 'The fun uncle. His wife is মামিমা mamima.' },
    { id: 'mashi', group: 'uncles', gen: -1, side: 'his', en: "Arpan's mother's sister", bn: 'মাসি', roman: 'mashi', address: 'মাসি mashi',
      note: 'Formal মাসিমা — also how you address any friend\'s mother. Her husband is মেসো / মেসোমশাই.' },

    { id: 'her-father', group: 'yours', gen: -1, side: 'hers', en: 'Your father', bn: 'শ্বশুরমশাই', roman: 'shôshurmôshai', address: 'Arpan adds মশাই',
      note: 'For Arpan, your father is his শ্বশুর — with the extra-respectful -মশাই. Arpan will probably call him by a title (or "Dad", which Bengali sons-in-law find thrilling).' },
    { id: 'her-mother', group: 'yours', gen: -1, side: 'hers', en: 'Your mother', bn: 'শাশুড়ি', roman: 'shashuṛi', address: "Arpan's শাশুড়ি",
      note: 'Bengali sons-in-law (জামাই) are famously spoiled by their শাশুড়ি — there is even a festival for it, জামাইষষ্ঠী.' },
    { id: 'shombondhi', group: 'yours', gen: 0, side: 'hers', en: 'Your older brother', bn: 'সম্বন্ধী', roman: 'shômbondhi', address: 'দাদা dada',
      note: 'From সম্বন্ধ "relation, connection". Arpan should treat him as an elder: দাদা and আপনি.' },
    { id: 'shala', group: 'yours', gen: 0, side: 'hers', en: 'Your younger brother', bn: 'শালা', roman: 'shala', address: "by name (it's also a swear word!)",
      note: 'Sanskrit śyāla. WARNING: শালা is also one of the most common Bengali swear words. Arpan must address him by name and never introduce him as "my শালা" in mixed company.' },
    { id: 'shali', group: 'yours', gen: 0, side: 'hers', en: 'Your sister', bn: 'শালী', roman: 'shali', address: 'name / দিদি if older',
      note: 'Sanskrit śyālī. The শালী–জামাইবাবু relationship is a traditional teasing one, much like দেওর–বউদি.' },
    { id: 'bhayra', group: 'yours', gen: 0, side: 'hers', en: "Your sister's husband", bn: 'ভায়রাভাই', roman: 'bhayra-bhai', address: 'ভাই bhai',
      note: 'Two men married to sisters. Bengali has a word for it; English does not ("co-brother-in-law" is Indian English).' },

    { id: 'chhele', group: 'kids', gen: 1, side: 'shared', en: 'Son', bn: 'ছেলে', roman: 'chhele', address: 'বাবা (yes, really!)',
      note: 'Bengali parents often call their son বাবা and their daughter মা — the parent\'s title is gifted to the child as an endearment.' },
    { id: 'meye', group: 'kids', gen: 1, side: 'shared', en: 'Daughter', bn: 'মেয়ে', roman: 'meye', address: 'মা (yes, really!)',
      note: 'আমার মা, "my mother", said to a toddler. Momo and Penny, as honorary daughters, are therefore also মা.' },
    { id: 'bhaipo', group: 'kids', gen: 1, side: 'his', en: "Brother's son / daughter (his side)", bn: 'ভাইপো / ভাইঝি', roman: 'bhaipo / bhaijhi', address: 'by name',
      note: 'ভাই + পো "son" / ঝি "daughter" (from Sanskrit putra / duhitṛ — ঝি is a distant cousin of English daughter). You will be their কাকিমা or জেঠিমা.' },
    { id: 'bonpo', group: 'kids', gen: 1, side: 'hers', en: "Sister's son / daughter", bn: 'বোনপো / বোনঝি', roman: 'bonpo / bonjhi', address: 'by name',
      note: 'What a woman calls her own sister\'s children. (A man calls his sister\'s children ভাগ্নে / ভাগ্নী.) You will be their মাসি — the beloved aunt.' }
  ],
  honorary: [
    { name: 'মোমো Momo', note: 'Honorary daughter. Addressed as মা when good, মোমো! when not. Sleeps on your side of the bed.' },
    { name: 'পেনি Penny', note: 'Honorary daughter. Treats everyone with the reserve of a ভাসুর until fully comfortable.' }
  ]
};
