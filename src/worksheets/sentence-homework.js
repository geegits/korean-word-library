/* ---------- homework for the lessons about sentences ---------- */
// Two pages for each lesson in sentences.js, like the sound rules'. The first explains the little word, in the lesson's order:
//   what: what it's for, in one sentence
//   pieces: a sentence, a piece at a time: [the word or action, how it's written, its meaning]. The piece with the little word has only
//     the word itself. An action has no picture. Then said, a list of lines about it.
//   when: how to tell if it's needed, then examples as [picture, question, answer, sentence], and except, for when it isn't used
//   which: how to choose the form, then a word for each form
// The second has the questions:
//   circle: sentences in English, each with two words to choose from
//   write: sentences with a space for the little word. The first is done as an example.
//   order: sentences to put in order. mixed is the order the words are shown in.
//   mine: words to choose from for a sentence about yourself
// Sentences are written as they are in the lessons. No word is in two of the questions, as one would give away the other's answer.
// The little word is white on black, as many teachers print without colour. tests/worksheets.js checks these.
const SENTENCE_HOMEWORK = {
  object: {
    what: "을 or 를 is like a tag. It shows what the action is done to.",
    pieces: [
      ["돼지", "돼지가", "the pig"],
      ["밥", "밥", "rice"],
      ["먹어요", "먹어요", "eats"],
    ],
    said: [
      "Eats what? Rice! So 밥 gets the tag.",
      "돼지 has 가, another little word. It shows who does the action.",
      "You can also say 밥을 돼지가 먹어요. It still means the pig eats the rice,",
      "because the tag shows what gets eaten.",
    ],
    when: ["Say the action, then ask “what?” or “who?”.", "If there's an answer, that word needs 을 or 를."],
    examples: [
      ["밥", "Eat what?", "Rice!", { word: "밥", rest: "먹어요." }],
      ["친구", "Meet who?", "A friend!", { word: "친구", rest: "만나요." }],
      ["자요", "Sleep what?", "No answer, so no tag.", "자요."],
    ],
    except: "Places and times use 에, and 있어요 uses 이 or 가.",
    which: "Look at the last syllable of the word.",
    forms: ["밥", "사과"],
    circle: [
      ["Mum drinks coffee.", "엄마", "커피"],
      ["The monkey eats a banana.", "바나나", "원숭이"],
      ["The teacher reads a book.", "책", "선생님"],
      ["Dad listens to the radio.", "아빠", "라디오"],
    ],
    write: [
      { word: "물", rest: "마셔요.", means: "I drink water." },
      { word: "우유", rest: "마셔요.", means: "I drink milk." },
      { word: "피아노", rest: "쳐요.", means: "I play the piano." },
      { word: "옷", rest: "입어요.", means: "I put on clothes." },
      { word: "문", rest: "열어요.", means: "I open the door." },
      { word: "모자", rest: "써요.", means: "I put on a hat." },
    ],
    order: [
      { before: "저는", word: "딸기", rest: "좋아해요.", means: "I like strawberries.", mixed: [2, 0, 1] },
      { before: "저는", word: "축구", rest: "해요.", means: "I play soccer.", mixed: [1, 2, 0] },
    ],
    mine: { before: "저는", rest: "좋아해요.", words: ["수박", "포도", "복숭아", "빵"] },
  },
};
const sentenceHomeworkWords = work => [
  ...new Set([
    ...work.pieces.map(([word]) => word).filter(word => !isAction(work, word)),
    ...work.examples.map(([word]) => word),
    ...work.forms,
    ...work.circle.flatMap(([, ...words]) => words),
    ...[...work.write, ...work.order].map(q => q.word),
    ...work.mine.words,
  ]),
];
// The action is always the last piece.
const isAction = (work, word) => word === work.pieces.at(-1)[0];

// pics: each word, with its picture as im. Returns a function for each page, like the other worksheets.
function sentenceHomeworkPages(id, pics) {
  const lesson = SENTENCE_LESSONS[id],
    work = SENTENCE_HOMEWORK[id],
    names = lesson.pair.join(" or "),
    FORMS = ["Bottom letter", "No bottom letter"];
  const tools = x => {
    const { rounded, heading } = homeworkTools(x);
    const widthOf = (text, size, weight = 700) => {
      x.font = `${weight} ${size}px ${KR}`;
      return x.measureText(text).width;
    };
    // These give where they end.
    const tag = (text, left, cy, S) => {
      rounded(left, cy - S / 2, S, S, 1.6, "#222");
      x.mid(text, left + S / 2, cy, S * 0.68, { color: "#fff", weight: 700 });
      return left + S;
    };
    const words = (text, left, cy, size) => {
      x.put(text, left, cy + size * 0.36, size, { weight: 700 });
      return left + widthOf(text, size);
    };
    const tagged = (word, left, cy, size) => tag(littleWord(lesson, word), words(word, left, cy, size) + 0.8, cy, size * 1.3);
    const title = (text, y) => x.put(text, 14, y, 5.8, { weight: 700 }),
      say = (text, y) => x.put(text, 14, y, 5, { width: 182 }),
      drawing = (word, left, top, S) => x.pic(pics[word], left, top, S);
    return { rounded, heading, widthOf, tag, words, tagged, title, say, drawing };
  };
  const explains = () => {
    const x = newPage(lesson.name, "", lessonLink(id), false),
      { rounded, words, tagged, tag, widthOf, title, say, drawing } = tools(x);
    rounded(14, 28, 182, 13, 4, "#f0f0f0");
    x.mid(work.what, 105, 34.5, 5.6, { weight: 700, width: 174 });
    title("What is it for?", 51);
    const W = 42;
    work.pieces.forEach(([word, written, means], i) => {
      const left = 105 - (work.pieces.length * (W + 4) - 4) / 2 + i * (W + 4),
        middle = left + W / 2;
      rounded(left, 55, W, 37, 4, "#fff", "#222");
      if (isAction(work, word)) x.mid("action", middle, 65.5, 5, { color: "#333" });
      else drawing(word, middle - 9, 56.5, 18);
      // The one with the little word is written without it.
      if (written === word && !isAction(work, word)) tagged(word, middle - (widthOf(word, 8) + 11.2) / 2, 80, 8);
      else x.mid(written, middle, 80, 8, { weight: 700 });
      x.mid(means, middle, 88.5, 5, { color: "#333" });
    });
    let y = 100;
    for (const line of work.said) {
      say(line, y);
      y += 7.5;
    }
    title("When do you need it?", (y += 4));
    for (const line of work.when) say(line, (y += 7.75));
    y += 3;
    for (const [word, asks, answer, sentence] of work.examples) {
      drawing(word, 16, y, 15);
      x.put(asks, 37, y + 9.4, 5.2, { weight: 700 });
      x.put(answer, 75, y + 9.4, 5, { width: 58 });
      if (sentence.word) words(sentence.rest, tagged(sentence.word, 136, y + 7.5, 7) + 2.6, y + 7.5, 7);
      else words(sentence, 136, y + 7.5, 7);
      y += 15.5;
    }
    say(work.except, y + 4.5);
    title("Which one is it?", (y += 15));
    say(work.which, y + 8);
    work.forms.forEach((word, i) => {
      const left = 14 + i * 93,
        top = y + 11;
      rounded(left, top, 89, 25, 4, "#fff", "#222");
      drawing(word, left + 4, top + 3.5, 18);
      x.put(FORMS[i], left + 27, top + 9, 5, { weight: 700 });
      tag(littleWord(lesson, word), words(`${word} +`, left + 27, top + 17.5, 7) + 3, top + 17.5, 9);
    });
    return x;
  };
  const asks = () => {
    const x = newPage(lesson.name, `The first page explains ${lesson.pair.join(" and ")}.`, lessonLink(id)),
      { rounded, heading, tag, widthOf, drawing } = tools(x);
    rounded(14, 33, 182, 12, 4, "#f0f0f0");
    lesson.pair.forEach((little, i) => {
      const text = `${FORMS[i]} →`,
        left = [27, 110][i];
      x.put(text, left, 40.8, 5.2, { weight: 700 });
      tag(little, left + widthOf(text, 5.2) + 3, 39, 8.5);
    });
    heading("Circle the one that the action is done to.", 52);
    work.circle.forEach(([means, ...words], i) => {
      const left = 14 + (i % 2) * 93,
        top = 58 + ((i / 2) | 0) * 35;
      rounded(left, top, 89, 32.5, 4, "#fff", "#999");
      x.mid(means, left + 44.5, top + 5, 5, { weight: 600, width: 84 });
      words.forEach((word, n) => {
        const middle = left + 23 + n * 43;
        drawing(word, middle - 8, top + 8.5, 16);
        x.mid(word, middle, top + 28.3, 6, { weight: 600 });
      });
    });
    heading(`Write ${names} in each box.`, 133);
    work.write.forEach(({ word, rest, means }, i) => {
      const left = 14 + (i % 2) * 93,
        top = 139 + ((i / 2) | 0) * 18.5,
        at = left + 21.5 + widthOf(word, 7, 600);
      drawing(word, left, top, 16);
      x.put(word, left + 20, top + 8.3, 7, { weight: 600 });
      x.square(at, top - 0.3, 12);
      if (!i) x.mid(littleWord(lesson, word), at + 6, top + 5.7, 9, { color: "#777" });
      x.put(rest, at + 14.5, top + 8.3, 7, { weight: 600 });
      x.put(means, left + 20, top + 16.6, 4.5, { color: "#333", width: 68 });
    });
    heading("Write the words in order. The action goes last.", 201);
    work.order.forEach((q, i) => {
      const left = 14 + i * 93,
        words = sentenceOf(lesson, q).replace(".", "").split(" ");
      drawing(q.word, left, 207, 14);
      x.put(q.means, left + 17, 212, 4.6, { color: "#333" });
      let at = left + 17;
      for (const n of q.mixed) {
        const W = widthOf(words[n], 5.4, 600) + 4;
        rounded(at, 214, W, 8, 2, "#f0f0f0");
        x.mid(words[n], at + W / 2, 218, 5.4, { weight: 600 });
        at += W + 2;
      }
      x.line(left, 234, left + 88, 234, "#777");
    });
    heading("What do you like? Choose one, or think of your own.", 243);
    work.mine.words.forEach((word, i) => {
      drawing(word, 14 + i * 40, 249, 11);
      x.put(word, 27 + i * 40, 256.5, 5.6, { weight: 600 });
    });
    x.put(work.mine.before, 14, 272, 7, { weight: 600 });
    x.line(31, 273, 62, 273, "#777");
    x.square(64, 262, 12);
    x.put(work.mine.rest, 79, 272, 7, { weight: 600 });
    return x;
  };
  return [explains, asks];
}
