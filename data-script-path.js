/* Script School path: a few letters at a time, each with a picture word (the way a child learns them),
 * then real words made only of letters already met.
 * letters: [glyph, sound, picture word, romanization, gloss, emoji, hint]
 *   A vowel-sign glyph starts with ◌; "say" for it is the full vowel.
 * read:    [word, romanization, gloss, emoji] */
window.DATA_SCRIPT_PATH = [
  { title: 'Ma and Baba', letters: [
    ['ম', 'm', 'মা', 'ma', 'mother', '👩', 'Every Bengali child starts here.'],
    ['ব', 'b', 'বাবা', 'baba', 'father', '👨', 'A triangle hanging from the line.'],
    ['আ', 'a', 'আম', 'am', 'mango', '🥭', 'The full letter, used when a word starts with "a".'],
    ['◌া', 'a', 'মা', 'ma', 'mother', '👩', 'The same "a" after a consonant: just one tall post.']
  ], read: [['মা', 'ma', 'mother', '👩'], ['বাবা', 'baba', 'father', '👨'], ['আম', 'am', 'mango', '🥭'], ['মামা', 'mama', "mother's brother", '🧔']] },
  { title: 'Nose and ears', letters: [
    ['ন', 'n', 'নাক', 'nak', 'nose', '👃', ''],
    ['ক', 'k', 'কান', 'kan', 'ear', '👂', 'Looks a little like an ear, helpfully.'],
    ['ই', 'i', 'ইঁদুর', 'ĩdur', 'mouse', '🐭', ''],
    ['◌ি', 'i', 'কি', 'ki', '(asks a yes/no question)', '❓', 'Written BEFORE the letter, said after it.']
  ], read: [['না', 'na', 'no', '❌'], ['নাক', 'nak', 'nose', '👃'], ['কান', 'kan', 'ear', '👂'], ['আমি', 'ami', 'I', '🙋‍♀️'], ['নাম', 'nam', 'name', '🏷️']] },
  { title: 'Tea time', letters: [
    ['চ', 'ch', 'চা', 'cha', 'tea', '🍵', 'A teacup with its handle on the left.'],
    ['ল', 'l', 'লাল', 'lal', 'red', '🔴', ''],
    ['উ', 'u', 'উট', 'uṭ', 'camel', '🐫', ''],
    ['◌ু', 'u', 'আলু', 'alu', 'potato', '🥔', 'A little hook underneath.']
  ], read: [['চা', 'cha', 'tea', '🍵'], ['লাল', 'lal', 'red', '🔴'], ['আলু', 'alu', 'potato', '🥔'], ['চুল', 'chul', 'hair', '💇‍♀️'], ['কাল', 'kal', 'tomorrow / yesterday', '↔️']] },
  { title: 'Night and stars', letters: [
    ['ত', 't', 'তারা', 'tara', 'star', '⭐', 'Tongue on the teeth.'],
    ['র', 'r', 'রাত', 'rat', 'night', '🌃', 'ব with a dot below.'],
    ['এ', 'e', 'এক', 'æk', 'one', '1️⃣', 'Usually "e", sometimes "æ" as in cat.'],
    ['◌ে', 'e', 'কে', 'ke', 'who', '❓', 'Another sign written BEFORE its letter.']
  ], read: [['রাত', 'rat', 'night', '🌃'], ['তারা', 'tara', 'star', '⭐'], ['তুমি', 'tumi', 'you', '🫵'], ['এক', 'æk', 'one', '1️⃣'], ['আমার', 'amar', 'my / mine', '🎒']] },
  { title: 'Brothers and sisters', letters: [
    ['দ', 'd', 'দাদা', 'dada', 'older brother', '👦', 'Soft, tongue on the teeth.'],
    ['ভ', 'bh', 'ভাত', 'bhat', 'rice', '🍚', 'b with a puff of breath.'],
    ['ঈ', 'i', 'ঈগল', 'igôl', 'eagle', '🦅', 'Sounds just like ই today.'],
    ['◌ী', 'i', 'নদী', 'nodi', 'river', '🏞️', 'Hooks on AFTER the letter.']
  ], read: [['দাদা', 'dada', 'older brother', '👦'], ['দিদি', 'didi', 'older sister', '👧'], ['ভাই', 'bhai', 'brother', '🧒'], ['ভাত', 'bhat', 'rice', '🍚'], ['নদী', 'nodi', 'river', '🏞️']] },
  { title: 'Gold and winter', letters: [
    ['স', 'sh', 'সাত', 'shat', 'seven', '7️⃣', 'Usually "sh".'],
    ['শ', 'sh', 'শীত', 'shit', 'winter', '❄️', 'Also "sh". Bengali has three of them and no regrets.'],
    ['ও', 'o', 'ওষুধ', 'oshudh', 'medicine', '💊', ''],
    ['◌ো', 'o', 'বোন', 'bon', 'sister', '👧', 'Hugs the letter from both sides.']
  ], read: [['সোনা', 'shona', 'gold / darling', '✨'], ['শীত', 'shit', 'winter', '❄️'], ['বোন', 'bon', 'sister', '👧'], ['ভালো', 'bhalo', 'good', '👍'], ['সাত', 'shat', 'seven', '7️⃣']] },
  { title: 'Water and songs', letters: [
    ['জ', 'j', 'জল', 'jôl', 'water', '💧', ''],
    ['গ', 'g', 'গান', 'gan', 'song', '🎵', ''],
    ['হ', 'h', 'হাত', 'hat', 'hand', '✋', '']
  ], read: [['জল', 'jôl', 'water', '💧'], ['গান', 'gan', 'song', '🎵'], ['হাত', 'hat', 'hand', '✋'], ['হাসি', 'hashi', 'smile', '😊'], ['আজ', 'aj', 'today', '📅']] },
  { title: 'Birds and money', letters: [
    ['প', 'p', 'পাতা', 'pata', 'leaf', '🍃', ''],
    ['খ', 'kh', 'খাবার', 'khabar', 'food', '🍽️', 'k with a puff.'],
    ['ট', 'ṭ', 'টাকা', 'ṭaka', 'money', '💵', 'Tongue curled back: close to an English t.']
  ], read: [['পাখি', 'pakhi', 'bird', '🐦'], ['খাবার', 'khabar', 'food', '🍽️'], ['টাকা', 'ṭaka', 'money', '💵'], ['খুব', 'khub', 'very', '💯'], ['পাতা', 'pata', 'leaf', '🍃']] },
  { title: 'Home and the wedding', letters: [
    ['ছ', 'chh', 'ছাতা', 'chhata', 'umbrella', '☂️', 'ch with a puff.'],
    ['য়', 'y', 'মেয়ে', 'meye', 'girl', '👧', 'A glide between two vowels.'],
    ['ড়', 'ṛ', 'বাড়ি', 'baṛi', 'home', '🏠', 'Tongue curls back and flicks forward.']
  ], read: [['মাছ', 'machh', 'fish', '🐟'], ['ছেলে', 'chhele', 'boy', '👦'], ['মেয়ে', 'meye', 'girl', '👧'], ['বাড়ি', 'baṛi', 'home', '🏠'], ['বিয়ে', 'biye', 'wedding', '💒']] },
  { title: 'Milk and flowers', letters: [
    ['ধ', 'dh', 'ধান', 'dhan', 'rice plant', '🌾', 'Soft d with a breath.'],
    ['থ', 'th', 'থালা', 'thala', 'plate', '🍽️', 'Soft t with a puff. Never the English "th".'],
    ['ফ', 'ph', 'ফুল', 'phul', 'flower', '🌼', 'Many people say it as f.']
  ], read: [['দুধ', 'dudh', 'milk', '🥛'], ['ফুল', 'phul', 'flower', '🌼'], ['থাবা', 'thaba', 'paw', '🐾'], ['ফল', 'phôl', 'fruit', '🍎'], ['কথা', 'kôtha', 'words', '💬']] },
  { title: 'Tigers and spice', letters: [
    ['ঘ', 'gh', 'ঘর', 'ghôr', 'room', '🛏️', 'g with a sigh.'],
    ['ঝ', 'jh', 'ঝাল', 'jhal', 'spicy', '🌶️', 'j with a sigh.'],
    ['ঠ', 'ṭh', 'ঠাকুমা', 'ṭhakuma', 'grandmother', '👵', 'Curled-back t with a puff.']
  ], read: [['ঘর', 'ghôr', 'room', '🛏️'], ['বাঘ', 'bagh', 'tiger', '🐅'], ['ঝাল', 'jhal', 'spicy', '🌶️'], ['ঠিক', 'ṭhik', 'right', '✅'], ['মেঘ', 'megh', 'cloud', '☁️']] },
  { title: 'Eggs and drums', letters: [
    ['ড', 'ḍ', 'ডিম', 'ḍim', 'egg', '🥚', 'Close to an English d.'],
    ['ঢ', 'ḍh', 'ঢাক', 'ḍhak', 'festival drum', '🥁', 'The sound of Durga Puja.'],
    ['য', 'j', 'যাওয়া', 'jaoa', 'to go', '🚶‍♀️', 'At the start of a word it sounds like জ.']
  ], read: [['ডিম', 'ḍim', 'egg', '🥚'], ['ডাল', 'ḍal', 'lentils', '🥣'], ['ঢাক', 'ḍhak', 'drum', '🥁'], ['যাওয়া', 'jaoa', 'to go', '🚶‍♀️'], ['ডান', 'ḍan', 'right (side)', '➡️']] },
  { title: 'The moon', letters: [
    ['অ', 'ô', 'অনেক', 'ônek', 'many', '🔢', 'The sound every bare consonant carries: "aw".'],
    ['◌ং', 'ng', 'বাংলা', 'bangla', 'Bengali', '🗣️', ''],
    ['◌ঁ', '(nose)', 'চাঁদ', 'chãd', 'moon', '🌕', 'Say the vowel through your nose. It even looks like a moon.']
  ], read: [['বাংলা', 'bangla', 'Bengali', '🗣️'], ['চাঁদ', 'chãd', 'moon', '🌕'], ['হাঁস', 'hãsh', 'duck', '🦆'], ['পাঁচ', 'pãch', 'five', '5️⃣'], ['অনেক', 'ônek', 'many', '🔢']] },
  { title: 'Boats and seasons', letters: [
    ['ঋ', 'ri', 'ঋতু', 'ritu', 'season', '🍂', ''],
    ['ঐ', 'oi', 'ঐ', 'oi', 'that over there', '👉', ''],
    ['ঔ', 'ou', 'ঔষধ', 'oushôdh', 'medicine (formal)', '💊', ''],
    ['◌ৌ', 'ou', 'নৌকা', 'nouka', 'boat', '⛵', '']
  ], read: [['ঋতু', 'ritu', 'season', '🍂'], ['নৌকা', 'nouka', 'boat', '⛵'], ['বৌমা', 'bouma', 'daughter-in-law', '🌺']] },
  { title: 'Joined letters', letters: [
    ['ন্ধ', 'ndh', 'বন্ধু', 'bondhu', 'friend', '🧑‍🤝‍🧑', 'ন + ধ'],
    ['চ্ছ', 'chchh', 'আচ্ছা', 'achchha', 'okay', '👌', 'চ + ছ'],
    ['ষ্ট', 'shṭ', 'মিষ্টি', 'mishṭi', 'sweet', '🍬', 'ষ + ট'],
    ['স্ক', 'shk', 'নমস্কার', 'nômoshkar', 'hello', '🙏', 'স + ক']
  ], read: [['বন্ধু', 'bondhu', 'friend', '🧑‍🤝‍🧑'], ['মিষ্টি', 'mishṭi', 'sweet', '🍬'], ['আচ্ছা', 'achchha', 'okay', '👌'], ['নমস্কার', 'nômoshkar', 'hello', '🙏']] }
];
