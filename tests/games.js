// Starts every game and makes every worksheet, for every set, and reports any errors.
// Open "Preview games" from the word editor, then paste this into the browser's console.
(async () => {
  const errors = [];
  const wait = ms => new Promise(done => setTimeout(done, ms));
  const wasMuted = muted;
  const logError = console.error;
  addEventListener("error", e => errors.push(e.message));
  console.error = (...args) => errors.push(args.map(String).join(" "));
  muted = true;
  let games = 0;
  let sheets = 0;
  for (const set of sets) {
    for (const mode of gamesFor(set)) {
      play(set, mode);
      $(".go").click();
      await wait(120);
      for (let i = 0; i < 5; i++) G.step?.(0.05); // without waiting for its pictures, as a student's game does
      games++;
    }
    const words = await Promise.all(set.pairs.map(async p => ({ word: p.word, emoji: p.emoji, im: await loadPic(p) })));
    for (const [, sheet] of sheetsFor(words.map(w => clean(w.word)))) {
      if (words.length < sheet.min) continue;
      if (!(await makePdf(sheet.make(set.title, words, setLink(set)))).size) errors.push(`${set.title}: ${sheet.name} is empty`);
      sheets++;
    }
  }
  home();
  muted = wasMuted;
  console.error = logError;
  return { games, sheets, errors };
})();
