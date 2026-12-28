/* ---------- lessons about sentences ---------- */
// The Sentences tab in Learn. GRAMMAR.md says where the order and the way of teaching come from. Like the lessons on sounds, each has
// four parts, but its screens are listed one by one in steps, as what a sentence needs changes from lesson to lesson.
//   pair: the two forms of a little word, first the one for after a bottom letter: 을 and 를
//   A sentence is { word, rest }, with before if something comes first. The little word is worked out, so it's never written here:
//   { before: "저는", word: "사과", rest: "좋아해요." } is 저는 사과를 좋아해요.
//   Every sentence is from a word set, so that it has a recording, and every word has a picture.
// Each step has a part (which of the four dots it's under) and a kind, which is one of SENTENCE_SCREENS:
//   hear: whole sentences to tap
//   english: the same sentence in English and Korean, a piece at a time: [words, what it is, its meaning]
//   rule: which form goes when
//   watch: the little word joining on
//   sort: words that need the first form (yes) and words that don't, with the reason
//   join: putting the right form in
//   order: putting a sentence in order
//   ask: choosing the right sentence. These give the stars.
//   mine: saying something true about yourself. There's no wrong answer.
const SENTENCE_LESSONS = {
  object: {
    name: "을 or 를",
    letter: "을",
    colour: "#ffcf5c",
    group: "Little words",
    about: "밥을 먹어요",
    pair: ["을", "를"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Two sentences about eating. Each has a little word right after the food.",
        sentences: [
          { word: "밥", rest: "먹어요." },
          { word: "사과", rest: "먹어요." },
        ],
        ask: "Can you hear 을 and 를?",
      },
      {
        part: 1,
        kind: "english",
        title: "What does it do?",
        text: "을 or 를 joins on to the thing that the action is done to. English has no word like it.",
        sentence: { before: "저는", word: "축구", rest: "해요." },
        english: [
          ["I", "person"],
          ["play", "action"],
          ["soccer", "thing"],
        ],
        korean: [
          ["저는", "person", "I"],
          ["축구를", "thing", "soccer"],
          ["해요", "action", "play"],
        ],
        note: "The action goes last in Korean.",
      },
      {
        part: 1,
        kind: "rule",
        title: "을 or 를?",
        text: "Look at the last syllable of the word. Does it have a bottom letter?",
        examples: ["밥", "사과"],
        note: "They mean the same thing. Having two makes the words easier to say.",
      },
      { part: 1, kind: "watch", word: "밥", rest: "먹어요.", text: "밥 has a bottom letter, ㅂ. So it needs 을." },
      { part: 1, kind: "watch", word: "사과", rest: "먹어요.", text: "The last syllable is 과. It has no bottom letter, so it needs 를." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 을?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "우유", why: "유 has no bottom letter, so it's 우유를." },
          { word: "빵", yes: true, why: "Yes! 빵 has a bottom letter, ㅇ, so it's 빵을." },
          { word: "연필", yes: true, why: "Yes! 필 has a bottom letter, ㄹ, so it's 연필을." },
          { word: "김치", why: "김 has a bottom letter, but it isn't the last syllable. 치 has none, so it's 김치를." },
        ],
      },
      { part: 2, kind: "join", word: "책", rest: "읽어요." },
      { part: 2, kind: "join", word: "라디오", rest: "들어요." },
      { part: 2, kind: "join", word: "물", rest: "마셔요." },
      { part: 2, kind: "join", word: "친구", rest: "만나요." },
      {
        part: 2,
        kind: "order",
        text: "Start with 저는, which means “I”. The action goes last.",
        before: "저는",
        word: "포도",
        rest: "좋아해요.",
      },
      { part: 3, kind: "ask", word: "옷", rest: "입어요." },
      { part: 3, kind: "ask", before: "저는", word: "바나나", rest: "좋아해요." },
      { part: 3, kind: "ask", word: "문", rest: "열어요." },
      { part: 3, kind: "ask", before: "저는", word: "피아노", rest: "쳐요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which fruit do you like? Tap it, then say the sentence to a friend.",
        before: "저는",
        words: ["사과", "수박", "딸기", "포도", "바나나", "복숭아"],
        rest: "좋아해요.",
      },
    ],
  },
};
const lessonAt = id => LESSONS[id] || SENTENCE_LESSONS[id];

// Whether a word ends in a bottom letter, and so which form it needs.
const bottomOf = word => letters([...word].pop())[2];
const littleWord = (lesson, word) => lesson.pair[bottomOf(word) ? 0 : 1];
const sentenceWith = ({ before, word, rest }, little) => [before, word + little, rest].filter(Boolean).join(" ");
const sentenceOf = (lesson, q) => sentenceWith(q, littleWord(lesson, q.word));
// Everything a lesson says or shows: whole sentences, and words with a picture.
const sentencesIn = lesson =>
  lesson.steps.flatMap(s =>
    s.kind === "mine"
      ? s.words.map(word => sentenceOf(lesson, { ...s, word }))
      : [...(s.sentences || []), ...(s.sentence ? [s.sentence] : []), ...(s.rest ? [s] : [])].map(q => sentenceOf(lesson, q)),
  );
const wordsShownIn = lesson => [
  ...new Set(lesson.steps.flatMap(s => [...(s.sentences || []).map(q => q.word), ...(s.words || []).map(w => w.word || w), ...(s.word ? [s.word] : [])])),
];
// Why a word needs the form it does.
function whyLittle(lesson, word) {
  const last = [...word].pop(),
    bottom = bottomOf(word);
  return `${last} ${bottom ? `has a bottom letter, ${bottom}` : "has no bottom letter"}, so it's ${word}${littleWord(lesson, word)}.`;
}
// A sentence, with its little word in pink.
const inPink = (lesson, q, little = littleWord(lesson, q.word)) => [
  [q.before, q.word].filter(Boolean).join(" "),
  el("span", { class: "little" }, little),
  " " + q.rest,
];
function sentenceButton(lesson, q) {
  const text = sentenceOf(lesson, q),
    b = el("button", { class: "said-line sentence-line", lang: "ko", onclick: () => speak(text) });
  b.innerHTML = I.on;
  b.prepend(el("b", {}, ...inPink(lesson, q)));
  return b;
}
// The rule as two boxes. A small one stays in sight while students try it.
const littleRule = (lesson, examples) =>
  el(
    "div",
    { class: "when-cards little-rule" + (examples ? "" : " small") },
    ...lesson.pair.map((little, i) =>
      el(
        "div",
        { class: "when-card pink" },
        el("span", {}, i ? "No bottom letter" : "Bottom letter"),
        el("b", { lang: "ko" }, little),
        ...(examples ? [el("span", { class: "example", lang: "ko" }, `${examples[i]} → ${examples[i]}`, el("span", { class: "little" }, little))] : []),
      ),
    ),
  );

function hearSentences(box, { text, sentences, ask }, { lesson }) {
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "hear-words hear-sentences", style: "--n: 2" },
      ...sentences.map(q => {
        const b = el("button", { onclick: () => (speak(sentenceOf(lesson, q)), replay(b, "bounce")) }, el("b", { lang: "ko" }, sentenceOf(lesson, q)));
        b.prepend(...[lessonPicture(q.word)].filter(Boolean));
        return b;
      }),
    ),
    el("p", { class: "lesson-text lesson-ask" }, "Tap each one to hear it."),
    el("div", { class: "lesson-friend" }, readyArt(friendPicture(), "beside"), el("p", { class: "bubble" }, ask)),
  );
}
function englishScreen(box, { title, text, sentence, english, korean, note }, { lesson }) {
  const row = (name, pieces, lang) =>
    el(
      "div",
      { class: "pieces" },
      el("span", {}, name),
      ...pieces.map(([words, is, meaning]) => {
        const little = meaning && is === "thing" ? littleWord(lesson, sentence.word) : "",
          shown = little ? words.slice(0, -little.length) : words;
        return el(
          "div",
          { class: `piece ${is}` },
          el("b", { lang }, shown, ...(little ? [el("span", { class: "little" }, little)] : [])),
          ...(meaning ? [el("small", {}, meaning)] : []),
        );
      }),
    );
  box.append(
    ...lessonTitle(title, text),
    row("English", english, "en"),
    row("Korean", korean, "ko"),
    el("p", { class: "lesson-text lesson-ask" }, note),
    sentenceButton(lesson, sentence),
  );
}
function littleRuleScreen(box, { title, text, examples, note }, { lesson }) {
  box.append(...lessonTitle(title, text), littleRule(lesson, examples), el("p", { class: "lesson-text" }, note));
}
// The word in boxes, and an empty place for the little word. light() shows its bottom letter in blue: students find it themselves
// before they answer.
function joinRow(word) {
  const parts = [...word],
    seat = el("div", { class: "sound-box empty-seat" }),
    boxes = parts.map(s => el("div", { class: "sound-box" }, el("b", {}, s))),
    row = el("div", { class: "sound-boxes", lang: "ko" }, ...boxes, seat);
  row.style.setProperty("--n", parts.length + 1);
  const light = () => {
    if (!bottomOf(word)) return;
    const { rest, letter } = inColour(parts.at(-1), true, BLUE_INK);
    boxes.at(-1).append(rest, letter);
  };
  const fill = little => {
    seat.replaceChildren(el("b", { class: "little" }, little));
    row.classList.add("sat");
    replay(seat, "land");
  };
  return { row, seat, fill, light };
}
function watchJoin(box, { text, ...q }, { lesson }) {
  const place = el("div", { class: "watch-word" }),
    again = el("button", { class: "btn", onclick: () => start(150) }, "Watch again");
  let turn = 0;
  async function start(after) {
    const mine = ++turn,
      { row, fill, light } = joinRow(q.word),
      line = sentenceButton(lesson, q);
    hush();
    line.style.visibility = again.style.visibility = "hidden";
    light();
    place.replaceChildren(row, line);
    await new Promise(r => setTimeout(r, after));
    if (mine !== turn || !box.isConnected) return;
    snd.drop();
    fill(littleWord(lesson, q.word));
    await new Promise(r => setTimeout(r, calm() ? 1 : 500));
    if (mine !== turn || !box.isConnected) return;
    line.style.visibility = again.style.visibility = "";
    speak(sentenceOf(lesson, q));
  }
  box.append(...lessonTitle("Watch it join", text), ...[lessonPicture(q.word)].filter(Boolean), place, again);
  start(1800); // time to read the sentence first
}
function joinScreen(box, q, { lesson, wait, done }) {
  const { row, seat, fill, light } = joinRow(q.word),
    line = sentenceButton(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    right = littleWord(lesson, q.word);
  let free = true;
  wait();
  const tiles = lesson.pair.map(little => {
    const b = el("button", { class: "choice carry", lang: "ko" }, little),
      pick = () => {
        if (!free || b.disabled) return;
        why.textContent = whyLittle(lesson, q.word);
        if (little !== right) {
          b.disabled = true;
          shake(b);
          return snd.no();
        }
        free = false;
        tray.style.display = "none"; // the whole sentence takes its place
        line.style.display = "";
        light();
        fill(little);
        worked(box, line, sentenceOf(lesson, q), done);
      };
    draggable(b, { free: () => free && !b.disabled, target: (x, y) => (isOver(seat, x, y) ? seat : null), drop: pick, tap: pick });
    return b;
  });
  const tray = el("div", { class: "choices" }, ...tiles);
  line.style.display = "none";
  box.append(
    ...lessonTitle("Your turn!", `Which one goes after ${q.word}?`),
    ...[lessonPicture(q.word)].filter(Boolean),
    littleRule(lesson),
    row,
    el("div", { class: "lesson-tray" }, tray, line),
    why,
  );
}
// Tapping the pieces of a sentence in order.
function orderScreen(box, { text, ...q }, { lesson, wait, done }) {
  const pieces = [q.before, q.word + littleWord(lesson, q.word), q.rest.replace(".", "")].filter(Boolean),
    line = sentenceButton(lesson, q),
    places = pieces.map(() => el("span", { class: "order-place" })),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" });
  let at = 0,
    mixed;
  wait();
  do mixed = shuffle(pieces);
  while (mixed.join() === pieces.join());
  const tray = el(
    "div",
    { class: "order-pieces" },
    ...mixed.map(piece => {
      const b = el("button", { class: "order-piece", lang: "ko" }, piece);
      b.onclick = () => {
        if (piece !== pieces[at]) {
          why.textContent = piece === pieces.at(-1) ? `${piece} is the action, so it goes last.` : `${piece} doesn't go there.`;
          shake(b);
          return snd.no();
        }
        why.textContent = "";
        places[at].textContent = piece;
        places[at].classList.add("filled");
        b.style.visibility = "hidden";
        if (++at < pieces.length) return snd.drop();
        tray.style.display = "none";
        line.style.display = "";
        worked(box, line, sentenceOf(lesson, q), done);
      };
      return b;
    }),
  );
  line.style.display = "none";
  box.append(
    ...lessonTitle("Put it in order", text),
    ...[lessonPicture(q.word)].filter(Boolean),
    el("div", { class: "order-places", lang: "ko" }, ...places),
    el("div", { class: "lesson-tray" }, tray, line),
    why,
  );
}
function askSentence(box, q, { lesson, first, wait, done }) {
  const right = sentenceOf(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" });
  let open = true;
  wait();
  const buttons = shuffle(lesson.pair).map(little => {
    const text = sentenceWith(q, little),
      b = el("button", { class: "btn", lang: "ko" }, text);
    b.onclick = () => {
      if (!open) return speak(right);
      first[q.word] ??= text === right;
      why.textContent = whyLittle(lesson, q.word);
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
      setTimeout(() => box.isConnected && speak(right), EFFECT * 1000);
      done();
    };
    return b;
  });
  box.append(
    ...lessonTitle("Which one is right?"),
    ...[lessonPicture(q.word)].filter(Boolean),
    el("div", { class: "ways-said sentences-said" }, ...buttons),
    why,
  );
}
function mineScreen(box, { title, text, words, ...q }, { lesson, wait, done }) {
  const place = el("div", { class: "lesson-tray" });
  wait();
  box.append(
    ...lessonTitle(title, text),
    el(
      "div",
      { class: "mine-words" },
      ...words.map(word => {
        const b = el("button", { "aria-label": word, lang: "ko" }, lessonPicture(word) || word);
        b.onclick = () => {
          for (const other of b.parentNode.children) other.classList.toggle("right", other === b);
          place.replaceChildren(sentenceButton(lesson, { ...q, word }));
          speak(sentenceOf(lesson, { ...q, word }));
          done();
        };
        return b;
      }),
    ),
    place,
  );
}
const SENTENCE_SCREENS = {
  hear: hearSentences,
  english: englishScreen,
  rule: littleRuleScreen,
  watch: watchJoin,
  sort: sortScreen,
  join: joinScreen,
  order: orderScreen,
  ask: askSentence,
  mine: mineScreen,
};
