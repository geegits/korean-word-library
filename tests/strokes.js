// Checks Write the word: that every syllable in the word sets can be written, by drawing each of its strokes a little untidily,
// and that strokes in the wrong order or going backwards are noticed. test_screens.py runs this.
const problems = [];
const wait = ms => new Promise(done => setTimeout(done, ms));
const until = async ready => {
  for (let i = 0; i < 100 && !ready(); i++) await wait(100);
  if (!ready()) throw new Error(`Waited too long: ${ready}`);
};
const all = [...new Set(sets.flatMap(s => GAMES.write.pairs(s)).flatMap(p => syllables(clean(p.word))))];
// Every letter there is as well, so that a new word can't have one that's missing.
JAMO[0].forEach((_, i) => all.push(compose([JAMO[0][i], "ㅏ"]), compose([JAMO[0][i], "ㅜ", "ㄴ"])));
JAMO[1].forEach(v => all.push(compose(["ㅇ", v]), compose(["ㄱ", v, "ㅇ"])));
JAMO[2].slice(1).forEach(last => all.push(compose(["ㅁ", "ㅏ", last])));
const untidy = points => evenly(points, 20).map(([x, y], i) => [x + 3 * Math.sin(i / 4), y + 3 * Math.cos(i / 4)]);
for (const syllable of new Set(all)) {
  const strokes = strokesOf(syllable);
  strokes.forEach(({ points, either }, i) => {
    const name = `${syllable}, stroke ${i + 1}`;
    if (points.some(p => p.some(n => !(n >= 3 && n <= 97)))) problems.push(`${name} is off the paper`);
    const one = checkStroke(untidy(points), strokes, i);
    if (one !== "right") problems.push(`${name}: ${one}`);
    const back = checkStroke([...points].reverse(), strokes, i);
    if (back === "right") problems.push(`${name} can be written backwards`);
    if (either) {
      // ㅈ or ㅊ, written the other way.
      const other = otherWay(strokes, i);
      for (let n = i; n < i - either.step + either.both[1].length; n++) {
        const result = checkStroke(untidy(other[n].points), n === i ? strokes : other, n);
        if (result !== "right" && !(n === i && result === "other")) problems.push(`${name}, the other way, stroke ${n + 1}: ${result}`);
      }
      const back = checkStroke(untidy(points), other, i);
      if (back !== "right" && back !== "other") problems.push(`${name}, back to the first way: ${back}`);
      if (JSON.stringify(otherWay(other, i)) !== JSON.stringify(strokes)) problems.push(`${name}: changing twice isn't the same`);
    }
    strokes.slice(i + 1).forEach((later, n) => {
      if (["right", "other"].includes(checkStroke(later.points, strokes, i))) problems.push(`${name}: stroke ${i + n + 2} can be written instead`);
    });
  });
}

// One word in the real game, with one stroke out of order.
muted = true;
chosen = "moon";
play(sets.find(s => gamesFor(s).includes("write")), "write");
await until(() => document.querySelector(".intro .go"));
document.querySelector(".intro .go").click();
await until(() => document.querySelector(".paper .now"));
const draw = points => {
  const paper = document.querySelector(".paper"),
    m = paper.querySelector("svg").getScreenCTM();
  const send = (where, type, [x, y]) =>
    where.dispatchEvent(
      new PointerEvent(type, { bubbles: true, pointerId: 5, pointerType: "touch", buttons: 1, clientX: x * m.a + m.e, clientY: y * m.d + m.f }),
    );
  const path = evenly(points, 20);
  send(paper, "pointerdown", path[0]);
  path.forEach(p => send(window, "pointermove", p));
  send(window, "pointerup", path.at(-1));
};
const [word] = G.left;
let wrong = true;
for (const syllable of syllables(word.word)) {
  await until(() => document.querySelector(".syl.now")?.textContent === syllable && document.querySelector(".paper .now"));
  const strokes = strokesOf(syllable);
  if (wrong) {
    // Writing stops "Show me", which can then be seen again.
    const show = [...document.querySelectorAll(".write-help .btn")].at(-1),
      demo = () => document.querySelector(".demo");
    show.click();
    if (demo().children.length !== strokes.length) problems.push("Show me doesn't show every stroke");
    draw([[90, 90], [70, 95]]); // prettier-ignore
    demo().getAnimations().forEach(a => a.finish());
    show.click();
    await wait(200);
    if (getComputedStyle(demo()).opacity !== "1") problems.push("Show me can't be seen after it's interrupted");
    draw(strokes[1].points);
    if (!document.querySelector(".tell").textContent.includes("Stroke 1")) problems.push("A stroke out of order isn't noticed");
    wrong = false;
  }
  strokes.forEach((s, i) => {
    draw(s.points);
    if (document.querySelectorAll(".paper .ink").length !== i + 1) problems.push(`${syllable}: stroke ${i + 1} isn't drawn`);
  });
}
await until(() => G.left[0] !== word);
if (G.score !== 0) problems.push("A word with a stroke out of order scores");

// Both ways to write ㅈ are shown, and neither is the main one. Tapping one gives its arrows, and either can be written.
const real = GAMES.write.pairs,
  has = p => letters(syllables(p.word)[0])[0] === "ㅈ",
  set = sets.find(s => gamesFor(s).includes("write") && real(s).some(has));
GAMES.write.pairs = s => real(s).filter(has).slice(0, 1);
play(set, "write");
GAMES.write.pairs = real;
document.querySelector(".intro .go").click();
await until(() => document.querySelector(".either button"));
const buttons = () => [...document.querySelectorAll(".either button")],
  chosenWay = () => buttons().findIndex(b => b.getAttribute("aria-pressed") === "true"),
  ghosts = () => document.querySelectorAll(".paper .ghost").length,
  arrows = () => document.querySelectorAll(".paper .now").length,
  two = ghosts();
if (buttons().map(b => b.lastChild.textContent).join() !== "2 strokes,3 strokes") problems.push("ㅈ isn't shown both ways");
if (chosenWay() !== -1 || arrows()) problems.push("One way to write ㅈ is picked already");
buttons()[1].click();
if (chosenWay() !== 1 || !arrows() || ghosts() !== two + 1 || document.querySelector(".demo").children.length) problems.push("Tapping 3 strokes doesn't just give its arrows");
buttons()[0].click();
if (chosenWay() !== 0 || !arrows() || ghosts() !== two) problems.push("Tapping 2 strokes doesn't give its arrows");
const jieut = strokesOf(syllables(G.left[0].word)[0]);
otherWay(jieut, 0).slice(0, 3).forEach(s => draw(s.points));
if (document.querySelectorAll(".paper .ink").length !== 3) problems.push("ㅈ can't be written in 3 strokes when 2 are shown");
if (!document.querySelector(".either").hidden) problems.push("Both ways stay after ㅈ is written");
return { problems, syllables: new Set(all).size };
