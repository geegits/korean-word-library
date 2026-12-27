/* ---------- what the lessons teach ---------- */
// Each lesson has four parts: hear it, watch it, try it and answer questions. Its words come from the word sets, or from
// sets/lessons.json if no set has them, so they have a picture and a recording. How a word is said comes from pronounce.js, so only
// the wrong answers are written here. The page lists the lessons in this order, under their groups.
// It's the order to learn them in, so a lesson only needs what the ones before it teach, or what it explains itself.
//
// The basics build syllables out of letters.
//   hear.letters: each letter or syllable to tap, the sound it plays, and a hint, with the part that matters between stars
//   watch.build: the syllable that's put together
//   try.words: at is the syllable to build, counted from 0. missing is the part to find: "first", "vowel", "last" or "all".
//     choices are wrong letters to go with the right ones. guess also offers a wrong place for the vowel.
//   ask: a sound to listen to
// Some of these teach letters that are easy to mix up with ones students know, such as ㅃ and ㅂ. In those:
//   compare: words that differ only in that letter, side by side to tap. The one students know is always first.
//     Either every word has a picture, or they're all single sounds.
//   try.words has only the other letter in choices, as the question names both. Some answers are the letter students know.
//   ask: a pair. Which one is played changes each time.
// Every letter a lesson teaches is practised: in the basics, each one is in ask, and in compare if there is one. In the sound rules, each
// one in the formula is in try or ask.
//
// Sound rules show how a word is said when that's not how it's spelt. at is the syllable where it happens, counted from 0.
//   hop: the syllable whose last letter moves to the empty seat after it
//   changes, for the lesson or for one word: which letter changes
//     "next": the first letter of the next syllable, because of the letter before it
//     "last": the last letter, because of the letter after it
//     "self": the last letter, by itself
//     "join": the last letter and the start of the next syllable become one letter
//     "vowel": the vowel
//     "silent": ㅎ disappears
//   choices: the letters to pick from
//   partners: which letter turns into which. They're shown again beside the choices.
//   when: when the rule happens, with what each letter turns into (turns) if there are no partners
//   sort: words that follow the rule (yes) and words that don't, with the reason
//
// rule is a formula, for either kind. It gets a screen of its own. In the sound rules it stays in sight while students try it. In the
// basics it only does with keep, for when it helps them find the answer. Each row is [from, to] or [one, other, result].
const LESSONS = {
  vowels: {
    name: "Six vowels",
    letter: "ㅏ",
    colour: "#ff9ecb",
    group: "The basics",
    about: "ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ",
    hear: {
      text: "Vowels are the sounds you can sing. Tap each one and copy it.",
      letters: [
        ["ㅏ", "아", "f*a*ther"],
        ["ㅓ", "어", "h*o*t"],
        ["ㅗ", "오", "*or*"],
        ["ㅜ", "우", "p*oo*l"],
        ["ㅡ", "으", "oo, but smile"],
        ["ㅣ", "이", "s*ee*"],
      ],
    },
    rule: {
      title: "A vowel needs a friend",
      text: "A vowel is never written alone. Silent ㅇ keeps it company.",
      rows: [
        ["ㅇ", "ㅏ", "아"],
        ["ㅇ", "ㅗ", "오"],
      ],
      note: "ㅇ makes no sound here, so 아 just says ㅏ.",
    },
    watch: { text: "Silent ㅇ goes first, then the vowel.", build: "아" },
    try: {
      text: "Listen, then drag in the missing vowel.",
      words: [
        { word: "아기", at: 0, missing: "vowel", choices: ["ㅗ", "ㅣ"] },
        { word: "오이", at: 0, missing: "vowel", choices: ["ㅏ", "ㅡ"] },
        { word: "나무", at: 1, missing: "vowel", choices: ["ㅓ", "ㅣ"] },
      ],
    },
    ask: [
      { word: "이", wrong: ["아", "우"] },
      { word: "오", wrong: ["이", "아"] },
      { word: "어", wrong: ["으", "이"] },
      { word: "우", wrong: ["오", "으"] },
      { word: "아", wrong: ["어", "오"] },
      { word: "으", wrong: ["우", "이"] },
    ],
  },
  "first-letters": {
    name: "First letters",
    letter: "ㄱ",
    colour: "#8fd0ff",
    group: "The basics",
    about: "ㄱ ㄴ ㄷ ㄹ ㅁ",
    hear: {
      text: "These are consonants. Here, each one is said with ㅏ.",
      letters: [
        ["ㄱ", "가", "between g and k"],
        ["ㄴ", "나", "n"],
        ["ㄷ", "다", "between d and t"],
        ["ㄹ", "라", "between r and l"],
        ["ㅁ", "마", "m"],
      ],
    },
    watch: { text: "The consonant always goes first.", build: "나" },
    try: {
      text: "Listen, then drag in the first letter.",
      words: [
        { word: "나비", at: 0, missing: "first", choices: ["ㄱ", "ㅁ"] },
        { word: "모자", at: 0, missing: "first", choices: ["ㄷ", "ㄹ"] },
        { word: "다리", at: 0, missing: "first", choices: ["ㄴ", "ㅁ"] },
      ],
    },
    ask: [
      { word: "마", wrong: ["가", "다"] },
      { word: "가", wrong: ["나", "라"] },
      { word: "라", wrong: ["마", "가"] },
      { word: "나", wrong: ["다", "마"] },
      { word: "다", wrong: ["라", "나"] },
    ],
  },
  blocks: {
    name: "Build a block",
    letter: "나",
    colour: "#a6e67a",
    group: "The basics",
    about: "ㄴ + ㅏ = 나",
    hear: {
      text: "Korean letters sit together in a square block. Each block is one beat.",
      letters: [
        ["나", "나", "ㄴ + ㅏ"],
        ["노", "노", "ㄴ + ㅗ"],
      ],
      ask: "Where is the vowel in each block?",
    },
    rule: {
      title: "Where does the vowel go?",
      keep: true,
      text: "Look at its long line.",
      rows: [
        ["ㅏ ㅓ ㅣ", "beside"],
        ["ㅗ ㅜ ㅡ", "under"],
      ],
      note: "Tall vowels stand beside. Flat vowels lie under.",
    },
    watch: { text: "ㅗ is flat, so it lies under ㄴ.", build: "노" },
    try: {
      text: "Drag both letters to the right places.",
      words: [
        { word: "비", at: 0, missing: "all", guess: true },
        { word: "소", at: 0, missing: "all", guess: true },
        { word: "구", at: 0, missing: "all", guess: true },
      ],
    },
    ask: [
      { word: "노", wrong: ["나", "니"] },
      { word: "거", wrong: ["고", "기"] },
      { word: "무", wrong: ["마", "미"] },
      { word: "나", wrong: ["노", "누"] },
    ],
  },
  "more-letters": {
    name: "More first letters",
    letter: "ㅂ",
    colour: "#8fd0ff",
    group: "The basics",
    about: "ㅂ ㅅ ㅇ ㅈ ㅎ",
    hear: {
      text: "Five more consonants. Listen for the silent one!",
      letters: [
        ["ㅂ", "바", "between b and p"],
        ["ㅅ", "사", "s"],
        ["ㅇ", "아", "silent"],
        ["ㅈ", "자", "j"],
        ["ㅎ", "하", "h"],
      ],
    },
    watch: { text: "ㅅ goes first, then ㅏ stands beside it.", build: "사" },
    try: {
      text: "Listen, then drag in the first letter.",
      words: [
        { word: "바다", at: 0, missing: "first", choices: ["ㅅ", "ㅎ"] },
        { word: "하마", at: 0, missing: "first", choices: ["ㅇ", "ㅂ"] },
        { word: "시계", at: 0, missing: "first", choices: ["ㅈ", "ㅂ"] },
      ],
    },
    ask: [
      { word: "하", wrong: ["사", "바"] },
      { word: "바", wrong: ["아", "자"] },
      { word: "자", wrong: ["하", "아"] },
      { word: "사", wrong: ["자", "하"] },
      { word: "아", wrong: ["바", "사"] },
    ],
  },
  "y-vowels": {
    name: "Vowels with a y",
    letter: "ㅑ",
    colour: "#ff9ecb",
    group: "The basics",
    about: "ㅑ ㅕ ㅛ ㅠ",
    hear: {
      text: "These vowels start with a y sound.",
      letters: [
        ["ㅑ", "야", "*ya*rd"],
        ["ㅕ", "여", "be*yo*nd"],
        ["ㅛ", "요", "*your*"],
        ["ㅠ", "유", "*you*"],
      ],
      ask: "Can you hear the y?",
    },
    rule: {
      title: "One more line",
      text: "One more short line adds the y.",
      rows: [
        ["ㅏ", "ㅑ"],
        ["ㅓ", "ㅕ"],
        ["ㅗ", "ㅛ"],
        ["ㅜ", "ㅠ"],
      ],
    },
    watch: { text: "It goes in the same place as before.", build: "야" },
    compare: {
      text: "The only difference is the y sound. Tap one, then the other.",
      sides: ["No y", "With a y"],
      pairs: [
        ["아", "야"],
        ["어", "여"],
        ["오", "요"],
        ["우", "유"],
      ],
    },
    try: {
      words: [
        { word: "야구", at: 0, missing: "vowel", choices: ["ㅏ"] },
        { word: "오이", at: 0, missing: "vowel", choices: ["ㅛ"] },
        { word: "여우", at: 0, missing: "vowel", choices: ["ㅓ"] },
      ],
    },
    ask: [
      { pair: ["어", "여"] },
      { pair: ["오", "요"] },
      { pair: ["아", "야"] },
      { pair: ["우", "유"] },
    ],
  },
  "bottom-letters": {
    name: "A letter underneath",
    letter: "강",
    colour: "#a6e67a",
    group: "The basics",
    about: "가 + ㅇ = 강",
    hear: {
      text: "A block can have one more letter, at the bottom.",
      letters: [
        ["간", "간", "가 + ㄴ"],
        ["갈", "갈", "가 + ㄹ"],
        ["감", "감", "가 + ㅁ"],
        ["강", "강", "가 + ㅇ"],
      ],
      ask: "Listen to how each one ends.",
    },
    rule: {
      title: "ㅇ has two jobs",
      text: "It depends on where it sits.",
      rows: [
        ["ㅇ at the start", "silent"],
        ["ㅇ at the bottom", "ng"],
      ],
      note: "At the bottom, it's the ng in “sing”.",
    },
    watch: { text: "Start at the top and finish at the bottom.", build: "강" },
    try: {
      text: "Listen, then drag in the bottom letter.",
      words: [
        { word: "곰", at: 0, missing: "last", choices: ["ㄹ", "ㅇ"] },
        { word: "산", at: 0, missing: "last", choices: ["ㅁ", "ㄹ"] },
        { word: "방", at: 0, missing: "last", choices: ["ㄴ", "ㄹ"] },
      ],
    },
    ask: [
      { word: "감", wrong: ["갈", "강"] },
      { word: "달", wrong: ["단", "담"] },
      { word: "공", wrong: ["곤", "골"] },
      { word: "간", wrong: ["감", "강"] },
    ],
  },
  puffs: {
    name: "Puffs of air",
    letter: "ㅋ",
    colour: "#8fd0ff",
    group: "The basics",
    about: "ㅋ ㅌ ㅍ ㅊ",
    hear: {
      text: "These letters come with a big puff of air.",
      letters: [
        ["ㅋ", "카", "k"],
        ["ㅌ", "타", "t"],
        ["ㅍ", "파", "p"],
        ["ㅊ", "차", "ch"],
      ],
      ask: "Hold up your hand. Can you feel the air?",
    },
    rule: {
      title: "One more line",
      text: "Each one is a letter you know, with a bit more.",
      rows: [
        ["ㄱ", "ㅋ"],
        ["ㄷ", "ㅌ"],
        ["ㅂ", "ㅍ"],
        ["ㅈ", "ㅊ"],
      ],
      note: "The extra line adds the puff.",
    },
    watch: { text: "ㅋ goes first, just like ㄱ.", build: "카" },
    compare: {
      text: "The only difference is the puff of air. Tap one, then the other.",
      sides: ["Small puff", "Big puff"],
      pairs: [
        ["공", "콩"],
        ["달", "탈"],
        ["발", "팔"],
        ["자", "차"],
      ],
    },
    try: {
      words: [
        { word: "코", at: 0, missing: "first", choices: ["ㄱ"] },
        { word: "가방", at: 0, missing: "first", choices: ["ㅋ"] },
        { word: "치마", at: 0, missing: "first", choices: ["ㅈ"] },
      ],
    },
    ask: [
      { pair: ["바", "파"] },
      { pair: ["가", "카"] },
      { pair: ["자", "차"] },
      { pair: ["다", "타"] },
    ],
  },
  doubles: {
    name: "Double letters",
    letter: "ㄲ",
    colour: "#8fd0ff",
    group: "The basics",
    about: "ㄲ ㄸ ㅃ ㅆ ㅉ",
    hear: {
      text: "Squeeze your throat for these. They're tight, with no puff of air.",
      letters: [
        ["ㄲ", "까", "tight ㄱ"],
        ["ㄸ", "따", "tight ㄷ"],
        ["ㅃ", "빠", "tight ㅂ"],
        ["ㅆ", "싸", "tight ㅅ"],
        ["ㅉ", "짜", "tight ㅈ"],
      ],
    },
    rule: {
      title: "Two of the same",
      text: "Write the letter twice, and say it tighter.",
      rows: [
        ["ㄱ", "ㄲ"],
        ["ㄷ", "ㄸ"],
        ["ㅂ", "ㅃ"],
        ["ㅅ", "ㅆ"],
        ["ㅈ", "ㅉ"],
      ],
    },
    watch: { text: "Both halves share the first place.", build: "까" },
    compare: {
      text: "The only difference is how tight the sound is. Tap one, then the other.",
      sides: ["Relaxed", "Tight"],
      pairs: [
        ["고리", "꼬리"],
        ["달", "딸"],
        ["방", "빵"],
        ["사요", "싸요"],
        ["자요", "짜요"],
      ],
    },
    try: {
      words: [
        { word: "꼬리", at: 0, missing: "first", choices: ["ㄱ"] },
        { word: "딸기", at: 0, missing: "first", choices: ["ㄷ"] },
        { word: "바나나", at: 0, missing: "first", choices: ["ㅃ"] },
      ],
    },
    ask: [
      { pair: ["바", "빠"] },
      { pair: ["가", "까"] },
      { pair: ["사", "싸"] },
      { pair: ["다", "따"] },
      { pair: ["자", "짜"] },
    ],
  },
  twins: {
    name: "Sound twins",
    letter: "ㅐ",
    colour: "#ff9ecb",
    group: "The basics",
    about: "ㅐ ㅔ ㅒ ㅖ",
    hear: {
      text: "ㅐ and ㅔ look different, but most people say them the same way.",
      letters: [
        ["ㅐ", "애", "b*e*d"],
        ["ㅔ", "에", "b*e*d"],
        ["ㅒ", "얘", "*ye*s"],
        ["ㅖ", "예", "*ye*s"],
      ],
      ask: "Can you hear a difference?",
    },
    rule: {
      title: "Adding ㅣ",
      text: "Each one is a vowel you know, with ㅣ beside it.",
      rows: [
        ["ㅏ", "ㅣ", "ㅐ"],
        ["ㅓ", "ㅣ", "ㅔ"],
        ["ㅑ", "ㅣ", "ㅒ"],
        ["ㅕ", "ㅣ", "ㅖ"],
      ],
      note: "They sound alike, so remember which one each word uses.",
    },
    watch: { text: "Tall vowels stand beside the first letter.", build: "애" },
    compare: {
      text: "Adding ㅣ changes the sound. Tap one, then the other.",
      sides: ["Without ㅣ", "With ㅣ"],
      pairs: [
        ["아", "애"],
        ["어", "에"],
        ["야", "얘"],
        ["여", "예"],
      ],
    },
    try: {
      words: [
        { word: "새", at: 0, missing: "vowel", choices: ["ㅏ"] },
        { word: "머리", at: 0, missing: "vowel", choices: ["ㅔ"] },
        { word: "시계", at: 1, missing: "vowel", choices: ["ㅕ"] },
      ],
    },
    ask: [
      { pair: ["아", "애"] },
      { pair: ["어", "에"] },
      { pair: ["야", "얘"] },
      { pair: ["여", "예"] },
    ],
  },
  "mixed-vowels": {
    name: "Vowels that mix",
    letter: "ㅘ",
    colour: "#ff9ecb",
    group: "The basics",
    about: "ㅘ ㅝ ㅟ ㅢ ㅚ ㅙ ㅞ",
    hear: {
      text: "Two vowels can slide together. Most of them start like w.",
      letters: [
        ["ㅘ", "와", "*wa*sabi"],
        ["ㅝ", "워", "*wa*nt"],
        ["ㅟ", "위", "*we*"],
        ["ㅢ", "의", "ㅡ then ㅣ"],
        ["ㅚ", "외", "*we*t"],
        ["ㅙ", "왜", "*we*t"],
        ["ㅞ", "웨", "*we*t"],
      ],
    },
    rule: {
      title: "Vowel sums",
      keep: true,
      text: "Say the two vowels faster and faster.",
      rows: [
        ["ㅗ", "ㅏ", "ㅘ"],
        ["ㅜ", "ㅓ", "ㅝ"],
        ["ㅜ", "ㅣ", "ㅟ"],
        ["ㅡ", "ㅣ", "ㅢ"],
        ["ㅗ", "ㅣ", "ㅚ"],
        ["ㅗ", "ㅐ", "ㅙ"],
        ["ㅜ", "ㅔ", "ㅞ"],
      ],
      note: "ㅚ, ㅙ and ㅞ all sound the same.",
    },
    watch: { text: "The flat one lies under, and the tall one stands beside.", build: "와" },
    try: {
      text: "Listen, then drag in the two vowels.",
      words: [
        { word: "사과", at: 1, missing: "vowel", choices: ["ㅜ"] },
        { word: "귀", at: 0, missing: "vowel", choices: ["ㅏ"] },
        { word: "의자", at: 0, missing: "vowel", choices: ["ㅗ"] },
      ],
    },
    ask: [
      { word: "와", wrong: ["워", "위"] },
      { word: "위", wrong: ["와", "외"] },
      { word: "워", wrong: ["의", "와"] },
      { word: "의", wrong: ["위", "와"] },
      { word: "외", wrong: ["와", "위"] },
      { word: "왜", wrong: ["와", "워"] },
      { word: "웨", wrong: ["워", "의"] },
    ],
  },
  "empty-seat": {
    name: "The empty seat",
    letter: "ㅇ",
    colour: "#a6e67a",
    group: "Sound rules",
    hear: {
      text: "At the start of a syllable, ㅇ makes no sound. It's an empty seat!",
      words: ["아기", "오이", "우유"],
      ask: "Can you hear the ㅇ?",
    },
    // hop: the syllable whose last letter moves to the next one, counted from 0
    watch: { text: "The letter before it hops over and sits down.", word: "한국어", hop: 1 },
    try: {
      text: "Drag the letter to the empty seat.",
      words: [
        { word: "음악", hop: 0 },
        { word: "먹어요", hop: 0 },
        { word: "만들어요", hop: 1 },
      ],
    },
    ask: [
      { word: "신어요", wrong: ["신너요", "시어요"] },
      { word: "입어요", wrong: ["이어요", "입버요"] },
      { word: "읽어요", wrong: ["익어요", "이거요"] },
    ],
  },
  "end-sounds": {
    name: "Seven end sounds",
    letter: "ㄷ",
    colour: "#8fd0ff",
    group: "Sound rules",
    changes: "self",
    hear: {
      text: "At the end of a syllable, many letters sound the same.",
      words: ["낮", "빗", "꽃"],
      ask: "These all end with one sound. Can you hear it?",
    },
    rule: {
      title: "Which sound is it?",
      text: "At the end, these letters share three sounds.",
      rows: [
        ["ㄱ ㅋ ㄲ", "ㄱ"],
        ["ㄷ ㅌ ㅅ ㅆ ㅈ ㅊ", "ㄷ"],
        ["ㅂ ㅍ", "ㅂ"],
      ],
      note: "ㄴ, ㄹ, ㅁ and ㅇ stay as they are. That makes seven!",
    },
    watch: { text: "ㅋ is at the end, so it's said like ㄱ.", word: "부엌", at: 1 },
    try: {
      text: "How does the pink letter sound at the end?",
      choices: ["ㄱ", "ㄷ", "ㅂ"],
      words: [
        { word: "숲", at: 0 },
        { word: "옷", at: 0 },
        { word: "밖", at: 0 },
        { word: "낮", at: 0 },
        { word: "꽃", at: 0 },
      ],
    },
    ask: [
      { word: "무릎", wrong: ["무륵", "무른"] },
      { word: "밭", wrong: ["박", "밥"] },
      { word: "부엌", wrong: ["부얻", "부업"] },
      { word: "있다", wrong: ["익따", "입따"] },
    ],
  },
  "power-up": {
    name: "Power up!",
    letter: "ㄲ",
    colour: "#ffbd6b",
    group: "Sound rules",
    changes: "next",
    hear: {
      text: "After a ㄱ, ㄷ or ㅂ sound, the next letter can power up!",
      words: ["학교", "국밥", "떡국"],
      ask: "Which letter sounds stronger?",
    },
    when: {
      first: { name: "First syllable", text: "ends with the sound", letters: "ㄱㄷㅂ" },
      next: { name: "Next syllable", text: "starts with", letters: "ㄱㄷㅂㅅㅈ" },
      text: "Then the pink letter powers up!",
      result: "It powers up!",
      turns: ["ㄱㄲ", "ㄷㄸ", "ㅂㅃ", "ㅅㅆ", "ㅈㅉ"],
    },
    watch: { text: "The blue letter bumps the next one and makes it stronger.", word: "학교", at: 0 },
    sort: {
      text: "Find the two words that match the rule.",
      words: [
        { word: "국물", why: "ㄱ is at the end, but ㅁ comes next. ㅁ can't power up." },
        { word: "학교", yes: true, why: "Yes! ㄱ is at the end and ㄱ comes next." },
        { word: "택시", yes: true, why: "Yes! ㄱ is at the end and ㅅ comes next." },
        { word: "가방", why: "ㅂ comes next, but 가 has no letter at the end." },
      ],
    },
    try: {
      text: "Drag the strong letter onto the pink one.",
      choices: ["ㄲ", "ㄸ", "ㅆ"],
      words: [
        { word: "입구", at: 0 },
        { word: "식당", at: 0 },
        { word: "택시", at: 0 },
      ],
    },
    ask: [
      { word: "축구", wrong: ["축구", "충구"] },
      { word: "책상", wrong: ["책상", "챙상"] },
      { word: "국밥", wrong: ["국밥", "궁밥"] },
      { word: "숙제", wrong: ["숙제", "숭제"] },
    ],
  },
  "nose-sounds": {
    name: "Nose sounds",
    letter: "ㅁ",
    colour: "#c9aaff",
    group: "Sound rules",
    changes: "last",
    hear: {
      text: "ㅁ, ㄴ and ㅇ are nose sounds. The air comes out of your nose!",
      words: ["밥", "밤"],
      ask: "Pinch your nose. Which one gets stuck?",
    },
    // Each letter, the nose sound made in the same place, and where that is.
    partners: {
      text: "Every nose sound has a partner, made in the same place.",
      pairs: [
        ["ㅂ", "ㅁ", "Lips"],
        ["ㄷ", "ㄴ", "Tip of your tongue"],
        ["ㄱ", "ㅇ", "Back of your tongue"],
      ],
    },
    when: {
      first: { name: "First syllable", text: "ends with the sound", letters: "ㅂㄷㄱ" },
      next: { name: "Next syllable", text: "starts with", letters: "ㄴㅁ" },
      text: "Then the pink letter turns into its nose partner.",
      result: "It changes!",
      note: "ㅇ at the start is silent, so it doesn't count.",
    },
    watch: { text: "ㄱ is at the end and ㅁ comes next, so ㄱ turns into its nose partner, ㅇ.", word: "국물", at: 0 },
    sort: {
      text: "Find the two words that match the rule.",
      words: [
        { word: "국밥", why: "ㄱ is at the end, but ㅂ comes next. It has to be ㄴ or ㅁ." },
        { word: "국물", yes: true, why: "Yes! ㄱ is at the end and ㅁ comes next." },
        { word: "나무", why: "ㅁ comes next, but 나 has no letter at the end." },
        { word: "식물", yes: true, why: "Yes! ㄱ is at the end and ㅁ comes next." },
      ],
    },
    try: {
      choices: ["ㅁ", "ㄴ", "ㅇ"],
      words: [
        { word: "식물", at: 0, text: "ㅁ comes next, so drag ㄱ's nose partner onto it." },
        { word: "앞문", at: 0, text: "At the end, ㅍ sounds like ㅂ. ㅁ comes next, so drag ㅂ's nose partner onto it." },
        { word: "꽃나무", at: 0, text: "At the end, ㅊ sounds like ㄷ. ㄴ comes next, so drag ㄷ's nose partner onto it." },
      ],
    },
    ask: [
      { word: "국물", wrong: ["국물", "군물"] },
      { word: "앞문", wrong: ["앞문", "안문"] },
      { word: "한국말", wrong: ["한국말", "한굼말"] },
    ],
  },
  "silent-h": {
    name: "Silent ㅎ",
    letter: "ㅎ",
    colour: "#a6e67a",
    group: "Sound rules",
    changes: "silent",
    hear: {
      text: "ㅎ is shy. At the end of a syllable, it hides from an empty ㅇ.",
      words: ["좋아요", "많아요"],
      ask: "Can you hear the ㅎ?",
    },
    rule: {
      title: "When is ㅎ silent?",
      text: "When it's at the end, and ㅇ comes next.",
      rows: [
        ["ㅎ", "ㅇ", "no sound"],
        ["ㄶ", "ㅇ", "ㄴ"],
        ["ㅀ", "ㅇ", "ㄹ"],
      ],
      note: "If ㅎ has a friend, the friend hops to the empty seat.",
    },
    watch: { text: "ㅇ comes next, so ㅎ floats away.", word: "좋아요", at: 0 },
    try: {
      text: "Drag the ㅎ out of the box.",
      words: [
        { word: "쌓아요", at: 0 },
        { word: "많아요", at: 0 },
        { word: "싫어요", at: 0 },
      ],
    },
    ask: [
      { word: "좋아요", wrong: ["조하요", "조타요"] },
      { word: "괜찮아요", wrong: ["괜찬하요", "괜차하요"] },
      { word: "싫어요", wrong: ["실허요", "시허요"] },
    ],
  },
  "h-puffs": {
    name: "ㅎ makes a puff",
    letter: "ㅋ",
    colour: "#ffbd6b",
    group: "Sound rules",
    changes: "join",
    hear: {
      text: "ㅎ is a puff of air. It can join the letter beside it.",
      words: ["좋다", "약해요"],
      ask: "Where did the ㅎ go?",
    },
    rule: {
      title: "ㅎ sums",
      text: "ㅎ and these letters join into one.",
      rows: [
        ["ㄱ", "ㅎ", "ㅋ"],
        ["ㄷ", "ㅎ", "ㅌ"],
        ["ㅂ", "ㅎ", "ㅍ"],
        ["ㅈ", "ㅎ", "ㅊ"],
      ],
      note: "It works whichever one comes first.",
    },
    watch: { text: "ㅎ joins ㄷ, and together they make ㅌ.", word: "좋다", at: 0 },
    sort: {
      text: "Find the two words where ㅎ joins in.",
      words: [
        { word: "학교", why: "ㅎ is at the start, with no letter before it to join." },
        { word: "놓고", yes: true, why: "Yes! ㅎ meets ㄱ, and they make ㅋ." },
        { word: "입학", yes: true, why: "Yes! ㅂ meets ㅎ, and they make ㅍ." },
        { word: "좋아요", why: "ㅇ comes next, so ㅎ is silent." },
      ],
    },
    try: {
      text: "Drag the letter that the two make together.",
      choices: ["ㅋ", "ㅌ", "ㅍ"],
      words: [
        { word: "약해요", at: 0 },
        { word: "많다", at: 0 },
        { word: "입학", at: 0 },
        { word: "맞히다", at: 0, choices: ["ㅊ", "ㅌ", "ㅋ"] },
      ],
    },
    ask: [
      { word: "놓고", wrong: ["노고", "논고"] },
      { word: "끓다", wrong: ["끌다", "끈다"] },
      { word: "목욕해요", wrong: ["모교해요", "모굥해요"] },
    ],
  },
  "two-letters": {
    name: "Two letters, one sound",
    letter: "ㄺ",
    colour: "#8fd0ff",
    group: "Sound rules",
    changes: "self",
    hear: {
      text: "Two letters can share the bottom, but only one is said.",
      words: ["닭", "몫", "삶다"],
      ask: "Which bottom letter do you hear?",
    },
    rule: {
      title: "Which one is said?",
      text: "It's usually the first. Three pairs say the second.",
      rows: [
        ["ㄳ ㄵ ㄶ ㄼ ㄾ ㅀ ㅄ", "first"],
        ["ㄺ ㄻ ㄿ", "second"],
      ],
      note: "Just remember ㄺ, ㄻ and ㄿ. All the others say the first.",
    },
    watch: { text: "ㄺ says the second letter, ㄱ.", word: "닭", at: 0 },
    try: {
      text: "Which of the two pink letters is said?",
      words: [
        { word: "값", at: 0, choices: ["ㅂ", "ㅅ"] },
        { word: "흙", at: 0, choices: ["ㄹ", "ㄱ"] },
        { word: "여덟", at: 1, choices: ["ㄹ", "ㅂ"] },
        { word: "몫", at: 0, choices: ["ㄱ", "ㅅ"] },
        { word: "삶다", at: 0, choices: ["ㄹ", "ㅁ"] },
      ],
    },
    ask: [
      { word: "앉다", wrong: ["앋따", "알따"] },
      { word: "많다", wrong: ["맏타", "말타"] },
      { word: "핥다", wrong: ["핟따", "한따"] },
      { word: "끓다", wrong: ["끋타", "끈타"] },
      { word: "읊다", wrong: ["을따", "읃따"] },
    ],
  },
  "power-up-again": {
    name: "Power up again!",
    letter: "ㄸ",
    colour: "#ffbd6b",
    group: "Sound rules",
    changes: "next",
    hear: {
      text: "Some pairs of bottom letters power up the next letter too.",
      words: ["앉다", "젊다", "넓다"],
      ask: "Do you hear ㄷ, or a strong ㄸ?",
    },
    when: {
      first: { name: "First syllable", text: "ends with", letters: "ㄵㄻㄼㄾ" },
      next: { name: "Next syllable", text: "starts with", letters: "ㄱㄷㅅㅈ" },
      text: "Then the pink letter powers up!",
      result: "It powers up!",
      turns: ["ㄱㄲ", "ㄷㄸ", "ㅅㅆ", "ㅈㅉ"],
      note: "This is for doing and describing words, like 앉다.",
    },
    watch: { text: "The blue letters bump ㄷ and make it stronger.", word: "앉다", at: 0 },
    try: {
      text: "Drag the strong letter onto the pink one.",
      formula: true,
      choices: ["ㄲ", "ㄸ", "ㅉ"],
      words: [
        { word: "닮다", at: 0 },
        { word: "넓고", at: 0 },
        { word: "앉자", at: 0 },
      ],
    },
    ask: [
      { word: "짧다", wrong: ["짤다", "짭다"] },
      { word: "핥다", wrong: ["할다", "한따"] },
      { word: "삶다", wrong: ["삼다", "살다"] },
      { word: "넓습니다", wrong: ["널습니다", "넙씀니다"] },
    ],
  },
  "double-l": {
    name: "Double ㄹ",
    letter: "ㄹ",
    colour: "#c9aaff",
    group: "Sound rules",
    hear: {
      text: "When ㄴ and ㄹ sit side by side, ㄹ wins!",
      words: ["설날", "난로"],
      ask: "Can you hear ㄹ twice?",
    },
    rule: {
      title: "ㄹ wins",
      text: "ㄴ turns into ㄹ, whichever comes first.",
      rows: [
        ["ㄹ", "ㄴ", "ㄹㄹ"],
        ["ㄴ", "ㄹ", "ㄹㄹ"],
      ],
    },
    watch: { text: "ㄹ bumps into ㄴ, and ㄴ turns into ㄹ.", word: "설날", at: 0, changes: "next" },
    sort: {
      text: "Find the two words where ㄹ wins.",
      words: [
        { word: "난로", yes: true, why: "Yes! ㄴ is at the end and ㄹ comes next." },
        { word: "딸기", why: "ㄹ is at the end, but ㄱ comes next. It has to be ㄴ." },
        { word: "친구", why: "ㄴ is at the end, but ㄱ comes next. It has to be ㄹ." },
        { word: "설날", yes: true, why: "Yes! ㄹ is at the end and ㄴ comes next." },
      ],
    },
    try: {
      text: "What does the pink letter turn into?",
      choices: ["ㄴ", "ㄹ", "ㅇ"],
      words: [
        { word: "난로", at: 0, changes: "last" },
        { word: "달나라", at: 0, changes: "next" },
        { word: "한라산", at: 0, changes: "last" },
      ],
    },
    ask: [
      { word: "설날", wrong: ["선날", "선랄"] },
      { word: "물놀이", wrong: ["물노리", "문노리"] },
      { word: "한라산", wrong: ["한나산", "항라산"] },
    ],
  },
  "l-to-n": {
    name: "ㄹ turns into ㄴ",
    letter: "ㄴ",
    colour: "#c9aaff",
    group: "Sound rules",
    changes: "next",
    hear: {
      text: "After ㅁ or ㅇ, ㄹ is said like ㄴ.",
      words: ["음료수", "정류장"],
      ask: "Do you hear ㄹ, or ㄴ?",
    },
    rule: {
      title: "When does it happen?",
      text: "When ㅁ or ㅇ is at the end, and ㄹ comes next.",
      rows: [
        ["ㅁ", "ㄹ", "ㄴ"],
        ["ㅇ", "ㄹ", "ㄴ"],
      ],
      note: "ㅁ and ㅇ don't change. Only ㄹ does.",
    },
    watch: { text: "ㅇ is at the end and ㄹ comes next, so ㄹ turns into ㄴ.", word: "종로", at: 0 },
    sort: {
      text: "Find the two words that match the rule.",
      words: [
        { word: "냉면", why: "ㅇ is at the end, but ㅁ comes next. It has to be ㄹ." },
        { word: "음료수", yes: true, why: "Yes! ㅁ is at the end and ㄹ comes next." },
        { word: "종로", yes: true, why: "Yes! ㅇ is at the end and ㄹ comes next." },
        { word: "라디오", why: "ㄹ is at the start, with no letter before it." },
      ],
    },
    try: {
      text: "What does the pink letter turn into?",
      choices: ["ㄴ", "ㄹ", "ㅁ"],
      words: [
        { word: "음료수", at: 0 },
        { word: "정류장", at: 0 },
        { word: "대통령", at: 1 },
      ],
    },
    ask: [
      { word: "종로", wrong: ["종로", "종모"] },
      { word: "정류장", wrong: ["정류장", "점뉴장"] },
      { word: "대통령", wrong: ["대통령", "대톤녕"] },
    ],
  },
  "i-trick": {
    name: "The 이 trick",
    letter: "ㅊ",
    colour: "#ffbd6b",
    group: "Sound rules",
    changes: "join",
    hear: {
      text: "ㄷ and ㅌ change their sound when 이 comes next.",
      words: ["같이", "해돋이"],
      ask: "Can you hear ㅊ and ㅈ?",
    },
    rule: {
      title: "The 이 trick",
      text: "The letter hops over to 이 and changes.",
      rows: [
        ["ㄷ", "이", "지"],
        ["ㅌ", "이", "치"],
      ],
      note: "It only happens with 이.",
    },
    watch: { text: "이 comes next, so ㅌ hops over and turns into ㅊ.", word: "같이", at: 0 },
    sort: {
      text: "Find the two words that match the rule.",
      words: [
        { word: "걷다", why: "ㄷ is at the end, but 다 comes next. It has to be 이." },
        { word: "같이", yes: true, why: "Yes! ㅌ is at the end and 이 comes next." },
        { word: "호랑이", at: 1, why: "이 comes next, but ㅇ is before it. It has to be ㄷ or ㅌ." },
        { word: "해돋이", at: 1, yes: true, why: "Yes! ㄷ is at the end and 이 comes next." },
      ],
    },
    try: {
      text: "Which letter does it turn into?",
      choices: ["ㅈ", "ㅊ", "ㅌ"],
      words: [
        { word: "해돋이", at: 1 },
        { word: "붙이다", at: 0 },
        { word: "미닫이", at: 1 },
      ],
    },
    ask: [
      { word: "같이", wrong: ["가티", "가디"] },
      { word: "미닫이", wrong: ["미다디", "미다티"] },
      { word: "붙이다", wrong: ["부티다", "부디다"] },
    ],
  },
  "shy-ui": {
    name: "Lazy ㅢ",
    letter: "ㅢ",
    colour: "#ff9ecb",
    group: "Sound rules",
    changes: "vowel",
    hear: {
      text: "After a consonant, ㅢ gets lazy and just says ㅣ.",
      words: ["의자", "무늬"],
      ask: "Which one just says ㅣ?",
    },
    rule: {
      title: "Look before ㅢ",
      text: "Is there silent ㅇ, or a consonant you can hear?",
      rows: [
        ["ㅇ", "ㅢ", "ㅢ"],
        ["ㄴ", "ㅢ", "ㅣ"],
        ["ㅎ", "ㅢ", "ㅣ"],
      ],
      note: "With silent ㅇ, ㅢ keeps its own sound.",
    },
    watch: { text: "ㄴ is in front, so ㅢ is said ㅣ.", word: "무늬", at: 1 },
    sort: {
      text: "Find the two words where ㅢ says ㅣ.",
      words: [
        { word: "의자", why: "Silent ㅇ is in front, so ㅢ keeps its own sound." },
        { word: "희망", yes: true, why: "Yes! ㅎ is in front of ㅢ." },
        { word: "의사", why: "Silent ㅇ is in front, so ㅢ keeps its own sound." },
        { word: "무늬", at: 1, yes: true, why: "Yes! ㄴ is in front of ㅢ." },
      ],
    },
    try: {
      text: "How is the vowel in the pink syllable said?",
      choices: ["ㅢ", "ㅣ", "ㅡ"],
      words: [
        { word: "흰색", at: 0 },
        { word: "의사", at: 0 },
        { word: "희망", at: 0 },
      ],
    },
    ask: [
      { word: "무늬", wrong: ["무늬", "무느"] },
      { word: "희망", wrong: ["희망", "흐망"] },
      { word: "흰색", wrong: ["흰색", "흔색"] },
    ],
  },
};
