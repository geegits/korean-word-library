// Plays every game that has a score to the end, with one word wrong first. The score has to be one less than the number of words, and be
// kept as the best score. test_screens.py runs this once for each part, at the same time. Word train is in train.js, and strokes.js
// writes a word.
const problems = [];
const WORDS = 4;
const all = where => [...document.querySelectorAll(where)];
const one = where => document.querySelector(where);
const word = () => G.left[0].word;
const press = (e, type, x, y) => e.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 7, buttons: type === "pointerup" ? 0 : 1, clientX: x, clientY: y }));
// The middle of something on the screen.
const middle = e => {
  const r = e.getBoundingClientRect();
  return [r.x + r.width / 2, r.y + r.height / 2];
};
const click = e => e.dispatchEvent(new MouseEvent("click", { bubbles: true }));
const showing = e => e.querySelector("img")?.getAttribute("src"); // which picture
const image = () => G.left[0].img;
Element.prototype.setPointerCapture = () => {}; // there's no real finger to follow
muted = true;
chosen = "moon";

// Each is asked for every frame until it has worked. right: whether to choose the right word, or a wrong one.
const chooses = (where, of = e => e.word) => right => {
  const e = all(where).find(e => (of(e) === word()) === right);
  if (e) click(e);
};
// Taps these in order, as they come. what: the text of each one that's still to be tapped.
const typed = (split, off = "") => right => {
  if (one(".bits.wait") || one(".slots.good")) return;
  const parts = split(G.left[0]),
    left = all(".bits .bit:not(.used)");
  const done = off ? all(".slots .bit").length : all(".bit.used").length;
  if (done === parts.length) return one(".btn:not(:disabled)") && all(".btn").find(b => b.textContent === "Reset")?.click();
  // Wrong: the last one first.
  const next = right ? parts[done] : parts.at(-1 - done);
  const b = left.find(b => b.textContent === next.replace(off, ""));
  if (b) click(b);
};
const lettersOf = p => syllables(p.word).flatMap(letters);
const swipe = { last: null };
const PLAYERS = {
  quiz: chooses(".opts4 .tile"),
  complete: chooses(".opts4 .tile"),
  listen: chooses(".opts4 .tile:not(.dim)"),
  mole: chooses(".mole.up:not(.bonked)"),
  balloon: chooses(".balloon:not(.pop)"),
  stall: chooses(".toy:not(:disabled)"),
  shootout: chooses(".aim:not(:disabled)"),
  alien: chooses(".door:not(:disabled)"),
  anagram: typed(syllableParts, /[.!?]+$/),
  unjumble: typed(sentenceParts, /[.!?]+$/),
  spell: typed(lettersOf),
  remember: typed(lettersOf),
  syllables: typed(p => syllables(p.word)),
  stacker(right) {
    const slots = all(".cake-row:first-child .cake"),
      next = slots.findIndex(s => s.classList.contains("now")),
      wanted = syllables(word().replace(/\s/g, ""))[next],
      cake = all(".hang .cake:not(:disabled)").find(c => (c.textContent === wanted) === right);
    if (wanted && cake) click(cake);
  },
  ninja(right) {
    const card = all(".flier:not(.gone)").find(e => !e.style.clipPath && (showing(e) === image()) === right && middle(e)[1] < innerHeight * 0.8);
    if (!card) return;
    const [x, y] = middle(card),
      arena = one(".arena");
    press(arena, "pointerdown", x - 40, y);
    press(arena, "pointermove", x + 40, y);
    press(arena, "pointerup", x + 40, y);
  },
  // Drops the claw when the rope points at a picture.
  miner(right) {
    const rope = one(".rope:not(.busy)");
    if (!rope) return;
    const m = new DOMMatrix(getComputedStyle(rope).transform),
      angle = Math.atan2(m.c, m.d),
      arena = one(".arena").getBoundingClientRect(),
      from = [arena.x + arena.width / 2, arena.y + m.f];
    const aimed = all(".flier:not(.found)").find(e => {
      const [x, y] = middle(e);
      return (showing(e) === image()) === right && Math.abs(Math.atan2(x - from[0], y - from[1]) - angle) < 0.05;
    });
    if (aimed) press(one(".arena"), "pointerdown", ...from);
  },
  // Drives into the lane before the words arrive.
  race(right) {
    const row = all(".signs").find(r => !r.querySelector(".ok, .no")),
      sign = [...(row?.children || [])].find(s => (s.textContent === word()) === right);
    if (sign) press(one(".arena"), "pointerdown", ...middle(sign));
  },
  // Flies to the cloud's row once no other cloud is in the way. Any wrong one will do.
  plane(right) {
    const plane = one(".plane").getBoundingClientRect(),
      clouds = all(".cloud:not(.no)").map(e => ({ e, ...e.getBoundingClientRect().toJSON(), y: middle(e)[1] })),
      ahead = clouds.filter(c => c.right > plane.x + plane.width * 0.2).sort((a, b) => a.left - b.left),
      wanted = (right ? clouds : ahead).find(c => (c.e.textContent === word()) === right);
    if (!wanted) return;
    const now = middle(one(".plane"))[1],
      blocked = ahead.some(c => c.e !== wanted.e && c.left < plane.right + 20 && c.y > Math.min(now, wanted.y) - 40 && c.y < Math.max(now, wanted.y) + 40);
    if (!right || !blocked) press(one(".arena"), "pointermove", plane.x, wanted.y);
  },
  // Drops the hook when the fish is about to swim under it, and no other is above it.
  fishing(right) {
    const float = one(".fishing-line.hook")?.getBoundingClientRect();
    if (!float || !G.step || !one(".fishing-line:not(.hook):not([hidden]) .aim-line")) return;
    const { height } = one(".arena").getBoundingClientRect(),
      time = performance.now(),
      fish = all(".fish").map(e => ({ e, at: middle(e), wide: e.offsetWidth }));
    const before = swipe.last;
    swipe.last = { time, places: new Map(fish.map(f => [f.e, f.at[0]])) };
    if (!before || time === before.time) return;
    const x = float.x + float.width / 2,
      y = float.y + float.height / 2;
    // How far from the hook each will be when it gets that deep.
    const missBy = f => {
      const speed = (f.at[0] - before.places.get(f.e)) / (time - before.time),
        late = ((f.at[1] - f.wide * 0.3 - y) / (height * HOOK_SPEED.down)) * 1000;
      return Math.abs(f.at[0] + speed * late - x) / f.wide;
    };
    const wanted = fish.find(f => (showing(f.e.lastChild) === image()) === right && missBy(f) < 0.25);
    if (!wanted || fish.some(f => f !== wanted && f.at[1] <= wanted.at[1] + 5 && missBy(f) < 0.6)) return;
    game.onpointerdown({ button: 0, target: game, pointerId: 7 });
  },
  // Finds the way to a room through the maze, from the walls in its picture.
  maze(right) {
    const maze = one(".maze"),
      box = maze.getBoundingClientRect(),
      [, , C, R] = maze.querySelector("svg").getAttribute("viewBox").split(" ").map(Number),
      s = box.width / C,
      wall = new Set([...maze.querySelectorAll("rect")].slice(1).map(r => `${Math.floor(r.getAttribute("y"))},${Math.floor(r.getAttribute("x"))}`)),
      rooms = all(".room").map(e => ({ e, right: middle(e)[0] > box.x + box.width / 2, low: middle(e)[1] > box.y + box.height / 2 })),
      wanted = rooms.find(({ e }) => !e.matches(".no") && (e.textContent === word()) === right);
    if (!wanted) return;
    const inRoom = (r, c) => (r === 0 || r === R - 1) && (c < 3 || c > C - 4),
      isWanted = (r, c) => inRoom(r, c) && r > 0 === wanted.low && c > 2 === wanted.right;
    const m = new DOMMatrix(getComputedStyle(one(".who")).transform),
      from = [Math.round(m.f / s), Math.round(m.e / s)],
      seen = new Set([from.join()]),
      todo = [[from, null]];
    const keys = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
    while (todo.length) {
      const [[r, c], first] = todo.shift();
      if (isWanted(r, c)) return first && G.key(first);
      for (const [key, [a, b]] of Object.entries(keys)) {
        const [y, x] = [r + a, c + b];
        if (y < 0 || x < 0 || y >= R || x >= C || wall.has(`${y},${x}`) || seen.has(`${y},${x}`) || (inRoom(y, x) && !isWanted(y, x))) continue;
        seen.add(`${y},${x}`);
        todo.push([[y, x], first || key]);
      }
    }
  },
};
// These are partly luck, as other fish and clouds go past, so another word might be wrong as well.
const LUCKY = ["fishing", "plane"];

// Once for every frame until it's true.
async function keepTrying(what, attempt, done) {
  for (const end = Date.now() + 25000; Date.now() < end; ) {
    if (done()) return true;
    if (G && !G.paused && !G.losing) attempt();
    await new Promise(next => requestAnimationFrame(next));
  }
  problems.push(`${what} didn't happen`);
  return false;
}
const different = list => new Set(list).size > 1 && list[0] !== list.at(-1);
const SUITS = {
  anagram: p => different(syllableParts(p)),
  syllables: p => different(syllables(p.word)),
  stacker: p => new Set(syllables(p.word)).size === syllables(p.word).length,
  unjumble: p => different(sentenceParts(p)),
};
async function begin(mode) {
  const suits = p => (p.img || p.x != null) && (SUITS[mode] || (() => true))(p),
    from = s => unique(wordsIn(s, mode)).filter(suits),
    set = sets.find(s => gamesFor(s).includes(mode) && !questionsFor(s, mode).length && from(s).length >= WORDS);
  // The set has only these for now, so that every game is short.
  const part = mode === "label" ? set.diagram : set,
    list = mode === "label" ? "points" : "pairs",
    { [list]: real } = part;
  part[list] = from(set).slice(0, WORDS);
  race(1); // a game waits for the screen to keep up before it starts
  if (LUCKY.includes(mode)) set.speed = "fast";
  play(set, mode);
  part[list] = real;
  one(".intro .go").click();
  await until(() => !G.paused && G.ready);
  race(LUCKY.includes(mode) ? 3 : 5);
  return set;
}
function ends(mode, set, score) {
  const { name } = GAMES[mode],
    panel = one(".panel").innerText,
    kept = JSON.parse(prefs.get("best") || "{}")[set.id]?.[mode];
  if (G.score !== score) problems.push(`${name}: the score is ${G.score}/${G.total}, not ${score}`);
  if (!GAMES[mode].timeOnly && !panel.includes(`${G.score}/${G.total}`)) problems.push(`${name} ends with “${panel}”`);
  if (panel.includes("Well done") !== (score === G.total)) problems.push(`${name}: it ${score === G.total ? "doesn't say" : "says"} Well done`);
  if (kept?.s !== G.score || kept.n !== G.total) problems.push(`${name}: the best score isn't kept`);
}
async function playThrough(mode) {
  const { name } = GAMES[mode],
    attempt = PLAYERS[mode],
    set = await begin(mode),
    [first] = G.left,
    { lives } = G;
  // The hearts are filled up again before every try, as one can also be lost without a wrong word, such as to the ghost in the maze.
  const tries = right => {
    if (lives) G.lives = lives;
    attempt(right);
  };
  if (!(await keepTrying(`${name}: a wrong word`, () => tries(false), () => G.missed.size))) return;
  if (!G.missed.has(first.id)) problems.push(`${name}: the wrong word counts against another one`);
  if (G.score) problems.push(`${name}: a wrong word scores`);
  if (mode === "alien" ? G.lives !== lives : lives && G.lives !== lives - 1) problems.push(`${name}: ${lives - G.lives} hearts are lost for one wrong word`);
  for (let i = 0; i < WORDS && !one(".panel"); i++) {
    const { left } = G;
    await keepTrying(
      `${name}: word ${i + 1}`,
      () => tries(true),
      () => G.left !== left || one(".panel"),
    );
  }
  await until(() => one(".panel"));
  const missed = G.missed.size;
  if (missed > 1 && !LUCKY.includes(mode)) problems.push(`${name}: ${missed} words were wrong, not 1`);
  if (missed > 3) problems.push(`${name}: no word was right first time`);
  ends(mode, set, WORDS - missed);
}
const OTHERS = {
  // Two of the words swapped, and the others in the right places.
  async match() {
    const set = await begin("match"),
      cells = all(".cell"),
      words = cells.map(c => c.pair.word);
    [words[0], words[1]] = [words[1], words[0]];
    cells.forEach((cell, i) => {
      press(all(".book").find(b => b.word === words[i]), "pointerdown", 1, 1);
      press(all(".book").find(b => b.word === words[i]), "pointerup", 1, 1);
      if (!one(".book.sel")) problems.push("Match up: a word isn't chosen with a tap");
      click(cell);
    });
    one("#submit").click();
    await until(() => one(".panel"));
    ends("match", set, WORDS - 2);
  },
  // The first two cards don't match. Every pair is found in the end.
  async pairs() {
    const set = await begin("pairs"),
      cards = all("#stage > *"),
      two = async (a, b) => {
        await until(() => !cards.some(c => c.matches(".up:not(.done)")));
        click(a);
        click(b);
      };
    await two(cards[0], cards.find(c => c.pair.word !== cards[0].pair.word));
    if (G.score) problems.push("Matching pairs: two that don't match score");
    for (const card of cards.filter(c => c.isWord)) await two(card, cards.find(c => !c.isWord && c.pair.word === card.pair.word));
    await until(() => one(".panel"));
    if (G.tries !== WORDS + 1) problems.push(`Matching pairs: it counts ${G.tries} turns, not ${WORDS + 1}`);
    ends("pairs", set, WORDS);
  },
  async label() {
    const set = await begin("label"),
      tag = w => all(".tag").find(t => t.word === w),
      put = (w, place) => {
        if (!tag(w).matches(".sel")) click(tag(w));
        all(".dot").find(d => d.pair.word === place).click();
      },
      words = G.all.map(p => p.word);
    put(words[0], words[1]);
    for (const w of words) put(w, w);
    await until(() => one(".panel"));
    ends("label", set, WORDS - 1);
  },
};

// The windows each take a few of these, so that they finish at about the same time.
const PARTS = {
  plane: ["plane"],
  fishing: ["fishing", "alien"],
  miner: ["miner", "label"],
  steering: ["race", "maze"],
  moving: ["mole", "ninja"],
  toys: ["balloon", "stall", "shootout"],
  letters: ["remember", "syllables"],
  spelling: ["anagram", "spell", "unjumble", "stacker"],
  choosing: ["quiz", "complete", "listen", "match", "pairs"],
};
// A new game has to be added to one of these.
const elsewhere = ["train", "write"];
const played = [...Object.values(PARTS).flat(), ...elsewhere];
for (const mode of Object.keys(GAMES)) if (GAMES[mode].cards ? played.includes(mode) : !played.includes(mode)) problems.push(`${GAMES[mode].name} isn't played by any test: add it to tests/play.js`);
for (const mode of PARTS[DEVICE.part]) await (OTHERS[mode] ? OTHERS[mode]() : playThrough(mode));
return { problems };
