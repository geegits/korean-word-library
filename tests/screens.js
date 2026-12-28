// The rules for the space around the edges of a screen. test_screens.py runs this on each device in its list, given here
// as DEVICE. The page starts below the clock. corner: how round the screen's corners are.
const SPACE = 8; // between a box and the curve of the screen's corner
const GAP = 24; // the most empty space above the first thing on a page
const problems = [];
let pages = 0;
const setTimer = setTimeout;
const wait = ms => new Promise(done => setTimer(done, ms));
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
async function checkPage(name, ms = 250) {
  await wait(ms);
  // Anything still shaking or popping is caught in its last position.
  for (const a of document.getAnimations()) if (a.effect.getComputedTiming().endTime !== Infinity) a.finish();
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
// It waits for the character's pictures, which takes longer when the Mac is busy.
for (let i = 0; i < 50 && !document.querySelector(".doorway"); i++) await wait(100);
await checkPage("Learn or play");
const doors = [...document.querySelectorAll(".doorway")].map(e => e.getBoundingClientRect());
if (doors.length !== 2 || Math.abs(doors[0].width - doors[1].width) > 1 || Math.abs(doors[0].height - doors[1].height) > 1) problems.push("Learn and Play aren't the same size");
if (!document.querySelector(".doorway").matches(".learn")) problems.push("Learn isn't first");
if (document.documentElement.scrollHeight > innerHeight) problems.push(`Learn and Play don't fit on the screen, by ${document.documentElement.scrollHeight - innerHeight}`);
scrollTo(0, 0);
const above = document.querySelector(".banner").getBoundingClientRect().top - document.querySelector(".top-bar").getBoundingClientRect().bottom,
  below = innerHeight - document.querySelector(".version-line").getBoundingClientRect().bottom; // the version is part of what's centred
if (Math.abs(above - below) > 24) problems.push(`Learn and Play aren't in the middle: ${round(above)} above and ${round(below)} below`);
// In every style, the banner's words fit in it, and its picture fills it.
for (const id of Object.keys(THEMES)) {
  chosen = id;
  home();
  await Promise.all([...document.querySelectorAll(".banner img")].map(im => im.decode()));
  const banner = document.querySelector(".banner").getBoundingClientRect(),
    picture = document.querySelector(".banner-picture").getBoundingClientRect(),
    title = document.querySelector(".banner h1").getBoundingClientRect();
  if (picture.top > banner.top + 5 || picture.bottom < banner.bottom - 5) problems.push(`The banner's picture doesn't fill it in ${id}`);
  if (title.top < banner.top + 4 || title.bottom > banner.bottom - 4) problems.push(`The banner's words don't fit in ${id}`);
}
chosen = "";
home();
await wait(100);
// The drawings on the doors stay inside them, however short the window makes them.
const doorways = document.querySelector(".doorways");
for (let tall = 170; tall <= 530; tall += 10) {
  doorways.style.setProperty("--tall", `${tall}px`);
  for (const art of document.querySelectorAll(".doorway-art")) {
    const a = art.parentNode.getBoundingClientRect(),
      name = art.nextSibling.getBoundingClientRect();
    if ([...art.children].map(e => e.getBoundingClientRect()).some(d => d.top < a.top + 4 || d.bottom > name.top || d.left < a.left + 4 || d.right > a.right - 4))
      problems.push(`The drawings don't fit on a door ${tall} tall`);
  }
}
doorways.style.removeProperty("--tall");
document.querySelector(".version-line").click();
await wait(250);
checkCorners("The version", [document.querySelector(".version-panel"), ...boxes(document.querySelector(".version-panel"))]);
const panel = document.querySelector(".version-panel");
if (panel.scrollHeight > panel.clientHeight + 1 || panel.scrollWidth > panel.clientWidth) problems.push("The version's panel has to be scrolled");
panel.close();
document.querySelector(".doorway.play").click();
await checkPage("Choosing a level");
for (const level of [...new Set(sets.map(s => s.level))]) {
  setList(level);
  await checkPage(`The sets in ${level}`);
  // Letters at the end of a title all go on the line below it.
  for (const b of document.querySelectorAll(".set-open b"))
    if (/\s[ㄱ-ㅣ]$/.test(b.textContent)) problems.push(`The letters in a title are split up: ${b.parentNode.textContent}`);
}
// Held sideways, an iPad shows every level with nothing to scroll.
levelsPage();
await wait(100);
if (DEVICE.width > 1000 && document.documentElement.scrollHeight > innerHeight) problems.push("The levels don't fit on the screen");

// Every lesson from start to finish, with nothing to scroll and every button in place.
// They run at five times the speed, without the movement, so that they don't take minutes.
const media = matchMedia;
window.setTimeout = (does, ms) => setTimer(does, ms / 5);
window.matchMedia = q => (q.includes("reduced-motion") ? { matches: true } : media(q));
learnPage();
await checkPage("Learn");
for (const [id, lesson] of Object.entries(LESSONS)) {
  const { name } = lesson;
  for (const word of wordsOf(lesson)) {
    const isSound = lesson.hear.letters?.some(([, sound]) => sound === word) || lesson.watch.build === word || (lesson.watch.build && lesson.ask.some(q => q.word === word)) || (lesson.compare && [...word].length === 1 && !lessonWord(word).img);
    if (!isSound && !lessonWord(word).img) problems.push(`${name}: ${word} has no picture`);
    if (!CLIPS[word]) problems.push(`${name}: ${word} has no recording`);
  }
  for (const [one, other] of [...(lesson.compare?.pairs || []), ...lesson.ask.flatMap(q => (q.pair ? [q.pair] : []))]) {
    const letter = [...one].map((c, i) => letters(c).filter((l, j) => l !== letters([...other][i])[j]).length);
    if (one.length !== other.length || letter.reduce((a, b) => a + b) !== 1) problems.push(`${name}: ${one} and ${other} don't differ by one letter`);
  }
  // Every letter that's taught has to be practised too.
  const asked = lesson.ask.flatMap(q => q.pair || [q.word]),
    practised = [...lesson.try.words.map(w => w.word), ...asked],
    has = (words, letter) => words.some(w => [...w].some(c => letters(c).includes(letter)));
  for (const [letter] of lesson.hear.letters || []) {
    const taught = letters(letter).pop();
    if (!has(asked, taught)) problems.push(`${name}: no question about ${taught}`);
    if (lesson.compare && !has(lesson.compare.pairs.flat(), taught)) problems.push(`${name}: ${taught} isn't compared`);
  }
  if (!lesson.hear.letters) {
    // Students have to see when a rule happens, and words where it doesn't.
    if (!lesson.rule && !lesson.when) problems.push(`${name}: nothing says when it happens`);
    if (!lesson.sort?.words.some(w => w.yes) || lesson.sort.words.every(w => w.yes)) problems.push(`${name}: no words to sort`);
    const ends = practised.flatMap(w => [...w].map(c => letters(c)[2])),
      said = practised.map(pronounce);
    for (const [row, sound] of lesson.changes === "self" ? lesson.rule.rows : [])
      for (const l of row.split(" ")) if (l !== sound && !ends.includes(l)) problems.push(`${name}: ${l} isn't practised`);
    for (const l of [...(lesson.when?.turns || []).map(t => t[1]), ...(id === "h-puffs" ? lesson.rule.flatMap(r => r.rows).map(r => r[2]) : [])])
      if (!has(said, l)) problems.push(`${name}: ${l} isn't practised`);
  }
  for (const { word, wrong } of lesson.ask) if (wrong?.includes(lesson.watch.build ? word : pronounce(word))) problems.push(`${name}: a wrong answer for ${word} is right`);
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  const next = () => app.querySelector(".lesson-foot .main"),
    checkLesson = async what => {
      await checkPage(`${name}, ${what}`, 30);
      // A long formula keeps each letter's sums on one line, without spilling out of its box.
      for (const e of app.querySelectorAll(".rule-lines .rule-sums, .rule-card.small"))
        if (e.scrollWidth > e.clientWidth + 1) problems.push(`${name}, ${what}: the formula is too wide`);
      if (document.documentElement.scrollHeight > innerHeight) problems.push(`${name}, ${what}: taller than the screen by ${document.documentElement.scrollHeight - innerHeight}`);
    };
  await checkLesson("hear it");
  if (lesson.partners) {
    next().click();
    await checkLesson("partners");
  }
  if (lesson.when) {
    next().click();
    await checkLesson("when it happens");
  }
  const watches = [lesson.watch].flat();
  if (lesson.rule && [lesson.rule].flat().length !== watches.length) problems.push(`${name}: each side of the rule needs a word to watch`);
  for (const _ of watches) {
    if (lesson.rule) {
      next().click();
      await checkLesson("the rule");
    }
    next().click();
    for (let i = 0; i < 50 && !app.querySelector(".sat"); i++) await wait(100);
    await wait(100);
    if (!app.querySelector(".sat")) problems.push(`${name}: the letter doesn't hop by itself`);
    await checkLesson("watch it");
  }
  if (lesson.compare) {
    next().click();
    if (app.querySelectorAll(".twin").length !== lesson.compare.pairs.length * 2) problems.push(`${name}: there's nothing to compare`);
    for (const b of app.querySelectorAll(".twin"))
      if (b.scrollWidth > b.clientWidth || b.querySelector("b").offsetHeight > 1.6 * parseFloat(getComputedStyle(b).fontSize)) problems.push(`${name}: ${b.textContent} doesn't fit beside its picture`);
    const pictured = lesson.compare.pairs.filter(pair => pair.every(w => lessonWord(w).img)).length;
    if (pictured && pictured < lesson.compare.pairs.length) problems.push(`${name}: only some of the words to compare have pictures`);
    await checkLesson("compare");
  }
  if (lesson.sort) {
    next().click();
    const cards = [...app.querySelectorAll(".sort-words button")];
    for (const yes of [false, true])
      for (const [i, w] of lesson.sort.words.entries())
        if (!!w.yes === yes) {
          const { at = 0 } = w,
            differs = [at, at + 1].some(i => [...pronounce(w.word)][i] !== [...w.word][i]);
          if (!lesson.when && lesson.changes === "vowel" && differs !== yes) problems.push(`${name}: ${w.word} is on the wrong side`);
          if (!next().disabled) problems.push(`${name}: the sorting can be skipped`);
          const lit = () => cards[i].querySelectorAll(".drawn").length;
          if (lit()) problems.push(`${name}: ${w.word} gives away the answer`);
          cards[i].click();
          if (lit() > 0 !== yes && !lesson.when) problems.push(`${name}: ${w.word} lights up ${lit()} letters`);
          if (lesson.when && (lit() === 2) !== yes) problems.push(`${name}: ${w.word} lights up ${lit()} letters`);
          await checkLesson(`sorting ${w.word}`);
        }
    if (next().disabled) problems.push(`${name}: the sorting can't be finished`);
  }
  for (const q of lesson.try.words) {
    const { word, hop, at } = q,
      way = q.missing ? "build" : q.changes || lesson.changes || "hop";
    next().click();
    if (!next().disabled) problems.push(`${name}: ${word} can be skipped`);
    const middle = e => (({ left, top, width, height }) => ({ clientX: left + width / 2, clientY: top + height / 2 }))(e.getBoundingClientRect()),
      drag = (tile, to) => {
        const touch = (type, at) => (type === "pointerdown" ? tile : window).dispatchEvent(new PointerEvent(type, { pointerId: 7, buttons: 1, bubbles: true, ...at }));
        touch("pointerdown", middle(tile));
        touch("pointermove", to);
        touch("pointerup", to);
      },
      target = app.querySelector(".empty-seat, .changing");
    if (way === "build") {
      const open = () => [...app.querySelectorAll(".letter-place:not(.filled)")],
        tiles = () => [...app.querySelectorAll(".choice:not(:disabled)")];
      for (const p of open()) if (p.offsetWidth < 30 || p.offsetHeight < 26) problems.push(`${name}: a place in ${word} is too small to hit`);
      await checkLesson(`${word} to do`);
      drag(tiles()[0], { clientX: 5, clientY: 5 });
      // Every letter in every place, wrong ones first.
      for (const p of open().sort((a, b) => !!a.letter - !!b.letter)) {
        for (const b of tiles().filter(b => b.textContent !== p.letter)) drag(b, middle(p));
        if (!next().disabled || p.classList.contains("filled")) problems.push(`${name}: ${word} accepts the wrong letter`);
        if (!p.letter) continue;
        const b = tiles().find(b => b.textContent === p.letter);
        if (!b) problems.push(`${name}: ${word} has no ${p.letter} left to use`);
        else drag(b, middle(p));
      }
      await wait(450);
      if (next().disabled || !app.querySelector(".built")) problems.push(`${name}: ${word} can't be built`);
      const built = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent).join("");
      if (built !== word) problems.push(`${name}: ${word} becomes ${built}`);
      await checkLesson(word);
      continue;
    }
    for (const letter of app.querySelectorAll(".hopper")) {
      const part = letter.getBoundingClientRect().height / letter.parentElement.offsetHeight;
      if (part < 0.08 || part > (way === "vowel" || (way === "join" && letters([...word][at + 1])[0] === "ㅇ") ? 0.7 : 0.42)) problems.push(`${name}: a letter in ${word} isn't picked out properly`);
    }
    // Which syllable changes, and which of its letters
    const [box, part] = { next: [at + 1, 0], join: [at + 1, 0], last: [at, 2], self: [at, 2], vowel: [at, 1] }[way] || [],
      right = part === undefined ? null : letters([...pronounce(word)][box])[part],
      tiles = [...app.querySelectorAll(".carry")],
      tile = right ? tiles.find(b => b.textContent === right) : tiles[0];
    if (!tile) {
      problems.push(`${name}: ${word} needs ${right}, which isn't one of the choices`);
      break;
    }
    await checkLesson(`${word} to do`);
    if (way === "silent") {
      const { clientX, clientY } = middle(tile);
      drag(tile, { clientX: clientX - 6, clientY: clientY - 12 });
      if (!next().disabled) problems.push(`${name}: ㅎ in ${word} goes without leaving its box`);
      drag(tile, { clientX: 20, clientY: 90 });
      for (let i = 0; i < 40 && next().disabled; i++) await wait(100);
      if (next().disabled) problems.push(`${name}: ㅎ in ${word} can't be sent away`);
      const now = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent).join("");
      if (now.slice(at, at + 2) !== pronounce(word).slice(at, at + 2)) problems.push(`${name}: ${word} becomes ${now}`);
      await checkLesson(word);
      continue;
    }
    drag(tile, { clientX: 5, clientY: 5 });
    for (const other of tiles) if (other !== tile) drag(other, middle(target));
    if (!next().disabled) problems.push(`${name}: ${word} accepts the wrong place or letter`);
    drag(tile, middle(target));
    if (getComputedStyle(app.querySelector(".said-line")).pointerEvents !== "none") problems.push(`${name}: the tap that answers ${word} can say it twice`);
    if (next().disabled) problems.push(`${name}: ${word} can't be dragged`);
    const now = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent),
      expected = [...word];
    for (const i of way === "hop" ? [hop, hop + 1] : way === "join" ? [at, at + 1] : [box]) expected[i] = [...pronounce(word)][i];
    if (now.join("") !== expected.join("")) problems.push(`${name}: ${word} becomes ${now.join("")}`);
    await checkLesson(word);
  }
  for (let i = 0; i < 40; i++) {
    const picked = pickAsks(lesson.ask).filter(q => q.pair);
    if (picked.length && new Set(picked.map(q => q.pair.indexOf(q.word))).size < 2) problems.push(`${name}: every answer is on the same side`);
  }
  let missed = 0;
  for (const { word, pair } of lesson.ask) {
    next().click();
    if (pair) {
      if (!next().disabled) problems.push(`${name}: ${pair} can be skipped`);
      await checkLesson(`${pair} to do`);
      const tiles = [...app.querySelectorAll(".twin")];
      tiles[0].click();
      if (next().disabled) missed++, tiles[1].click();
      if (next().disabled || tiles.some(b => b.disabled)) problems.push(`${name}: ${pair} can't be answered, then compared`);
      await checkLesson(pair);
      continue;
    }
    const choices = [...app.querySelectorAll(".ways-said .btn, .lesson-heard .choice")];
    choices.find(b => b.textContent === (lesson.watch.build ? word : `[${pronounce(word)}]`)).click();
    if (next().disabled) problems.push(`${name}: the right answer for ${word} isn't accepted`);
    await checkLesson(word);
  }
  next().click();
  const score = 1 - missed / lesson.ask.length;
  if (starsFor(id) !== (missed ? (score > 0.6 ? 2 : 1) : 3)) problems.push(`${name}: getting ${missed ? missed + " wrong" : "everything right"} gives ${starsFor(id)} stars`);
  await checkLesson("the end");
  next().click();
  if (!app.querySelector(".lesson-card")) problems.push(`${name}: Finish doesn't go back to Learn`);
}
// The lessons about sentences, on their own tab. Every step is done wrong first, then right.
learnPage("sentences");
await checkPage("Learn, Sentences");
for (const [id, lesson] of Object.entries(SENTENCE_LESSONS)) {
  const { name, steps } = lesson,
    fail = text => problems.push(`${name}: ${text}`),
    next = () => app.querySelector(".lesson-foot .main"),
    has = sets.flatMap(s => s.pairs.map(p => clean(p.sentence)));
  for (const word of wordsShownIn(lesson)) if (!lessonWord(word).img) fail(`${word} has no picture`);
  for (const text of sentencesIn(lesson)) {
    if (!CLIPS[text]) fail(`${text} has no recording`);
    if (!has.includes(text)) fail(`${text} isn't in a word set`);
  }
  // Both forms are practised, both are asked about, and no question has a word that was practised before it.
  const wordsIn = kind => steps.filter(s => s.kind === kind).map(s => s.word);
  for (const kind of ["join", "ask"])
    if (new Set(wordsIn(kind).map(w => littleWord(lesson, w))).size < 2) fail(`only one form in ${kind}`);
  const scored = steps.filter(s => s.kind === "ask" || s.scored).map(s => s.word);
  for (const w of scored) if (steps.some(s => (s.kind === "join" || (s.kind === "tag" && !s.scored)) && s.word === w)) fail(`${w} is asked about after it's practised`);
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  // English starts on, and Help hides and shows it on every screen.
  const help = app.querySelector(".help > .btn"),
    english = () => [...app.querySelectorAll(".english")].filter(shown).length;
  if (!english()) fail("no English to begin with");
  help.click();
  await wait(50);
  checkCorners(`${name}, Help`, [app.querySelector(".help .menu")]);
  app.querySelector(".help .switch").click();
  if (english()) fail("Help doesn't hide the English");
  app.querySelector(".help .switch").click();
  app.querySelector(".help .away").click();
  if (!english() || shown(app.querySelector(".help .menu"))) fail("Help doesn't show the English again, then close");
  for (const [i, s] of steps.entries()) {
    const what = `${i + 1}, ${s.kind} ${s.word || ""}`,
      checkStep = async when => {
        await checkPage(`${name}, ${what}${when}`, 30);
        const over = document.documentElement.scrollHeight - innerHeight;
        if (over > 0) fail(`${what}${when}: taller than the screen by ${over}`);
        for (const e of app.querySelectorAll(".lesson-screen *"))
          if (shown(e) && !e.closest("svg, .pic, .sound-box, .drawn") && !e.querySelector(".drawn") && e.scrollWidth > e.clientWidth + 1 && e.clientWidth) fail(`${what}${when}: ${describe(e)} doesn't fit`);
      },
      held = () => next().disabled || fail(`${what} can be skipped`),
      find = (where, text) => [...app.querySelectorAll(where)].find(b => (b.querySelector("b[lang]") || b).textContent === text);
    if (i) next().click();
    await checkStep("");
    if (s.kind === "watch") {
      for (let n = 0; n < 50 && !app.querySelector(".sat"); n++) await wait(100);
      await wait(150);
      if (app.querySelector(".empty-seat")?.textContent !== littleWord(lesson, s.word)) fail(`${what}: nothing joins on`);
    } else if (s.kind === "sort") {
      held();
      for (const w of s.words) {
        if (s.plain) continue;
        if (!!w.yes !== !!bottomOf(w.word)) fail(`${w.word} is on the wrong side`);
        if (!w.why.includes(w.word + littleWord(lesson, w.word))) fail(`the reason for ${w.word} doesn't show it with its little word`);
      }
      for (const w of [...s.words].sort((a, b) => !!a.yes - !!b.yes)) {
        held();
        find(".sort-words button", w.word).click();
        await checkStep(` ${w.word}`);
      }
    } else if (s.kind === "join" || s.kind === "ask") {
      held();
      const right = littleWord(lesson, s.word),
        choice = l => (s.kind === "join" ? find(".choice", l) : find(".ways-said .btn", sentenceWith(s, l)));
      if (s.kind === "join") {
        // A tap is a press and a release in the same place.
        const tap = b => {
          const { left, top, width, height } = b.getBoundingClientRect(),
            at = { pointerId: 7, buttons: 1, bubbles: true, clientX: left + width / 2, clientY: top + height / 2 };
          b.dispatchEvent(new PointerEvent("pointerdown", at));
          window.dispatchEvent(new PointerEvent("pointerup", at));
        };
        tap(choice(lesson.pair.find(l => l !== right)));
        held();
        await checkStep(", wrong");
        tap(choice(right));
      } else choice(right).click();
    } else if (s.kind === "tag") {
      held();
      if (!s.scored) {
        find(".twin", s.who).click();
        held();
        await checkStep(", wrong");
      }
      find(".twin", s.word).click();
    } else if (s.kind === "order") {
      held();
      const pieces = sentenceOf(lesson, s).replace(".", "").split(" ");
      find(".order-piece", pieces.at(-1)).click();
      if (app.querySelector(".order-place").textContent) fail("the action can go first");
      await checkStep(", wrong");
      for (const piece of pieces) find(".order-piece", piece).click();
    } else if (s.kind === "mine") {
      held();
      for (const b of app.querySelectorAll(".mine-words button")) {
        b.click();
        await checkStep(` ${b.ariaLabel}`);
      }
    }
    if (next().disabled) fail(`${what} can't be finished`);
    if (!["english", "swap", "rule"].includes(s.kind) && !english()) fail(`${what} has no English`);
    await checkStep(", done");
  }
  next().click();
  if (starsFor(id) !== 3) fail(`getting everything right gives ${starsFor(id)} stars`);
  await checkPage(`${name}, the end`);
  next().click();
  await wait(100);
  if (!app.querySelector('.learn-tabs [aria-selected="true"]')?.textContent.includes("Sentences")) fail("Finish doesn't go back to the Sentences tab");
}
window.setTimeout = setTimer;
window.matchMedia = media;
menu(sets[0]);
await wait(300);
await checkPage("The map");

// Each place on the map, with the set that has the most games there.
for (const group of GROUPS) {
  const here = s => gamesFor(s).filter(m => GAMES[m].group === group),
    set = sets.reduce((a, b) => (here(b).length > here(a).length ? b : a));
  openPlace(set, group, "");
  const list = document.querySelector("dialog[open]"),
    games = [...list.querySelectorAll(".games button")];
  checkCorners(group, [list]);
  if (games.length !== here(set).length) problems.push(`${group}: shows ${games.length} games, not ${here(set).length}`);
  for (const b of games) {
    if (b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight) problems.push(`${group}: ${describe(b)} doesn't fit its button`);
  }
  list.close();
}

// The homework to print, on each of its tabs.
learnPage();
document.querySelector(".print-homework").click();
{
  const list = document.querySelector("dialog[open]");
  let shownThere = 0;
  for (const tab of list.querySelectorAll("[role=tab]")) {
    tab.click();
    checkCorners(`Homework, ${tab.textContent}`, [list]);
    const buttons = [...list.querySelectorAll(".homework .btn")];
    shownThere += buttons.length;
    for (const b of [...buttons, tab]) {
      if (b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight) problems.push(`Homework: ${describe(b)} doesn't fit its button`);
    }
  }
  if (shownThere !== Object.keys(LESSONS).length + Object.keys(SENTENCE_LESSONS).length) problems.push(`Homework: shows ${shownThere} lessons`);
  list.close();
}
// On the Sentences tab, it opens with those first.
learnPage("sentences");
document.querySelector(".print-homework").click();
{
  const list = document.querySelector("dialog[open]");
  if (list.querySelector("[role=tab][aria-selected=true]").textContent !== "Sentences") problems.push("Homework: doesn't start with sentences on the Sentences tab");
  list.close();
}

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

// Write the word shows both ways to write ㅈ and ㅊ. Everything fits, and the square stays the same size after them.
const wordsToWrite = GAMES.write.pairs;
for (const letter of "ㅈㅊ") {
  const has = p => letters(syllables(p.word)[0])[0] === letter,
    set = sets.find(s => gamesFor(s).includes("write") && wordsToWrite(s).some(has));
  GAMES.write.pairs = s => wordsToWrite(s).filter(has).slice(0, 1);
  play(set, "write");
  GAMES.write.pairs = wordsToWrite;
  document.querySelector(".intro .go").click();
  await wait(200);
  const help = document.querySelector(".write-help"),
    tall = () => document.querySelector(".paper svg").getBoundingClientRect().height,
    before = tall();
  checkCorners(`Writing ${letter}`, [...help.querySelectorAll("button")]);
  for (const e of [...help.querySelectorAll("button"), document.querySelector(".to-write")])
    for (const other of [document.querySelector(".paper svg"), ...document.querySelectorAll(".tools button")]) {
      const [a, b] = [e, other].map(x => x.getBoundingClientRect());
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) problems.push(`Writing ${letter}: ${describe(e)} overlaps something`);
    }
  document.querySelector(".either").hidden = true;
  if (Math.abs(tall() - before) > 0.5) problems.push(`The square changes size after ${letter}, from ${round(before)} to ${round(tall())}`);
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
