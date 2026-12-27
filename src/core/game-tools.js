/* ---------- shared by several games ---------- */
const PACE = { slow: 1, medium: 1.4, fast: 1.9 };
const pace = g => PACE[g.set.speed] || 1;
const unique = pairs => [...new Map(pairs.map(p => [clean(p.word), { ...p, word: clean(p.word) }])).values()];
// The set's questions that a game can ask. Each has a clue, such as "Words that start with ㄱ", the words that belong to it,
// and the wrong ones: every other word in the set, and the distraction words.
function questionsFor(set, mode) {
  const all = GAMES[mode].howAll;
  if (!set.questions || !all) return [];
  return set.questions
    .map(q => {
      const right = unique(set.pairs.filter(p => q.words.includes(p.id) && ready(p))),
        others = unique([...set.pairs, ...(set.distractors || [])].filter(p => all.words || hasPic(p)));
      return { ...q, right, wrong: others.filter(p => !right.some(r => r.word === p.word)) };
    })
    .filter(q => q.right.length && q.wrong.length);
}
// Games that can ask for every word that belongs play each question as a round. They draw one screen for the whole round,
// with no p, instead of one for each word. g.toFind is what's left to find in this round, and g.left in the whole game.
function findAll(g, show) {
  const q = g.rounds[g.round];
  g.lives = HEARTS;
  g.toFind = q.right;
  g.step = g.layout = null;
  const begin = () => {
    g.clock = true;
    show(null);
  };
  g.nextQuestion = () => nextRound(g, () => findAll(g, show));
  countFound(g);
  setScore(g);
  if (g.rounds.length === 1) return begin();
  g.stage.className = "arcade";
  g.stage.replaceChildren(
    el(
      "div",
      { class: "round-card", role: "status" },
      `Round ${g.round + 1} of ${g.rounds.length}`,
      el("b", { lang: "ko" }, q.clue),
    ),
  );
  g.after(2200, begin);
}
function countFound(g) {
  const q = g.rounds[g.round];
  g.left = [...g.toFind, ...g.rounds.slice(g.round + 1).flatMap(r => r.right)];
  g.msg.textContent = `${q.right.length - g.toFind.length} of ${q.right.length}`;
}
// A word to show next that isn't already on the screen. It's as likely to belong as not.
function nextWord(g, shown) {
  const [right, wrong] = [g.toFind, g.rounds[g.round].wrong].map(list =>
    shuffle(list.filter(q => !shown.includes(q.word))),
  );
  return (Math.random() < 0.5 ? [...right, ...wrong] : [...wrong, ...right])[0];
}
// The word this answer finds, if it's right. p is the word being asked for, if there's only one.
const foundBy = (g, p, word) => (p ? (word === p.word ? p : null) : g.toFind.find(q => q.word === word));
// Returns true once every word in the round has been found.
function foundOne(g, p, soundAt = 0) {
  g.toFind = g.toFind.filter(q => q !== p);
  hit(g, p, soundAt);
  countFound(g);
  if (g.toFind.length) return false;
  g.clock = false;
  g.after(1900, g.nextQuestion);
  return true;
}
const clueText = g => el("div", { class: "clue-word all", lang: "ko" }, el("b", {}, g.rounds[g.round].clue));
// The right answer and n - 1 wrong ones: the set's other words, with at least one distraction word if there are any.
function mix(right, others, distractors, n) {
  const [first, ...rest] = shuffle(distractors);
  return shuffle([right, ...(first ? [first] : []), ...shuffle([...others, ...rest])].slice(0, n));
}
const pickWords = (g, p, n) =>
  mix(
    p.word,
    g.words.filter(w => w !== p.word),
    g.distractors.map(d => d.word),
    n,
  );
// For games where each round's words are all on the screen: up to two distraction words to add to them.
const roundExtras = g => shuffle(g.distractors).slice(0, 2);
const roundText = g => (g.msg.textContent = g.rounds.length > 1 ? `Round ${g.round + 1} of ${g.rounds.length}` : "");
const nextRound = (g, start) => (++g.round < g.rounds.length ? start(g) : finish(g));
// Goes through the words one at a time. show(pair) draws one; g.nextWord() moves on.
function run(g, show) {
  let i = 0;
  g.clock = true;
  g.nextWord = () => {
    if (i >= g.all.length) return finish(g);
    g.left = g.all.slice(i);
    g.step = null;
    g.msg.textContent = `${i + 1} of ${g.all.length}`;
    setScore(g);
    show(g.all[i++]);
  };
  g.nextWord();
}
// Only words that were right first time score. In a round that asks for every word that belongs, a wrong choice isn't a try at
// any one word, so it costs the point for the next one found instead. g.slips counts those.
// In hit, miss and loseHeart, soundAt is how many seconds to wait before the sound.
function hit(g, p, soundAt = 0) {
  if (g.slips) g.slips--;
  else if (!g.missed.has(p.id)) g.score++;
  setScore(g);
  snd.ok(soundAt);
}
function miss(g, p, soundAt = 0) {
  if (p) g.missed.add(p.id);
  else g.slips++;
  return loseHeart(g, soundAt);
}
// Returns true if that was the last heart. Games without hearts only play the sound.
function loseHeart(g, soundAt = 0) {
  snd.no(soundAt);
  if (g.lives == null) return false;
  g.lives--;
  setScore(g);
  // Two lost at almost the same time are shown together.
  if (!g.losing) g.after(OOPS_AFTER + soundAt * 1000, () => oops(g));
  g.losing = true;
  if (g.lives) return false;
  g.step = null;
  g.freeze?.(true);
  g.clock = false;
  g.left.forEach(q => g.missed.add(q.id));
  g.after(OOPS_AFTER + soundAt * 1000 + 300, () => finish(g));
  return true;
}
// Losing a heart: the game stands still while the student's character is sad and one of three big hearts breaks. If the
// character is in the game too, it stays sad a little longer. Both times are in thousandths of a second.
const OOPS_AFTER = 300, // so that what went wrong is seen first
  OOPS_TIME = 1500;
const HEART = "M50 88C18 62 4 46 4 27 4 12 15 3 28 3c10 0 18 6 22 15C54 9 62 3 72 3c13 0 24 9 24 24 0 19-14 35-46 61z",
  CRACK = "L42 32 57 46 43 61 50 88";
const bigHeart = kind =>
  svgEl(
    kind === "breaking"
      ? `<svg viewBox="0 0 100 92"><path class="half" d="M50 88C18 62 4 46 4 27 4 12 15 3 28 3c10 0 18 6 22 15${CRACK}z"/><path class="half" d="M50 88C82 62 96 46 96 27 96 12 85 3 72 3 62 3 54 9 50 18${CRACK}z"/></svg>`
      : `<svg viewBox="0 0 100 92"><path d="${HEART}"/></svg>`,
    "big-heart " + kind,
  );
function oops(g) {
  g.losing = false;
  const hearts = Array.from({ length: HEARTS }, (_, i) => bigHeart(i < g.lives ? "full" : i === g.lives ? "breaking" : "gone")),
    e = el("div", { class: "oops", role: "status" }, el("div", {}, g.sad, el("b", {}, "앗! Oh no!"), el("div", { class: "hearts" }, ...hearts))),
    here = [...g.stage.querySelectorAll("img")].filter(im => im.getAttribute("src") === friendPicture());
  const look = src => here.forEach(im => im.setAttribute("src", src));
  look(sadPicture());
  g.stop();
  snd.sad();
  game.append(e);
  g.endOops = () => {
    clearTimeout(timer);
    g.endOops = null;
    g.paused = false;
    e.remove();
    g.after(900, () => look(friendPicture()));
  };
  const timer = setTimeout(() => {
    if (G !== g) return;
    g.endOops();
    g.run();
    if (document.hidden) pause();
  }, OOPS_TIME);
}
// For games with a sound of their own when a word is chosen. It gets EFFECT seconds, then right or wrong plays, then the word.
const EFFECT = 0.33;
function sayAfter(g, word, right, wait = right ? 650 : 750) {
  const mine = (g.saying = {}); // only the newest word is said
  g.after(wait, () => g.saying === mine && speak(word));
}
// Plays a CSS animation from its start, even if it's already playing.
const replay = (e, name) => {
  e.classList.remove(name);
  void e.offsetWidth;
  e.classList.add(name);
};
const shake = e => replay(e, "shake");
function arcade(g, p, clue = pic(p)) {
  const arena = el("div", { class: "arena" });
  g.stage.className = "arcade";
  g.stage.replaceChildren(clue, arena);
  return arena;
}
// For games that show the word and ask for its picture. The picture joins the word once it's found.
const pickPairs = (g, p, n) =>
  mix(
    p,
    g.words.filter(w => w !== p.word).map(w => g.all.find(q => q.word === w)),
    g.distractors.filter(ready),
    n,
  );
// Makes a word as big as fits, up to a limit. A phrase goes on two lines if that makes it bigger.
function fitWord(b, word, w, h, limit) {
  const parts = word.split(" "),
    size = lines => Math.min(limit, ...lines.map(line => textSize(line, w, (h / lines.length) * (lines[1] ? 0.86 : 1))));
  let best = [word];
  for (let i = 1; i < parts.length; i++) {
    const lines = [parts.slice(0, i).join(" "), parts.slice(i).join(" ")];
    if (size(lines) > size(best)) best = lines;
  }
  b.textContent = best.join("\n");
  b.style.fontSize = size(best) + "px";
}
const clueWord = p => el("div", { class: "clue-word", lang: "ko" }, el("b", {}, p.word));
function fitClue(clue) {
  const b = $("b", clue);
  b.style.fontSize =
    textSize(b.textContent, clue.clientWidth * (clue.classList.contains("all") ? 0.9 : 0.6), clue.clientHeight * 0.62) +
    "px";
}
function showClue(clue, p) {
  clue.classList.add("good");
  clue.append(pic(p));
}
// Follows a finger or mouse from pressing b until it lets go. The browser doesn't always say that a mouse button was let go
// (if a menu opened, or another window came to the front), so a mouse that moves with no button down has let go too.
function followDrag(b, { free, lift, move, end, tap }) {
  let s = null;
  b.addEventListener("pointerdown", e => {
    if (!free() || e.button || s) return;
    s = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    s.last = [s.x, s.y];
    const listening = (s.listening = new AbortController()),
      on = (type, fn) =>
        addEventListener(type, e => s && e.pointerId === s.id && fn(e), { signal: listening.signal });
    on("pointermove", moved);
    on("pointerup", e => stop([e.clientX, e.clientY]));
    on("pointercancel", () => stop(null));
    try {
      b.setPointerCapture(e.pointerId);
    } catch {} // it has let go already
  });
  function moved(e) {
    if (e.pointerType === "mouse" && !(e.buttons & 1)) return stop(s.last);
    const dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    s.last = [e.clientX, e.clientY];
    if (!s.moved && Math.hypot(dx, dy) > 7) {
      s.moved = true;
      lift();
    }
    if (s.moved) move(dx, dy, ...s.last);
  }
  // at: where it was let go, or null if the browser took over
  function stop(at) {
    const wasDrag = s.moved;
    s.listening.abort();
    s = null;
    if (!b.isConnected) return;
    if (wasDrag) end(at);
    else if (at) tap?.();
  }
  b.addEventListener("click", e => {
    if (e.detail === 0) tap?.();
  });
}
// Drag with a finger or mouse, or tap.
function draggable(b, { free, target, drop, tap }) {
  let over = null;
  const lit = t => {
    if (t !== over) {
      over?.classList.remove("over");
      t?.classList.add("over");
      over = t;
    }
  };
  followDrag(b, {
    free,
    tap,
    lift: () => b.classList.add("lifted"),
    move: (dx, dy, x, y) => {
      b.style.transform = `translate(${dx}px,${dy}px)`;
      lit(target(x, y));
    },
    end: at => {
      lit(null);
      b.classList.remove("lifted");
      b.style.transform = "";
      const t = at && target(...at);
      if (t) drop(t);
    },
  });
}
// Lets the browser move things along set paths. Each is told its whole path once, so it glides on even while the code is busy, such
// as when a word starts to play. Where a thing is comes from now(), and is only worked out when it's needed.
function glider(g) {
  const moving = new Map(); // each thing's movement, and when it began
  let going = false,
    clock = 0, // how long things have been moving, in thousandths of a second, up to when they last stopped
    since = 0; // when they last started, on the browser's own clock
  // The time on the game's clock, which stops while the game is paused.
  const now = () => (going ? document.timeline.currentTime - since : clock);
  const keepTime = ({ a, begin }) => {
    if (going) return (a.startTime = since + begin);
    a.pause();
    a.currentTime = clock - begin;
  };
  const halt = e => {
    moving.get(e)?.a.cancel();
    moving.delete(e);
  };
  // begin is when the movement started, by now(). A thing has only one at a time, as Safari loses its place when one takes over
  // from another.
  const move = (e, frames, begin, options) => {
    halt(e);
    const m = { a: e.animate(frames, options), begin };
    moving.set(e, m);
    keepTime(m);
  };
  // Holds everything still, or lets it go. Nothing goes once g.step is gone, as the word or the game is over.
  g.freeze = still => {
    if (still === !going || (!still && !g.step)) return;
    if (still) clock = now();
    else since = document.timeline.currentTime - clock;
    going = !still;
    moving.forEach(keepTime);
  };
  return { now, move, halt };
}
// Waits until the pictures in e can be drawn at once.
const pictureReady = e => Promise.allSettled([...e.querySelectorAll("img")].map(im => im.decode()));
// Waits until the screen has kept up for a few frames in a row.
const steady = () =>
  new Promise(done => {
    let last = performance.now(),
      good = 0;
    const look = () => {
      const now = performance.now();
      good = now - last < 40 ? good + 1 : 0;
      last = now;
      if (good < 6) requestAnimationFrame(look);
      else done();
    };
    requestAnimationFrame(look);
  });
// For games where things move all the time: waits for the pictures, and for the sound to wake up, but never for long.
const allReady = e => Promise.race([pictureReady(e).then(steady), new Promise(r => setTimeout(r, 1000))]);
// A card that turns over when it gets the class "up".
function flipCard(front, back) {
  const c = el("button", { class: "flip" }, el("i", {}, front, back));
  front.classList.add("face", "a");
  back.classList.add("face", "b");
  return c;
}
// Turns a card over or back, and returns true if its back shows now. A screen reader says the hint, or what's on the back.
function turnCard(card, hint) {
  const up = card.classList.toggle("up");
  if (up) card.removeAttribute("aria-label");
  else card.setAttribute("aria-label", hint);
  return up;
}
