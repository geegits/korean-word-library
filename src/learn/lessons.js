/* ---------- what the lessons teach ---------- */
// Each lesson has four parts: hear it, watch it, try it and answer questions. Its words come from the word sets, so they already
// have a picture and a recording. How a word is said comes from pronounce.js, so only the wrong answers are written here.
// There are two kinds of rule. In one, a letter hops to the empty seat after it (hop). In the other, two letters meet and one of
// them changes: "next" if it's the first letter of the next syllable, or "last" if it's the last letter of the one before. at is
// the first of the two syllables, counted from 0, and choices are the letters to pick from.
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
    watch: { text: "The blue letter bumps the next one and makes it stronger.", word: "학교", at: 0 },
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
};
