/* ---------- shared by several games ---------- */
const PACE = { slow: 1, medium: 1.4, fast: 1.9 };
const pace = g => PACE[g.set.speed] || 1;
// In a set with a clue, such as "Words that start with ㄱ", some games ask for every word that belongs, in any order,
// instead of one word at a time. They draw one screen for the whole game, with no p. See asksAll.
function findAll(g, show) {
  g.clock = true;
  g.left = [...g.all];
  g.msg.textContent = `0 of ${g.total}`;
  setScore(g);
  show(null);
}
// A word to show next that isn't already on the screen. It's as likely to belong as not.
function nextWord(g, shown) {
  const wrong = g.distractors.filter(d => GAMES[g.mode].howAll.words || hasPic(d)),
    [right, others] = [g.left, wrong].map(list => shuffle(list.filter(q => !shown.includes(q.word))));
  return (Math.random() < 0.5 ? [...right, ...others] : [...others, ...right])[0];
}
// The word this answer finds, if it's right. p is the word being asked for, if there's only one.
const foundBy = (g, p, word) => (p ? (word === p.word ? p : null) : g.left.find(q => q.word === word));
// Returns true once every word has been found.
function foundOne(g, p, soundAt = 0) {
  g.left = g.left.filter(q => q !== p);
  hit(g, p, soundAt);
  g.msg.textContent = `${g.total - g.left.length} of ${g.total}`;
  if (g.left.length) return false;
  g.clock = false;
  g.after(1900, () => finish(g));
  return true;
}
const clueText = g => el("div", { class: "clue-word all", lang: "ko" }, el("b", {}, g.set.clue));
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
// Games with hearts score every word found. The others score only words that were right first time.
// In hit, miss and loseHeart, soundAt is how many seconds to wait before the sound.
function hit(g, p, soundAt = 0) {
  if (g.lives != null || !g.missed.has(p.id)) g.score++;
  setScore(g);
  snd.ok(soundAt);
}
function miss(g, p, soundAt = 0) {
  if (p) g.missed.add(p.id);
  return loseHeart(g, soundAt);
}
// Returns true if that was the last heart. Games without hearts only play the sound.
function loseHeart(g, soundAt = 0) {
  snd.no(soundAt);
  if (g.lives == null) return false;
  g.lives--;
  setScore(g);
  if (g.lives) return false;
  g.step = null;
  g.clock = false;
  g.left.forEach(q => g.missed.add(q.id));
  g.after(1000 + soundAt * 1000, () => finish(g));
  return true;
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
// Drag with a finger or mouse, or tap.
function draggable(b, { free, target, drop, tap }) {
  let s = null,
    over = null;
  const lit = t => {
    if (t !== over) {
      over?.classList.remove("over");
      t?.classList.add("over");
      over = t;
    }
  };
  b.addEventListener("pointerdown", e => {
    if (!free() || e.button || s) return;
    s = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
    b.setPointerCapture(e.pointerId);
  });
  b.addEventListener("pointermove", e => {
    if (!s || e.pointerId !== s.id) return;
    const dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    if (!s.moved && Math.hypot(dx, dy) > 7) {
      s.moved = true;
      b.classList.add("lifted");
    }
    if (s.moved) {
      b.style.transform = `translate(${dx}px,${dy}px)`;
      lit(target(e.clientX, e.clientY));
    }
  });
  const end = e => {
    if (!s || e.pointerId !== s.id) return;
    const m = s.moved;
    s = null;
    lit(null);
    b.classList.remove("lifted");
    b.style.transform = "";
    if (m) {
      const t = e.type === "pointerup" && target(e.clientX, e.clientY);
      if (t) drop(t);
    } else if (e.type === "pointerup") tap?.();
  };
  b.addEventListener("pointerup", end);
  b.addEventListener("pointercancel", end);
  b.addEventListener("click", e => {
    if (e.detail === 0) tap?.();
  });
}
