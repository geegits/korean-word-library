/* ---------- shared by several games ---------- */
const PACE = { slow: 1, medium: 1.4, fast: 1.9 };
const pace = g => PACE[g.set.speed] || 1;
const pickWords = (g, p, n) => shuffle([p.word, ...shuffle(g.words.filter(w => w !== p.word)).slice(0, n - 1)]);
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
  g.missed.add(p.id);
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
const pickPairs = (g, p, n) => pickWords(g, p, n).map(w => (w === p.word ? p : g.all.find(q => q.word === w)));
const clueWord = p => el("div", { class: "clue-word", lang: "ko" }, el("b", {}, p.word));
function fitClue(clue) {
  const b = $("b", clue);
  b.style.fontSize = textSize(b.textContent, clue.clientWidth * 0.6, clue.clientHeight * 0.62) + "px";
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
