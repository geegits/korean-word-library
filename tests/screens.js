// Checks every page except the lessons, which are in lessons.js, with the rules in screen-rules.js. test_screens.py runs this on each device.
await until(() => document.querySelector(".friends button"));
await checkPage("Choosing a character");
await chooseCharacter();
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
await settled();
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
await soon(() => offline.state !== "unknown");
await settled();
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
await settled();
if (DEVICE.width > 1000 && document.documentElement.scrollHeight > innerHeight) problems.push("The levels don't fit on the screen");

menu(sets[0]);
await until(() => !document.querySelector(".map.loading"));
await checkPage("The map");
// And the drawn one, for devices that can't show it in 3D.
noVillages = true;
menu(sets[0]);
await checkPage("The drawn map");
noVillages = false;

// Each place on the map, with the set that has the most games there. The games are written out here, so that one that goes missing is
// noticed. Add a new one, and take out one that's removed on purpose.
const EVERY_GAME = {
  "Learn the words": "list flash wheel",
  "Match and choose": "pairs match quiz listen train label",
  "Spell and build": "anagram spell write syllables remember complete unjumble",
  "Action games": "race balloon mole ninja miner maze alien plane fishing stacker stall shootout",
};
if (Object.keys(EVERY_GAME).join() !== GROUPS.join()) problems.push(`The places on the map are ${GROUPS.join(", ")}`);
for (const [group, modes] of Object.entries(EVERY_GAME)) {
  const found = Object.keys(GAMES).filter(m => GAMES[m].group === group && sets.some(s => gamesFor(s).includes(m)));
  if (found.sort().join(" ") !== modes.split(" ").sort().join(" ")) problems.push(`${group}: students can play ${found.join(", ")}, not ${modes}`);
}
for (const group of GROUPS) {
  const here = s => gamesFor(s).filter(m => GAMES[m].group === group),
    set = sets.reduce((a, b) => (here(b).length > here(a).length ? b : a));
  openPlace(set, group, "");
  const list = document.querySelector("dialog[open]"),
    games = [...list.querySelectorAll(".games button")];
  checkCorners(group, [list]);
  const missed = here(set).filter(m => !games.some(b => b.textContent.includes(GAMES[m].name)));
  if (games.length !== here(set).length || missed.length) problems.push(`${group}: shows ${games.length} games, not ${here(set).length}, without ${missed.join(", ") || "any missing"}`);
  for (const b of games) {
    if (b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight) problems.push(`${group}: ${describe(b)} doesn't fit its button`);
  }
  list.close();
}

// Every window closes with a tap around it, but not with one on its own edge, and the page behind it stays still.
const tapAt = (e, clientX, clientY) => ["pointerdown", "click"].forEach(type => e.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX, clientY })));
const windows = {
  "the version": showVersion,
  characters: () => chooseStyle(),
  "Add to Home Screen": showGuide,
  "a place": () => openPlace(sets[0], GROUPS[0], ""),
  "sets to print": () => chooseSet(sets[0].level),
  worksheets: () => chooseSheet(sets[0]),
};
for (const [name, open] of Object.entries(windows)) {
  open();
  const d = document.querySelector("dialog[open]"),
    { left, top } = d.getBoundingClientRect(),
    still = () => getComputedStyle(document.documentElement).overflowY === "hidden";
  if (!still()) problems.push(`The page behind ${name} can scroll`);
  tapAt(d, left + 6, top + 20);
  if (!d.open) problems.push(`A tap on the edge of ${name} closes it`);
  d.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: left + 6, clientY: top + 20 }));
  d.dispatchEvent(new PointerEvent("click", { bubbles: true, clientX: left - 4, clientY: top + 20 }));
  if (!d.open) problems.push(`Dragging out of ${name} closes it`);
  const button = d.querySelector(".row .btn");
  button.disabled = true;
  tapAt(d, left - 4, top + 20);
  if (!d.open) problems.push(`A tap around ${name} closes it while it's busy`);
  button.disabled = false;
  tapAt(d, left - 4, top + 20);
  await until(() => !d.isConnected); // the browser says that it has closed a moment later
  if (still()) problems.push(`The page can't scroll after closing ${name}`);
}

// What there is to print, from the one button on the page. groups: the names that should be under each heading.
function checkPrintList(what, groups) {
  const buttons = document.querySelectorAll(".print-all");
  if (buttons.length !== 1) problems.push(`${what}: there are ${buttons.length} buttons to print with, not one`);
  buttons[0].click();
  const list = document.querySelector("dialog[open]"),
    scroll = list.querySelector(".print-groups"),
    named = [...list.querySelectorAll("h3")].map(h => h.textContent),
    tiles = [...list.querySelectorAll(".print-tiles")];
  checkCorners(what, [list]);
  if (named.join() !== groups.map(([name]) => name).filter(Boolean).join()) problems.push(`${what}: the headings are ${named}`);
  tiles.forEach((group, i) => {
    const names = [...group.children].map(b => b.lastChild.textContent);
    if (names.join() !== groups[i][1].join()) problems.push(`${what}: under ${groups[i][0]}, it shows ${names}`);
  });
  for (const b of list.querySelectorAll(".print-tiles .btn"))
    if (b.scrollWidth > b.clientWidth || b.scrollHeight > b.clientHeight) problems.push(`${what}: ${describe(b)} doesn't fit its button`);
  if (scroll.scrollWidth > scroll.clientWidth) problems.push(`${what}: the list is wider than its window`);
  // An iPad with an older Safari can count any other starting height as 0, so that the list is empty.
  if (getComputedStyle(scroll).flexBasis !== "auto") problems.push(`${what}: the list's height doesn't start from what's in it`);
  if (scroll.clientHeight < 150) problems.push(`${what}: only ${scroll.clientHeight} pixels of the list show`);
  // The first one isn't under a heading, and the last can be scrolled clear of the edge.
  if (scroll.scrollTop) problems.push(`${what}: it doesn't start at the top`);
  scroll.scrollTop = scroll.scrollHeight;
  if ([...list.querySelectorAll(".print-tiles .btn")].at(-1).getBoundingClientRect().bottom > scroll.getBoundingClientRect().bottom - 20) problems.push(`${what}: the last one is under the edge`);
  return list;
}
for (const [tab, , , lessons] of LEARN_TABS) {
  learnPage(tab);
  const all = Object.values(lessons);
  checkPrintList(`Homework, ${tab}`, [...new Set(all.map(l => l.group))].map(group => [group, all.filter(l => l.group === group).map(l => l.name)])).close();
}
for (const level of [...new Set(sets.map(s => s.level))]) {
  setList(level);
  const here = inGroups(setsAt(level)),
    list = checkPrintList(`Printing, ${level}`, here.map(({ name, sets }) => [name || (here.length > 1 ? "Other sets" : ""), sets.map(s => s.title.replace(/\s+/g, " "))]));
  if (level !== "3") {
    list.close();
    continue;
  }
  // Choosing the last set shows its worksheets, and Word sets goes back to it.
  const last = [...list.querySelectorAll(".print-tiles .btn")].at(-1),
    title = last.lastChild.textContent;
  last.click();
  const sheets = document.querySelector("dialog[open]");
  checkCorners("Worksheets", [sheets]);
  if (document.querySelectorAll("dialog[open]").length !== 1 || sheets.querySelector("h2").textContent !== title) problems.push(`Choosing ${title} to print doesn't show its worksheets`);
  sheets.querySelector(".back").click();
  if (document.activeElement.lastChild?.textContent !== title) problems.push(`Word sets doesn't go back to ${title}`);
  document.querySelector("dialog[open]").close();
}

// Each game once, with the first set that has it.
for (const mode of Object.keys(GAMES)) {
  const set = sets.find(s => gamesFor(s).includes(mode));
  if (!set) continue; // EVERY_GAME, above, has noticed
  const name = GAMES[mode].name;
  play(set, mode);
  await settled(60);
  const game = document.querySelector("#game");
  const intro = game.querySelector(".intro");
  checkTop(`The start of ${name}`, [...intro.children].filter(e => !e.matches(".scene") || e.offsetHeight < innerHeight));
  checkCorners(`The start of ${name}`, [...intro.children].filter(e => e.offsetHeight < innerHeight));
  game.querySelector(".go").click();
  await settled();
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
  await settled();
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
  await drawn();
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
    // A meaning with a note in brackets breaks only before the note.
    const meant = card.querySelector(".english:has(span)");
    if (meant) {
      const main = document.createRange();
      main.selectNodeContents(meant.firstChild);
      if (new Set([...main.getClientRects()].filter(r => r.width > 2).map(r => Math.round(r.top))).size > 1) problems.push(`${set.title}: “${meant.textContent}” breaks before its note`);
    }
  }
}
home();
return { pages, problems };
