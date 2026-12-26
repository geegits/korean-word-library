// The rules for the space around the edges of a screen. test_screens.py runs this on each device in its list, given here
// as DEVICE. blur: how far below the clock the system blurs. corner: how round the screen's corners are.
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
  if (top < DEVICE.blur) say(`${describe(first)} is ${round(DEVICE.blur - top)} inside the blur under the clock`);
  if (top > DEVICE.blur + GAP) say(`${round(top - DEVICE.blur)} of empty space above ${describe(first)}. The most is ${GAP}`);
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
}
home();
return { pages, problems };
