/* ---------- what the lessons teach ---------- */
// Each lesson has four parts: hear it, watch it, try it and answer questions. Its words come from the word sets, so they already
// have a picture and a recording. How a word is said comes from pronounce.js, so only the wrong answers are written here.
const LESSONS = {
  "empty-seat": {
    name: "The empty seat",
    letter: "ㅇ",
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
};
