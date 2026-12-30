/* ---------- learn ---------- */
// The Learn page lists the lessons in lessons.js, and those in sentences.js on a tab of their own. Each is a few short screens, and gives up to three stars.
const starsFor = id => +prefs.get("learn-" + id) || 0;
const starRow = n =>
  svgEl(
    [0, 1, 2]
      .map(i => `<svg viewBox="0 0 42 42" class="${i < n ? "won" : ""}">${STAR}</svg>`)
      .join(""),
    "lesson-stars",
  );
const letterTile = (letter, face) =>
  el("span", { class: "jamo" + (face ? " with-face" : ""), lang: "ko" }, el("b", {}, letter));
// tab: "lessons" is the ones on sounds. Each is part of the page's address. The last part is its homework.
const LEARN_TABS = [
  ["lessons", "Sounds", "Learn sounds", LESSONS, () => HOMEWORK],
  ["sentences", "Sentences", "Learn sentences", SENTENCE_LESSONS, () => SENTENCE_HOMEWORK],
  ["challenge", "Challenge", "Challenge", CHALLENGE_LESSONS, () => CHALLENGE_HOMEWORK],
];
const tabOf = id => LEARN_TABS.find(([, , , lessons]) => lessons[id])[0];
function learnPage(tab = "lessons") {
  if (visit({ learn: tab })) return;
  stopGame();
  hush();
  dress();
  const friend = readyArt(friendPicture(), "beside"),
    [, , title, lessons, work] = LEARN_TABS.find(([id]) => id === tab),
    ids = Object.keys(lessons),
    groups = [...new Set(ids.map(id => lessons[id].group))];
  app.replaceChildren(
    el("nav", { class: "top-bar" }, el("div", {}, backButton("Home", home), styleButton(() => learnPage(tab)))),
    el(
      "div",
      { class: "page" },
      holdPlace(el("div", { class: "head" }, friend, el("h1", {}, title)), scenePicture(theme), friend),
      el(
        "div",
        { class: "learn-tabs", role: "tablist" },
        ...LEARN_TABS.map(([id, name]) =>
          el("button", { class: "btn", role: "tab", "aria-selected": id === tab, onclick: () => id !== tab && learnPage(id) }, name),
        ),
      ),
      ...groups.flatMap((name, i) => [
        groupTitle(name, i ? null : printButton("Print homework", () => chooseHomework(work()))),
        el("div", { class: "lessons" }, ...ids.filter(id => lessons[id].group === name).map(lessonCard)),
      ]),
    ),
  );
  startScroll();
}
function lessonCard(id) {
  const { name, letter, colour, watch, about } = lessonAt(id),
    example = [watch].flat()[0]?.word,
    stars = starsFor(id),
    tile = letterTile(letter);
  tile.style.setProperty("--c", colour);
  return el(
    "button",
    { class: "lesson-card", "aria-label": `${name}, ${stars} of 3 stars`, onclick: () => openLesson(id) },
    tile,
    el(
      "span",
      {},
      el("b", {}, name),
      el("small", { lang: "ko" }, about || `${example} → [${pronounce(example)}]`),
    ),
    starRow(stars),
  );
}

// A word from the sets, or one that only the lessons use, with its picture. Sounds such as 가 have none. If a word is ever deleted
// from the sets, the lesson still works without its picture.
const LESSON_WORDS = JSON.parse($("#lesson-words").textContent);
const lessonWord = word =>
  [...sets.flatMap(s => s.pairs), ...LESSON_WORDS].find(p => clean(p.word) === word && hasPic(p)) || { word };
const lessonPicture = word => {
  const p = lessonWord(word);
  return hasPic(p) ? pic(p) : null;
};
const wordsOf = ({ hear, watch, compare, sort, try: tries, ask }) => [
  ...(hear.words || hear.letters.map(([, sound]) => sound)),
  ...(compare?.pairs.flat() || []),
  ...[...[watch].flat(), ...(sort?.words || []), ...tries.words, ...ask].flatMap(q => q.pair || q.word || q.build),
];
// Picks which one of each pair to play. Both sides come up at least once, so the answers can't be guessed from the lesson's name.
const pickAsks = ask => {
  const sides = shuffle(ask.map((_, i) => (i < 2 ? i : Math.floor(Math.random() * 2))));
  return ask.map((q, i) => (q.pair ? { ...q, word: q.pair[sides[i]] } : q));
};
// Which kind of screen a rule needs. A word can have its own way of changing.
const waysOf = (lesson, q) => (q.build || q.missing ? "build" : q.changes || lesson.changes || "hop");
let showStep; // goes to a step of the open lesson, for the browser's back and forward buttons
function openLesson(id) {
  if (visit({ learn: id })) return;
  // Starting again, or the page was refreshed partway: back to the first step in the history too.
  if (stepsBack()) history.go(-stepsBack());
  stopGame();
  dress();
  const lesson = lessonAt(id),
    { steps } = lesson, // only in a lesson on the Sentences or Challenge tab
    words = {
      pairs: steps ? [...wordsShownIn(lesson).map(lessonWord), ...sentencesIn(lesson).map(lessonWord)] : wordsOf(lesson).map(lessonWord),
    },
    asks = steps ? steps.filter(s => s.kind === "ask" || s.scored) : pickAsks(lesson.ask),
    // part: which of the four dots it's under
    screens = steps ? steps.map(s => ({ part: s.part, make: (isChallenge(lesson) ? CHALLENGE_SCREENS : SENTENCE_SCREENS)[s.kind], of: s })) : [
      { part: 0, make: hearScreen, of: lesson.hear },
      ...(lesson.partners ? [{ part: 1, make: partnerScreen, of: lesson.partners }] : []),
      ...(lesson.when ? [{ part: 1, make: whenScreen, of: lesson.when }] : []),
      // A rule with two sides shows each one, then a word that follows it.
      ...[lesson.watch].flat().flatMap((watch, i) => [
        ...(lesson.rule ? [{ part: 1, make: ruleScreen, of: [lesson.rule].flat()[i] }] : []),
        { part: 1, make: watch.build ? watchBuild : watchScreen, of: watch },
      ]),
      ...(lesson.compare ? [{ part: 1, make: compareScreen, of: lesson.compare }] : []),
      ...(lesson.sort ? [{ part: 2, make: sortScreen, of: lesson.sort }] : []),
      ...lesson.try.words.map(w => ({
        part: 2,
        make: { build: buildScreen, hop: tryScreen, silent: silentScreen }[waysOf(lesson, w)] || chooseScreen,
        of: { ...lesson.try, ...w },
      })),
      ...asks.map(q => ({ part: 3, make: q.pair ? pairScreen : lesson.watch.build ? listenScreen : askScreen, of: q })),
    ],
    first = {}; // for each question, whether the first answer was right
  let at = 0;
  const dots = el("div", { class: "lesson-dots", role: "img" }, ...[0, 1, 2, 3].map(() => el("i"))),
    stage = el("div", { class: "lesson-stage" }),
    prev = el("button", { class: "btn", "aria-label": "Back", onclick: () => (stepsBack() ? history.back() : go(at - 1)) }),
    next = el("button", { class: "btn main", onclick: () => (addStep(at + 1), go(at + 1)) }),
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
    screenChanged();
    at = to;
    if (at >= screens.length) return finishLesson(id, stage, dots, foot, asks.filter(q => first[q.word]).length / asks.length);
    foot.replaceChildren(prev, next); // the end of the lesson has other buttons, and no dots
    dots.style.visibility = "";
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
  const foot = el("div", { class: "lesson-foot" });
  showStep = to => to !== at && go(to);
  app.replaceChildren(
    el(
      "div",
      { class: "lesson" },
      el("nav", { class: "top-bar" }, el("div", {}, backButton("Learn", () => learnPage(tabOf(id))), ...(steps ? [lessonHelp(lesson)] : []), sound)),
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
function hearScreen(box, { text, words, letters, ask }, { lesson }) {
  const friend =
    ask && el("div", { class: "lesson-friend" }, readyArt(friendPicture(), "beside"), el("p", { class: "bubble" }, ask));
  if (letters)
    return box.append(
      ...lessonTitle(lesson.name, text),
      el(
        "div",
        { class: "hear-letters" + (letters.length > 4 ? " many" : "") },
        ...letters.map(([letter, sound, hint]) => {
          const b = el(
            "button",
            { onclick: () => (speak(sound), replay(b, "bounce")) },
            el("b", { lang: "ko" }, letter),
            el("span", {}, ...hint.split("*").map((s, i) => (i % 2 ? el("u", {}, s) : s))),
          );
          return b;
        }),
      ),
      el("p", { class: "lesson-text lesson-ask" }, "Tap each one to hear it."),
      ...[friend].filter(Boolean),
    );
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "hear-words", style: `--n: ${words.length}` },
      ...words.map(word => {
        const b = el("button", { onclick: () => (speak(word), replay(b, "bounce")) }, el("b", { lang: "ko" }, word));
        const picture = lessonPicture(word);
        if (picture) b.prepend(picture);
        return b;
      }),
    ),
    el("p", { class: "lesson-text lesson-ask" }, "Tap each word to hear it."),
    friend,
  );
}

/* 2 and 3. A word in syllables, whose letter can hop to the empty seat after it. */
// Draws a syllable with one part in a colour: its last letter (true), its first (false), only the second of two last letters ("second"), or the whole
// syllable ("all"). With a letter, just where it's written. Separate strokes are told apart by the
// space between them. If the letter touches the rest, as in 국 or 구, it's cut off where a thin stroke meets a wide one.
// Gives the coloured letter and the rest, and where the letter is in the box: left, top, width and height, from 0 to 1.
const PINK_INK = [224, 24, 128],
  BLUE_INK = [23, 87, 184];
const BOX = 450; // sharp enough for the biggest box on any screen
function inColour(syllable, which, rgb = PINK_INK) {
  const isLast = which === true || which === "second";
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
  const [letterOne, vowel, bottom] = letters(syllable),
    below = "ㅗㅛㅜㅠㅡ".includes(vowel), // the vowel is under the first letter, not beside it
    wide = y => {
      let n = 0;
      for (let x = 0; x < BOX; x++) if (data[(y * BOX + x) * 4 + 3] > 127) n++;
      return n;
    },
    // The line where the ink suddenly gets wider. With ㅗ or ㅛ, whose thin strokes are under the letter, the last one where it gets narrower.
    widens = (from, to) => {
      let cut = 0,
        most = 0;
      for (let y = Math.round(BOX * from); y < BOX * to; y++) {
        const more = wide(y + 2) - wide(y);
        if ("ㅗㅛ".includes(vowel)) {
          if (more < -BOX * 0.08) cut = y + 1;
        } else if (more > most) [most, cut] = [more, y + 1];
      }
      return cut;
    };
  let chosen;
  if (which === "all") chosen = () => true;
  else if (PAIRS[bottom]) {
    // Two letters side by side.
    const under = parts.filter(q => q.top > BOX * 0.42 && !(below && q.right - q.left > BOX * 0.46)), // not the bar of ㅡ
      middle = (Math.min(...under.map(q => q.left)) + Math.max(...under.map(q => q.right))) / 2,
      ids = under.filter(q => which !== "second" || (q.left + q.right) / 2 > middle).map(q => q.id);
    if (isLast) chosen = i => ids.includes(part[i]);
  }
  if (chosen) {
  } else if (isLast) {
    const p = parts.reduce((a, b) => (b.bottom > a.bottom ? b : a)),
      // ㅊ, ㅍ and ㅎ are often in pieces, one above the other.
      more = { ㅊ: 1, ㅍ: 1, ㅎ: 2, ㄲ: 1 }[bottom] || 0,
      others = parts.filter(q => q !== p && q.top > BOX * 0.45).sort((a, b) => b.top - a.top),
      ids = [p, ...others.slice(0, more)].map(q => q.id);
    let cut = 0;
    // The stroke of ㅜ often touches the letter under it, or only the top of ㅍ.
    const touches = below && (bottom === "ㅍ" ? parts : [p]).some(q => q.top < BOX * 0.5 && q.bottom > BOX * 0.55 && q.right - q.left > BOX * 0.4);
    if (p.top < BOX * 0.42 || touches) {
      // Down the thin stroke above the letter, until it gets wider.
      cut = Math.round(BOX * 0.47);
      let thin = wide(cut);
      while (cut < BOX * 0.7 && wide(cut) <= thin * 1.4) thin = Math.min(thin, wide(cut++));
    }
    chosen = cut ? i => i >= cut * BOX : i => ids.includes(part[i]);
  } else {
    // ㄲ and the others like it are often in two pieces.
    const side = below ? "top" : "left",
      top = parts.filter(p => p.top < BOX * 0.45).sort((a, b) => a[side] - b[side]),
      ids = top.slice(0, 1).map(p => p.id);
    if ("ㅎㅊㅍ".includes(letterOne) && below) {
      // One above the other, and all above the vowel.
      ids.push(...top.slice(1).filter(p => p.bottom < BOX * 0.47).map(p => p.id));
    } else if ("ㅎㅊㅍ".includes(letterOne)) {
      // These are in pieces, all to the left of the vowel.
      const beside = parts.reduce((a, b) => (b.right > a.right && b.top < BOX * 0.45 ? b : a));
      for (const p of parts)
        if ((p.left + p.right) / 2 < beside.left && p.top < BOX * (bottom ? 0.45 : 0.7) && !ids.includes(p.id)) ids.push(p.id);
    }
    if ("ㄲㄸㅃㅆㅉ".includes(letterOne) && top[1] && top[1].right - top[1].left < BOX * 0.3) ids.push(top[1].id);
    const cut = below && top[0].right - top[0].left > BOX * 0.46 && widens(0.28, 0.55) * BOX;
    chosen = cut ? i => i < cut : i => ids.includes(part[i]);
  }
  const colour = pink.createImageData(BOX, BOX),
    p = { left: BOX, right: 0, top: BOX, bottom: 0 };
  for (let i = 0; i < part.length; i++)
    if (inked(i) && chosen(i)) {
      colour.data.set([...rgb, data[i * 4 + 3]], i * 4);
      const x = i % BOX,
        y = (i / BOX) | 0;
      p.left = Math.min(p.left, x);
      p.right = Math.max(p.right, x + 1);
      p.top = Math.min(p.top, y);
      p.bottom = Math.max(p.bottom, y + 1);
      data[i * 4 + 3] = 0;
    }
  ink.putImageData(image, 0, 0);
  pink.putImageData(colour, 0, 0);
  const at = [p.left, p.top, p.right - p.left, p.bottom - p.top].map(n => n / BOX);
  return { letter, rest, at };
}
// The coloured letter, which can move by itself.
function movable({ letter, at }) {
  const tile = el("span", { class: "hopper" }, letter);
  ["--x", "--y", "--w", "--h"].forEach((name, i) => tile.style.setProperty(name, at[i]));
  return tile;
}
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function seatRow(word, hop) {
  const parts = [...word],
    [first, vowel, last] = letters(parts[hop]),
    [, ...others] = letters(parts[hop + 1]),
    [stay, move] = PAIRS[last] || ["", last], // of two letters, only the second one hops
    after = compose([move, ...others]),
    start = inColour(parts[hop], stay ? "second" : true),
    end = inColour(after, false),
    tile = movable(start),
    from = el("div", { class: "sound-box leaving" }, el("b", {}, parts[hop]), start.rest, tile),
    seat = el("div", { class: "sound-box empty-seat" }, el("b", {}, parts[hop + 1])),
    boxes = parts.map((s, i) =>
      i === hop ? from : i === hop + 1 ? seat : el("div", { class: "sound-box" }, el("b", {}, s)),
    ),
    row = el("div", { class: "sound-boxes", lang: "ko" }, ...boxes);
  row.style.setProperty("--n", parts.length);
  tile.dataset.letter = move;
  const sit = () => {
    row.classList.add("sat");
    $("b", from).textContent = compose([first, vowel, stay].filter(Boolean));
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
      size = `scale(${end.at[2] / start.at[2]}, ${end.at[3] / start.at[3]})`;
    row.classList.add("hopping");
    snd.swoosh();
    await tile
      .animate(
        [
          { transform: "none", easing: "ease-out" },
          { transform: `translate(${x / 2}px, ${y - a.height * 0.8}px) rotate(12deg) scale(1.15)`, easing: "ease-in" },
          { transform: `translate(${x}px, ${y}px) ${size}` },
        ],
        { duration: calm() ? 1 : 1000 },
      )
      .finished.catch(() => {});
    row.classList.remove("hopping");
    sit();
  };
  return { row, tile, seat, sit, jump };
}
// Two letters that meet: the blue one makes the pink one change. The pink one is the first of the next syllable, or the last of
// the one before. If they join, the blue one goes. Some change by themselves, with no blue one.
function changeRow(word, at, changes) {
  const parts = [...word],
    isLast = changes === "last" || changes === "self",
    joins = changes === "join",
    to = changes === "next" || joins ? at + 1 : at,
    by = { next: at, join: at, last: at + 1 }[changes] ?? -1,
    said = [...pronounce(word)],
    after = said[to],
    [first, vowel, last] = letters(after),
    // 이 changes ㅌ as a whole, and a vowel is hard to pick out.
    start = inColour(parts[to], changes === "vowel" || (joins && letters(parts[to])[0] === "ㅇ") ? "all" : isLast),
    end = inColour(after, changes === "vowel" ? "all" : isLast),
    push = by < 0 ? null : inColour(parts[by], isLast ? false : joins && "ㄶㅀ".includes(letters(parts[by])[2]) ? "second" : true, BLUE_INK),
    pusher = push && movable(push),
    // A last letter such as ㅍ is said as ㅂ, before anything else happens to it.
    plain = changes === "last" ? pronounce(parts[to]) : parts[to];
  let changer = movable(start);
  const box = (s, i) => {
      const b = el("div", { class: "sound-box" }, el("b", {}, s));
      if (i === to) {
        b.classList.add("changing");
        b.append(start.rest, changer);
      } else if (i === by) {
        b.classList.add("pushing");
        b.append(push.rest, pusher);
      }
      return b;
    },
    row = el("div", { class: "sound-boxes", lang: "ko" }, ...parts.map(box)),
    target = $(".changing", row),
    joined = $(".pushing", row);
  row.style.setProperty("--n", parts.length);
  const change = () => {
    row.classList.add("sat");
    target.replaceChildren(el("b", {}, after), end.rest, end.letter);
    replay(target, "land");
    if (joins) joined.replaceChildren(el("b", {}, said[by]));
  };
  // Shows the last letter as it's said by itself, as when 앞 becomes 압.
  const simplify = () => {
    if (plain === parts[to] || row.classList.contains("sat")) return;
    const now = inColour(plain, true);
    changer = movable(now);
    target.replaceChildren(el("b", {}, plain), now.rest, changer);
    replay(target, "land");
  };
  // The blue letter runs into the pink one, which shakes and swells, then changes.
  const jump = async () => {
    const swell = [
      { transform: "none", offset: 0 },
      { transform: "none", offset: 0.58 },
      { transform: "scale(1.35) rotate(10deg)", offset: 0.72 },
      { transform: "scale(1.25) rotate(-10deg)", offset: 0.86 },
      { transform: "scale(1.4)", offset: 1 },
    ];
    if (!pusher) {
      snd.swoosh();
      await changer.animate(swell, { duration: calm() ? 1 : 1000 }).finished.catch(() => {});
      return change();
    }
    const a = pusher.getBoundingClientRect(),
      b = changer.getBoundingClientRect(),
      x = (b.left + b.width / 2 - a.left - a.width / 2) * 0.55,
      y = (b.top + b.height / 2 - a.top - a.height / 2) * 0.55,
      time = calm() ? 1 : 1000;
    snd.swoosh();
    const bump = pusher.animate(
      [
        { transform: "none", easing: "ease-out" },
        { transform: `translate(${-x * 0.25}px, ${-y * 0.25}px)`, offset: 0.35, easing: "ease-in" },
        { transform: `translate(${x}px, ${y}px)`, offset: 0.6, easing: "ease-out" },
        { transform: "none" },
      ],
      { duration: time },
    ).finished;
    changer.animate(swell, { duration: time });
    await bump.catch(() => {});
    change();
  };
  return { row, target, change, simplify, jump, letter: changes === "vowel" ? vowel : isLast ? last : first };
}
// ㅎ floats away. If it had another letter with it, that one hops to the empty seat.
function silentRow(word, at) {
  const parts = [...word],
    [first, vowel, last] = letters(parts[at]),
    [stay] = PAIRS[last] || [""],
    without = compose([first, vowel, stay].filter(Boolean)),
    drawn = inColour(parts[at], stay ? "second" : true),
    tile = movable(drawn),
    from = el("div", { class: "sound-box leaving" }, el("b", {}, parts[at]), drawn.rest, tile),
    row = el(
      "div",
      { class: "sound-boxes", lang: "ko" },
      ...parts.map((s, i) => (i === at ? from : el("div", { class: "sound-box" }, el("b", {}, s)))),
    ),
    holder = el("div", {}, row);
  row.style.setProperty("--n", parts.length);
  // drifts: whether it's still in the box, and has to float out
  const jump = async (drifts = true) => {
    snd.puff();
    if (drifts)
      await tile
        .animate(
          [
            { transform: "none", opacity: 1 },
            { transform: "translate(24px, -90px) rotate(24deg) scale(1.3)", opacity: 0 },
          ],
          { duration: calm() ? 1 : 900, easing: "ease-in" },
        )
        .finished.catch(() => {});
    if (!stay) {
      from.replaceChildren(el("b", {}, without));
      from.classList.add("emptied");
      row.classList.add("sat");
      return replay(from, "land");
    }
    const seats = seatRow([...word].map((s, i) => (i === at ? without : s)).join(""), at);
    holder.replaceChildren(seats.row);
    await new Promise(r => setTimeout(r, calm() ? 1 : 700));
    if (holder.isConnected) await seats.jump();
  };
  return { row: holder, tile, from, jump };
}
// The word, and how it's said. Hidden until the letter has moved, but its space is kept so that nothing shifts.
function saidLine(word) {
  const b = el("button", { class: "said-line", lang: "ko", onclick: () => speak(word) });
  b.innerHTML = I.on;
  b.prepend(el("b", {}, word), el("span", {}, `[${pronounce(word)}]`));
  b.style.visibility = "hidden";
  return b;
}
// Which letter turns into which.
function partnerScreen(box, { text, pairs }, { lesson }) {
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "partners" },
      ...pairs.map(([from, to, where]) =>
        el(
          "div",
          { class: "partner-card" },
          el("b", { lang: "ko" }, from),
          el("i", { "aria-label": "turns into" }, "→"),
          el("b", { lang: "ko", class: "nose" }, to),
          el("span", {}, where),
        ),
      ),
    ),
  );
}
// The letter that changes is pink, and the one that makes it change is blue. These are for the end of the first syllable, then the
// start of the next one.
const meetingColours = ({ changes }) => (changes === "last" ? ["pink", "blue"] : ["blue", "pink"]);
// When the rule happens: how the first syllable ends, and how the next one starts.
function whenScreen(box, { first, next, text, note, turns }, { lesson }) {
  const [ends, starts] = meetingColours(lesson);
  const card = ({ name, text, letters }, side) =>
    el(
      "div",
      { class: "when-card " + side },
      el("span", {}, name),
      el("span", {}, text),
      el("b", { lang: "ko" }, [...letters].join(" ")),
    );
  box.append(
    ...lessonTitle("When does it happen?", "Both of these have to be true."),
    el("div", { class: "when-cards" }, card(first, ends), el("i", {}, "+"), card(next, starts)),
    el("p", { class: "lesson-text lesson-ask" }, text),
    ...[
      turns && el("p", { class: "turns", lang: "ko" }, ...turns.map(([from, to]) => el("span", {}, `${from}→${to}`))),
      note && el("p", { class: "lesson-text" }, note),
    ].filter(Boolean),
  );
}
// The rule as a formula, to look back at.
// full: says what each letter turns into, instead of only that it changes.
const ruleLine = (lesson, full) => {
  const { first, next, result, turns = lesson.partners?.pairs } = lesson.when,
    [ends, starts] = meetingColours(lesson);
  const part = (letters, where, side) =>
    el("div", { class: side }, el("b", { lang: "ko" }, letters), el("span", {}, where));
  return el(
    "div",
    { class: "rule-line" },
    part(first.letters, "at the end", ends),
    el("i", {}, "+"),
    part(next.letters, "next", starts),
    el("p", {}, el("i", {}, "="), full && turns ? el("strong", { class: "turns", lang: "ko" }, ...turns.map(([from, to]) => el("span", {}, `${from}→${to}`))) : el("strong", {}, result)),
  );
};
// Each row of a rule as a little sum, with its answer in pink.
const ruleSums = rows =>
  el(
    "div",
    { class: "rule-sums" + (rows.length > 4 ? " many" : ""), lang: "ko" },
    ...rows.map(([one, other, result]) =>
      el(
        "span",
        { class: "rule-sum" },
        el("b", {}, one),
        ...(result ? [el("i", {}, "+"), el("b", {}, other)] : []),
        el("i", {}, "→"),
        el("b", { class: "to" + (/[a-z]/.test(result || other) ? " in-words" : "") }, result || other),
      ),
    ),
  );
function ruleScreen(box, { title, text, note, rows }) {
  box.append(
    ...lessonTitle(title, text),
    el("div", { class: "rule-card" }, ruleSums(rows)),
    ...[note && el("p", { class: "lesson-text lesson-ask" }, note)].filter(Boolean),
  );
}
// The rule again, small, to look back at. Each part has a box of its own. A long one has a line for each letter it starts with,
// so that students can go straight to the one they need: ㅗ, then ㅜ, then ㅡ.
function smallRule(rule) {
  if (Array.isArray(rule))
    return el(
      "div",
      { class: "rule-lines" },
      ...rule.map(({ name, rows }) => el("div", { class: "rule-side" }, el("span", {}, name), ruleSums(rows))),
    );
  const { rows } = rule;
  if (rows.length < 5) return ruleSums(rows);
  const starts = [...new Set(rows.map(([start]) => start))];
  return el("div", { class: "rule-lines" }, ...starts.map(start => ruleSums(rows.filter(r => r[0] === start))));
}
const ruleReminder = lesson =>
  lesson.pair
    ? littleRule(lesson)
    : lesson.rule
    ? el("div", { class: "rule-card small" }, smallRule(lesson.rule))
    : lesson.try.formula
      ? ruleLine(lesson)
      : null;
// Lights up the letters that fit the rule, where two of a word's syllables meet. One that doesn't fit stays black.
function lightUp(b, { word, yes, at = 0 }, lesson) {
  if (!lesson.when) {
    if (!yes) return;
    if (lesson.pair) at = word.length - 1;
    const { changes } = lesson,
      drawn = [...word].map(s => el("span", {}, s)),
      light = (i, ...how) => {
        const { rest, letter } = inColour([...word][i], ...how);
        drawn[i].classList.add("drawn");
        drawn[i].append(rest, letter);
      };
    if (lesson.pair) light(at, true, BLUE_INK);
    else if (changes === "vowel") light(at, "all");
    else if (!changes || changes === "self" || changes === "silent") light(at, !changes && PAIRS[letters([...word][at])[2]] ? "second" : true);
    else {
      light(at, true, BLUE_INK);
      light(at + 1, letters([...word][at + 1])[0] === "ㅇ" ? "all" : false);
    }
    return b.replaceChildren(...drawn);
  }
  const { first, next } = lesson.when,
    [ends, starts] = meetingColours(lesson).map(c => ({ pink: PINK_INK, blue: BLUE_INK })[c]);
  const [one, two] = [...word],
    drawn = (syllable, is) => {
      const s = el("span", {}, syllable);
      if (is) s.classList.add("drawn"), s.append(is.rest, is.letter);
      return s;
    },
    fits = (rule, letter) => !!letter && rule.letters.includes(letter);
  b.replaceChildren(
    drawn(one, (fits(first, letters(pronounce(one))[2]) || fits(first, letters(one)[2])) && inColour(one, true, ends)),
    drawn(two, fits(next, letters(two)[0]) && inColour(two, false, starts)),
    [...word].slice(2).join(""),
  );
}
// Finding the words that follow the rule. Each one says why it does or doesn't.
function sortScreen(box, { title = "Does it change?", text, words, plain }, { lesson, wait, done }) {
  const reason = el("p", { class: "lesson-text sort-why", "aria-live": "polite" });
  let left = words.filter(w => w.yes).length;
  wait();
  box.append(
    ...lessonTitle(title, text),
    ...(plain ? [] : [lesson.when ? ruleLine(lesson) : ruleReminder(lesson)]),
    el(
      "div",
      { class: "sort-words" },
      ...words.map(q => {
        const { word, yes, why } = q;
        const written = el("b", { lang: "ko", class: "meeting" + (word.length > 2 ? " long" : "") }, word),
          b = el("button", {}, written),
          picture = lessonPicture(word);
        if (picture) b.prepend(picture);
        const means = lesson.steps && meaningOf(word);
        if (means) b.append(el("span", { class: "with-meaning" }, written, means));
        b.onclick = () => {
          b.disabled = true;
          if (!plain) lightUp(written, q, lesson);
          reason.textContent = why;
          if (!yes) {
            shake(b);
            return snd.no();
          }
          b.classList.add("right");
          snd.ok();
          setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
          if (!--left) done();
        };
        return b;
      }),
    ),
    reason,
  );
}
function watchScreen(box, { text, ...q }, { lesson }) {
  const place = el("div", { class: "watch-word" }),
    again = el("button", { class: "btn", onclick: () => start(150) }, "Watch again");
  const { word, hop, at } = q,
    way = waysOf(lesson, q);
  let turn = 0;
  async function start(after) {
    const mine = ++turn,
      seats = way === "hop" ? seatRow(word, hop) : way === "silent" ? silentRow(word, at) : changeRow(word, at, way),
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
// Shows how the word is said, and lets the student go on.
function worked(box, line, word, done) {
  if (!box.isConnected) return;
  line.style.visibility = "";
  // It can appear right under the finger, and the same tap would then say the word an extra time.
  line.style.pointerEvents = "none";
  snd.ok();
  setTimeout(() => {
    line.style.pointerEvents = "";
    if (box.isConnected) speak(word);
  }, EFFECT * 1000);
  done();
}
// Whether a finger is on a box, or close to it.
const isOver = (e, x, y) => {
  const r = e.getBoundingClientRect();
  return x > r.left - 16 && x < r.right + 30 && y > r.top - 40 && y < r.bottom + 40;
};
function tryScreen(box, { text, word, hop }, { lesson, wait, done }) {
  const { row, tile, seat, sit, jump } = seatRow(word, hop),
    line = saidLine(word),
    picture = lessonPicture(word),
    finished = () => worked(box, line, word, done);
  let free = true;
  wait();
  tile.classList.add("carry");
  tile.tabIndex = 0;
  tile.setAttribute("role", "button");
  tile.ariaLabel = tile.dataset.letter;
  // A tap sends it over too, for anyone who can't drag.
  const send = async () => {
    if (!free) return;
    free = false;
    await jump();
    finished();
  };
  draggable(tile, {
    free: () => free,
    target: (x, y) => (isOver(seat, x, y) ? seat : null),
    drop: () => {
      free = false;
      sit();
      finished();
    },
    tap: send,
  });
  tile.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), send()));
  box.append(...lessonTitle("Your turn!", text), ...[picture, ruleReminder(lesson), row, line].filter(Boolean));
}

// Sending ㅎ away.
function silentScreen(box, { text, word, at }, { lesson, wait, done }) {
  const { row, tile, from, jump } = silentRow(word, at),
    line = saidLine(word),
    picture = lessonPicture(word);
  let free = true;
  wait();
  tile.classList.add("carry");
  tile.tabIndex = 0;
  tile.setAttribute("role", "button");
  tile.ariaLabel = "ㅎ";
  const send = async drifts => {
    if (!free) return;
    free = false;
    if (!drifts) tile.style.visibility = "hidden";
    await jump(drifts);
    worked(box, line, word, done);
  };
  draggable(tile, {
    free: () => free,
    target: (x, y) => {
      const r = from.getBoundingClientRect();
      return x < r.left || x > r.right || y < r.top || y > r.bottom ? row : null;
    },
    drop: () => send(false),
    tap: () => send(true),
  });
  tile.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), send(true)));
  box.append(...lessonTitle("Your turn!", text), ...[picture, ruleReminder(lesson), row, line].filter(Boolean));
}
// Choosing the letter that the pink one turns into.
function chooseScreen(box, { text, word, at, choices, changes }, { lesson, wait, done }) {
  const { row, target, change, simplify, letter } = changeRow(word, at, changes || lesson.changes),
    line = saidLine(word),
    picture = lessonPicture(word);
  let free = true;
  wait();
  const tiles = choices.map(choice => {
    const b = el("button", { class: "choice carry", lang: "ko" }, choice),
      pick = () => {
        if (!free || b.disabled) return;
        if (choice !== letter) {
          b.disabled = true;
          shake(b);
          return snd.no();
        }
        free = false;
        tray.style.display = "none"; // how it's said takes its place
        line.style.display = "";
        change();
        worked(box, line, word, done);
      };
    draggable(b, {
      free: () => free && !b.disabled,
      target: (x, y) => (isOver(target, x, y) ? target : null),
      drop: pick,
      tap: pick,
    });
    return b;
  });
  // With partners, each letter to choose has the one that turns into it beside it.
  const from = choice => lesson.partners?.pairs.find(p => p[1] === choice)?.[0],
    tray = el(
      "div",
      { class: "choices" + (lesson.partners ? " paired" : "") },
      ...tiles.map((b, i) =>
        from(choices[i]) ? el("div", { class: "pair" }, el("b", { lang: "ko" }, from(choices[i])), el("i", {}, "→"), b) : b,
      ),
    );
  setTimeout(() => box.isConnected && simplify(), 1800); // time to read the sentence first
  line.style.display = "none";
  box.append(
    ...lessonTitle("Your turn!", text),
    ...[picture, ruleReminder(lesson), row, el("div", { class: "lesson-tray" }, tray, line)].filter(Boolean),
  );
}

/* The basics: putting a syllable together. */
const isFlat = vowel => "ㅗㅛㅜㅠㅡ".includes(vowel);
// A word in boxes, with one of its syllables as separate places for its letters. shown: which parts are there already.
function buildRow(word, at, missing, guess) {
  const parts = [...word],
    [first, vowel, last] = letters(parts[at]),
    places = [
      ["first", first],
      ...[...(MIXED[vowel] || vowel)].map(v => [isFlat(v) ? "beneath" : "beside", v]),
      ...(last ? [["last", last]] : []),
    ],
    isMissing = where => missing === "all" || missing === (where === "first" || where === "last" ? where : "vowel");
  // The place where the vowel would go if it were the other kind.
  if (guess) places.push([isFlat(vowel) ? "beside" : "beneath", ""]);
  const slots = places.map(([where, letter]) => {
      const s = el("span", { class: `letter-place ${where}` });
      s.letter = letter;
      s.where = where;
      if (!isMissing(where)) {
        s.textContent = letter;
        s.classList.add("filled");
      }
      return s;
    }),
    block = el("div", { class: "sound-box block " + [...new Set(places.map(([where]) => "has-" + where))].join(" ") }, ...slots),
    row = el(
      "div",
      { class: "sound-boxes", lang: "ko" },
      ...parts.map((s, i) => (i === at ? block : el("div", { class: "sound-box" }, el("b", {}, s)))),
    );
  row.style.setProperty("--n", parts.length);
  return {
    row,
    slots,
    fill: s => {
      s.textContent = s.letter;
      s.classList.add("filled");
      replay(s, "land");
    },
    isFull: () => slots.every(s => !s.letter || s.classList.contains("filled")),
    finish: () => {
      row.classList.add("sat");
      block.className = "sound-box built";
      block.replaceChildren(el("b", {}, parts[at]));
      replay(block, "land");
    },
  };
}
// A button that says a word, and turns the sound on first if it's off.
function listenButton(word) {
  const b = el("button", { class: "btn listen-button" }),
    label = el("span"),
    name = () => (label.textContent = muted ? "Turn on the sound" : "Listen");
  b.innerHTML = I.on;
  b.append(label);
  b.onclick = () => {
    if (muted) $(".lesson-sound").click();
    name();
    speak(word);
  };
  name();
  setTimeout(() => b.isConnected && speak(word), 500);
  return b;
}
function watchBuild(box, { text, build }, { lesson }) {
  const place = el("div", { class: "watch-word" }),
    again = el("button", { class: "btn", onclick: () => start(150) }, "Watch again");
  let turn = 0;
  async function start(after) {
    const mine = ++turn,
      { row, slots, fill, finish } = buildRow(build, 0, "all"),
      pause = ms => new Promise(r => setTimeout(r, calm() ? 1 : ms)),
      stopped = () => mine !== turn || !box.isConnected;
    hush();
    again.style.visibility = "hidden";
    place.replaceChildren(row);
    await pause(after);
    for (const s of slots) {
      if (stopped()) return;
      snd.drop();
      fill(s);
      await pause(550);
    }
    if (stopped()) return;
    finish();
    again.style.visibility = "";
    speak(build);
  }
  box.append(...lessonTitle(lesson.name, text), place, again);
  start(1200); // time to read the sentence first
}
function buildScreen(box, { text, word, at, missing, choices = [], guess }, { lesson, wait, done }) {
  const { row, slots, fill, isFull, finish } = buildRow(word, at, missing, guess),
    picture = lessonPicture(word),
    line = saidLine(word),
    needed = slots.filter(s => s.letter && !s.classList.contains("filled")),
    kindOf = where => (where === "beneath" || where === "beside" ? "vowel" : where);
  if (lesson.compare) text = `Is it ${[needed[0].letter, ...choices].sort().join(" or ")}? Listen, then drag it in.`;
  $("span", line).remove(); // these words are said the way they're spelt
  let free = true;
  wait();
  const tiles = shuffle([
    ...needed.map(s => [s.letter, kindOf(s.where)]),
    ...choices.map(letter => [letter, kindOf(needed[0].where)]),
  ]).map(([letter, kind]) => {
    const b = el("button", { class: `choice carry ${kind}`, lang: "ko" }, letter),
      open = s => !s.classList.contains("filled"),
      put = slot => {
        if (!free || b.disabled) return;
        if (!slot || slot.letter !== letter) {
          shake(b);
          // A letter that belongs somewhere else can be tried again.
          if (!needed.some(s => open(s) && s.letter === letter)) b.disabled = true;
          return snd.no();
        }
        fill(slot);
        b.style.visibility = "hidden";
        b.disabled = true;
        if (!isFull()) return snd.drop();
        free = false;
        setTimeout(() => {
          if (!box.isConnected) return;
          finish();
          tray.style.display = "none"; // the word takes its place
          line.style.display = "";
          worked(box, line, word, done);
        }, 350);
      };
    draggable(b, {
      free: () => free && !b.disabled,
      target: (x, y) => {
        const inside = slots.find(s => {
          const r = s.getBoundingClientRect();
          return open(s) && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
        });
        return inside || (needed.filter(open).length === 1 && !guess && isOver(row.children[at], x, y) ? needed.find(open) : null);
      },
      drop: put,
      // A tap can't say which place, so it finds its own.
      tap: () => put(needed.find(s => open(s) && s.letter === letter)),
    });
    return b;
  });
  const tray = el("div", { class: "choices" }, ...tiles);
  line.style.display = "none";
  box.append(
    ...lessonTitle(missing === "all" ? `Build ${word}!` : "Your turn!", text),
    el("div", { class: "build-help" }, ...[picture, listenButton(word)].filter(Boolean)),
    ...[lesson.rule?.keep ? ruleReminder(lesson) : null, row, el("div", { class: "lesson-tray" }, tray, line)].filter(Boolean),
  );
}

// Two words, or two sounds, that are easy to mix up, side by side.
function pairTiles(pair, tap, pictures) {
  return pair.map(word => {
    const b = el("button", { class: "twin", onclick: () => tap(b, word) }, el("b", { lang: "ko" }, word));
    if (pictures) b.prepend(lessonPicture(word));
    return b;
  });
}
function compareScreen(box, { text, sides, pairs }) {
  const pictures = pairs.flat().every(lessonPicture); // all of them or none
  box.append(
    ...lessonTitle("Hear the difference", text),
    el(
      "div",
      { class: "compare" + (pairs.length > 3 ? " many" : "") },
      ...sides.map(side => el("span", {}, side)),
      ...pairs.flatMap(pair => pairTiles(pair, (b, word) => (speak(word), replay(b, "bounce")), pictures)),
    ),
  );
}

/* 4. Which one is it, or how is it said? */
// Which of two did you hear? Afterwards, both can be tapped to compare them.
function pairScreen(box, { pair, word }, { first, wait, done }) {
  let open = true;
  wait();
  const after = el("p", { class: "lesson-text lesson-ask" }, "Now tap them both to compare."),
    tiles = pairTiles(pair, (b, text) => {
      if (!open) return speak(text), replay(b, "bounce");
      first[word] ??= text === word;
      if (text !== word) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      for (const tile of tiles) tile.disabled = false;
      after.style.visibility = "";
      snd.ok();
      setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
      done();
    });
  after.style.visibility = "hidden";
  box.append(
    ...lessonTitle(`Do you hear ${pair.join(" or ")}?`),
    readyArt(friendPicture(), "beside"),
    listenButton(word),
    el("div", { class: "compare lesson-heard" }, ...tiles),
    after,
  );
}
function listenScreen(box, { word, wrong }, { first, wait, done }) {
  let open = true;
  wait();
  const tiles = shuffle([word, ...wrong]).map(text => {
    const b = el("button", { class: "choice", lang: "ko" }, text);
    b.onclick = () => {
      if (!open) return speak(word);
      first[word] ??= text === word;
      if (text !== word) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      for (const other of tiles) if (other !== b) other.disabled = true;
      snd.ok();
      setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
      done();
    };
    return b;
  });
  box.append(
    ...lessonTitle("Which one do you hear?"),
    readyArt(friendPicture(), "beside"),
    listenButton(word),
    el("div", { class: "choices lesson-heard" }, ...tiles),
  );
}
// tip: what to show after a wrong answer in place of the formula, for a word that the formula alone would get wrong.
function askScreen(box, { word, wrong, tip }, { lesson, first, wait, done }) {
  const right = pronounce(word),
    picture = lessonPicture(word),
    hint = el("div", { class: "ask-rule", role: "status" }, picture);
  let open = true;
  wait();
  // After a wrong answer, the rule takes the picture's place. The answers stay where they are, so a quick second tap can't hit another one.
  const showRule = () => {
    if (hint.querySelector(".rule-card, .rule-line")) return;
    const top = () => buttons[0].getBoundingClientRect().top,
      before = top();
    hint.style.minHeight = hint.offsetHeight + "px";
    hint.replaceChildren(el("p", { class: "lesson-text" }, "Here's the rule to help you."), tip ? el("div", { class: "rule-card small" }, el("p", { class: "lesson-text" }, tip)) : lesson.rule ? ruleReminder(lesson) : ruleLine(lesson, true));
    scrollBy(0, top() - before);
  };
  const buttons = shuffle([right, ...wrong]).map(text => {
    const b = el("button", { class: "btn", lang: "ko" }, `[${text}]`);
    b.onclick = () => {
      if (!open) return speak(word);
      first[word] ??= text === right;
      if (text !== right) {
        b.disabled = true;
        shake(b);
        showRule();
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
    hint,
    el("p", { class: "ask-word", lang: "ko" }, word),
    el("div", { class: "ways-said" }, ...buttons),
  );
}
// right: how many questions were right the first time, from 0 to 1. All of them is three stars, and most is two. There's always at
// least one for getting to the end.
function finishLesson(id, stage, dots, foot, right) {
  const stars = right === 1 ? 3 : right > 0.6 ? 2 : 1;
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
    el("button", { class: "btn main", onclick: () => learnPage(tabOf(id)) }, "Finish"),
  );
  scrollTo(0, 0);
}
