// Checks that only words that are right first time score, by playing a few games with wrong answers. test_screens.py runs this once for
// each part, at the same time.
const problems = [];
const expect = (what, score) => {
  if (G.score !== score) problems.push(`${what}: the score is ${G.score}, not ${score}`);
};
const start = async (set, mode) => {
  play(set, mode);
  await until(() => document.querySelector(".intro .go"));
  document.querySelector(".intro .go").click();
};
const all = where => [...document.querySelectorAll(where)];
muted = true;
race(4);
chosen = "moon";

if (DEVICE.part === "shootout") {
  // To the end, with two words wrong first time.
  const shootout = sets.find(s => gamesFor(s).includes("shootout"));
  await start(shootout, "shootout");
  const kick = async right => {
    const [{ word }] = G.left;
    await until(() => !G.paused && G.step && all(".aim:not(:disabled)").length && !document.querySelector(".aim.scored"));
    all(".aim:not(:disabled)").find(b => (b.word === word) === right).click();
  };
  for (let i = 0; i < G.total; i++) {
    if (i < 2) {
      const { lives } = G;
      await kick(false);
      await until(() => G.lives < lives);
      await until(() => !G.losing && !G.jobs.length); // the sad face, then the ball goes back
    }
    const before = G.left;
    await kick(true);
    await until(() => G.left !== before || document.querySelector(".panel"));
    expect(`Penalty shootout, word ${i + 1}`, Math.max(0, i - 1));
  }
  await until(() => document.querySelector(".panel"));
  const end = document.querySelector(".panel").innerText;
  if (!end.includes(`${G.total - 2}/${G.total}`) || end.includes("Well done")) problems.push(`Penalty shootout ends with “${end}”`);
}

if (DEVICE.part === "balloon") {
  // A round that asks for every word that belongs: a wrong one costs the point for the next one found.
  const round = sets.find(s => questionsFor(s, "balloon").length);
  await start(round, "balloon");
  await until(() => G.toFind && G.step && all(".balloon").length);
  const pop = async right => {
    const wanted = () => all(".balloon:not(.pop)").find(b => !b.hidden && !b.found && G.toFind.some(q => q.word === b.word) === right);
    await until(() => !G.paused && wanted());
    wanted().click();
  };
  await pop(false);
  await until(() => G.lives === 2);
  await until(() => !G.losing);
  await pop(true);
  expect("Balloon pop, after a wrong one", 0);
  await pop(true);
  expect("Balloon pop, the next one", 1);

  // Losing a heart without choosing a word doesn't cost a point.
  G.lives = 3;
  loseHeart(G);
  let held;
  const { freeze } = G;
  G.freeze = still => freeze((held = still));
  await until(() => G.paused);
  await wait(100);
  if (!held) problems.push("The balloons go on moving behind the broken heart");
  if (G.slips) problems.push("Losing a heart without a wrong word costs a point");
}

if (DEVICE.part === "diagram") {
  // The word put in the wrong place loses its point, not the one that belongs there.
  await start(sets.find(s => gamesFor(s).includes("label")), "label");
  await until(() => !G.paused && all(".dot").length);
  const tag = word => all(".tag").find(t => t.word === word),
    dot = word => all(".dot").find(d => d.pair.word === word),
    put = async (word, place) => {
      await until(() => !G.paused);
      tag(word).dispatchEvent(new MouseEvent("click", { bubbles: true }));
      dot(place).click();
    };
  const [a, b] = G.all.map(p => p.word);
  await put(a, b);
  // Still chosen after a mistake, so this lets go of it first.
  tag(a).dispatchEvent(new MouseEvent("click", { bubbles: true }));
  await put(b, b);
  expect("Labelled diagram, a word that wasn't mistaken", 1);
  await put(a, a);
  expect("Labelled diagram, the word that was wrong first", 1);

  // The game waits when the iPad locks, and a double tap on START doesn't reach what's under it.
  const race = sets.find(s => gamesFor(s).includes("quiz"));
  await start(race, "quiz");
  if (!tooSoon({ timeStamp: performance.now() })) problems.push("A second tap on START chooses an answer");
  if (tooSoon({ timeStamp: performance.now() + 500 })) problems.push("Taps stay off for too long");
  await until(() => !G.paused);
  Object.defineProperty(document, "hidden", { configurable: true, get: () => true });
  document.dispatchEvent(new Event("visibilitychange"));
  if (!G.paused || !document.querySelector(".panel")) problems.push("The game goes on when the iPad is locked");
  delete document.hidden;
}
if (DEVICE.part === "app") {
  // On the home screen, app-links.js clicks for the second of two quick taps by itself.
  await start(sets.find(s => gamesFor(s).includes("quiz")), "quiz");
  await until(() => !G.paused && all(".tile").length);
  const wrong = all(".tile").find(b => b.textContent !== G.left[0].word),
    tap = () => {
      for (const type of ["touchstart", "touchend"]) {
        const e = new Event(type, { bubbles: true, cancelable: true }),
          touches = [{ clientX: 200, clientY: 200 }];
        Object.defineProperties(e, { changedTouches: { value: touches }, touches: { value: touches } });
        wrong.dispatchEvent(e);
      }
    };
  screenChanged();
  tap();
  tap();
  if (G.missed.size) problems.push("A double tap on START chooses an answer");
  changedAt -= 1000;
  tap();
  tap();
  if (!G.missed.size) problems.push("Quick taps in a game are missed");
}
if (DEVICE.part === "letters") {
  // Where the coloured letter starts and ends, from the top. Some of these touch another letter, and some are in pieces.
  await document.fonts.ready;
  for (const [syllable, last, top, end] of [["북", true, 0.54, 0.75], ["숲", true, 0.52, 0.75], ["쌓", true, 0.44, 0.76], ["흙", true, 0.54, 0.75], ["문", true, 0.52, 0.75], ["팍", false, 0.2, 0.5], ["로", false, 0.2, 0.56], ["료", false, 0.2, 0.56], ["숲", false, 0.17, 0.42]]) {
    const [, y, , h] = inColour(syllable, last).at;
    if (Math.abs(y - top) > 0.05 || Math.abs(y + h - end) > 0.05) problems.push(`${syllable}: coloured from ${y.toFixed(2)} to ${(y + h).toFixed(2)}`);
  }
  const said = { 읽고: "일꼬", 낡고: "날꼬", 갉고: "갈꼬", 닭고기: "닥꼬기", 여덟도: "여덜도", "여덟 시": "여덜 씨", 넓다: "널따", 떫다: "떨따" };
  for (const [word, right] of Object.entries(said)) if (pronounce(word) !== right) problems.push(`${word} is said ${pronounce(word)}, not ${right}`);
}
return { problems };
