/* ---------- what the lessons teach ---------- */
// Each lesson has four parts: hear it, watch it, try it and answer questions. Its words come from the word sets, so they already
// have a picture and a recording. How a word is said comes from pronounce.js, so only the wrong answers are written here.
// There are two kinds of rule. In one, a letter hops to the empty seat after it (hop). In the other, two letters meet and one of
// them changes: "next" if it's the first letter of the next syllable, or "last" if it's the last letter of the one before. at is
// the first of the two syllables, counted from 0, and choices are the letters to pick from. partners, if there are any, get a
// screen of their own before watch, and are shown again beside the choices. when says when the rule happens, with what each letter turns into
// (turns) if there are no partners, and sort has words
// that follow it (yes) and words that don't, with the reason.
const LESSONS = {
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
      { word: "복숭아", wrong: ["복숭아", "봉숭아"] },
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
};
