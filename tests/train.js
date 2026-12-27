// Plays Word train to the end, with one wrong answer. test_screens.py runs this.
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
chosen = "moon";

// Word train: the second word tapped first, then every train filled in order.
muted = false;
speak = () => {};
await start(sets.find(s => s.pairs.length > 9 && gamesFor(s).includes("train")), "train");
const after = G.after;
G.after = (ms, fn) => after(ms / 4, fn); // so that it doesn't take a minute
const carriages = () => all(".carriage").length,
  rider = word => all(".rider:not(.aboard)").find(c => c.word === word),
  boarding = () => document.querySelector(".riders:not(.wait)");
let aboardBefore = 0,
  sizeBefore = 0;
while (aboardBefore < G.total) {
  await until(boarding);
  const size = carriages(),
    words = G.left.slice(0, size).map(p => p.word);
  if (size < Math.max(2, sizeBefore)) problems.push(`Word train: a train of ${size} after one of ${sizeBefore}`);
  if (words.some(w => all(".rider").filter(c => c.word === w).length !== 1)) problems.push("Word train: a picture is missing, or there twice");
  if (!aboardBefore) {
    rider(words[1]).click();
    expect("Word train, the second word first", 0);
  }
  words.forEach(w => rider(w).click());
  aboardBefore += size;
  sizeBefore = size;
  expect(`Word train, after ${aboardBefore}`, aboardBefore - 1);
  await until(() => !boarding());
  await until(() => document.querySelector(".panel") || (boarding() && !document.querySelector(".aboard")));
}
await until(() => document.querySelector(".panel"));
if (!document.querySelector(".panel").innerText.includes(`${G.total - 1}/${G.total}`)) problems.push("Word train ends with the wrong score");
return { problems };
