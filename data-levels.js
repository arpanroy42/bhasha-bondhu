/* Levels 2-4 for every unit. Level 1 is the original vocabulary in data-lessons.js.
 * words:     [bengali, romanization, gloss, emoji, optional note]
 * sentences: [bengali, romanization, gloss, literal]  - the same number of space-separated tokens in
 *            bengali, romanization and literal ("_" stands for a space inside a literal token)
 * talk:      level 4, a conversation. lines: [speaker, bengali, romanization, gloss]
 *            quiz: [question, right answer, wrong, wrong]
 * Words are merged AFTER level 1, so saved review keys ("unit:index") never move. Only ever append. */
window.DATA_LEVELS = {
  greetings: {
    2: {
      words: [
        ['এসো', 'esho', 'come in (familiar)', '🚪', 'আসুন ashun is the respectful version, for his parents.'],
        ['বসো', 'bosho', 'sit down (familiar)', '🪑', 'বসুন boshun for elders. You will hear it within four seconds of entering any Bengali home.'],
        ['দয়া করে', 'dôya kore', 'please', '🙏', 'Literally "having done kindness". Bengalis say it less than English speakers; the verb form already carries the politeness.'],
        ['মাফ করবেন', 'maph korben', 'excuse me / pardon me', '🙇'],
        ['দুঃখিত', 'dukkhito', 'sorry', '😔', 'Fairly formal. Among friends people simply say সরি sorry.'],
        ['সুপ্রভাত', 'shuprobhat', 'good morning', '🌅', 'Formal: more common on television than at breakfast.'],
        ['শুভ রাত্রি', 'shubho ratri', 'good night', '🌙'],
        ['স্বাগতম', 'shagotom', 'welcome', '🤗', 'The ব under স is silent.'],
        ['আসি', 'ashi', 'bye for now (lit. "I come")', '👋', 'Never announce that you are going. You say you are coming (back).'],
        ['খুব ভালো', 'khub bhalo', 'very good', '👍']
      ],
      sentences: [
        ['এসো বসো', 'esho bosho', 'Come in, sit down', 'come sit'],
        ['আপনি কেমন আছেন?', 'apni kæmon achhen?', 'How are you? (respectful)', 'you how are'],
        ['আমি খুব ভালো আছি', 'ami khub bhalo achhi', 'I am very well', 'I very well am'],
        ['আজ আসি', 'aj ashi', 'I should get going today', 'today I_come']
      ]
    },
    3: {
      words: [
        ['অনেক ধন্যবাদ', 'ônek dhonnobad', 'many thanks', '💐'],
        ['কোনো ব্যাপার না', 'kono bæpar na', 'no problem', '😌', 'Literally "it is no matter".'],
        ['চিন্তা কোরো না', 'chinta koro na', "don't worry", '🫶'],
        ['বুঝতে পারছি', 'bujhte parchhi', 'I understand', '💡'],
        ['বুঝতে পারছি না', 'bujhte parchhi na', "I don't understand", '🤔', 'The most useful sentence on this page. Nobody will mind.'],
        ['আবার বলুন', 'abar bolun', 'please say it again', '🔁'],
        ['আস্তে বলুন', 'aste bolun', 'please speak slowly', '🐢'],
        ['আলাপ করে ভালো লাগল', 'alap kore bhalo laglo', 'nice to meet you', '🤝', 'Literally "having got acquainted, it felt good".'],
        ['সাবধানে যেও', 'shabdhane jeo', 'travel safely', '🧳'],
        ['ভালো থেকো', 'bhalo theko', 'take care / stay well', '💛']
      ],
      sentences: [
        ['আমি একটু একটু বাংলা বলি', 'ami ekṭu ekṭu bangla boli', 'I speak a little Bengali', 'I a_little a_little Bengali speak'],
        ['আমি বাংলা শিখছি', 'ami bangla shikhchhi', 'I am learning Bengali', 'I Bengali am_learning'],
        ['একটু আস্তে বলুন', 'ekṭu aste bolun', 'Please speak a little slowly', 'a_little slowly speak'],
        ['বাড়িতে সবাই কেমন আছেন?', 'baṛite shôbai kæmon achhen?', 'How is everyone at home?', 'at_home everyone how are']
      ]
    },
    talk: {
      title: 'At the front door',
      lines: [
        ['Host', 'নমস্কার, এসো এসো!', 'nômoshkar, esho esho!', 'Hello, come in, come in!'],
        ['You', 'নমস্কার! আপনি কেমন আছেন?', 'nômoshkar! apni kæmon achhen?', 'Hello! How are you?'],
        ['Host', 'আমি ভালো আছি। তুমি কেমন আছো?', 'ami bhalo achhi. tumi kæmon achho?', 'I am well. How are you?'],
        ['You', 'আমিও খুব ভালো আছি।', 'ami-o khub bhalo achhi.', 'I am very well too.'],
        ['Host', 'বসো। চা খাবে?', 'bosho. cha khabe?', 'Sit down. Will you have tea?'],
        ['You', 'হ্যাঁ, ধন্যবাদ!', 'hyã, dhonnobad!', 'Yes, thank you!']
      ],
      quiz: [
        ['What does the host offer?', 'Tea', 'Rice', 'A ride home'],
        ['Which "how are you" did you use for the host?', 'The respectful one (apni)', 'The familiar one (tumi)', 'The intimate one (tui)'],
        ['How are you doing?', 'Very well', 'Hungry', 'Tired']
      ]
    }
  },
  pronouns: {
    2: {
      words: [
        ['তিনি', 'tini', 'he / she (respectful)', '🧑‍🏫', 'Use it for parents, teachers and anyone older. Same word for men and women.'],
        ['ওরা', 'ora', 'they', '👥'],
        ['তোমরা', 'tomra', 'you all', '👨‍👩‍👧‍👦'],
        ['আমাদের', 'amader', 'our', '🏡'],
        ['ওর', 'or', 'his / her', '👉'],
        ['আপনার', 'apnar', 'your (respectful)', '🎩'],
        ['কে', 'ke', 'who', '❓'],
        ['কোথায়', 'kothay', 'where', '📍'],
        ['কেন', 'kæno', 'why', '🤷'],
        ['কখন', 'kôkhon', 'when', '⏰']
      ],
      sentences: [
        ['ও কে?', 'o ke?', 'Who is that?', 'he/she who'],
        ['তুমি কোথায়?', 'tumi kothay?', 'Where are you?', 'you where'],
        ['আপনার নাম কী?', 'apnar nam ki?', 'What is your name? (respectful)', 'your name what'],
        ['ওরা আমাদের বন্ধু', 'ora amader bondhu', 'They are our friends', 'they our friend']
      ]
    },
    3: {
      words: [
        ['আমাকে', 'amake', 'me / to me', '🎁'],
        ['তোমাকে', 'tomake', 'you / to you', '💝'],
        ['ওকে', 'oke', 'him / her', '👈'],
        ['এটা', 'eṭa', 'this', '👇'],
        ['ওটা', 'oṭa', 'that', '☝️'],
        ['এখানে', 'ekhane', 'here', '📌'],
        ['ওখানে', 'okhane', 'over there', '🔭'],
        ['নিজের', 'nijer', "one's own", '🔑'],
        ['সবাই', 'shôbai', 'everyone', '🎉'],
        ['কেউ না', 'keu na', 'nobody', '🫥']
      ],
      sentences: [
        ['এটা আমার না', 'eṭa amar na', 'This is not mine', 'this my not'],
        ['ওটা কার কুকুর?', 'oṭa kar kukur?', 'Whose dog is that?', 'that whose dog'],
        ['আমাকে একটু সাহায্য করো', 'amake ekṭu shahajjo kôro', 'Help me a little', 'me a_little help do'],
        ['সবাই এখানে এসো', 'shôbai ekhane esho', 'Everyone, come here', 'everyone here come']
      ]
    },
    talk: {
      title: 'Meeting a cousin',
      lines: [
        ['Cousin', 'তোমার নাম কী?', 'tomar nam ki?', 'What is your name?'],
        ['You', 'আমার নাম ম্যাগি। তোমার?', 'amar nam Maggie. tomar?', 'My name is Maggie. Yours?'],
        ['Cousin', 'আমি রিনা। তুমি কোথায় থাকো?', 'ami Rina. tumi kothay thako?', 'I am Rina. Where do you live?'],
        ['You', 'আমি আমেরিকায় থাকি।', 'ami Amerikay thaki.', 'I live in America.'],
        ['Cousin', 'ওরা কারা?', 'ora kara?', 'Who are they?'],
        ['You', 'ওরা আমাদের কুকুর!', 'ora amader kukur!', 'They are our dogs!']
      ],
      quiz: [
        ['What is the cousin called?', 'Rina', 'Mina', 'She does not say'],
        ['What did she ask after your name?', 'Where you live', 'How old you are', 'What you eat'],
        ['Who are "they"?', 'Your dogs', 'Your brothers', 'Your neighbors']
      ]
    }
  },
  family: {
    2: {
      words: [
        ['মেয়ে', 'meye', 'girl / daughter', '👧'],
        ['স্বামী', 'shami', 'husband', '🤵', 'The ব under স is silent. বর bôr is the everyday word.'],
        ['স্ত্রী', 'stri', 'wife', '👰', 'বউ bou is the everyday word.'],
        ['ঠাকুমা', 'ṭhakuma', "grandmother (father's mother)", '👵'],
        ['দাদু', 'dadu', 'grandfather', '👴'],
        ['দিদা', 'dida', "grandmother (mother's mother)", '🧓'],
        ['বোনঝি', 'bonjhi', "niece (sister's daughter)", '🎀'],
        ['ভাইপো', 'bhaipo', "nephew (brother's son)", '🧒'],
        ['বন্ধু', 'bondhu', 'friend', '🧑‍🤝‍🧑'],
        ['বাচ্চা', 'bachcha', 'child / baby', '👶']
      ],
      sentences: [
        ['ওর দুই ছেলে', 'or dui chhele', 'He/she has two sons', 'his/her two son'],
        ['দাদু চা খাচ্ছেন', 'dadu cha khachchhen', 'Grandfather is having tea', 'grandfather tea is_having'],
        ['বাচ্চাটা ঘুমোচ্ছে', 'bachchaṭa ghumochchhe', 'The baby is sleeping', 'the_baby is_sleeping'],
        ['আমার স্বামী বাঙালি', 'amar shami bangali', 'My husband is Bengali', 'my husband Bengali']
      ]
    },
    3: {
      words: [
        ['বড়', 'bôṛo', 'big / elder', '🔼'],
        ['ছোট', 'chhoṭo', 'small / younger', '🔽'],
        ['বৌমা', 'bouma', 'daughter-in-law (what they may call you)', '🌺', 'Literally "wife-mother": affectionate, and a promotion.'],
        ['জামাই', 'jamai', 'son-in-law', '🎩'],
        ['আত্মীয়', 'attiyo', 'relative', '🌳', 'Written with ম, said with a double t.'],
        ['বয়স', 'bôyosh', 'age', '🎂'],
        ['মা-বাবা', 'ma-baba', 'parents', '👫'],
        ['ভাই-বোন', 'bhai-bon', 'brothers and sisters', '👧‍👦'],
        ['বিবাহিত', 'bibahito', 'married', '💍'],
        ['প্রণাম', 'pronam', "touching elders' feet in respect", '🙏']
      ],
      sentences: [
        ['আমার দাদা আমার চেয়ে বড়', 'amar dada amar cheye bôṛo', 'My brother is older than me', 'my older_brother me than big'],
        ['তোমার বয়স কত?', 'tomar bôyosh kôto?', 'How old are you?', 'your age how_much'],
        ['আমরা কাল বাড়ি যাব', 'amra kal baṛi jabo', 'We will go home tomorrow', 'we tomorrow home will_go'],
        ['মা-বাবা খুব খুশি', 'ma-baba khub khushi', 'The parents are very happy', 'parents very happy']
      ]
    },
    talk: {
      title: 'Looking at the photo album',
      lines: [
        ['Didi', 'এটা কে?', 'eṭa ke?', 'Who is this?'],
        ['You', 'এটা আমার দাদা।', 'eṭa amar dada.', 'This is my older brother.'],
        ['Didi', 'আর এই বাচ্চাটা?', 'ar ei bachchaṭa?', 'And this child?'],
        ['You', 'ও দাদার মেয়ে।', 'o dadar meye.', "She is my brother's daughter."],
        ['Didi', 'খুব মিষ্টি! ওর বয়স কত?', 'khub mishṭi! or bôyosh kôto?', 'Very sweet! How old is she?'],
        ['You', 'ওর বয়স পাঁচ।', 'or bôyosh pãch.', 'She is five.']
      ],
      quiz: [
        ['Whose daughter is the child?', "Your older brother's", "Your sister's", "Didi's"],
        ['How old is she?', 'Five', 'Two', 'Ten'],
        ['What did Didi call her?', 'Sweet', 'Tall', 'Loud']
      ]
    }
  },
  food: {
    2: {
      words: [
        ['ডিম', 'ḍim', 'egg', '🥚'],
        ['দুধ', 'dudh', 'milk', '🥛'],
        ['চিনি', 'chini', 'sugar', '🍬', 'Literally "Chinese": the refined kind arrived from China.'],
        ['ফল', 'phôl', 'fruit', '🍎'],
        ['আম', 'am', 'mango', '🥭'],
        ['কলা', 'kôla', 'banana', '🍌'],
        ['সবজি', 'shobji', 'vegetables', '🥦'],
        ['দই', 'doi', 'yogurt', '🥣', 'মিষ্টি দই mishṭi doi, sweet yogurt in a clay pot, is a reason to visit Kolkata by itself.'],
        ['থালা', 'thala', 'plate', '🍽️'],
        ['চামচ', 'chamoch', 'spoon', '🥄']
      ],
      sentences: [
        ['আমি দুধ চা খাই', 'ami dudh cha khai', 'I drink milk tea', 'I milk tea eat/drink'],
        ['চিনি কম দাও', 'chini kôm dao', 'Give me less sugar', 'sugar less give'],
        ['আম খুব মিষ্টি', 'am khub mishṭi', 'The mango is very sweet', 'mango very sweet'],
        ['একটা চামচ দাও', 'ækṭa chamoch dao', 'Give me a spoon', 'one spoon give']
      ]
    },
    3: {
      words: [
        ['খিদে পেয়েছে', 'khide peyechhe', 'I am hungry', '😋', 'Literally "hunger has got (me)".'],
        ['জল তেষ্টা পেয়েছে', 'jôl teshṭa peyechhe', 'I am thirsty', '🥤'],
        ['পেট ভরে গেছে', 'peṭ bhore gæchhe', 'I am full', '🫃', 'Say it early. It will be treated as an opening offer.'],
        ['আর না', 'ar na', 'no more', '✋'],
        ['দারুণ', 'darun', 'fantastic', '🤩'],
        ['নিরামিষ', 'niramish', 'vegetarian', '🥗'],
        ['ভাজা', 'bhaja', 'fried', '🍳'],
        ['ঝোল', 'jhol', 'thin curry / broth', '🍲'],
        ['জলখাবার', 'jôlkhabar', 'breakfast / snack', '🥞', 'Literally "water-food".'],
        ['রাতের খাবার', 'rater khabar', 'dinner', '🌃']
      ],
      sentences: [
        ['আমার খুব খিদে পেয়েছে', 'amar khub khide peyechhe', 'I am very hungry', 'my very hunger has_got'],
        ['রান্নাটা দারুণ হয়েছে', 'rannaṭa darun hoyechhe', 'The food turned out fantastic', 'the_cooking fantastic has_become'],
        ['আমার পেট ভরে গেছে', 'amar peṭ bhore gæchhe', 'I am full', 'my stomach full has_gone'],
        ['মাছের ঝোল খাবে?', 'machher jhol khabe?', 'Will you have fish curry?', "fish's curry will_eat"]
      ]
    },
    talk: {
      title: 'Second helpings',
      lines: [
        ['Ma', 'আরেকটু ভাত নাও।', 'arekṭu bhat nao.', 'Take a little more rice.'],
        ['You', 'আর না, পেট ভরে গেছে।', 'ar na, peṭ bhore gæchhe.', 'No more, I am full.'],
        ['Ma', 'মাছটা কেমন হয়েছে?', 'machhṭa kæmon hoyechhe?', 'How did the fish turn out?'],
        ['You', 'দারুণ হয়েছে!', 'darun hoyechhe!', 'It turned out fantastic!'],
        ['Ma', 'তাহলে আরেকটু মাছ নাও!', 'tahole arekṭu machh nao!', 'Then take a little more fish!'],
        ['You', 'আচ্ছা, একটু দাও।', 'achchha, ekṭu dao.', 'Okay, give me a little.']
      ],
      quiz: [
        ['Why did you refuse the rice?', 'You were full', 'It was too spicy', 'You were late'],
        ['How was the fish?', 'Fantastic', 'Salty', 'Cold'],
        ['How did it end?', 'You took a little more', 'You left the table', 'Ma gave up']
      ]
    }
  },
  love: {
    2: {
      words: [
        ['বাসা', 'basha', 'home (where you live)', '🏠'],
        ['ঘর', 'ghôr', 'room', '🛏️'],
        ['দরজা', 'dôrja', 'door', '🚪'],
        ['জানলা', 'janla', 'window', '🪟', 'From Portuguese janela.'],
        ['বিছানা', 'bichhana', 'bed', '🛌'],
        ['হাসি', 'hashi', 'smile / laughter', '😊'],
        ['হাত', 'hat', 'hand', '✋'],
        ['চোখ', 'chokh', 'eye', '👁️'],
        ['চুমু', 'chumu', 'kiss', '😘'],
        ['উপহার', 'upohar', 'gift', '🎁']
      ],
      sentences: [
        ['তোমার হাসি সুন্দর', 'tomar hashi shundor', 'Your smile is beautiful', 'your smile beautiful'],
        ['আমার হাত ধরো', 'amar hat dhôro', 'Hold my hand', 'my hand hold'],
        ['দরজাটা খোলো', 'dôrjaṭa kholo', 'Open the door', 'the_door open'],
        ['এটা তোমার উপহার', 'eṭa tomar upohar', 'This is your gift', 'this your gift']
      ]
    },
    3: {
      words: [
        ['জীবন', 'jibon', 'life', '🌿'],
        ['সুখ', 'shukh', 'happiness', '☀️'],
        ['একসঙ্গে', 'ækshônge', 'together', '👩‍❤️‍👨'],
        ['চিরকাল', 'chirokal', 'forever', '♾️'],
        ['কথা', 'kôtha', 'words / a promise', '💬', 'কথা দেওয়া, "to give word", is to promise.'],
        ['রাগ', 'rag', 'anger', '😤', 'Say রাগ কোরো না rag koro na, "don\'t be angry", ideally while holding sweets.'],
        ['অভিমান', 'obhiman', 'hurt felt only toward someone you love', '🥺', 'Famously has no English equivalent. The cure is noticing.'],
        ['বিশ্বাস', 'bishshash', 'trust', '🤞', 'Momo has a great deal of it.'],
        ['ক্লান্ত', 'klanto', 'tired', '🥱'],
        ['খুশি', 'khushi', 'happy', '😄']
      ],
      sentences: [
        ['আমরা একসঙ্গে থাকব', 'amra ækshônge thakbo', 'We will stay together', 'we together will_stay'],
        ['তুমি আমার জীবন', 'tumi amar jibon', 'You are my life', 'you my life'],
        ['আজ আমি খুব খুশি', 'aj ami khub khushi', 'I am very happy today', 'today I very happy'],
        ['আমি তোমাকে বিশ্বাস করি', 'ami tomake bishshash kori', 'I trust you', 'I you trust do']
      ]
    },
    talk: {
      title: 'Home after a long day',
      lines: [
        ['Arpan', 'তুমি কি ক্লান্ত?', 'tumi ki klanto?', 'Are you tired?'],
        ['You', 'হ্যাঁ, একটু।', 'hyã, ekṭu.', 'Yes, a little.'],
        ['Arpan', 'বসো, আমি চা করছি।', 'bosho, ami cha korchhi.', 'Sit, I am making tea.'],
        ['You', 'তুমি খুব ভালো।', 'tumi khub bhalo.', 'You are very good.'],
        ['Arpan', 'আমি তোমাকে ভালোবাসি।', 'ami tomake bhalobashi.', 'I love you.'],
        ['You', 'আমিও তোমাকে ভালোবাসি।', 'ami-o tomake bhalobashi.', 'I love you too.']
      ],
      quiz: [
        ['How are you feeling?', 'A little tired', 'Very hungry', 'Angry'],
        ['What is he making?', 'Tea', 'Rice', 'The bed'],
        ['What does the -o in "ami-o" add?', '"too"', '"not"', 'a question']
      ]
    }
  },
  verbs: {
    2: {
      words: [
        ['শোনা', 'shona', 'to listen / hear', '👂'],
        ['লেখা', 'lekha', 'to write', '✍️'],
        ['পড়া', 'pôṛa', 'to read / study', '📖', 'Also "to fall". Context decides, though for Momo both apply.'],
        ['দেওয়া', 'deoa', 'to give', '🤲'],
        ['নেওয়া', 'neoa', 'to take', '🫴'],
        ['ঘুমোনো', 'ghumono', 'to sleep', '😴'],
        ['কেনা', 'kena', 'to buy', '🛍️'],
        ['খোলা', 'khola', 'to open', '📂'],
        ['হাসা', 'hasha', 'to laugh', '😂'],
        ['শেখা', 'shekha', 'to learn', '🎓']
      ],
      sentences: [
        ['আমি বই পড়ি', 'ami boi poṛi', 'I read books', 'I book read'],
        ['তুমি কী করছ?', 'tumi ki korchho?', 'What are you doing?', 'you what are_doing'],
        ['আমাকে ওটা দাও', 'amake oṭa dao', 'Give me that', 'to_me that give'],
        ['আমি গান শুনছি', 'ami gan shunchhi', 'I am listening to music', 'I song am_hearing']
      ]
    },
    3: {
      words: [
        ['আমি যাচ্ছি', 'ami jachchhi', 'I am going', '🚶‍♀️'],
        ['আমি আসছি', 'ami ashchhi', 'I am coming', '🏃‍♀️'],
        ['আমি যাব', 'ami jabo', 'I will go', '🗓️'],
        ['আমি গিয়েছিলাম', 'ami giyechhilam', 'I went / had gone', '🕰️'],
        ['আমি খেয়েছি', 'ami kheyechhi', 'I have eaten', '✅'],
        ['আমি খাব না', 'ami khabo na', "I won't eat", '🙅‍♀️'],
        ['আমি করব', 'ami korbo', 'I will do it', '💪'],
        ['আমি পারব', 'ami parbo', 'I will be able to', '🧗‍♀️'],
        ['আমি জানতাম', 'ami jantam', 'I knew', '🧠'],
        ['করতে হবে', 'korte hôbe', 'must do', '📋', 'Infinitive + হবে = "must". Hank uses this one all day.']
      ],
      sentences: [
        ['আমি কাল কলকাতা যাব', 'ami kal Kolkata jabo', 'I will go to Kolkata tomorrow', 'I tomorrow Kolkata will_go'],
        ['তুমি কি ভাত খেয়েছ?', 'tumi ki bhat kheyechho?', 'Have you eaten?', 'you QUESTION rice have_eaten'],
        ['আমাকে এখন যেতে হবে', 'amake ækhon jete hôbe', 'I have to go now', 'to_me now to_go must'],
        ['আমি বাংলা শিখতে চাই', 'ami bangla shikhte chai', 'I want to learn Bengali', 'I Bengali to_learn want']
      ]
    },
    talk: {
      title: 'Plans on the phone',
      lines: [
        ['Didi', 'তুমি কী করছ?', 'tumi ki korchho?', 'What are you doing?'],
        ['You', 'আমি বাংলা পড়ছি।', 'ami bangla poṛchhi.', 'I am studying Bengali.'],
        ['Didi', 'বাহ! কাল কি আসবে?', 'bah! kal ki ashbe?', 'Wow! Will you come tomorrow?'],
        ['You', 'কাল পারব না। কাজ আছে।', 'kal parbo na. kaj achhe.', "I can't tomorrow. I have work."],
        ['Didi', 'তাহলে সোমবার এসো।', 'tahole shombar esho.', 'Then come on Monday.'],
        ['You', 'ঠিক আছে, আসব!', 'ṭhik achhe, ashbo!', 'Okay, I will come!']
      ],
      quiz: [
        ['Why not tomorrow?', 'You have work', 'You are ill', 'It is raining'],
        ['When will you go?', 'Monday', 'Tonight', 'Never'],
        ['What were you doing?', 'Studying Bengali', 'Cooking', 'Sleeping']
      ]
    }
  },
  numbers: {
    2: {
      words: [
        ['ছয়', 'chhôy', '6', '6️⃣'],
        ['সাত', 'shat', '7', '7️⃣'],
        ['আট', 'aṭ', '8', '8️⃣'],
        ['নয়', 'nôy', '9', '9️⃣'],
        ['বিকেল', 'bikel', 'late afternoon', '🌇'],
        ['রাত', 'rat', 'night', '🌃'],
        ['দিন', 'din', 'day', '📆'],
        ['মাস', 'mash', 'month', '🗓️'],
        ['বছর', 'bôchhor', 'year', '🎆'],
        ['ঘণ্টা', 'ghônṭa', 'hour / bell', '🔔', 'Both an hour and the bell that marks it. Hank approves.']
      ],
      sentences: [
        ['এখন আটটা বাজে', 'ækhon aṭṭa baje', 'It is eight o\'clock now', 'now eight rings'],
        ['বছরে বারো মাস', 'bôchhore baro mash', 'There are twelve months in a year', 'in_year twelve month'],
        ['আমরা সাত দিন থাকব', 'amra shat din thakbo', 'We will stay seven days', 'we seven day will_stay'],
        ['কত দাম?', 'kôto dam?', 'How much is it?', 'how_much price']
      ]
    },
    3: {
      words: [
        ['পরশু', 'porshu', 'day after tomorrow / day before yesterday', '⏭️', 'Like কাল, it points both ways. The verb tells you which.'],
        ['রবিবার', 'robibar', 'Sunday', '🛋️'],
        ['শনিবার', 'shonibar', 'Saturday', '🎈'],
        ['শুক্রবার', 'shukrobar', 'Friday', '🎊'],
        ['সাড়ে', 'shaṛe', 'half past', '🕠', 'সাড়ে পাঁচটা = half past five.'],
        ['পঞ্চাশ', 'pônchash', '50', '💯'],
        ['হাজার', 'hajar', 'thousand', '🔢'],
        ['তাড়াতাড়ি', 'taṛataṛi', 'quickly / early', '⚡'],
        ['দেরি', 'deri', 'lateness', '⌛'],
        ['প্রথম', 'prothom', 'first', '🥇']
      ],
      sentences: [
        ['সাড়ে পাঁচটায় এসো', 'shaṛe pãchṭay esho', 'Come at half past five', 'half_past at_five come'],
        ['রবিবার আমার ছুটি', 'robibar amar chhuṭi', 'I am off on Sunday', 'Sunday my holiday'],
        ['দেরি হয়ে গেছে', 'deri hoye gæchhe', 'It has got late', 'lateness having_become has_gone'],
        ['তাড়াতাড়ি চলো', 'taṛataṛi chôlo', "Let's go quickly", 'quickly go']
      ]
    },
    talk: {
      title: 'Hank wants to know the time',
      lines: [
        ['Hank', 'এখন কটা বাজে?', 'ækhon kôṭa baje?', 'What time is it now?'],
        ['You', 'পাঁচটা বাজে।', 'pãchṭa baje.', "It is five o'clock."],
        ['Hank', 'খাবার কখন?', 'khabar kôkhon?', 'When is food?'],
        ['You', 'সাড়ে পাঁচটায়।', 'shaṛe pãchṭay.', 'At half past five.'],
        ['Hank', 'আজ দেরি হবে না তো?', 'aj deri hôbe na to?', "It won't be late today, will it?"],
        ['You', 'না না, ঠিক সময়ে!', 'na na, ṭhik shômoye!', 'No no, right on time!']
      ],
      quiz: [
        ['What time is it?', "Five o'clock", 'Half past five', "Six o'clock"],
        ['When is dinner?', 'Half past five', 'Half past six', 'Tomorrow'],
        ['What is Hank worried about?', 'Lateness', 'The rain', 'Penny']
      ]
    }
  },
  animals: {
    2: {
      words: [
        ['ঘোড়া', 'ghoṛa', 'horse', '🐴'],
        ['ছাগল', 'chhagol', 'goat', '🐐'],
        ['মুরগি', 'murgi', 'chicken', '🐔'],
        ['হাঁস', 'hãsh', 'duck', '🦆', "The nasal ঁ is what separates হাঁস, duck, from হাস, laugh!"],
        ['বাঁদর', 'bãdor', 'monkey', '🐒'],
        ['কাঠবেড়ালি', 'kaṭhbeṛali', 'squirrel', '🐿️', 'Literally "wood-cat". The Home Defense Force has a file on them.'],
        ['প্রজাপতি', 'projapoti', 'butterfly', '🦋', 'Also the god of marriage, so butterflies decorate Bengali wedding cards.'],
        ['কান', 'kan', 'ear', '👂'],
        ['নাক', 'nak', 'nose', '👃'],
        ['খেলা', 'khæla', 'to play / game', '🎾']
      ],
      sentences: [
        ['কুকুরটা ঘেউ ঘেউ করছে', 'kukurṭa gheu gheu korchhe', 'The dog is barking', 'the_dog woof woof is_doing'],
        ['ওটা একটা কাঠবেড়ালি', 'oṭa ækṭa kaṭhbeṛali', 'That is a squirrel', 'that one squirrel'],
        ['মোমো বল খেলছে', 'Momo bôl khelchhe', 'Momo is playing ball', 'Momo ball is_playing'],
        ['পেনি হাঁস ভালোবাসে', 'Peni hãsh bhalobashe', 'Penny loves the duck', 'Penny duck loves']
      ]
    },
    3: {
      words: [
        ['দুষ্টু', 'dushṭu', 'naughty', '😈', 'Said with love, to children, dogs and occasionally husbands.'],
        ['শান্ত', 'shanto', 'calm', '🧘'],
        ['সাহসী', 'shahoshi', 'brave', '🦸'],
        ['ভয় পাওয়া', 'bhôy paoa', 'to be afraid', '😱'],
        ['দৌড়োনো', 'douṛono', 'to run', '🏃'],
        ['সাঁতার কাটা', 'shãtar kaṭa', 'to swim', '🏊‍♀️', 'Literally "to cut swimming", the way English cuts a rug.'],
        ['কামড়ানো', 'kamṛano', 'to bite', '🦷'],
        ['আদর করা', 'ador kôra', 'to pet / cuddle', '🤗'],
        ['পোষা', 'posha', 'pet, tame', '🏡'],
        ['পাহারা দেওয়া', 'pahara deoa', 'to guard', '🛡️']
      ],
      sentences: [
        ['মোমো জলকে ভয় পায়', 'Momo jôlke bhôy pay', 'Momo is afraid of the water', 'Momo water fear gets'],
        ['পেনি সাঁতার কাটতে ভালোবাসে', 'Peni shãtar kaṭte bhalobashe', 'Penny loves to swim', 'Penny swimming to_cut loves'],
        ['হ্যাংক খুব দুষ্টু', 'Hank khub dushṭu', 'Hank is very naughty', 'Hank very naughty'],
        ['ও কামড়ায় না', 'o kamṛay na', "He/she doesn't bite", 'he/she bites not']
      ]
    },
    talk: {
      title: 'A visitor meets the dogs',
      lines: [
        ['Visitor', 'কুকুরটা কি কামড়ায়?', 'kukurṭa ki kamṛay?', 'Does the dog bite?'],
        ['You', 'না না, ও খুব শান্ত।', 'na na, o khub shanto.', 'No no, she is very calm.'],
        ['Visitor', 'ওর নাম কী?', 'or nam ki?', 'What is her name?'],
        ['You', 'ওর নাম পেনি। ও খেলনা পাহারা দিচ্ছে।', 'or nam Peni. o khælna pahara dichchhe.', 'Her name is Penny. She is guarding the toys.'],
        ['Visitor', 'আমি কি আদর করতে পারি?', 'ami ki ador korte pari?', 'May I pet her?'],
        ['You', 'হ্যাঁ, কিন্তু হাঁসটা নিয়ো না!', 'hyã, kintu hãshṭa niyo na!', "Yes, but don't take the duck!"]
      ],
      quiz: [
        ['What is Penny doing?', 'Guarding the toys', 'Sleeping', 'Swimming'],
        ['What does the visitor ask to do?', 'Pet her', 'Feed her', 'Walk her'],
        ['What must the visitor not touch?', 'The duck', 'The ball', 'The couch']
      ]
    }
  },
  outdoors: {
    2: {
      words: [
        ['আকাশ', 'akash', 'sky', '🌌'],
        ['সূর্য', 'shurjo', 'sun', '☀️'],
        ['চাঁদ', 'chãd', 'moon', '🌕'],
        ['তারা', 'tara', 'star', '⭐', 'Also a formal "they".'],
        ['মেঘ', 'megh', 'cloud', '☁️'],
        ['হাওয়া', 'haoa', 'wind / breeze', '🌬️'],
        ['রাস্তা', 'rasta', 'road', '🛣️'],
        ['পাতা', 'pata', 'leaf / page', '🍃'],
        ['ঘাস', 'ghash', 'grass', '🌱'],
        ['ছাতা', 'chhata', 'umbrella', '☂️']
      ],
      sentences: [
        ['আকাশে অনেক তারা', 'akashe ônek tara', 'There are many stars in the sky', 'in_sky many star'],
        ['ছাতাটা নাও', 'chhataṭa nao', 'Take the umbrella', 'the_umbrella take'],
        ['আজ খুব হাওয়া', 'aj khub haoa', 'It is very windy today', 'today very wind'],
        ['চাঁদটা কী সুন্দর!', 'chãdṭa ki shundor!', 'How beautiful the moon is!', 'the_moon how beautiful']
      ]
    },
    3: {
      words: [
        ['গ্রীষ্ম', 'grishsho', 'summer', '🏖️', 'Written with ম at the end, said "grish-sho".'],
        ['বর্ষা', 'bôrsha', 'monsoon', '🌧️'],
        ['শরৎ', 'shôrot', 'early autumn (Durga Puja season)', '🍂'],
        ['বসন্ত', 'bôshonto', 'spring', '🌸'],
        ['ঠান্ডা', 'ṭhanḍa', 'cold', '🥶'],
        ['ভিজে', 'bhije', 'wet', '💦'],
        ['বাইরে', 'baire', 'outside', '🏕️'],
        ['বাগান', 'bagan', 'garden', '🌻'],
        ['ডান দিকে', 'ḍan dike', 'to the right', '➡️'],
        ['বাঁ দিকে', 'bã dike', 'to the left', '⬅️']
      ],
      sentences: [
        ['বাইরে খুব ঠান্ডা', 'baire khub ṭhanḍa', 'It is very cold outside', 'outside very cold'],
        ['হ্যাংক ভিজে গেছে', 'Hank bhije gæchhe', 'Hank has got wet', 'Hank wet has_gone'],
        ['এখান থেকে বাঁ দিকে যান', 'ekhan theke bã dike jan', 'Go left from here', 'here from left direction go'],
        ['বর্ষায় রোজ বৃষ্টি হয়', 'bôrshay roj brishṭi hôy', 'It rains every day in the monsoon', 'in_monsoon daily rain happens']
      ]
    },
    talk: {
      title: 'Should we go for a walk?',
      lines: [
        ['Arpan', 'চলো, একটু হাঁটতে যাই।', 'chôlo, ekṭu hãṭte jai.', "Let's go for a little walk."],
        ['You', 'বাইরে কি বৃষ্টি হচ্ছে?', 'baire ki brishṭi hochchhe?', 'Is it raining outside?'],
        ['Arpan', 'না, কিন্তু মেঘ করেছে।', 'na, kintu megh korechhe.', 'No, but it has clouded over.'],
        ['You', 'তাহলে ছাতা নাও।', 'tahole chhata nao.', 'Then take an umbrella.'],
        ['Arpan', 'হ্যাংক কোথায়?', 'Hank kothay?', 'Where is Hank?'],
        ['You', 'ও জঙ্গলে গেছে!', 'o jôngole gæchhe!', 'He has gone to the woods!']
      ],
      quiz: [
        ['What is the weather like?', 'Cloudy', 'Raining', 'Snowing'],
        ['What should he bring?', 'An umbrella', 'A ball', 'Water'],
        ['Where is Hank?', 'In the woods', 'In bed', 'In the garden']
      ]
    }
  },
  foodbridge: {
    2: {
      words: [
        ['তেতো', 'teto', 'bitter', '🥬', 'Bengali meals begin with something bitter, to wake up the tongue.'],
        ['গরম', 'gôrom', 'hot (temperature)', '♨️'],
        ['পেঁয়াজ', 'pẽyaj', 'onion', '🧅'],
        ['রসুন', 'roshun', 'garlic', '🧄'],
        ['আদা', 'ada', 'ginger', '🫚'],
        ['লঙ্কা', 'lôngka', 'chili pepper', '🌶️'],
        ['বেগুন', 'begun', 'eggplant', '🍆'],
        ['কপি', 'kopi', 'cabbage / cauliflower', '🥬', 'ফুলকপি phulkopi is cauliflower, বাঁধাকপি bãdhakopi is cabbage.'],
        ['তেল', 'tel', 'oil', '🫗'],
        ['লেবু', 'lebu', 'lemon / lime', '🍋']
      ],
      sentences: [
        ['এটা কি খুব ঝাল?', 'eṭa ki khub jhal?', 'Is this very spicy?', 'this QUESTION very spicy'],
        ['এতে কি মাংস আছে?', 'ete ki mangsho achhe?', 'Is there meat in this?', 'in_this QUESTION meat is'],
        ['লঙ্কা দিও না', 'lôngka dio na', "Don't add chili", 'chili give not'],
        ['একটু লেবু দাও', 'ekṭu lebu dao', 'Give me a little lemon', 'a_little lemon give']
      ]
    },
    3: {
      words: [
        ['লুচি', 'luchi', 'puffed fried bread', '🫓'],
        ['আলুর দম', 'alur dôm', 'spiced potato curry', '🥔'],
        ['কষা মাংস', 'kôsha mangsho', 'slow-cooked mutton', '🍖'],
        ['মাছের ঝোল', 'machher jhol', 'fish curry', '🐟'],
        ['বেগুন ভাজা', 'begun bhaja', 'fried eggplant', '🍆'],
        ['চাটনি', 'chaṭni', 'sweet chutney', '🍅', 'Served after the meal and before dessert, as a bridge.'],
        ['রসগোল্লা', 'rôshogolla', 'spongy syrup sweet', '⚪'],
        ['সন্দেশ', 'shôndesh', 'milk-solid sweet', '🍮', 'Also means "news": good news arrives with sweets.'],
        ['বিরিয়ানি', 'biriyani', 'biryani', '🍛', 'The Kolkata version has a potato in it. This is not up for discussion.'],
        ['ফুচকা', 'phuchka', 'crisp shells with tangy water', '🫧']
      ],
      sentences: [
        ['লুচি আর আলুর দম দিন', 'luchi ar alur dôm din', 'Please give us luchi and alur dom', "luchi and potato's dom give"],
        ['বিরিয়ানিতে আলু আছে', 'biriyanite alu achhe', 'There is potato in the biryani', 'in_biryani potato is'],
        ['আমরা কাল ফুচকা খাব', 'amra kal phuchka khabo', 'We will eat phuchka tomorrow', 'we tomorrow phuchka will_eat'],
        ['বিলটা দিন', 'bilṭa din', 'The bill, please', 'the_bill give']
      ]
    },
    talk: {
      title: 'At the restaurant',
      lines: [
        ['Waiter', 'কী খাবেন?', 'ki khaben?', 'What will you have?'],
        ['You', 'লুচি আর আলুর দম দিন।', 'luchi ar alur dôm din.', 'Luchi and alur dom, please.'],
        ['Waiter', 'ঝাল দেব?', 'jhal debo?', 'Shall I make it spicy?'],
        ['You', 'না, একদম কম।', 'na, ækdôm kôm.', 'No, very little.'],
        ['Waiter', 'আর মিষ্টি?', 'ar mishṭi?', 'And something sweet?'],
        ['You', 'হ্যাঁ, দুটো রসগোল্লা!', 'hyã, duṭo rôshogolla!', 'Yes, two rosogollas!']
      ],
      quiz: [
        ['How spicy should it be?', 'Very mild', 'Medium', 'As hot as possible'],
        ['How many sweets did you order?', 'Two', 'One', 'Four'],
        ['Which bread did you order?', 'Luchi', 'Ruti', 'Naan']
      ]
    }
  }
};
// Pictures for the level 1 words, so every word can be learned from a picture and a sound.
window.DATA_PICTURES = {
  greetings: '🙏 💬 😊 👍 ✅ ❌ 💐 👌 🆗 👋',
  pronouns: '🙋‍♀️ 🫵 🎩 👯 🧍 👫 🎒 🫴 🏷️ ❓',
  family: '👩 👨 👦 👱‍♀️ 🧒 👧 👴 👵 🧔 👦 👨‍👩‍👧‍👦',
  food: '🍚 🐟 🍽️ 🍵 🍬 💧 🌶️ 😋 👩‍🍳 ➕',
  love: '💕 🌹 ✨ 🏠 💭 💒 🌺 🥹 🤗 💤',
  verbs: '🚶 🏃 🔨 👀 🫴 💪 🗣️ 🧠 🏡 🌱',
  numbers: '1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 🔟 🎲 💯 📅 ↔️ ⏱️ ⏳ 🌅 🕐 📆',
  animals: '🐕 🐈 🐦 🐄 🐘 🐅 🐕‍🦺 🐾 🪑 🫳 ✋ 🎾 🦮 🏅',
  outdoors: '☀️ 🌧️ ⛈️ ❄️ 🥵 🧊 🏞️ 🌊 ⛰️ 🌲 🌳 🌼 🚶‍♀️ 🧭 🗓️',
  foodbridge: '🌶️ 🍯 🍋 🧂 🍚 🫓 🍖 🦐 🐟 🥣 🧀 🥔 🍅 🍵 👩‍🍳'
};
