/* Pup personalities: lines and scenes for Momo (athlete, ball), Penny (toy guardian, slow mornings,
 * naps) and Hank (devoted to his mom, keeper of the schedule, woods enthusiast).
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
      ['packChase', 'Interval training with Penny. Penny did not agree to interval training.']
    ],
    lines: [
      'বল (bôl) means "ball", "strength" and also "speak!". Momo hears it and brings the ball. She is not wrong.',
      'Momo\'s Bengali is limited to খেলা (khæla, play), বল (bôl, ball) and আবার (abar, again). She uses all three constantly.',
      'Momo has never walked anywhere. She arrives at a gallop or not at all.',
      'Sports commentary note: Momo can catch a ball, turn mid-air and land facing the person who threw it, already asking for আবার (abar, again).',
      'Momo considers every lesson a warm-up. For what, nobody knows. She is ready either way.'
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
      ['pennyStretch', 'The first stretch of the day. There will be eleven more before she stands up properly.']
    ],
    lines: [
      'Penny\'s favorite Bengali word is আমার (amar, mine). She uses it about toys, the couch, and once about Hank.',
      'Penny is guarding every toy in the house. She is not playing with them. Playing was never the point.',
      'Penny has been asked to share the rope toy. Penny has taken the request under advisement. Indefinitely.',
      'Penny\'s Bengali study method: read one word, then ঘুম (ghum, sleep) on it. Linguists call this "consolidation".',
      'In Bengal there is a word for the lazy afternoon after lunch: ভাতঘুম (bhatghum, "rice-sleep"). Penny would like to know why it only happens once a day.'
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
      ['hankPounce', 'Hank, between appointments, pounces on Penny. Penny has filed this under "tolerated".']
    ],
    lines: [
      'Hank loves {mom} more than anything, including breakfast. To Arpan she is শাশুড়ি (shashuṛi, mother-in-law). To Hank she is simply মা (ma).',
      'Hank runs his day to the minute. Bengali has the perfect phrase for him: ঠিক সময়ে (ṭhik shômoye, right on time).',
      'Hank has gone into the woods again. He will come back covered in কাদা (kada, mud) and very proud of it.',
      'Hank\'s view of দেরি (deri, lateness): unacceptable in others, understandable if he was in the woods.',
      'Bengalis say "আসছি" (aschhi, literally "I\'m coming") when they leave. Hank says it too, then comes back from the woods four hours later, muddy.'
    ],
    // {time} = the time now, {usual} = the user's usual study time, {mins} = minutes past it
    onTime: 'It is {time}, your usual Bengali time. Hank confirms you are ঠিক সময়ে (ṭhik shômoye, right on time). He is very pleased and has rung nothing.',
    late: 'Hank has logged your usual study time as {usual}. It is now {time}, {mins} minutes after it. He is not upset. He has made a note. In pen.',
    woods: [
      'You were away {days} days. Hank spent them in the woods and has returned covered in কাদা (kada, mud). He is thrilled to see you. Please do not let him on the couch.',
      'Welcome back! It has been {days} days. Hank went to the জঙ্গল (jôngol) to look for you and came back very muddy. He did not find you there, but he had a wonderful time.'
    ],
    mom: 'Hank would like everyone to know that {mom} is, to Arpan, শাশুড়ি (shashuṛi). To Hank she is মা (ma), the best person in any family tree. When is she visiting? Hank has a slot free.'
  }
};
