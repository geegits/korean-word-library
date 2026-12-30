/* ---------- game shell ---------- */
const game = $("#game");
let G = null;
const fmt = t => `${(t / 60) | 0}:${String(t % 60 | 0).padStart(2, "0")}`;
function stopGame() {
  if (G) {
    cancelAnimationFrame(G.raf);
    G.watcher.disconnect();
    removeEventListener("resize", G.resize);
  }
  G = null;
  leaveVillage();
  game.hidden = true;
  app.hidden = false;
  game.replaceChildren();
  hush();
}
// Back to the map, with the list this game was picked from open again.
const leaveGame = g => menu(g.set, GAMES[g.mode].group);
// only: the id of the one question to ask, in a set with questions. Without it, they're all asked.
function play(set, mode, only) {
  stopGame();
  screenChanged();
  const perRound = set.perRound || 8,
    questions = questionsFor(set, mode),
    asked = questions.filter(q => q.id === only);
  if (!asked.length) only = "";
  setAddress({ set: set.id, game: mode, only });
  app.hidden = true; // after the address, which notes how far down the map was
  const rounds = (only ? asked : questions).map(q => ({
    ...q,
    right: shuffle(q.right)
      .slice(0, perRound)
      .map(p => ({ ...p, id: q.id + p.id })),
  }));
  const pairs = rounds.length
    ? rounds.flatMap(r => r.right)
    : shuffle(wordsIn(set, mode)).map(p => ({ ...p, word: clean(p.word), sentence: clean(p.sentence) }));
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
    slips: 0,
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
  plainTiles(set);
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
        GAMES[mode].cards ? helpMenu(g) : null,
        (g.sound = iconBtn(muted ? "off" : "on", "Sound on or off", b => {
          muted = !muted;
          prefs.set("muted", muted ? 1 : 0);
          if (muted) {
            hush();
            quiet?.pause();
          } else unlockSpeech(set);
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
  let last, shown;
  const loop = now => {
    if (G !== g || g.paused) return;
    const dt = Math.max(0, Math.min(0.1, (now - last) / 1000));
    last = now;
    if (g.clock) g.time += dt;
    const time = fmt(g.time);
    if (time !== shown) g.timeEl.textContent = shown = time;
    const due = [];
    g.jobs = g.jobs.filter(j => (j.t -= dt) > 0 || (due.push(j), false));
    due.forEach(j => j.fn());
    if (G !== g || g.paused) return; // one of them stopped the game, such as for a broken heart
    if (g.ready) g.step?.(dt);
    g.raf = requestAnimationFrame(loop);
  };
  // The loop stops while the game is paused, and run() starts it again. A game whose pieces are moved by the browser gives
  // g.freeze, which is told true to hold them still, and false to let them go.
  g.stop = () => {
    g.paused = true;
    g.freeze?.(true);
  };
  g.run = () => {
    g.paused = false;
    g.freeze?.(false);
    last = performance.now();
    cancelAnimationFrame(g.raf);
    g.raf = requestAnimationFrame(loop);
  };
  addEventListener("resize", g.resize);
  // When an iPad is turned, "resize" can come before the new size is known. This comes once the stage really has it.
  g.watcher = new ResizeObserver(g.resize);
  g.watcher.observe(g.stage);
  const go = el("button", {
    class: "go",
    onclick: () => {
      v.remove();
      screenChanged();
      unlockSpeech(set);
      g.run();
      set.last = mode; // the map shows it, until the page is closed
      g.sad = artwork(sadPicture());
      GAMES[mode].start(g);
      // Nothing moves until the first pictures and the sound are ready, or it would jerk.
      allReady(g.stage).then(() => (g.ready = true));
    },
  });
  go.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>START';
  const best = bestText(g),
    { how, keys, howAll } = GAMES[mode],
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
      gameIcon(mode),
      el("h2", {}, GAMES[mode].name),
      el("div", { class: "set-name" }, set.title),
      go,
      best ? el("div", { class: "best" }, "⭐ " + best) : null,
      choice,
      el(
        "p",
        {},
        questions.length ? howAll.text : how,
        keys && !isPhoneOrTablet() ? " " + keys : null,
      ),
    ),
  );
  v.classList.add("intro");
  v.prepend(holdPlace(el("div", { class: "scene" }), scenePicture(theme)));
  v.append(backButton("Back to the map", () => leaveGame(g)));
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
  if (!g) return;
  g.endOops?.();
  if (g.paused) return;
  g.stop();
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
            g.run();
          },
        },
        "Keep playing",
      ),
      el("button", { class: "btn", onclick: () => play(g.set, g.mode, g.only) }, "Start again"),
      el("button", { class: "btn", onclick: () => leaveGame(g) }, "Back to the map"),
    ),
  );
}
// When an iPad locks, or someone goes to another app, the game waits for them. The ones for looking at words have nothing to miss.
document.addEventListener("visibilitychange", () => document.hidden && G && !GAMES[G.mode].cards && pause());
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
  g.stop();
  g.submit.hidden = true;
  const cards = GAMES[g.mode].cards,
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
      g.mode !== "list"
        ? el(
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
          )
        : null,
      el("button", { class: "btn", onclick: () => leaveGame(g) }, "Back to the map"),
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
              lang: "ko",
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
const HEARTS = 3;
const setScore = g =>
  (g.scoreEl.textContent = (g.lives == null ? "" : "❤️".repeat(g.lives) + "🤍".repeat(HEARTS - g.lives) + " ") + "✓ " + g.score);
