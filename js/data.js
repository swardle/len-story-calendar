/* ==========================================================================
   Calendar Data, Translations, Story Days & Audio Cues
   ========================================================================== */

window.CalendarData = (function () {
  const YEAR = 2026;
  const LANG_STORAGE_KEY = 'len-calendar-lang';

  const MONTHS = [
    { id: '2026-12', year: 2026, month: 11, daysInMonth: 31, theme: 'december' },
    { id: '2027-01', year: 2027, month: 0, daysInMonth: 31, theme: 'january' },
  ];

  const DEFAULT_MONTH_ID = '2026-12';

  function step(scene, place, en, ja, moment) {
    const entry = { scene, place, text: { en, ja } };
    if (moment) entry.moment = moment;
    return entry;
  }

  const DEFAULT_DAY = {
    audio: 'home',
    icons: [],
    sleep: 'home',
    steps: [
      step(
        'wake',
        'home',
        "Good morning, Len! It's a home day.",
        'おはよう、レンくん！おうちの ひだよ。'
      ),
      step(
        'play',
        'home',
        'We play at home with Mommy and Daddy.',
        'ママと パパと、おうちで あそぼう。'
      ),
      step(
        'sleep',
        'home',
        'At night, Len sleeps in his own bed. Good night!',
        'よるは、じぶんの ベッドで ねんね。おやすみ！'
      ),
    ],
  };

  const SPECIAL_DAYS = {
    16: {
      audio: 'dec-16',
      icons: ['backpack'],
      sleep: 'home',
      steps: [
        step('wake', 'home', 'Good morning, Len!', 'おはよう、レンくん！'),
        step(
          'school',
          'home',
          'Today is a normal school day, where you will get to play with your friends at school.',
          'きょうは ふつうの ほいくえんの ひだよ。ほいくえんで おともだちと あそべるよ！'
        ),
        step(
          'sleep',
          'home',
          'At night, Len sleeps at home. Good night!',
          'よるは、おうちで ねんね。おやすみ！'
        ),
      ],
    },
    17: {
      audio: 'dec-17',
      icons: ['backpack'],
      sleep: 'home',
      steps: [
        step('wake', 'home', 'Good morning, Len!', 'おはよう、レンくん！'),
        step(
          'school',
          'home',
          "It's Len's last day of school before the holidays! Bye-bye, friends!",
          'おやすみの まえの、さいごの ほいくえんだよ。おともだち、バイバイ！'
        ),
        step(
          'sleep',
          'home',
          'At night, Len sleeps at home. Good night!',
          'よるは、おうちで ねんね。おやすみ！'
        ),
      ],
    },
    21: {
      audio: 'dec-21',
      icons: ['plane'],
      sleep: 'hotel',
      steps: [
        step(
          'wake',
          'home',
          "Good morning, Len! It's a big trip day!",
          'おはよう、レンくん！おでかけの ひだよ！'
        ),
        step(
          'planeGo',
          'hotel',
          'Len flies on a big airplane to Vancouver! Whoosh!',
          'レンくんは、おおきな ひこうきで バンクーバーへ！びゅーん！'
        ),
        step(
          'sleep',
          'hotel',
          'At night, we sleep in a hotel. Good night!',
          'よるは、ホテルで ねんね。おやすみ！'
        ),
      ],
    },
    22: {
      audio: 'dec-22',
      icons: ['grandparents'],
      sleep: 'grandparents',
      steps: [
        step(
          'wake',
          'hotel',
          'Good morning, Len! We wake up in the hotel.',
          'おはよう、レンくん！ホテルで おきたよ。'
        ),
        step(
          'visitGrandparents',
          'grandparents',
          "We go to Grandma and Grandpa's house! Big hugs!",
          'おじいちゃんと おばあちゃんの おうちに いくよ！ぎゅー！'
        ),
        step(
          'sleep',
          'grandparents',
          "At night, we sleep at Grandma and Grandpa's house. Good night!",
          'よるは、おじいちゃんと おばあちゃんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    23: {
      audio: 'dec-23',
      icons: ['dinner'],
      sleep: 'grandparents',
      steps: [
        step(
          'wake',
          'grandparents',
          "Good morning, Len! We are at Grandma and Grandpa's house.",
          'おはよう、レンくん！おじいちゃんと おばあちゃんの おうちだよ。'
        ),
        step(
          'dinner',
          'grandparents',
          'We go to a restaurant for dinner. Yum yum!',
          'よるごはんは、レストランで たべるよ。もぐもぐ！'
        ),
        step(
          'sleep',
          'grandparents',
          "Then we sleep at Grandma and Grandpa's house. Good night!",
          'それから、おじいちゃんと おばあちゃんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    24: {
      audio: 'dec-24',
      icons: ['cookie'],
      sleep: 'lynne',
      steps: [
        step(
          'wake',
          'grandparents',
          "Good morning, Len! We go to Auntie Lynne's house.",
          'おはよう、レンくん！リンおばさんの おうちに いくよ。'
        ),
        step(
          'cookies',
          'lynne',
          'Len makes yummy cookies with Auntie Lynne!',
          'レンくんは、リンおばさんと おいしい クッキーを つくるよ！'
        ),
        step(
          'sleep',
          'lynne',
          "At night, we sleep at Auntie Lynne's house. Good night!",
          'よるは、リンおばさんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    25: {
      audio: 'dec-25',
      icons: ['tree'],
      sleep: 'lynne',
      special: true,
      steps: [
        step('wake', 'lynne', 'Merry Christmas, Len!', 'メリークリスマス、レンくん！'),
        step(
          'christmas',
          'lynne',
          "Lots of family are at Auntie Lynne's house. Let's open presents!",
          'リンおばさんの おうちに、かぞくが いっぱい！プレゼントを あけよう！'
        ),
        step(
          'sleep',
          'lynne',
          "At night, we sleep at Auntie Lynne's house. Good night!",
          'よるは、リンおばさんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    26: {
      audio: 'dec-26',
      icons: ['pancakes', 'sparkle'],
      sleep: 'lynne',
      steps: [
        step(
          'breakfast',
          'lynne',
          'Good morning, Len! We eat breakfast with Nana.',
          'おはよう、レンくん！ナナと あさごはんを たべるよ。'
        ),
        step(
          'lights',
          'lynne',
          'At night, we see sparkly Christmas lights! Wow!',
          'よるは、きらきらの クリスマスライトを みるよ！わあ！'
        ),
        step(
          'sleep',
          'lynne',
          "Then we sleep at Auntie Lynne's house. Good night!",
          'それから、リンおばさんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    27: {
      audio: 'dec-27',
      icons: ['balloon'],
      sleep: 'lynne',
      steps: [
        step(
          'wake',
          'lynne',
          "Good morning, Len! We are at Auntie Lynne's house.",
          'おはよう、レンくん！リンおばさんの おうちだよ。'
        ),
        step(
          'party',
          'lynne',
          "We have a party with Mommy and Daddy's friends! Yay!",
          'ママと パパの おともだちと、パーティーだよ！やったー！'
        ),
        step(
          'sleep',
          'lynne',
          "At night, we sleep at Auntie Lynne's house. Good night!",
          'よるは、リンおばさんの おうちで ねんね。おやすみ！'
        ),
      ],
    },
    28: {
      audio: 'dec-28',
      icons: ['train'],
      sleep: 'hotel',
      steps: [
        step('wake', 'lynne', 'Good morning, Len!', 'おはよう、レンくん！'),
        step(
          'train',
          'hotel',
          'Choo-choo! Len rides the train to downtown!',
          'しゅっぽっぽ！レンくんは、でんしゃで まちへ いくよ！'
        ),
        step(
          'sleep',
          'hotel',
          'At night, we sleep in a hotel. Good night!',
          'よるは、ホテルで ねんね。おやすみ！'
        ),
      ],
    },
    29: {
      audio: 'dec-29',
      icons: ['dice'],
      sleep: 'hotel',
      steps: [
        step(
          'wake',
          'hotel',
          'Good morning, Len! We wake up in the hotel.',
          'おはよう、レンくん！ホテルで おきたよ。'
        ),
        step(
          'games',
          'hotel',
          "We go to a friend's house. We play games and eat yummy food!",
          'おともだちの おうちに いくよ。ゲームを して、おいしい ごはんを たべるよ！'
        ),
        step(
          'sleep',
          'hotel',
          'At night, we sleep in a hotel. Good night!',
          'よるは、ホテルで ねんね。おやすみ！'
        ),
      ],
    },
    30: {
      audio: 'dec-30',
      icons: ['planeHome'],
      sleep: 'home',
      steps: [
        step(
          'wake',
          'hotel',
          "Good morning, Len! It's time to go home.",
          'おはよう、レンくん！おうちに かえる ひだよ。'
        ),
        step(
          'planeHome',
          'home',
          'Len flies on the airplane back home! Bye-bye, Vancouver!',
          'レンくんは、ひこうきで おうちに かえるよ！バイバイ、バンクーバー！'
        ),
        step(
          'sleep',
          'home',
          'At night, we sleep in our own beds. Good night!',
          'よるは、じぶんの ベッドで ねんね。おやすみ！'
        ),
      ],
    },
  };

  const JAN_DAYCARE_DAY = {
    audio: 'jan-daycare',
    icons: ['backpack'],
    sleep: 'home',
    steps: [
      step('wake', 'home', "Good morning, Len! It's a daycare day!", 'おはよう、レンくん！ほいくえんの ひだよ！', 'morning'),
      step(
        'school',
        'home',
        'Len goes to regular daycare and plays with his friends!',
        'いつもの ほいくえんに いって、おともだちと いっぱい あそぶよ！',
        'daytime'
      ),
      step(
        'sleep',
        'home',
        'At night, Len sleeps in his own bed. Good night!',
        'よるは、じぶんの ベッドで ねんね。おやすみ！',
        'night'
      ),
    ],
  };

  const JAN_MONDAY_DAY = {
    audio: 'jan-mon',
    icons: ['backpack', 'phone'],
    sleep: 'home',
    steps: [
      step('wake', 'home', "Good morning, Len! It's a daycare day!", 'おはよう、レンくん！ほいくえんの ひだよ！', 'morning'),
      step(
        'school',
        'home',
        'Len goes to regular daycare and plays with his friends!',
        'いつもの ほいくえんに いって、おともだちと いっぱい あそぶよ！',
        'daytime'
      ),
      step(
        'phoneCall',
        'home',
        'Tonight, Len has a phone call with his Canadian Grandma and Grandad! Hello!',
        'よるは、カナダの おばあちゃんと おじいちゃんと でんわするよ！もしもし！',
        'evening'
      ),
      step(
        'sleep',
        'home',
        'Then Len sleeps in his own bed. Good night!',
        'それから、じぶんの ベッドで ねんね。おやすみ！',
        'night'
      ),
    ],
  };

  const JAN_SATURDAY_DAY = {
    audio: 'jan-sat',
    icons: ['jpSchool', 'abc'],
    sleep: 'home',
    steps: [
      step('wake', 'home', "Good morning, Len! It's Saturday!", 'おはよう、レンくん！きょうは どようびだよ！', 'morning'),
      step(
        'jpSchool',
        'home',
        'Len goes to Japanese school to learn and play with friends!',
        'レンくんは にほんごがっこうに いって、おともだちと べんきょうしたり あそんだり するよ！',
        'daytime'
      ),
      step(
        'englishClass',
        'home',
        'Mommy also teaches English to Riona and Ikki! A, B, C!',
        'ママは リオナと イッキに えいごを おしえるよ！エー、ビー、シー！',
        'afternoon'
      ),
      step(
        'sleep',
        'home',
        'At night, Len sleeps in his own bed. Good night!',
        'よるは、じぶんの ベッドで ねんね。おやすみ！',
        'night'
      ),
    ],
  };

  const JAN_SPECIAL_DAYS = {
    1: {
      audio: 'jan-01',
      icons: ['kagamimochi', 'sparkle'],
      sleep: 'home',
      special: true,
      steps: [
        step(
          'wake',
          'home',
          'Happy New Year, Len! Welcome to January!',
          'あけまして おめでとう、レンくん！1がつが はじまったよ！',
          'morning'
        ),
        step(
          'play',
          'home',
          "We celebrate New Year's Day and play at home with Mommy and Daddy!",
          'おしょうがつだよ！ママと パパと、おうちで たのしく あそぼう！',
          'daytime'
        ),
        step(
          'sleep',
          'home',
          'At night, Len sleeps in his own bed. Good night!',
          'よるは、じぶんの ベッドで ねんね。おやすみ！',
          'night'
        ),
      ],
    },
    2: {
      audio: 'jan-02',
      icons: ['kadomatsu', 'balloon'],
      sleep: 'home',
      special: true,
      party: true,
      steps: [
        step(
          'wake',
          'home',
          "Good morning, Len! Today is a special New Year's party day!",
          'おはよう、レンくん！きょうは とくべつな おしょうがつ パーティーの ひだよ！',
          'morning'
        ),
        step(
          'oshogatsu',
          'home',
          "We have an Oshogatsu New Year's party at Oto-chan's house! Yay!",
          'オトちゃんの おうちで、おしょうがつ パーティーを するよ！やったー！',
          'daytime'
        ),
        step(
          'sleep',
          'home',
          'At night, Len sleeps in his own bed. Good night!',
          'よるは、じぶんの ベッドで ねんね。おやすみ！',
          'night'
        ),
      ],
    },
    4: {
      audio: 'jan-04',
      icons: ['backpack', 'phone'],
      sleep: 'home',
      steps: [
        step(
          'wake',
          'home',
          'Good morning, Len! Today you go back to daycare!',
          'おはよう、レンくん！きょうから また ほいくえんが はじまるよ！',
          'morning'
        ),
        step(
          'school',
          'home',
          'Len goes back to regular daycare to play with all his friends!',
          'いつもの ほいくえんに もどって、おともだちと いっぱい あそぶよ！',
          'daytime'
        ),
        step(
          'phoneCall',
          'home',
          'Tonight, Len has a phone call with his Canadian Grandma and Grandad! Hello!',
          'よるは、カナダの おばあちゃんと おじいちゃんと でんわするよ！もしもし！',
          'evening'
        ),
        step(
          'sleep',
          'home',
          'Then Len sleeps in his own bed. Good night!',
          'それから、じぶんの ベッドで ねんね。おやすみ！',
          'night'
        ),
      ],
    },
  };

  const I18N = {
    en: {
      langName: 'English',
      month: 'December',
      months: {
        '2026-12': 'December',
        '2027-01': 'January',
      },
      weekdays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      sleeps: (n) => (n === 1 ? '1 more sleep!' : `${n} more sleeps!`),
      merryChristmas: 'Merry Christmas!',
      happyNewYear: 'Happy New Year!',
      back: 'Calendar',
      replay: 'Again',
      tomorrow: 'Next day',
      soundHint: 'Tap to hear the story',
      openDay: (d, monthId = DEFAULT_MONTH_ID) => `${I18N.en.months[monthId] || 'December'} ${d}`,
      monthLabel: (monthId) => {
        const m = getMonth(monthId);
        return `${I18N.en.months[m.id]} ${m.year}`;
      },
      today: 'Today',
      done: 'Done',
      sleepAt: 'Sleep at',
      places: {
        home: 'Home',
        hotel: 'Hotel',
        grandparents: "Grandma & Grandpa's",
        lynne: "Auntie Lynne's",
      },
      moments: ['Morning', 'Daytime', 'Night'],
      momentLabels: {
        morning: 'Morning',
        daytime: 'Daytime',
        afternoon: 'Afternoon',
        evening: 'Evening',
        night: 'Night',
      },
    },
    ja: {
      langName: '日本語',
      month: '12月',
      months: {
        '2026-12': '12月',
        '2027-01': '1月',
      },
      weekdays: ['月', '火', '水', '木', '金', '土', '日'],
      sleeps: (n) => `${n}かい ねたら！`,
      merryChristmas: 'メリークリスマス！',
      happyNewYear: 'あけまして おめでとう！',
      back: 'カレンダー',
      replay: 'もういちど',
      tomorrow: 'つぎのひ',
      soundHint: 'タップして おはなしを きこう',
      openDay: (d, monthId = DEFAULT_MONTH_ID) => `${I18N.ja.months[monthId] || '12月'}${d}日`,
      monthLabel: (monthId) => {
        const m = getMonth(monthId);
        return `${m.year}年${I18N.ja.months[m.id]}`;
      },
      today: 'きょう',
      done: 'おわり',
      sleepAt: 'ねるところ',
      places: {
        home: 'おうち',
        hotel: 'ホテル',
        grandparents: 'おじいちゃん おばあちゃんの おうち',
        lynne: 'リンおばさんの おうち',
      },
      moments: ['あさ', 'ひる', 'よる'],
      momentLabels: {
        morning: 'あさ',
        daytime: 'ひる',
        afternoon: 'ごご',
        evening: 'よる',
        night: 'ねんね',
      },
    },
  };

  const AUDIO_CUES = {
    'en/dec-16': { cues: [1.7, 6.94], duration: 10.91 },
    'en/dec-17': { cues: [2.06, 8.61], duration: 14 },
    'en/dec-21': { cues: [5.55, 10.72], duration: 16.84 },
    'en/dec-22': { cues: [5.12, 10.39], duration: 15.88 },
    'en/dec-23': { cues: [6.49, 11.03], duration: 16.8 },
    'en/dec-24': { cues: [4.56, 8.63], duration: 13.68 },
    'en/dec-25': { cues: [2.24, 9.64], duration: 15.44 },
    'en/dec-26': { cues: [5.19, 11.16], duration: 16.36 },
    'en/dec-27': { cues: [5.78, 10.07], duration: 16.24 },
    'en/dec-28': { cues: [2.24, 8.14], duration: 13.28 },
    'en/dec-29': { cues: [4.72, 10.6], duration: 15.12 },
    'en/dec-30': { cues: [5.02, 11.3], duration: 16.28 },
    'en/home': { cues: [3.5, 7.21], duration: 12.12 },
    'en/jan-01': { cues: [4.26, 9.45], duration: 13.86 },
    'en/jan-02': { cues: [4.65, 10.78], duration: 15.19 },
    'en/jan-04': { cues: [3.84, 8.92, 15.17], duration: 18.8 },
    'en/jan-daycare': { cues: [3.34, 7.58], duration: 11.99 },
    'en/jan-mon': { cues: [3.34, 7.58, 13.83], duration: 17.47 },
    'en/jan-sat': { cues: [2.88, 7.26, 13.52], duration: 17.93 },
    'ja/dec-16': { cues: [2.23, 8.68], duration: 12.65 },
    'ja/dec-17': { cues: [1.6, 8.03], duration: 11.32 },
    'ja/dec-21': { cues: [4.4, 11.02], duration: 15.6 },
    'ja/dec-22': { cues: [4.03, 10.13], duration: 16.56 },
    'ja/dec-23': { cues: [5.99, 10.63], duration: 16.8 },
    'ja/dec-24': { cues: [4.79, 9.96], duration: 14.56 },
    'ja/dec-25': { cues: [2.74, 9.32], duration: 14.12 },
    'ja/dec-26': { cues: [4.79, 10.71], duration: 16.28 },
    'ja/dec-27': { cues: [3.99, 9.19], duration: 13.72 },
    'ja/dec-28': { cues: [2.24, 7.34], duration: 11.08 },
    'ja/dec-29': { cues: [4.0, 10.98], duration: 14.4 },
    'ja/dec-30': { cues: [4.62, 11.51], duration: 16.24 },
    'ja/home': { cues: [3.95, 7.28], duration: 11.36 },
    'ja/jan-01': { cues: [5.78, 11.45], duration: 15.94 },
    'ja/jan-02': { cues: [6.36, 12.22], duration: 16.72 },
    'ja/jan-04': { cues: [5.66, 10.78, 17.44], duration: 22.14 },
    'ja/jan-daycare': { cues: [4.58, 9.63], duration: 14.13 },
    'ja/jan-mon': { cues: [4.58, 9.63, 16.29], duration: 20.99 },
    'ja/jan-sat': { cues: [4.63, 10.81, 16.92], duration: 21.41 },
  };

  function getMonth(monthId = DEFAULT_MONTH_ID) {
    return MONTHS.find((m) => m.id === monthId) || MONTHS[0];
  }

  function getDefaultMonthId(today) {
    if (!today) return DEFAULT_MONTH_ID;
    const match = MONTHS.find((m) => m.year === today.getFullYear() && m.month === today.getMonth());
    if (match) return match.id;
    const first = MONTHS[0];
    const last = MONTHS[MONTHS.length - 1];
    if (today.getFullYear() > last.year || (today.getFullYear() === last.year && today.getMonth() > last.month)) {
      return last.id;
    }
    return first.id;
  }

  function getAdjacentMonthId(monthId, delta) {
    const idx = MONTHS.findIndex((m) => m.id === monthId);
    if (idx === -1) return null;
    const next = MONTHS[idx + delta];
    return next ? next.id : null;
  }

  function getAdjacentDay(monthId, day, delta) {
    const m = getMonth(monthId);
    const nextDay = day + delta;
    if (nextDay >= 1 && nextDay <= m.daysInMonth) {
      return { monthId: m.id, day: nextDay };
    }
    const adjMonthId = getAdjacentMonthId(m.id, delta > 0 ? 1 : -1);
    if (!adjMonthId) return null;
    const adjMonth = getMonth(adjMonthId);
    return { monthId: adjMonth.id, day: delta > 0 ? 1 : adjMonth.daysInMonth };
  }

  function getDayPlan(day, monthId = DEFAULT_MONTH_ID) {
    if (monthId === '2027-01') {
      if (JAN_SPECIAL_DAYS[day]) return JAN_SPECIAL_DAYS[day];
      const weekday = getWeekdayIndex(day, monthId); // 0=Mon..6=Sun
      if (day >= 4) {
        if (weekday === 0) return JAN_MONDAY_DAY;
        if (weekday >= 1 && weekday <= 4) return JAN_DAYCARE_DAY;
        if (weekday === 5) return JAN_SATURDAY_DAY;
      }
      return DEFAULT_DAY;
    }
    return SPECIAL_DAYS[day] || DEFAULT_DAY;
  }

  function getPlaceName(lang, place) {
    return I18N[lang].places[place];
  }

  function getCalendarWeeks(monthId = DEFAULT_MONTH_ID) {
    const m = getMonth(monthId);
    const firstWeekday = (new Date(m.year, m.month, 1).getDay() + 6) % 7; // Mon=0..Sun=6
    const cells = Array.from({ length: firstWeekday }, () => null);
    for (let d = 1; d <= m.daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }

  function getWeekdayIndex(day, monthId = DEFAULT_MONTH_ID) {
    const m = getMonth(monthId);
    return (new Date(m.year, m.month, day).getDay() + 6) % 7;
  }

  function utcDayNumber(date) {
    return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  }

  function getDayStatus(day, today, monthId = DEFAULT_MONTH_ID) {
    if (!today) return null;
    const m = getMonth(monthId);
    const diff = utcDayNumber(new Date(m.year, m.month, day)) - utcDayNumber(today);
    if (diff < 0) return 'past';
    if (diff === 0) return 'today';
    return 'future';
  }

  function getSleepsUntilChristmas(today) {
    if (!today) return null;
    return utcDayNumber(new Date(YEAR, 11, 25)) - utcDayNumber(today);
  }

  return {
    YEAR,
    MONTHS,
    DEFAULT_MONTH_ID,
    LANG_STORAGE_KEY,
    I18N,
    AUDIO_CUES,
    getMonth,
    getDefaultMonthId,
    getAdjacentMonthId,
    getAdjacentDay,
    getDayPlan,
    getPlaceName,
    getCalendarWeeks,
    getWeekdayIndex,
    getDayStatus,
    getSleepsUntilChristmas,
  };
})();
