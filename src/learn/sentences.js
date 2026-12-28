/* ---------- lessons about sentences ---------- */
// The Sentences tab in Learn. GRAMMAR.md says where the order and the way of teaching come from. Like the lessons on sounds, each has
// four parts, but its screens are listed one by one in steps, as what a sentence needs changes from lesson to lesson.
//   pair: the two forms of a little word, first the one for after a bottom letter: 을 and 를
//   A sentence is { word, rest }, with before if something comes first. The little word is worked out, so it's never written here:
//   { before: "저는", word: "사과", rest: "좋아해요." } is 저는 사과를 좋아해요.
//   means is what it says in English, which students can hide with Help. A word's own meaning comes from its set.
//   Every sentence is from a word set, so that it has a recording, and every word has a picture.
// Each step has a part (which of the four dots it's under) and a kind, which is one of SENTENCE_SCREENS:
//   hear: whole sentences to tap
//   english: the same sentence in English and Korean, a piece at a time: [words, what it is, its meaning]
//   swap: why Korean needs it: swapping two words changes what the English means, but not the Korean
//   when: when it's needed and when it isn't. plain is a sentence without the little word.
//   tag: finding the word it goes on. who does the action, and by is the little word that shows it. With scored, it counts for the stars.
//   rule: which form goes when
//   watch: the little word joining on
//   sort: words that need the first form (yes) and words that don't, with the reason. With plain, actions that need a little word at all.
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
          { word: "밥", rest: "먹어요.", means: "I eat rice." },
          { word: "사과", rest: "먹어요.", means: "I eat an apple." },
        ],
        ask: "Can you hear 을 and 를?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "을 or 를 is like a tag on a word. It says: the action is done to this one.",
        sentence: { before: "돼지가", word: "밥", rest: "먹어요." },
        english: [
          ["The pig", "person"],
          ["eats", "action"],
          ["rice", "thing"],
        ],
        korean: [
          ["돼지가", "person", "the pig"],
          ["밥을", "thing", "rice"],
          ["먹어요", "action", "eats"],
        ],
        note: "Eats what? Rice! So 밥 gets the tag. 돼지 has 가, another little word, as the pig does the eating.",
      },
      {
        part: 1,
        kind: "swap",
        title: "Why does Korean need it?",
        text: "Let's swap the monkey and the banana.",
        english: ["The monkey eats the banana.", "The banana eats the monkey."],
        englishNote: "Now it means something else! In English, the order tells you who gets eaten.",
        sentence: { before: "원숭이가", word: "바나나", rest: "먹어요." },
        koreanNote: "It still means the monkey eats the banana. In Korean, the tag tells you, and 바나나 kept its 를.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Say the action, then ask “what?” or “who?”. If there's an answer, it needs 을 or 를.",
        rows: [
          { asks: "Eat what?", answer: "Rice!", sentence: { word: "밥", rest: "먹어요." }, means: "I eat rice." },
          { asks: "Meet who?", answer: "A friend!", sentence: { word: "친구", rest: "만나요." }, means: "I meet a friend." },
          { asks: "Sleep what?", answer: "That makes no sense, so there's no tag.", plain: "자요.", means: "I sleep." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These need a different little word.",
        rows: [
          { asks: "Go where? Go when?", answer: "Places and times use 에.", plain: "저는 아홉 시에 학교에 가요.", means: "I go to school at nine." },
          { asks: "Have what?", answer: "있어요 (have) uses 이 or 가.", plain: "책이 있어요.", means: "I have a book." },
        ],
        note: "When people chat, they often leave 을 or 를 out. Always put it in when you write.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Does it need 을 or 를?",
        text: "Ask “what?” after each action. Find the two that have an answer.",
        words: [
          { word: "마셔요", yes: true, why: "Yes! Drink what? It could be water or milk. That word needs 을 or 를." },
          { word: "자요", why: "Sleep what? There's no answer, so it doesn't need 을 or 를." },
          { word: "웃어요", why: "Laugh what? There's no answer, so it doesn't need 을 or 를." },
          { word: "읽어요", yes: true, why: "Yes! Read what? It could be a book. That word needs 을 or 를." },
        ],
      },
      {
        part: 1,
        kind: "tag",
        means: "Mum drinks coffee.",
        who: "엄마",
        by: "가",
        word: "커피",
        rest: "마셔요.",
        wrong: "Mum does the drinking. What does she drink?",
        why: "Drinks what? Coffee! So 커피 gets 를.",
      },
      {
        part: 1,
        kind: "tag",
        means: "Dad listens to the radio.",
        who: "아빠",
        by: "가",
        word: "라디오",
        rest: "들어요.",
        wrong: "Dad does the listening. What does he listen to?",
        why: "Listens to what? The radio! So 라디오 gets 를.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 을 or 를?",
        text: "You know which word gets the tag. Now look at its last syllable. Does it have a bottom letter?",
        examples: ["밥", "사과"],
        note: "They mean the same thing. Having two makes the words easier to say.",
      },
      { part: 2, kind: "watch", word: "밥", rest: "먹어요.", means: "I eat rice.", text: "밥 has a bottom letter, ㅂ. So it needs 을." },
      { part: 2, kind: "watch", word: "사과", rest: "먹어요.", means: "I eat an apple.", text: "The last syllable is 과. It has no bottom letter, so it needs 를." },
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
      { part: 2, kind: "join", word: "물", rest: "마셔요.", means: "I drink water." },
      { part: 2, kind: "join", before: "저는", word: "축구", rest: "해요.", means: "I play soccer." },
      { part: 2, kind: "join", word: "음악", rest: "들어요.", means: "I listen to music." },
      {
        part: 2,
        kind: "order",
        text: "Start with 저는, which means “I”. In Korean, the action goes last.",
        before: "저는",
        word: "포도",
        rest: "좋아해요.",
        means: "I like grapes.",
      },
      { part: 3, kind: "ask", word: "옷", rest: "입어요.", means: "I put on clothes." },
      {
        part: 3,
        kind: "tag",
        scored: true,
        means: "The teacher reads a book.",
        who: "선생님",
        by: "이",
        word: "책",
        rest: "읽어요.",
        wrong: "The teacher does the reading. What gets read?",
        why: "Reads what? A book! So 책 gets 을.",
      },
      { part: 3, kind: "ask", before: "저는", word: "피아노", rest: "쳐요.", means: "I play the piano." },
      { part: 3, kind: "ask", word: "문", rest: "열어요.", means: "I open the door." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which fruit do you like? Tap it, then say the sentence to a friend.",
        before: "저는",
        words: ["사과", "수박", "딸기", "포도", "바나나", "복숭아"],
        means: ["I like apples.", "I like watermelon.", "I like strawberries.", "I like grapes.", "I like bananas.", "I like peaches."],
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
const sentenceOf = (lesson, q) => sentenceWith(q.who ? { ...q, before: q.who + q.by } : q, littleWord(lesson, q.word));
// Everything a lesson says or shows: whole sentences, and words with a picture.
const sentencesIn = lesson =>
  lesson.steps.flatMap(s =>
    s.kind === "mine"
      ? s.words.map(word => sentenceOf(lesson, { ...s, word }))
      : [...(s.sentences || []), ...(s.sentence ? [s.sentence] : []), ...(s.rows || []).flatMap(r => r.sentence || []), ...(s.rest ? [s] : [])].map(q => sentenceOf(lesson, q)),
  );
const wordsShownIn = lesson => [
  ...new Set(lesson.steps.flatMap(s => [...(s.sentences || []).map(q => q.word), ...(s.words || []).map(w => w.word || w), ...(s.who ? [s.who] : []), ...(s.word ? [s.word] : [])])),
];
// Why a word needs the form it does.
function whyLittle(lesson, word) {
  const last = [...word].pop(),
    bottom = bottomOf(word);
  return `${last} ${bottom ? `has a bottom letter, ${bottom}` : "has no bottom letter"}, so it's ${word}${littleWord(lesson, word)}.`;
}
// The English, which shows only while it's on in Help.
const inEnglish = text => (text ? el("span", { class: "english", lang: "en" }, text) : "");
const meaningOf = word => inEnglish(clean(lessonWord(word).english || ""));
function lessonHelp(lesson) {
  const word = wordsShownIn(lesson).find(w => clean(lessonWord(w).english || "")),
    show = () => app.classList.toggle("english-off", !showEnglish);
  show();
  return helpWith(null, word && lessonWord(word), show);
}
// The picture of what a sentence is about, with the sentence's meaning.
const picturedWith = q => [lessonPicture(q.word), inEnglish(q.means)].filter(Boolean);
// A sentence, with its little word in pink.
const inPink = (lesson, q, little = littleWord(lesson, q.word)) => [
  [q.who ? q.who + q.by : q.before, q.word].filter(Boolean).join(" "),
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
        b.append(inEnglish(q.means));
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
const speaker = () => svgEl(I.on, "speaker");
// Swapping two words, in English and in Korean. The swapped Korean plays only if it has a recording, as no word set has it.
function swapScreen(box, { title, text, english, englishNote, sentence, koreanNote }, { lesson }) {
  const little = littleWord(lesson, sentence.word),
    [thing, tag] = [sentence.word, el("span", { class: "little" }, little)],
    swapped = `${thing}${little} ${sentence.before} ${sentence.rest}`,
    card = (name, one, other, note) =>
      el("div", { class: "swap-card" }, el("span", {}, name), one, el("i", { "aria-label": "swapped" }, "⇅"), other, el("p", {}, note)),
    line = el(CLIPS[swapped] ? "button" : "p", { class: "swap-line", lang: "ko" }, thing, tag, ` ${sentence.before} ${sentence.rest}`),
    first = el("button", { class: "swap-line", lang: "ko", onclick: () => speak(sentenceOf(lesson, sentence)) }, ...inPink(lesson, sentence));
  if (CLIPS[swapped]) {
    line.onclick = () => speak(swapped);
    line.append(speaker());
  }
  first.append(speaker());
  box.append(
    ...lessonTitle(title, text),
    el("div", { class: "swap-pictures" }, ...[lessonPicture("원숭이"), lessonPicture(thing)].filter(Boolean)),
    el(
      "div",
      { class: "swap-cards" },
      card("English", ...english.map(e => el("p", { class: "swap-line" }, e)), englishNote),
      card("Korean", first, line, koreanNote),
    ),
  );
}
function whenNeeded(box, { title, text, rows, note }, { lesson }) {
  box.append(
    ...lessonTitle(title, text),
    el(
      "div",
      { class: "needs" },
      ...rows.map(({ asks, answer, sentence, plain, means }) => {
        const says = sentence ? sentenceOf(lesson, sentence) : plain,
          shown = el(CLIPS[says] ? "button" : "b", { class: "needs-line", lang: "ko" }, ...(sentence ? inPink(lesson, sentence) : [plain]));
        if (CLIPS[says]) {
          shown.onclick = () => speak(says);
          shown.append(speaker());
        }
        return el("div", { class: "need" }, el("p", {}, el("b", {}, asks), " ", answer), shown, inEnglish(means));
      }),
    ),
    ...(note ? [el("p", { class: "lesson-text" }, note)] : []),
  );
}
// Which word is the action done to? Each has its picture, so the sentence can be understood.
function tagScreen(box, { means, wrong, why, scored, ...q }, { lesson, first, wait, done }) {
  const reason = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    line = sentenceButton(lesson, q);
  let open = true;
  wait();
  const tiles = shuffle([q.who, q.word]).map(word => {
    const b = el("button", { class: "twin" }, ...[lessonPicture(word)].filter(Boolean), el("b", { lang: "ko" }, word), meaningOf(word));
    b.onclick = () => {
      if (!open) return;
      const right = word === q.word;
      if (scored) first[q.word] ??= right;
      reason.textContent = right ? why : wrong;
      if (!right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      $("b", b).append(el("span", { class: "little" }, littleWord(lesson, word)));
      worked(box, line, sentenceOf(lesson, q), done);
    };
    return b;
  });
  line.style.visibility = "hidden";
  box.append(
    ...lessonTitle("Which word gets the tag?", `“${means}” Tap the one the action is done to.`),
    el("div", { class: "compare lesson-heard tags" }, ...tiles),
    line,
    reason,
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
  box.append(...lessonTitle("Watch it join", text), ...picturedWith(q), place, again);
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
    ...picturedWith(q),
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
    ...picturedWith(q),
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
    ...picturedWith(q),
    el("div", { class: "ways-said sentences-said" }, ...buttons),
    why,
  );
}
function mineScreen(box, { title, text, words, means, ...q }, { lesson, wait, done }) {
  const place = el("div", { class: "lesson-tray" });
  wait();
  box.append(
    ...lessonTitle(title, text),
    el(
      "div",
      { class: "mine-words" },
      ...words.map((word, i) => {
        const b = el("button", { "aria-label": word, lang: "ko" }, lessonPicture(word) || word);
        b.onclick = () => {
          for (const other of b.parentNode.children) other.classList.toggle("right", other === b);
          place.replaceChildren(sentenceButton(lesson, { ...q, word }), inEnglish(means[i]));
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
  swap: swapScreen,
  when: whenNeeded,
  tag: tagScreen,
  rule: littleRuleScreen,
  watch: watchJoin,
  sort: (...given) => sortScreen(...given), // from learn.js
  join: joinScreen,
  order: orderScreen,
  ask: askSentence,
  mine: mineScreen,
};
