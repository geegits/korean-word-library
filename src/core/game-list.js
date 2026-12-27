/* ---------- the list of games ---------- */
const withSentence = set => set.pairs.filter(p => ready(p) && clean(p.sentence));
// The symbols are drawn 24 by 24, in lines. Their colours are in map.css.
const SKILLS = {
  listening: {
    name: "Listening",
    icon: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="5" height="8" rx="2"/><rect x="16.5" y="13" width="5" height="8" rx="2"/>',
  },
  reading: {
    name: "Reading",
    icon: '<path d="M12 6C9 4 5.5 4 2.5 5v14c3-1 6.5-1 9.5 1 3-2 6.5-2 9.5-1V5c-3-1-6.5-1-9.5 1zM12 6v14"/>',
  },
  writing: {
    name: "Writing",
    icon: '<path d="M4 20l1.5-5.5 11-11 4 4-11 11zM14 6l4 4"/>',
  },
  speaking: {
    name: "Speaking",
    icon: '<path d="M3 4h18v12H11l-5 5v-5H3zM8 10h.01M12 10h.01M16 10h.01"/>',
  },
};
const skillLabels = mode =>
  el(
    "span",
    { class: "skills" },
    ...GAMES[mode].skills.map(id =>
      el("span", { class: "skill " + id }, svgEl(`<svg viewBox="0 0 24 24" aria-hidden="true">${SKILLS[id].icon}</svg>`), SKILLS[id].name),
    ),
  );
// Each game's icon is art/icons/<its id here>.webp.
// how: how to play, shown before the game starts. keys: how to play with a keyboard, which is left out on phones and tablets.
// howAll: for games that can also ask for every word that belongs to a clue, in sets with questions. words: they show words, so pictures aren't needed.
// cards: for learning the words, so there's no score, and the Help menu can show how words are said and what they mean.
// pairs: the words a game can use, when it can't use them all. min: how many it needs. size: words per round, when the set doesn't decide.
// skills: what it helps students practise, from SKILLS, shown under its name on the map. Give one, or two if it needs both.
const GAMES = {
  list: {
    group: "Learn the words",
    name: "Word list",
    skills: ["listening", "reading"],
    how: "Tap a card to hear the word.",
    cards: true,
    min: 1,
    start: g => wordList(g),
  },
  flash: {
    group: "Learn the words",
    name: "Flash cards",
    skills: ["speaking"],
    how: "Say the word, then tap the card to check.",
    cards: true,
    min: 1,
    start: g => flashStart(g),
  },
  wheel: {
    group: "Learn the words",
    name: "Random wheel",
    skills: ["reading", "speaking"],
    how: "Spin, then read the word aloud.",
    cards: true,
    size: 12,
    start: g => wheelGame(g),
  },
  pairs: {
    group: "Match and choose",
    name: "Matching pairs",
    skills: ["reading"],
    timeOnly: true, // every pair is found in the end, so the score is always full
    how: "Turn over two cards. Match each word to its picture.",
    start: g => pairsRound(g),
  },
  match: {
    group: "Match and choose",
    name: "Match up",
    skills: ["reading"],
    how: "Drag each word to its picture.",
    start: g => matchRound(g),
  },
  quiz: {
    group: "Match and choose",
    name: "Quiz",
    skills: ["reading"],
    how: "Tap the word that matches the picture.",
    start: g => quizGame(g),
  },
  listen: {
    group: "Match and choose",
    name: "Listen and choose",
    skills: ["listening", "reading"],
    how: "Listen, then tap the word you hear.",
    start: g => listenGame(g),
  },
  train: {
    group: "Match and choose",
    name: "Word train",
    skills: ["listening"],
    how: "Listen, then tap the pictures in the order you heard.",
    pairs: set => unique(set.pairs.filter(ready)),
    min: 4,
    start: g => trainGame(g),
  },
  label: {
    group: "Match and choose",
    name: "Labelled diagram",
    skills: ["reading"],
    how: "Drag each word to its place.",
    pairs: diagramPairs,
    start: g => diagramGame(g),
  },
  race: {
    group: "Action games",
    name: "Word race",
    skills: ["reading"],
    how: "Tap the lane with the right word.",
    keys: "Or use the arrow keys.",
    start: g => raceGame(g),
  },
  balloon: {
    group: "Action games",
    name: "Balloon pop",
    skills: ["reading"],
    how: "Pop the balloon with the right word.",
    howAll: { text: "Pop only the balloons that belong.", words: true },
    start: g => balloonGame(g),
  },
  mole: {
    group: "Action games",
    name: "Whack-a-mole",
    skills: ["reading"],
    how: "Tap the mole with the right word.",
    howAll: { text: "Tap only the moles that belong.", words: true },
    start: g => moleGame(g),
  },
  ninja: {
    group: "Action games",
    name: "Picture ninja",
    skills: ["reading"],
    how: "Swipe the picture that matches the word.",
    howAll: { text: "Swipe only the pictures that belong." },
    start: g => ninjaGame(g),
  },
  miner: {
    group: "Action games",
    name: "Word miner",
    skills: ["reading"],
    how: "Tap when the claw points at the right picture.",
    keys: "Or press the space bar.",
    start: g => minerGame(g),
  },
  maze: {
    group: "Action games",
    name: "Maze chase",
    skills: ["reading"],
    how: "Swipe to reach the right word. Avoid the ghosts!",
    keys: "Or use the arrow keys.",
    start: g => mazeGame(g),
  },
  alien: {
    group: "Action games",
    name: "Alien escape",
    skills: ["reading"],
    how: "Tap the airlock with the right picture before you run into the wall. Don't let the alien catch you!",
    keys: "Or use the arrow keys.",
    start: g => alienGame(g),
  },
  plane: {
    group: "Action games",
    name: "Airplane",
    skills: ["reading"],
    how: "Slide up and down to fly into the right word.",
    keys: "Or use the arrow keys.",
    start: g => planeGame(g),
  },
  fishing: {
    group: "Action games",
    name: "Fishing pond",
    skills: ["listening"],
    how: "Hold to drop the hook. Let go to lift it. Catch the word you hear!",
    keys: "Or hold the space bar.",
    start: g => fishingGame(g),
  },
  stacker: {
    group: "Action games",
    name: "Tteok stacker",
    skills: ["writing"],
    how: "Tap the syllables in order to stack the word.",
    pairs: set => set.pairs.filter(stackable),
    min: 4,
    start: g => stackerGame(g),
  },
  // Its id is still "stall", from when it was a snack stall, so that links and best scores work.
  stall: {
    group: "Action games",
    name: "Toy shop",
    skills: ["reading"],
    how: "Tap the toy the customer wants. Be quick!",
    start: g => toyShopGame(g),
  },
  shootout: {
    group: "Action games",
    name: "Penalty shootout",
    skills: ["reading"],
    how: "Tap the matching picture to score a goal.",
    start: g => shootoutGame(g),
  },
  anagram: {
    group: "Spell and build",
    name: "Anagram",
    skills: ["writing"],
    how: "Tap the syllables in order.",
    pairs: set => set.pairs.filter(p => ready(p) && syllables(clean(p.word)).length > 1),
    min: 1,
    start: g => orderGame(g, syllableParts, p => p.word),
  },
  spell: {
    group: "Spell and build",
    name: "Spell the word",
    skills: ["writing"],
    how: "Tap the letters in order.",
    min: 1,
    start: g => spellGame(g),
  },
  write: {
    group: "Spell and build",
    name: "Write the word",
    skills: ["writing"],
    how: "Start at the dot and follow the arrow to write each stroke.",
    pairs: set => set.pairs.filter(p => ready(p) && syllables(clean(p.word)).length <= 5), // longer ones take too long to write
    min: 1,
    start: g => writeGame(g),
  },
  syllables: {
    group: "Spell and build",
    name: "Remember the syllables",
    skills: ["writing"],
    how: "Remember the word, then tap its syllables in order.",
    min: 1,
    start: g => spellGame(g, { secret: true, whole: true }),
  },
  remember: {
    group: "Spell and build",
    name: "Remember the spelling",
    skills: ["writing"],
    how: "Remember the word, then tap its letters in order.",
    min: 1,
    start: g => spellGame(g, { secret: true }),
  },
  complete: {
    group: "Spell and build",
    name: "Complete the sentence",
    skills: ["reading"],
    how: "Tap the missing word.",
    pairs: set => withSentence(set).filter(p => clean(p.sentence).includes(clean(p.word))),
    min: 1,
    start: g => quizGame(g, true),
  },
  unjumble: {
    group: "Spell and build",
    name: "Unjumble",
    skills: ["reading", "writing"],
    how: "Tap the words in order.",
    pairs: set => withSentence(set).filter(p => chunksOf(p.sentence).length > 1),
    min: 1,
    start: g => orderGame(g, sentenceParts, p => p.sentence),
  },
};
const wordsIn = (set, mode) => (GAMES[mode].pairs ? GAMES[mode].pairs(set) : set.pairs.filter(ready));
const gamesFor = set => Object.keys(GAMES).filter(m => wordsIn(set, m).length >= (GAMES[m].min || 2));
