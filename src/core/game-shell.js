/* ---------- game shell ---------- */
const game = $("#game");
let G = null;
const withSentence = set => set.pairs.filter(p => ready(p) && clean(p.sentence));
// howAll: for games that can also ask for every word that belongs to a clue, in sets with questions. words: they show words, so pictures aren't needed.
// pairs: the words a game can use, when it can't use them all. min: how many it needs. size: words per round, when the set doesn't decide.
const GAMES = {
  flash: {
    group: "Learn the words",
    icon: "🃏",
    name: "Flash cards",
    how: "Say the word for each picture, then tap the card to check.",
    cards: true,
    min: 1,
    start: g => flashStart(g),
  },
  box: {
    group: "Learn the words",
    icon: "🎁",
    name: "Open the box",
    how: "Open a box and say the word for the picture inside.",
    cards: true,
    min: 1,
    size: 16,
    start: g => boxGame(g),
  },
  wheel: {
    group: "Learn the words",
    icon: "🎡",
    name: "Random wheel",
    how: "Spin the wheel and read the word aloud.",
    cards: true,
    size: 12,
    start: g => wheelGame(g),
  },
  pairs: {
    group: "Match and choose",
    icon: "🧠",
    name: "Matching pairs",
    timeOnly: true, // every pair is found in the end, so the score is always full
    how: "Turn over two cards at a time. Find each word and its picture.",
    start: g => pairsRound(g),
  },
  match: {
    group: "Match and choose",
    icon: "📚",
    name: "Match up",
    how: "Drag each word next to its picture.",
    start: g => matchRound(g),
  },
  find: {
    group: "Match and choose",
    icon: "🔮",
    name: "Find the match",
    how: "Tap the word that matches the picture. Repeat until there are no more pictures.",
    start: g => findStart(g),
  },
  quiz: {
    group: "Match and choose",
    icon: "❓",
    name: "Quiz",
    how: "Look at the picture and tap the right word.",
    start: g => quizGame(g),
  },
  listen: {
    group: "Match and choose",
    icon: "👂",
    name: "Listen and choose",
    how: "Listen to your friend, then tap the word you hear. Turn your sound on!",
    start: g => listenGame(g),
  },
  sort: {
    group: "Match and choose",
    icon: "🧺",
    name: "Group sort",
    how: "Drag each word into the group it belongs to.",
    howAll: { text: "Drag each word into the group it belongs to.", words: true },
    pairs: groupPairs,
    start: g => sortGame(g),
  },
  label: {
    group: "Match and choose",
    icon: "🏷️",
    name: "Labelled diagram",
    how: "Drag each word to the right place on the picture.",
    pairs: diagramPairs,
    start: g => diagramGame(g),
  },
  race: {
    group: "Action games",
    icon: "🏎️",
    name: "Word race",
    how: "Use the left and right arrow keys, or tap a lane, to drive through the word for the picture. Right words give you a speed boost. Wrong words slow you down!",
    start: g => raceGame(g),
  },
  balloon: {
    group: "Action games",
    icon: "🎈",
    name: "Balloon pop",
    how: "Pop the balloon with the word for the picture.",
    howAll: { text: "Pop every balloon that belongs. Leave the others alone!", words: true },
    start: g => balloonGame(g),
  },
  mole: {
    group: "Action games",
    icon: "🔨",
    name: "Whack-a-mole",
    how: "Tap the mole holding the word for the picture.",
    howAll: { text: "Whack every mole whose word belongs. Leave the others alone!", words: true },
    start: g => moleGame(g),
  },
  ninja: {
    group: "Action games",
    icon: "🥷",
    name: "Picture ninja",
    how: "Read the word, then swipe across the matching picture to slice it. Don't slice the wrong ones!",
    howAll: { text: "Say the word for each picture. Slice every one that belongs, and leave the others alone!" },
    start: g => ninjaGame(g),
  },
  miner: {
    group: "Action games",
    icon: "⛏️",
    name: "Word miner",
    how: "Read the word. When the swinging claw points at the matching picture, tap to drop it. You can also press the space bar.",
    start: g => minerGame(g),
  },
  maze: {
    group: "Action games",
    icon: "👻",
    name: "Maze chase",
    how: "Swipe or use the arrow keys to take the {hero} to the right word. Keep away from the ghosts!",
    start: g => mazeGame(g),
  },
  alien: {
    group: "Action games",
    icon: "👽",
    name: "Alien escape",
    how: "An alien is chasing the {hero}! Look at the clue on the screen, then tap the door with the right word. You can also use the arrow keys: up and down to pick a door, right to go through it.",
    start: g => alienGame(g),
  },
  plane: {
    group: "Action games",
    icon: "✈️",
    name: "Airplane",
    how: "Slide your finger up and down, or use the arrow keys, to fly into the right word.",
    start: g => planeGame(g),
  },
  anagram: {
    group: "Spell and build",
    icon: "🧩",
    name: "Anagram",
    how: "Tap the syllables in the right order.",
    pairs: set => set.pairs.filter(p => ready(p) && syllables(clean(p.word)).length > 1),
    min: 1,
    start: g => orderGame(g, syllableParts, p => p.word),
  },
  spell: {
    group: "Spell and build",
    icon: "✏️",
    name: "Spell the word",
    how: "Tap the letters in order to build each syllable. Use Undo or Reset to fix a mistake.",
    min: 1,
    start: g => spellGame(g),
  },
  syllables: {
    group: "Spell and build",
    icon: "🐣",
    name: "Remember the syllables",
    how: "The secret word shows for 3 seconds, then hides. Remember it, and tap its syllables in order. Watch out for extra ones!",
    min: 1,
    start: g => spellGame(g, { secret: true, whole: true }),
  },
  remember: {
    group: "Spell and build",
    icon: "🙈",
    name: "Remember the spelling",
    how: "The secret word shows for 3 seconds, then hides. Remember it, and tap the letters in order to spell it.",
    min: 1,
    start: g => spellGame(g, { secret: true }),
  },
  complete: {
    group: "Spell and build",
    icon: "💬",
    name: "Complete the sentence",
    how: "Tap the word that is missing from the sentence.",
    pairs: set => withSentence(set).filter(p => clean(p.sentence).includes(clean(p.word))),
    min: 1,
    start: g => quizGame(g, true),
  },
  unjumble: {
    group: "Spell and build",
    icon: "🔀",
    name: "Unjumble",
    how: "Tap the words in order to make a sentence.",
    pairs: set => withSentence(set).filter(p => chunksOf(p.sentence).length > 1),
    min: 1,
    start: g => orderGame(g, sentenceParts, p => p.sentence),
  },
};
const wordsIn = (set, mode, only) => (GAMES[mode].pairs ? GAMES[mode].pairs(set, only) : set.pairs.filter(ready));
const gamesFor = set => Object.keys(GAMES).filter(m => wordsIn(set, m).length >= (GAMES[m].min || 2));
const nextGame = (set, mode) => {
  const k = gamesFor(set);
  return k[(k.indexOf(mode) + 1) % k.length];
};
const fmt = t => `${(t / 60) | 0}:${String(t % 60 | 0).padStart(2, "0")}`;
function stopGame() {
  if (G) {
    cancelAnimationFrame(G.raf);
    G.watcher.disconnect();
    removeEventListener("resize", G.resize);
  }
  G = null;
  game.hidden = true;
  app.hidden = false;
  game.replaceChildren();
  hush();
}
function chunks(pairs, size) {
  const n = Math.ceil(pairs.length / size),
    out = Array.from({ length: n }, () => []);
  pairs.forEach((p, i) => out[i % n].push(p));
  return out;
}
// only: the id of the one question to ask, in a set with questions. Without it, they're all asked.
function play(set, mode, only) {
  stopGame();
  app.hidden = true;
  const perRound = set.perRound || 8,
    questions = questionsFor(set, mode),
    asked = questions.filter(q => q.id === only);
  if (!asked.length) only = "";
  // Group sort makes its own groups from the questions. The other games ask them one by one.
  const rounds = GAMES[mode].pairs
    ? []
    : (only ? asked : questions).map(q => ({
        ...q,
        right: shuffle(q.right)
          .slice(0, perRound)
          .map(p => ({ ...p, id: q.id + p.id })),
      }));
  const pairs = rounds.length
    ? rounds.flatMap(r => r.right)
    : shuffle(wordsIn(set, mode, only)).map(p => ({ ...p, word: clean(p.word), sentence: clean(p.sentence) }));
  const iconBtn = (i, label, fn) => {
    const b = el("button", { class: "icon", "aria-label": label, title: label, onclick: () => fn(b) });
    b.innerHTML = I[i];
    return b;
  };
  const g = (G = {
    set,
    mode,
    only,
    asksAll: rounds.length > 0,
    total: pairs.length,
    rounds: rounds.length ? rounds : chunks(pairs, GAMES[mode].size || perRound),
    words: [...new Set(set.pairs.filter(ready).map(p => clean(p.word)))],
    // Extra words that are only ever wrong answers. Some have no picture.
    distractors: (set.distractors || []).map(p => ({ ...p, word: clean(p.word) })),
    round: 0,
    score: 0,
    time: 0,
    clock: false,
    paused: true,
    jobs: [],
    missed: new Set(),
    all: pairs,
    resize: () => {
      backdrop();
      g.layout?.();
    },
  });
  g.timeEl = el("span", {}, "0:00");
  g.msg = el("span", { role: "status" });
  g.scoreEl = el("span");
  g.stage = el("div", { id: "stage" });
  g.submit = el("button", { class: "btn", id: "submit", disabled: true, hidden: mode !== "match" }, "Submit answers");
  dress();
  backdrop();
  game.replaceChildren(
    g.stage,
    el("div", { class: "bar" }, g.timeEl, g.msg, g.scoreEl),
    el(
      "div",
      { class: "tools" },
      iconBtn("pause", "Pause", pause),
      g.submit,
      el(
        "div",
        { class: "row" },
        (g.sound = iconBtn(muted ? "off" : "on", "Sound on or off", b => {
          muted = !muted;
          prefs.set("muted", muted ? 1 : 0);
          if (muted) hush();
          else unlockSpeech();
          b.innerHTML = I[muted ? "off" : "on"];
        })),
        document.fullscreenEnabled || document.webkitFullscreenEnabled
          ? iconBtn("full", "Full screen", fullscreen)
          : null,
      ),
    ),
  );
  game.hidden = false;
  // Jobs run on game time, so pausing or leaving stops them too.
  g.after = (ms, fn) => g.jobs.push({ t: ms / 1000, fn });
  let last = performance.now();
  const loop = now => {
    if (G !== g) return;
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
    last = now;
    if (!g.paused) {
      if (g.clock) g.time += dt;
      g.timeEl.textContent = fmt(g.time);
      const due = [];
      g.jobs = g.jobs.filter(j => (j.t -= dt) > 0 || (due.push(j), false));
      due.forEach(j => j.fn());
      g.step?.(dt);
    }
    g.raf = requestAnimationFrame(loop);
  };
  g.raf = requestAnimationFrame(loop);
  addEventListener("resize", g.resize);
  // When an iPad is turned, "resize" can come before the new size is known. This comes once the stage really has it.
  g.watcher = new ResizeObserver(g.resize);
  g.watcher.observe(g.stage);
  const go = el("button", {
    class: "go",
    onclick: () => {
      v.remove();
      unlockSpeech();
      g.paused = false;
      GAMES[mode].start(g);
    },
  });
  go.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>START';
  const best = bestText(g),
    clue = (only ? asked : questions.length === 1 ? questions : [])[0]?.clue;
  const choice =
    questions.length > 1
      ? el(
          "select",
          { class: "btn", "aria-label": "Question", onchange: e => play(set, mode, e.target.value) },
          el("option", { value: "" }, `All ${questions.length} questions`),
          ...questions.map(q => el("option", { value: q.id, selected: q.id === only }, q.clue)),
        )
      : clue && clue !== set.title
        ? el("p", { class: "clue-line" }, "Find: ", el("b", { lang: "ko" }, clue))
        : null;
  const v = veil(
    el(
      "div",
      { class: "start" },
      el("div", {}, GAMES[mode].name),
      el("h2", {}, set.title),
      go,
      best ? el("div", { class: "best" }, "⭐ " + best) : null,
      choice,
      el(
        "p",
        {},
        questions.length ? GAMES[mode].howAll.text : GAMES[mode].how.replace("{hero}", THEMES[theme].heroName),
      ),
    ),
  );
  v.classList.add("intro");
  v.append(backButton("All games", () => menu(set)));
  go.focus();
}
function veil(content) {
  const v = el("div", { class: "veil" }, content);
  game.append(v);
  return v;
}
function fullscreen() {
  const d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else (d.documentElement.requestFullscreen || d.documentElement.webkitRequestFullscreen).call(d.documentElement);
}
function pause() {
  const g = G;
  if (!g || g.paused) return;
  g.paused = true;
  const v = veil(
    el(
      "div",
      { class: "panel" },
      el("h2", {}, "Paused"),
      el(
        "button",
        {
          class: "btn main",
          onclick: () => {
            v.remove();
            g.paused = false;
          },
        },
        "Keep playing",
      ),
      el("button", { class: "btn", onclick: () => play(g.set, g.mode, g.only) }, "Start again"),
      el("button", { class: "btn", onclick: () => menu(g.set) }, "All games"),
    ),
  );
}
// The best result on this device, if it was with the same number of words. The oldest ones have no score, as only perfect games were kept.
const bestKey = g => g.mode + (g.only ? ":" + g.only : "");
function bestOf(g) {
  const best = g.set.best?.[bestKey(g)];
  return best?.n === g.total ? { s: best.n, ...best } : null;
}
// A time only means something once every word is right.
function bestText(g) {
  const best = bestOf(g);
  if (!best) return "";
  const time = best.t.toFixed(1) + "s";
  if (GAMES[g.mode].timeOnly) return `Best time: ${time}`;
  return `Best score: ${best.s}/${best.n}` + (best.s === best.n ? ` in ${time}` : "");
}
function finish(g) {
  g.clock = false;
  g.paused = true;
  g.submit.hidden = true;
  const cards = GAMES[g.mode].cards,
    next = nextGame(g.set, g.mode),
    perfect = g.score === g.total;
  let line = cards ? `You went through all ${g.total} ${g.total === 1 ? "word" : "words"}.` : "";
  if (cards || perfect) snd.win();
  if (!cards && g.score) {
    const best = bestOf(g),
      faster = perfect && best?.s === g.score && g.time < best.t;
    if (!best || g.score > best.s || faster) {
      (g.set.best ||= {})[bestKey(g)] = { n: g.total, s: g.score, t: g.time };
      saveBest();
      line = faster || g.tries ? "New best time!" : "New best score!";
    } else line = bestText(g);
  }
  const v = veil(
    el(
      "div",
      { class: "panel" },
      el("h2", {}, perfect || cards ? "잘했어요! Well done!" : g.lives === 0 ? "Good try!" : "Game complete"),
      cards
        ? null
        : el(
            "div",
            { class: "nums" },
            g.tries
              ? el("span", {}, "Turns", el("strong", {}, String(g.tries)))
              : el("span", {}, "Score", el("strong", {}, `${g.score}/${g.total}`)),
            el("span", {}, "Time", el("strong", {}, g.time.toFixed(1) + "s")),
          ),
      line ? el("div", {}, line) : null,
      el("button", { class: "btn main", onclick: () => play(g.set, g.mode, g.only) }, "Start again"),
      el(
        "button",
        {
          class: "btn",
          onclick: () => {
            v.hidden = true;
            const a = answers(g, () => {
              a.remove();
              v.hidden = false;
            });
          },
        },
        "Show all the words",
      ),
      next !== g.mode
        ? el("button", { class: "btn", onclick: () => play(g.set, next, g.only) }, "Play " + GAMES[next].name)
        : null,
      el("button", { class: "btn", onclick: () => menu(g.set) }, "All games"),
    ),
  );
}
const answers = (g, back) =>
  veil(
    el(
      "div",
      { class: "start" },
      el(
        "p",
        {},
        g.missed.size ? "Tap a card to hear the word. Red cards are ones to practise." : "Tap a card to hear the word.",
      ),
      el(
        "div",
        { class: "answers" },
        ...unique(g.all).map(p =>
          el(
            "button",
            {
              class: g.all.some(q => q.word === p.word && g.missed.has(q.id)) ? "miss" : "",
              onclick: () => speak(p.word),
            },
            hasPic(p) ? pic(p) : null,
            p.word,
          ),
        ),
      ),
      el("button", { class: "btn main", onclick: back }, "Back"),
    ),
  );
const cv = document.createElement("canvas").getContext("2d");
const textSize = (word, w, h) => {
  cv.font = "500 100px 'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
  return Math.min(h, (w / cv.measureText(word).width) * 100);
};
const setScore = g => (g.scoreEl.textContent = (g.lives == null ? "" : "❤️".repeat(g.lives) + " ") + "✓ " + g.score);
