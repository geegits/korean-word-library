// The rules for the space around the edges of a screen. test_screens.py runs this on each device in its list, given here
// as DEVICE. The page starts below the clock. corner: how round the screen's corners are.
const SPACE = 8; // between a box and the curve of the screen's corner
const GAP = 24; // the most empty space above the first thing on a page
const problems = [];
let pages = 0;
const wait = ms => new Promise(done => setTimeout(done, ms));
const round = n => Math.round(n * 10) / 10;

const shown = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length > 0;
const isBox = e => {
  const s = getComputedStyle(e);
  return parseFloat(s.borderBottomWidth) > 0 || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor);
};
const describe = e => `“${(e.innerText || e.getAttribute("aria-label") || "").trim().split("\n")[0].slice(0, 24)}” (${e.tagName.toLowerCase()}.${[...e.classList].join(".")})`;

// How far a box is from the edge of the screen at its bottom corners, following the curve of both.
function room(e) {
  const b = e.getBoundingClientRect(),
    curve = Math.min(parseFloat(getComputedStyle(e).borderBottomLeftRadius) || 0, b.width / 2, b.height / 2),
    R = DEVICE.corner,
    up = innerHeight - b.bottom + curve; // to the middle of the box's own curve
  return Math.min(
    ...[b.left, innerWidth - b.right].map(side => {
      const across = side + curve;
      return across < R && up < R ? R - Math.hypot(R - across, R - up) - curve : Math.min(across, up) - curve;
    }),
  );
}

function check(page, things) {
  pages++;
  const say = text => problems.push(`${page}: ${text}`),
    seen = things.filter(shown);
  if (!seen.length) return say("nothing to check");
  if (document.documentElement.scrollWidth > innerWidth) say("wider than the screen");
  return { say, seen };
}
function checkTop(page, things) {
  const { say, seen } = check(page, things) || {};
  if (!seen) return;
  const first = seen.reduce((a, b) => (a.getBoundingClientRect().top <= b.getBoundingClientRect().top ? a : b)),
    top = first.getBoundingClientRect().top;
  if (top < 0) say(`${describe(first)} is ${round(-top)} above the top of the page`);
  if (top > GAP) say(`${round(top)} of empty space above ${describe(first)}. The most is ${GAP}`);
}
function checkCorners(page, things) {
  const { say, seen } = check(page, things) || {};
  if (!seen) return;
  for (const e of seen) {
    const b = e.getBoundingClientRect();
    if (b.top >= innerHeight) continue;
    if (room(e) < SPACE) say(`${describe(e)} is ${round(room(e))} from the edge or the corner of the screen. The least is ${SPACE}`);
  }
}

// Not the drawings on the map, or anything that fills the width of the screen, such as the bar at the top.
const boxes = where =>
  [...where.querySelectorAll("*")].filter(e => !e.closest("svg, .map *") && e.offsetWidth < document.documentElement.clientWidth && isBox(e));
const words = where => [...where.querySelectorAll("h1, h2, p, button")];
async function checkPage(name) {
  await wait(250);
  scrollTo(0, 0);
  checkTop(name, [...boxes(app), ...words(app)]);
  scrollTo(0, 1e6);
  await wait(30);
  checkCorners(name, boxes(app));
}

muted = true;
// iPhones and iPads lay theirs over the page, so it takes no space.
document.head.append(el("style", {}, "::-webkit-scrollbar { display: none; }"));
await wait(300);
await checkPage("Choosing a character");
document.querySelector(".friends button").click();
await checkPage("Choosing a level");
for (const level of [...new Set(sets.map(s => s.level))]) {
  setList(level);
  await checkPage(`The sets in ${level}`);
}
// Held sideways, an iPad shows every level with nothing to scroll.
home();
await wait(100);
if (DEVICE.width > 1000 && document.documentElement.scrollHeight > innerHeight) problems.push("The levels don't fit on the screen");

// Every lesson from start to finish, with nothing to scroll and every button in place.
learnPage();
await checkPage("Learn");
for (const [id, lesson] of Object.entries(LESSONS)) {
  const { name } = lesson;
  for (const word of wordsOf(lesson)) {
    if (!lessonWord(word).img) problems.push(`${name}: ${word} has no picture`);
    if (!CLIPS[word]) problems.push(`${name}: ${word} has no recording`);
  }
  for (const { word, wrong } of lesson.ask) if (wrong.includes(pronounce(word))) problems.push(`${name}: a wrong answer for ${word} is right`);
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  const next = () => app.querySelector(".lesson-foot .main"),
    checkLesson = async what => {
      await checkPage(`${name}, ${what}`);
      if (document.documentElement.scrollHeight > innerHeight) problems.push(`${name}, ${what}: taller than the screen by ${document.documentElement.scrollHeight - innerHeight}`);
    };
  await checkLesson("hear it");
  next().click();
  await wait(2300);
  if (!app.querySelector(".sat")) problems.push(`${name}: the letter doesn't hop by itself`);
  await checkLesson("watch it");
  for (const { word, hop } of lesson.try.words) {
    next().click();
    if (!next().disabled) problems.push(`${name}: ${word} can be skipped`);
    const tile = app.querySelector(".carry"),
      middle = e => (({ left, top, width, height }) => ({ clientX: left + width / 2, clientY: top + height / 2 }))(e.getBoundingClientRect()),
      touch = (type, at) => (type === "pointerdown" ? tile : window).dispatchEvent(new PointerEvent(type, { pointerId: 7, buttons: 1, bubbles: true, ...at }));
    const { height } = tile.getBoundingClientRect(),
      part = height / tile.parentElement.offsetHeight;
    if (part < 0.08 || part > 0.35) problems.push(`${name}: the last letter in ${word} isn't picked out properly`);
    const drag = to => (touch("pointerdown", middle(tile)), touch("pointermove", to), touch("pointerup", to));
    drag({ clientX: 5, clientY: 5 });
    if (!next().disabled) problems.push(`${name}: ${word} accepts the wrong place`);
    drag(middle(app.querySelector(".empty-seat")));
    if (next().disabled) problems.push(`${name}: ${word} can't be dragged`);
    const now = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent);
    if (now.slice(hop, hop + 2).join("") !== [...pronounce(word)].slice(hop, hop + 2).join("")) problems.push(`${name}: ${word} becomes ${now.join("")}`);
    await checkLesson(word);
  }
  for (const { word } of lesson.ask) {
    next().click();
    const choices = [...app.querySelectorAll(".ways-said .btn")];
    choices.find(b => b.textContent === `[${pronounce(word)}]`).click();
    if (next().disabled) problems.push(`${name}: the right answer for ${word} isn't accepted`);
    await checkLesson(word);
  }
  next().click();
  if (starsFor(id) !== 3) problems.push(`${name}: getting everything right gives ${starsFor(id)} stars`);
  await checkLesson("the end");
  next().click();
  if (!app.querySelector(".lesson-card")) problems.push(`${name}: Finish doesn't go back to Learn`);
}
menu(sets[0]);
await wait(300);
await checkPage("The map");

// Each game once, with the first set that has it.
for (const mode of Object.keys(GAMES)) {
  const set = sets.find(s => gamesFor(s).includes(mode));
  if (!set) continue;
  const name = GAMES[mode].name;
  play(set, mode);
  await wait(60);
  const game = document.querySelector("#game");
  const intro = game.querySelector(".intro");
  checkTop(`The start of ${name}`, [...intro.children].filter(e => !e.matches(".scene") || e.offsetHeight < innerHeight));
  checkCorners(`The start of ${name}`, [...intro.children].filter(e => e.offsetHeight < innerHeight));
  game.querySelector(".go").click();
  await wait(200);
  const bar = [...game.querySelectorAll(".bar > *")].filter(shown);
  if (bar.length) checkTop(name, bar); // two games have nothing there
  checkCorners(name, [...game.querySelectorAll(".tools button")]);
  const help = game.querySelector(".help > .btn");
  if (!help) continue;
  help.click();
  checkCorners(`Help in ${name}`, [game.querySelector(".help .menu")]);
}

// Turns everything on in Help, then checks that every set's words still fit on their cards, and are big enough to read.
play(sets[0], "list");
document.querySelector(".intro .go").click();
document.querySelector(".help > .btn").click();
if ([...document.querySelectorAll('.menu .switch[aria-checked="true"]')].map(b => b.ariaLabel).join() !== "English") problems.push("Help doesn't start with only English on");
const saved = JSON.stringify(localStorage);
for (const b of document.querySelectorAll('.menu .switch[aria-checked="false"]')) b.click();
if (document.querySelector(".said")?.hidden !== false || document.querySelector(".english")?.hidden) problems.push("Help doesn't turn everything on");
// Each time the app opens, it starts with only English on again.
if (JSON.stringify(localStorage) !== saved) problems.push("What's turned on in Help is kept for next time");
document.querySelector(".help .away").click();
if (shown(document.querySelector(".menu"))) problems.push("A tap beside the Help menu doesn't close it");
for (const set of sets) {
  play(set, "list");
  document.querySelector(".intro .go").click();
  await wait(10);
  for (const card of document.querySelectorAll(".cards button")) {
    const word = card.querySelector("b").textContent,
      c = card.getBoundingClientRect(),
      writing = [...card.querySelectorAll("b, .said, .english")].map(e => {
        const range = document.createRange();
        range.selectNodeContents(e);
        return range.getBoundingClientRect();
      });
    if (writing.some(r => r.left < c.left + 3 || r.right > c.right - 3) || card.scrollHeight > card.clientHeight + 1)
      problems.push(`${set.title}: ${word} doesn't fit on its card with everything in Help on`);
    if (card.querySelector(".pic").offsetHeight < card.offsetHeight * 0.25) problems.push(`${set.title}: the picture of ${word} is too small`);
    if (card.querySelector(".said")?.offsetHeight > 40) problems.push(`${set.title}: how ${word} is said goes onto two lines`);
  }
}
home();
return { pages, problems };
