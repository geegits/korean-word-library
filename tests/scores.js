// Checks that only words that are right first time score, by playing a few games with wrong answers. test_screens.py runs this.
const problems = [];
const wait = ms => new Promise(done => setTimeout(done, ms));
const until = async ready => {
  for (let i = 0; i < 100 && !ready(); i++) await wait(100);
  if (!ready()) throw new Error(`Waited too long: ${ready}`);
};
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
chosen = "moon";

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
    await wait(3300); // the sad face, then the ball goes back
  }
  const before = G.left;
  await kick(true);
  await until(() => G.left !== before || document.querySelector(".panel"));
  expect(`Penalty shootout, word ${i + 1}`, Math.max(0, i - 1));
}
await until(() => document.querySelector(".panel"));
const end = document.querySelector(".panel").innerText;
if (!end.includes(`${G.total - 2}/${G.total}`) || end.includes("Well done")) problems.push(`Penalty shootout ends with “${end}”`);

// Find the match keeps its own list of words.
await start(sets.find(s => gamesFor(s).includes("find")), "find");
const flying = () => document.querySelector("#stage:not(.wait) .fly img");
const tapMatch = right => {
  const { word } = G.all.find(p => p.img === flying().getAttribute("src"));
  all(".tile:not(.gone)").find(t => (t.word === word) === right).click();
};
await until(flying);
tapMatch(false);
await wait(2400);
tapMatch(true);
expect("Find the match, second try", 0);
await until(() => !flying());
await until(flying);
tapMatch(true);
expect("Find the match, first try", 1);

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
await wait(2200);
await pop(true);
expect("Balloon pop, after a wrong one", 0);
await pop(true);
expect("Balloon pop, the next one", 1);

// Losing a heart without choosing a word doesn't cost a point.
G.lives = 3;
loseHeart(G);
if (G.slips) problems.push("Losing a heart without a wrong word costs a point");
return { problems };
