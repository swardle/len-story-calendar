/* ==========================================================================
   Calendar Data, Translations, Story Days & Audio Cues
   ========================================================================== */

window.CalendarData = (function () {
  const YEAR = 2026;
  const LANG_STORAGE_KEY = 'len-calendar-lang';

  function step(scene, place, en, ja) {
    return { scene, place, text: { en, ja } };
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

  const I18N = {
    en: {
      langName: 'English',
      month: 'December',
      weekdays: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      sleeps: (n) => (n === 1 ? '1 more sleep!' : `${n} more sleeps!`),
      merryChristmas: 'Merry Christmas!',
      back: 'Calendar',
      replay: 'Again',
      tomorrow: 'Next day',
      soundHint: 'Tap to hear the story',
      openDay: (d) => `December ${d}`,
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
    },
    ja: {
      langName: '日本語',
      month: '12月',
      weekdays: ['月', '火', '水', '木', '金', '土', '日'],
      sleeps: (n) => `${n}かい ねたら！`,
      merryChristmas: 'メリークリスマス！',
      back: 'カレンダー',
      replay: 'もういちど',
      tomorrow: 'つぎのひ',
      soundHint: 'タップして おはなしを きこう',
      openDay: (d) => `12月${d}日`,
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
    },
  };

  const AUDIO_CUES = {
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
  };

  function getDayPlan(day) {
    return SPECIAL_DAYS[day] || DEFAULT_DAY;
  }

  function getPlaceName(lang, place) {
    return I18N[lang].places[place];
  }

  function getCalendarWeeks() {
    const firstWeekday = (new Date(YEAR, 11, 1).getDay() + 6) % 7; // Mon=0..Sun=6
    const cells = Array.from({ length: firstWeekday }, () => null);
    for (let d = 1; d <= 31; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);

    const weeks = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }
    return weeks;
  }

  function getWeekdayIndex(day) {
    return (new Date(YEAR, 11, day).getDay() + 6) % 7;
  }

  function utcDayNumber(date) {
    return Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  }

  function getDayStatus(day, today) {
    if (!today) return null;
    const diff = utcDayNumber(new Date(YEAR, 11, day)) - utcDayNumber(today);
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
    LANG_STORAGE_KEY,
    I18N,
    AUDIO_CUES,
    getDayPlan,
    getPlaceName,
    getCalendarWeeks,
    getWeekdayIndex,
    getDayStatus,
    getSleepsUntilChristmas,
  };
})();
