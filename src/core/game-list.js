/* ---------- the list of games ---------- */
const withSentence = set => set.pairs.filter(p => ready(p) && clean(p.sentence));
// Each game's icon is art/icons/<its id here>.webp.
// how: how to play, shown before the game starts. keys: how to play with a keyboard, which is left out on phones and tablets.
// howAll: for games that can also ask for every word that belongs to a clue, in sets with questions. words: they show words, so pictures aren't needed.
// cards: for learning the words, so there's no score, and the Help menu can show how words are said and what they mean.
// pairs: the words a game can use, when it can't use them all. min: how many it needs. size: words per round, when the set doesn't decide.
const GAMES = {
  list: {
    group: "Learn the words",
    name: "Word list",
    how: "Tap a card to hear the word.",
    cards: true,
    min: 1,
    start: g => wordList(g),
  },
  flash: {
    group: "Learn the words",
    name: "Flash cards",
    how: "Say the word, then tap the card to check.",
    cards: true,
    min: 1,
    start: g => flashStart(g),
  },
  wheel: {
    group: "Learn the words",
    name: "Random wheel",
    how: "Spin, then read the word aloud.",
    cards: true,
    size: 12,
    start: g => wheelGame(g),
  },
  pairs: {
    group: "Match and choose",
    name: "Matching pairs",
    timeOnly: true, // every pair is found in the end, so the score is always full
    how: "Turn over two cards. Match each word to its picture.",
    start: g => pairsRound(g),
  },
  match: {
    group: "Match and choose",
    name: "Match up",
    how: "Drag each word to its picture.",
    start: g => matchRound(g),
  },
  quiz: {
    group: "Match and choose",
    name: "Quiz",
    how: "Tap the word that matches the picture.",
    start: g => quizGame(g),
  },
  listen: {
    group: "Match and choose",
    name: "Listen and choose",
    how: "Listen, then tap the word you hear.",
    start: g => listenGame(g),
  },
  train: {
    group: "Match and choose",
    name: "Word train",
    how: "Listen, then tap the pictures in the order you heard.",
    pairs: set => unique(set.pairs.filter(ready)),
    min: 4,
    start: g => trainGame(g),
  },
  label: {
    group: "Match and choose",
    name: "Labelled diagram",
    how: "Drag each word to its place.",
    pairs: diagramPairs,
    start: g => diagramGame(g),
  },
  race: {
    group: "Action games",
    name: "Word race",
    how: "Tap the lane with the right word.",
    keys: "Or use the arrow keys.",
    start: g => raceGame(g),
  },
  balloon: {
    group: "Action games",
    name: "Balloon pop",
    how: "Pop the balloon with the right word.",
    howAll: { text: "Pop only the balloons that belong.", words: true },
    start: g => balloonGame(g),
  },
  mole: {
    group: "Action games",
    name: "Whack-a-mole",
    how: "Tap the mole with the right word.",
    howAll: { text: "Tap only the moles that belong.", words: true },
    start: g => moleGame(g),
  },
  ninja: {
    group: "Action games",
    name: "Picture ninja",
    how: "Swipe the picture that matches the word.",
    howAll: { text: "Swipe only the pictures that belong." },
    start: g => ninjaGame(g),
  },
  miner: {
    group: "Action games",
    name: "Word miner",
    how: "Tap when the claw points at the right picture.",
    keys: "Or press the space bar.",
    start: g => minerGame(g),
  },
  maze: {
    group: "Action games",
    name: "Maze chase",
    how: "Swipe to reach the right word. Avoid the ghosts!",
    keys: "Or use the arrow keys.",
    start: g => mazeGame(g),
  },
  alien: {
    group: "Action games",
    name: "Alien escape",
    how: "Tap the airlock with the right picture before you run into the wall. Don't let the alien catch you!",
    keys: "Or use the arrow keys.",
    start: g => alienGame(g),
  },
  plane: {
    group: "Action games",
    name: "Airplane",
    how: "Slide up and down to fly into the right word.",
    keys: "Or use the arrow keys.",
    start: g => planeGame(g),
  },
  fishing: {
    group: "Action games",
    name: "Fishing pond",
    how: "Hold to drop the hook. Let go to lift it. Catch the word you hear!",
    keys: "Or hold the space bar.",
    start: g => fishingGame(g),
  },
  stacker: {
    group: "Action games",
    name: "Tteok stacker",
    how: "Tap the syllables in order to stack the word.",
    pairs: set => set.pairs.filter(stackable),
    min: 4,
    start: g => stackerGame(g),
  },
  // Its id is still "stall", from when it was a snack stall, so that links and best scores work.
  stall: {
    group: "Action games",
    name: "Toy shop",
    how: "Tap the toy the customer wants. Be quick!",
    start: g => toyShopGame(g),
  },
  shootout: {
    group: "Action games",
    name: "Penalty shootout",
    how: "Tap the matching picture to score a goal.",
    start: g => shootoutGame(g),
  },
  anagram: {
    group: "Spell and build",
    name: "Anagram",
    how: "Tap the syllables in order.",
    pairs: set => set.pairs.filter(p => ready(p) && syllables(clean(p.word)).length > 1),
    min: 1,
    start: g => orderGame(g, syllableParts, p => p.word),
  },
  spell: {
    group: "Spell and build",
    name: "Spell the word",
    how: "Tap the letters in order.",
    min: 1,
    start: g => spellGame(g),
  },
  write: {
    group: "Spell and build",
    name: "Write the word",
    how: "Start at the dot and follow the arrow to write each stroke.",
    pairs: set => set.pairs.filter(p => ready(p) && syllables(clean(p.word)).length <= 5), // longer ones take too long to write
    min: 1,
    start: g => writeGame(g),
  },
  syllables: {
    group: "Spell and build",
    name: "Remember the syllables",
    how: "Remember the word, then tap its syllables in order.",
    min: 1,
    start: g => spellGame(g, { secret: true, whole: true }),
  },
  remember: {
    group: "Spell and build",
    name: "Remember the spelling",
    how: "Remember the word, then tap its letters in order.",
    min: 1,
    start: g => spellGame(g, { secret: true }),
  },
  complete: {
    group: "Spell and build",
    name: "Complete the sentence",
    how: "Tap the missing word.",
    pairs: set => withSentence(set).filter(p => clean(p.sentence).includes(clean(p.word))),
    min: 1,
    start: g => quizGame(g, true),
  },
  unjumble: {
    group: "Spell and build",
    name: "Unjumble",
    how: "Tap the words in order.",
    pairs: set => withSentence(set).filter(p => chunksOf(p.sentence).length > 1),
    min: 1,
    start: g => orderGame(g, sentenceParts, p => p.sentence),
  },
};
const wordsIn = (set, mode) => (GAMES[mode].pairs ? GAMES[mode].pairs(set) : set.pairs.filter(ready));
const gamesFor = set => Object.keys(GAMES).filter(m => wordsIn(set, m).length >= (GAMES[m].min || 2));
