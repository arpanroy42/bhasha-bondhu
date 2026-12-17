/* Pup personalities: lines and scenes for Momo (athlete, ball, trust falls, sunbathing, scared of
 * deep water, slightly clumsy, slightly stinky), Penny (wise, sweet, head-boops, swimmer, toy-hoarding
 * dragon, Momo's big sister), Hank (devoted to his mom, schedule, woods, tricks, talks back, stick
 * relay from the shore) and the Pack (the three of them defending the house).
 * Lines may contain Bengali; app.js wraps it in the Bengali font. Keep every joke kind.
 * {mom} becomes the name Maggie gave her own mother in the Family tree (stored only on her device),
 * or "Mom". Real family names never go in this public file. */
window.DATA_PUPS = {
  momo: {
    name: 'Momo', bn: 'মোমো', role: 'Head of Athletics',
    poses: ['momoHappy', 'momoBall'],
    scenes: [
      ['momoAgility', 'Momo clears both hurdles without dropping the ball. The judges award a 10.0. The judges are Penny (asleep) and Hank (checking the time).'],
      ['momoChaseBall', 'Momo, in pursuit of the ball. The ball has never once escaped. The ball keeps trying.'],
      ['momoTailChase', 'Momo trains on the hardest opponent available: her own tail. Current record: 0 wins, 0 losses, 1,000 draws.'],
      ['packChase', 'Interval training with Penny. Penny did not agree to interval training.'],
      ['momoTrustFall', 'Momo trust-falls backwards. No warning, no countdown. Someone always catches her. ধপাস (dhôpash) is the Bengali sound of the times nobody did.'],
      ['momoSunbathe', 'রোদ পোহানো (rod pohano): to bask in the sun. Momo practices this verb daily, belly up, sunglasses on.'],
      ['momoWaterFear', 'Momo loves জল (jôl, water). Up to the ankles. Past that, it is সাঁতার (shãtar, swimming), and that is Penny\'s department.'],
      ['momoTumble', 'Momo is a world-class athlete. Momo also tripped over a rock that has been in the same place for three years. She meant that.'],
      ['momoStinky', 'গন্ধ (gôndhô) is "smell". দুর্গন্ধ (durgôndhô) is "bad smell". Momo would like to point out that nobody can prove anything.']
    ],
    lines: [
      'বল (bôl) means "ball", "strength" and also "speak!". Momo hears it and brings the ball. She is not wrong.',
      'Momo\'s Bengali is limited to খেলা (khæla, play), বল (bôl, ball) and আবার (abar, again). She uses all three constantly.',
      'Momo has never walked anywhere. She arrives at a gallop or not at all.',
      'Sports commentary note: Momo can catch a ball, turn mid-air and land facing the person who threw it, already asking for আবার (abar, again).',
      'Momo considers every lesson a warm-up. For what, nobody knows. She is ready either way.',
      'Momo does not announce her trust falls. She simply begins falling backwards and believes in you. So far you have not let her down.',
      'When the water gets deep, Momo looks for Penny. Penny is her দিদি (didi, big sister), and a দিদি always knows what to do.',
      'Momo has two speeds: full gallop and belly-up in a sunbeam. There is nothing in between, and she sees no need for it.',
      'Momo is very elegant from the front.',
      'Momo can clear a hurdle at full speed and still fall off the couch while sitting still. Athletes are complicated.'
    ],
    // Occasional comfort after a wrong answer in practice
    oops: [
      'Momo trips over things too. She gets up and calls it practice. So can you.',
      'Wrong answer. Momo has done a trust fall onto the nearest person to show solidarity. ধপাস (dhôpash)!',
      'Momo once ran straight past the ball she was chasing. You will catch this one next time.'
    ],
    // Practice streak commentary (number of correct answers in a row → line)
    run: {
      3: 'Three in a row! Momo has picked up her ball. She senses momentum.',
      5: 'Five straight! Momo is doing a victory lap. It is not a short lap.',
      8: 'EIGHT IN A ROW. Momo clears the hurdle, sticks the landing, and the crowd (Penny) almost wakes up.',
      12: 'Twelve! This is a record-level performance. Momo has dropped the ball out of pure respect.',
      20: 'Twenty in a row. Momo is lying flat on the floor, overwhelmed. This is the highest honor in athletics.'
    }
  },
  penny: {
    name: 'Penny', bn: 'পেনি', role: 'Chief Guardian of Toys',
    poses: ['pennyWise', 'pennyHappy', 'pennyNap'],
    scenes: [
      ['pennyGuard', 'Penny is guarding the toys. All of them. Including the ones she has never played with. Especially those. আমার! (amar, mine!)'],
      ['pennySlowMorning', 'Penny on সকাল (shôkal, morning): it should happen to other dogs. She will join the day at a time of her choosing.'],
      ['pennyNap', 'ঘুম (ghum, sleep). Penny is not lazy. She is conserving herself for an important future event, probably another nap.'],
      ['pennyStretch', 'The first stretch of the day. There will be eleven more before she stands up properly.'],
      ['pennyLegPush', 'Penny says I love you by pushing her head into your leg and wiggling. No words needed. She has a few anyway: ভালোবাসি (bhalobashi).'],
      ['pennyDragon', 'Penny is a sweet dog. Penny is also a small dragon guarding a hoard of toys. Both things are true. Do not reach for the duck.'],
      ['pennyGroomsMomo', 'Momo lies upside down and her দিদি (didi, big sister) Penny cleans her কান (kan, ears). Momo has never once said no to this.'],
      ['stickRelay', 'Penny swims out for the ডাল (ḍal, stick). At the shore, Hank relieves her of it and runs it to you. Hank did not get wet. Hank would like credit anyway.']
    ],
    lines: [
      'Penny\'s favorite Bengali word is আমার (amar, mine). She uses it about toys, the couch, and once about Hank.',
      'Penny is guarding every toy in the house. She is not playing with them. Playing was never the point.',
      'Penny has been asked to share the rope toy. Penny has taken the request under advisement. Indefinitely.',
      'Penny\'s Bengali study method: read one word, then ঘুম (ghum, sleep) on it. Linguists call this "consolidation".',
      'In Bengal there is a word for the lazy afternoon after lunch: ভাতঘুম (bhatghum, "rice-sleep"). Penny would like to know why it only happens once a day.',
      'Penny loves সাঁতার (shãtar, swimming). She swims out, gets the stick, and swims back with the look of someone who has done this in a past life.',
      'ডাল (ḍal) means "branch" and also "lentils". Penny fetches one. She would like to be given the other.',
      'Penny\'s wisdom: there is always time for one more nap, one more scratch, and one more word.',
      'Penny\'s wisdom: if you do not know a word, sit next to someone who does and lean on them. That is how she learned everything.',
      'Penny is very sweet. If you are sad she will press her head into you and wiggle until you are not.',
      'Penny is gentle with everyone except anyone who touches the hoard. For them she is a dragon with a very small amount of fire.',
      'Momo is scared of deep water, so Penny swims near her. That is what a দিদি (didi, big sister) does.'
    ],
    // Occasional encouragement after a correct answer in practice
    boop: [
      'Penny has pushed her head into your leg and is wiggling. This is the highest praise available.',
      'Penny says nothing. Penny leans on you. Penny is proud of you.',
      'Penny, quietly wise: "You knew that one. You know more than you think."'
    ],
    morning: [
      'Good morning. Penny is not available before her first nap. Please leave a message after the yawn.',
      'It is morning. Penny has opened one eye, assessed the situation, and closed it again. Five more minutes, she says. She said that an hour ago.',
      'সুপ্রভাত (suprôbhat, good morning)! Penny regards this as a formal word for a rumor.'
    ],
    guarding: 'Penny is guarding your {n}. They are hers now. You may look at them. আমার!'
  },
  hank: {
    name: 'Hank', bn: 'হ্যাংক', role: 'Keeper of the Schedule',
    poses: ['hankWise', 'hankBell', 'hankMuddy'],
    scenes: [
      ['hankSchedule', 'Hank reviews the schedule. Breakfast ✓. Walk ✓. Bengali ✓. {mom}? Pending. Hank will keep checking.'],
      ['hankWoods', 'Hank has gone to the জঙ্গল (jôngol), which English borrowed as "jungle". In Sanskrit jaṅgala meant "dry land". Hank has found no dry land.'],
      ['hankMom', 'Hank is waiting by the door for {mom}. She is not due for three days. He would like to be ready.'],
      ['hankPounce', 'Hank, between appointments, pounces on Penny. Penny has filed this under "tolerated".'],
      ['hankTricks', 'বস (bôs, sit) ✓. ঘোরো (ghoro, spin) ✓. High five ✓. Hank knows every command. He follows all of them. Usually.'],
      ['hankTalksBack', 'Hank has noticed his bowl is empty and has opened a formal debate. He will take the floor for as long as needed. ঘেউ ঘেউ (gheu gheu)!'],
      ['stickRelay', 'Hank does not swim. Hank waits at the shore, takes the ডাল (ḍal, stick) from Penny and brings it to you. দাও (dao, give it here), says Hank.']
    ],
    lines: [
      'Hank loves {mom} more than anything, including breakfast. To Arpan she is শাশুড়ি (shashuṛi, mother-in-law). To Hank she is simply মা (ma).',
      'Hank runs his day to the minute. Bengali has the perfect phrase for him: ঠিক সময়ে (ṭhik shômoye, right on time).',
      'Hank has gone into the woods again. He will come back covered in কাদা (kada, mud) and very proud of it.',
      'Hank\'s view of দেরি (deri, lateness): unacceptable in others, understandable if he was in the woods.',
      'Bengalis say "আসছি" (aschhi, literally "I\'m coming") when they leave. Hank says it too, then comes back from the woods four hours later, muddy.',
      'Hank is very obedient. Say বস (bôs) and he sits. Say এসো (eso, come) and he comes. Say "no more treats" and he has some notes.',
      'Hank does not like সাঁতার (shãtar, swimming). He prefers to wait at the shore and take the credit.',
      'Hank is the only dog in the house who talks back. He is also the only one who is always right. Ask him.',
      'Hank knows more tricks than the other two combined. He performs them in order. He would like the treat in order too.'
    ],
    // When tapped while words are due for review: Hank talks back
    talkBack: [
      'AROO? You have {n} waiting and you are tapping Hank? Hank will not be distracted. Hank is very distractible. Do your review.',
      'Hank says: কেন (kenô, why)? Why are {n} still waiting? He has asked twice. He will ask again in a louder voice.',
      'WOO-woo-WOO. That is Hank for "{n} are due and the schedule is not a suggestion". He would also accept a treat.'
    ],
    // When tapped otherwise
    tricks: [
      'You tapped Hank. He has sat (বস, bôs), spun (ঘোরো, ghoro) and offered a high five. He is waiting for the treat. He will tell you if it is late.',
      'Hank has performed a perfect trick. Hank notes that no treat was dispensed. Hank has questions. ঘেউ!',
      'Hank, asked to stay, stays. Hank, asked to stay without a treat, would like to discuss terms.'
    ],
    // {time} = the time now, {usual} = the user's usual study time, {mins} = minutes past it
    onTime: 'It is {time}, your usual Bengali time. Hank confirms you are ঠিক সময়ে (ṭhik shômoye, right on time). He is very pleased and has rung nothing.',
    late: 'Hank has logged your usual study time as {usual}. It is now {time}, {mins} minutes after it. He is not upset. He has made a note. In pen.',
    woods: [
      'You were away {days} days. Hank spent them in the woods and has returned covered in কাদা (kada, mud). He is thrilled to see you. Please do not let him on the couch.',
      'Welcome back! It has been {days} days. Hank went to the জঙ্গল (jôngol) to look for you and came back very muddy. He did not find you there, but he had a wonderful time.'
    ],
    mom: 'Hank would like everyone to know that {mom} is, to Arpan, শাশুড়ি (shashuṛi). To Hank she is মা (ma), the best person in any family tree. When is she visiting? Hank has a slot free.'
  },
  pack: {
    name: 'The Pack', bn: 'দল', role: 'Home Defense Force',
    poses: ['packFaces'],
    scenes: [
      ['houseDefense', 'The Home Defense Force has spotted an intruder: a leaf. Momo, Penny and Hank are defending the বাড়ি (baṛi, house) together. ঘেউ ঘেউ (gheu gheu)! The leaf has been warned.'],
      ['stickRelay', 'The stick relay: Penny swims, Hank runs, you receive one wet ডাল (ḍal, stick). Momo supervises from the dry part of the beach.'],
      ['neighborhoodWatch', 'Neighborhood watch. Nothing gets past these three, except the mail carrier, who has been barked at every day for years and keeps coming back.'],
      ['wrestleCloud', 'A full-pack wrestling match. Nobody knows the score. Somebody is upside down.'],
      ['pennyGroomsMomo', 'Big sister duties: Penny cleans Momo\'s কান (kan, ears) while Momo lies belly up. Hank checks the time.'],
      ['packChase', 'Momo chases Penny. Penny allows it. Hank keeps the lap times.']
    ],
    lines: [
      'The Home Defense Force has three members and one rule: everything that moves past the window gets ঘেউ ঘেউ (gheu gheu).',
      'Squirrel spotted. All three dogs reached the window in under a second. Penny was asleep before it happened and asleep again after.',
      'Bengali dogs say ঘেউ ঘেউ (gheu gheu). These three say it in English, Bengali, and something Hank made up.'
    ]
  }
};
