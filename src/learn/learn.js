/* ---------- learn ---------- */
// The Learn page lists the lessons in lessons.js. Each is a few short screens, and gives up to three stars.
const starsFor = id => +prefs.get("learn-" + id) || 0;
const starRow = n =>
  svgEl(
    [0, 1, 2]
      .map(i => `<svg viewBox="0 0 42 42" class="${i < n ? "won" : ""}"><path d="M21 3l5.5 12 13 1.5-9.7 8.9 2.6 12.9L21 32l-11.4 6.3 2.6-12.9-9.7-8.9 13-1.5z"/></svg>`)
      .join(""),
    "lesson-stars",
  );
const letterTile = (letter, face) =>
  el("span", { class: "jamo" + (face ? " with-face" : ""), lang: "ko" }, el("b", {}, letter));
const learnButton = () =>
  el(
    "button",
    { class: "learn-button", onclick: () => learnPage() },
    letterTile("ㄱ", true),
    letterTile("ㅏ", true),
    el("span", {}, el("b", {}, "Learn"), el("small", {}, "Letters and sound rules")),
  );
function learnPage() {
  if (visit({ learn: "lessons" })) return;
  stopGame();
  hush();
  dress();
  const friend = readyArt(friendPicture(), "beside"),
    ids = Object.keys(LESSONS),
    groups = [...new Set(ids.map(id => LESSONS[id].group))];
  app.replaceChildren(
    el("nav", { class: "top-bar" }, el("div", {}, backButton("All levels", home), styleButton(learnPage))),
    el(
      "div",
      { class: "page" },
      holdPlace(el("div", { class: "head small" }, friend, el("h1", {}, "Learn")), scenePicture(theme), friend),
      ...groups.flatMap(name => [
        el("h2", { class: "group-title" }, name),
        el("div", { class: "lessons" }, ...ids.filter(id => LESSONS[id].group === name).map(lessonCard)),
      ]),
    ),
  );
  startScroll();
}
function lessonCard(id) {
  const { name, letter, watch } = LESSONS[id],
    stars = starsFor(id);
  return el(
    "button",
    { class: "lesson-card", "aria-label": `${name}, ${stars} of 3 stars`, onclick: () => openLesson(id) },
    letterTile(letter),
    el(
      "span",
      {},
      el("b", {}, name),
      el("small", { lang: "ko" }, `${watch.word} → [${pronounce(watch.word)}]`),
    ),
    starRow(stars),
  );
}

// A word from the sets, with its picture. If it's ever deleted from them, the lesson still works without one.
const lessonWord = word => sets.flatMap(s => s.pairs).find(p => clean(p.word) === word && hasPic(p)) || { word };
const lessonPicture = word => {
  const p = lessonWord(word);
  return hasPic(p) ? pic(p) : null;
};
const wordsOf = ({ hear, watch, try: tries, ask }) => [
  ...hear.words,
  ...[watch, ...tries.words, ...ask].map(q => q.word),
];
function openLesson(id) {
  if (visit({ learn: id })) return;
  stopGame();
  dress();
  const lesson = LESSONS[id],
    words = { pairs: wordsOf(lesson).map(lessonWord) },
    // part: which of the four dots it's under
    screens = [
      { part: 0, make: hearScreen, of: lesson.hear },
      { part: 1, make: watchScreen, of: lesson.watch },
      ...lesson.try.words.map(w => ({ part: 2, make: tryScreen, of: { ...w, text: lesson.try.text } })),
      ...lesson.ask.map(q => ({ part: 3, make: askScreen, of: q })),
    ],
    first = {}; // for each question, whether the first answer was right
  let at = 0;
  const dots = el("div", { class: "lesson-dots", role: "img" }, ...[0, 1, 2, 3].map(() => el("i"))),
    stage = el("div", { class: "lesson-stage" }),
    prev = el("button", { class: "btn", "aria-label": "Back", onclick: () => go(at - 1) }),
    next = el("button", { class: "btn main", onclick: () => go(at + 1) }),
    sound = el("button", { class: "btn lesson-sound", "aria-label": "Sound on or off" });
  const drawSound = () => (sound.innerHTML = I[muted ? "off" : "on"]);
  sound.onclick = () => {
    muted = !muted;
    prefs.set("muted", muted ? 1 : 0);
    if (muted) {
      hush();
      quiet?.pause();
    } else unlockSpeech(words);
    drawSound();
  };
  drawSound();
  prev.innerHTML = I.prev;
  function go(to) {
    hush();
    if (to >= screens.length) return finishLesson(id, stage, dots, foot, lesson.ask.filter(q => first[q.word]).length);
    at = to;
    const { part, make, of } = screens[at];
    [...dots.children].forEach((d, i) => d.classList.toggle("on", i <= part));
    dots.ariaLabel = `Part ${part + 1} of 4`;
    prev.style.visibility = at ? "" : "hidden";
    next.textContent = at === screens.length - 1 ? "Finish" : "Next";
    next.disabled = false;
    // The try and ask screens hold Next back until they're done.
    const box = el("div", { class: "lesson-screen" });
    stage.replaceChildren(box);
    make(box, of, { lesson, first, wait: () => (next.disabled = true), done: () => (next.disabled = false) });
    scrollTo(0, 0);
  }
  const foot = el("div", { class: "lesson-foot" }, prev, next);
  app.replaceChildren(
    el(
      "div",
      { class: "lesson" },
      el("nav", { class: "top-bar" }, el("div", {}, backButton("Learn", learnPage), sound)),
      el("div", { class: "lesson-body" }, dots, stage, foot),
    ),
  );
  loadClips(words);
  loadEarly(words.pairs.map(p => p.img));
  unlockSpeech(words);
  go(0);
}
const lessonTitle = (title, text) =>
  [el("h1", {}, title), text ? el("p", { class: "lesson-text" }, text) : null].filter(Boolean);

/* 1. Hear it: words to tap. */
function hearScreen(box, { text, words, ask }, { lesson }) {
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "hear-words" },
      ...words.map(word => {
        const b = el("button", { onclick: () => (speak(word), replay(b, "bounce")) }, el("b", { lang: "ko" }, word));
        const picture = lessonPicture(word);
        if (picture) b.prepend(picture);
        return b;
      }),
    ),
    el("p", { class: "lesson-text lesson-ask" }, "Tap each word to hear it."),
    el("div", { class: "lesson-friend" }, readyArt(friendPicture(), "beside"), el("p", { class: "bubble" }, ask)),
  );
}

/* 2 and 3. A word in syllables, whose letter can hop to the empty seat after it. */
// Draws a syllable with its first or last letter in pink, just where it's written. Separate strokes are told apart by the space
// between them. If the letter touches the rest, the syllable is cut across for a last letter, and stays black for a first one.
// Gives the pink letter and the rest, and where the letter is in the box: left, top, width and height, from 0 to 1.
const BOX = 450; // sharp enough for the biggest box on any screen
function inColour(syllable, isLast) {
  const paper = () => {
      const c = el("canvas", { width: BOX, height: BOX });
      return [c, c.getContext("2d", { willReadFrequently: true })];
    },
    [rest, ink] = paper(),
    [letter, pink] = paper();
  ink.font = `700 ${BOX * 0.62}px ${getComputedStyle(document.documentElement).getPropertyValue("--kr")}`;
  ink.textAlign = "center";
  ink.fillStyle = "#111";
  const { fontBoundingBoxAscent: up, fontBoundingBoxDescent: down } = ink.measureText(syllable);
  ink.fillText(syllable, BOX / 2, (BOX + up - down) / 2);
  const image = ink.getImageData(0, 0, BOX, BOX),
    { data } = image,
    inked = i => data[i * 4 + 3] > 0,
    part = new Int32Array(BOX * BOX), // which piece each dot belongs to
    parts = [];
  for (let i = 0; i < part.length; i++) {
    if (part[i] || !inked(i)) continue;
    const p = { id: parts.length + 1, left: BOX, right: 0, top: BOX, bottom: 0 },
      todo = [i];
    parts.push(p);
    part[i] = p.id;
    while (todo.length) {
      const j = todo.pop(),
        x = j % BOX,
        y = (j / BOX) | 0;
      p.left = Math.min(p.left, x);
      p.right = Math.max(p.right, x + 1);
      p.top = Math.min(p.top, y);
      p.bottom = Math.max(p.bottom, y + 1);
      for (const k of [j - 1, j + 1, j - BOX, j + BOX])
        if (k >= 0 && k < part.length && !part[k] && inked(k)) {
          part[k] = p.id;
          todo.push(k);
        }
    }
  }
  const last = (a, b) => (b.bottom > a.bottom ? b : a),
    first = (a, b) => (b.left + b.top < a.left + a.top ? b : a);
  let p = parts.reduce(isLast ? last : first),
    chosen = i => part[i] === p.id;
  if (isLast && p.top < BOX * 0.42) {
    // They touch, as in 국. The last letter starts where a thin stroke meets its wide top.
    const wide = y => {
      let n = 0;
      for (let x = 0; x < BOX; x++) if (data[(y * BOX + x) * 4 + 3] > 127) n++;
      return n;
    };
    let cut = 0,
      most = 0;
    for (let y = Math.round(BOX * 0.47); y < BOX * 0.7; y++) {
      const more = wide(y + 2) - wide(y);
      if (more > most) [most, cut] = [more, y + 1];
    }
    chosen = i => i >= cut * BOX;
    p = { left: BOX, right: 0, top: cut, bottom: p.bottom };
    for (let i = cut * BOX; i < part.length; i++)
      if (inked(i)) {
        p.left = Math.min(p.left, i % BOX);
        p.right = Math.max(p.right, (i % BOX) + 1);
      }
  }
  if (parts.length < 2 && !isLast) chosen = () => false;
  const colour = pink.createImageData(BOX, BOX);
  for (let i = 0; i < part.length; i++)
    if (inked(i) && chosen(i)) {
      colour.data.set([224, 24, 128, data[i * 4 + 3]], i * 4);
      data[i * 4 + 3] = 0;
    }
  ink.putImageData(image, 0, 0);
  pink.putImageData(colour, 0, 0);
  const at = [p.left, p.top, p.right - p.left, p.bottom - p.top].map(n => n / BOX);
  return { letter, rest, at };
}
function seatRow(word, hop) {
  const parts = [...word],
    [first, vowel, last] = letters(parts[hop]),
    [, ...others] = letters(parts[hop + 1]),
    after = compose([last, ...others]),
    start = inColour(parts[hop], true),
    end = inColour(after, false),
    tile = el("span", { class: "hopper" }, start.letter),
    from = el("div", { class: "sound-box leaving" }, el("b", {}, parts[hop]), start.rest, tile),
    seat = el("div", { class: "sound-box empty-seat" }, el("b", {}, parts[hop + 1])),
    boxes = parts.map((s, i) =>
      i === hop ? from : i === hop + 1 ? seat : el("div", { class: "sound-box" }, el("b", {}, s)),
    ),
    row = el("div", { class: "sound-boxes", lang: "ko" }, ...boxes);
  row.style.setProperty("--n", parts.length);
  ["--x", "--y", "--w", "--h"].forEach((name, i) => tile.style.setProperty(name, start.at[i]));
  tile.dataset.letter = last;
  const sit = () => {
    row.classList.add("sat");
    $("b", from).textContent = compose([first, vowel]);
    $("b", seat).textContent = after;
    seat.append(end.rest, end.letter);
    tile.style.visibility = "hidden";
    replay(seat, "land");
  };
  // Over to the seat, in an arc, and down to the very place and size it has in the next syllable.
  const jump = async () => {
    const a = from.getBoundingClientRect(),
      b = seat.getBoundingClientRect(),
      middle = ([x, y, w, h]) => [x + w / 2, y + h / 2],
      [x1, y1] = middle(start.at),
      [x2, y2] = middle(end.at),
      x = b.left - a.left + (x2 - x1) * a.width,
      y = (y2 - y1) * a.height,
      size = `scale(${end.at[2] / start.at[2]}, ${end.at[3] / start.at[3]})`,
      quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.classList.add("hopping");
    snd.swoosh();
    await tile
      .animate(
        [
          { transform: "none", easing: "ease-out" },
          { transform: `translate(${x / 2}px, ${y - a.height * 0.8}px) rotate(12deg) scale(1.15)`, easing: "ease-in" },
          { transform: `translate(${x}px, ${y}px) ${size}` },
        ],
        { duration: quick ? 1 : 1000 },
      )
      .finished.catch(() => {});
    row.classList.remove("hopping");
    sit();
  };
  return { row, tile, seat, sit, jump };
}
// The word, and how it's said. Hidden until the letter has moved, but its space is kept so that nothing shifts.
function saidLine(word) {
  const b = el("button", { class: "said-line", lang: "ko", onclick: () => speak(word) });
  b.innerHTML = I.on;
  b.prepend(el("b", {}, word), el("span", {}, `[${pronounce(word)}]`));
  b.style.visibility = "hidden";
  return b;
}
function watchScreen(box, { text, word, hop }, { lesson }) {
  const place = el("div", { class: "watch-word" }),
    again = el("button", { class: "btn", onclick: () => start(150) }, "Watch again");
  let turn = 0;
  async function start(after) {
    const mine = ++turn,
      seats = seatRow(word, hop),
      line = saidLine(word),
      stopped = () => mine !== turn || !box.isConnected;
    hush();
    again.style.visibility = "hidden";
    place.replaceChildren(seats.row, line);
    await new Promise(r => setTimeout(r, after));
    if (stopped()) return;
    await seats.jump();
    if (stopped()) return;
    line.style.visibility = again.style.visibility = "";
    speak(word);
  }
  box.append(...lessonTitle(lesson.name, text), place, again);
  start(1200); // time to read the sentence first
}
function tryScreen(box, { text, word, hop }, { wait, done }) {
  const { row, tile, seat, sit, jump } = seatRow(word, hop),
    line = saidLine(word),
    picture = lessonPicture(word);
  let free = true;
  wait();
  const finished = () => {
    if (!box.isConnected) return;
    line.style.visibility = "";
    snd.ok();
    setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
    done();
  };
  tile.classList.add("carry");
  tile.tabIndex = 0;
  tile.setAttribute("role", "button");
  tile.ariaLabel = tile.dataset.letter;
  // Anywhere over the seat counts, and a little around it.
  const over = (x, y) => {
    const r = seat.getBoundingClientRect();
    return x > r.left - 16 && x < r.right + 30 && y > r.top - 40 && y < r.bottom + 40 ? seat : null;
  };
  // A tap sends it over too, for anyone who can't drag.
  const send = async () => {
    if (!free) return;
    free = false;
    await jump();
    finished();
  };
  draggable(tile, {
    free: () => free,
    target: over,
    drop: () => {
      free = false;
      sit();
      finished();
    },
    tap: send,
  });
  tile.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), send()));
  box.append(...lessonTitle("Your turn!", text), ...[picture, row, line].filter(Boolean));
}

/* 4. How is it said? */
function askScreen(box, { word, wrong }, { first, wait, done }) {
  const right = pronounce(word),
    picture = lessonPicture(word);
  let open = true;
  wait();
  const buttons = shuffle([right, ...wrong]).map(text => {
    const b = el("button", { class: "btn", lang: "ko" }, `[${text}]`);
    b.onclick = () => {
      if (!open) return speak(word);
      first[word] ??= text === right;
      if (text !== right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      b.append(mark(true));
      for (const other of buttons) if (other !== b) other.disabled = true;
      snd.ok();
      setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
      done();
    };
    return b;
  });
  box.append(
    ...lessonTitle("How is it said?"),
    ...[picture].filter(Boolean),
    el("p", { class: "ask-word", lang: "ko" }, word),
    el("div", { class: "ways-said" }, ...buttons),
  );
}
// A star for each question that was right the first time, and always at least one for getting to the end.
function finishLesson(id, stage, dots, foot, right) {
  const stars = Math.min(3, Math.max(1, right));
  prefs.set("learn-" + id, Math.max(stars, starsFor(id)));
  dots.style.visibility = "hidden";
  snd.win();
  stage.replaceChildren(
    el(
      "div",
      { class: "lesson-screen lesson-end" },
      el("h1", {}, "Well done!"),
      starRow(stars),
      readyArt(friendPicture(), "beside"),
    ),
  );
  foot.replaceChildren(
    el("button", { class: "btn", onclick: () => openLesson(id) }, "Do it again"),
    el("button", { class: "btn main", onclick: () => learnPage() }, "Finish"),
  );
  scrollTo(0, 0);
}
