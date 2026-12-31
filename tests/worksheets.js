// Makes every worksheet for the sets it is given, and lists anything that breaks a rule.
// test_worksheets.py runs this with the website's own code for the worksheets.

// The "random" numbers are the same in every run, so that a problem can be found again.
let seed = 1;
Math.random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

// A stand-in for the web page. Its canvas only writes down what is drawn, and where, in millimetres.
const document = {
  addEventListener() {},
  createElement() {
    const drawn = { texts: [], pics: [], boxes: [], lines: [], codes: [], bunnies: [] },
      add = (kind, name, left, top, width, height, more) =>
        drawn[kind].push({ name, left, top, right: left + width, bottom: top + height, ...more });
    const size = () => parseFloat(x.font.split(" ")[1]);
    const unused = ["scale", "setLineDash", "beginPath", "stroke", "arc", "fill", "ellipse"];
    let from;
    const x = {
      drawn,
      measureText: text => ({
        width: widthOf(text) * size(),
        actualBoundingBoxAscent: UP * size(),
        actualBoundingBoxDescent: DOWN * size(),
      }),
      fillText(text, a, b) {
        const width = widthOf(text) * size(),
          left = a - { left: 0, center: width / 2, right: width }[x.textAlign];
        if (text) add("texts", text, left, b - UP * size(), width, (UP + DOWN) * size(), { size: size() });
      },
      drawImage: (im, ...place) => im === bunny ? add("bunnies", "the bunny", ...place) : add("pics", im.word, ...place, { id: im.id }),
      // The strokes of a letter, which have round ends, aren't kept either.
      // A QR code starts with the white square behind it. Its dots are only counted, and the page itself isn't kept.
      fillRect: (a, b, width, height) => width > 10 && width < 100 && add("codes", "a QR code", a, b, width, height, { dots: 0 }),
      roundRect: (a, b) => {
        const code = drawn.codes.at(-1);
        if (code && within({ left: a, right: a, top: b, bottom: b }, code)) code.dots++;
      },
      strokeRect: (...place) => add("boxes", "a box", ...place),
      moveTo: (a, b) => (from = [a, b]),
      lineTo: (a, b) => x.lineCap !== "round" && add("lines", "a line", from[0], from[1], a - from[0], b - from[1]),
      ...Object.fromEntries(unused.map(name => [name, () => {}])),
    };
    return { append() {}, getContext: () => x };
  },
};
// How far letters reach above and below their line, and at least how wide each is, in the fonts the sheets use.
const UP = 0.81,
  DOWN = 0.08;
const widthOf = text =>
  [...text]
    .map(ch => (/[ !'(),.:;|Ifijlrt-]/.test(ch) ? 0.35 : ch > "\u2000" ? 0.95 : /[A-Zmw]/.test(ch) ? 0.88 : 0.62))
    .reduce((sum, w) => sum + w, 0);

const SAME_EACH_TIME = ["trace", "cards"];
const broken = {};
let where; // the set and sheet being checked
const fail = (rule, what) => (broken[rule] ??= new Set()).add(`${where}: ${what}`);

/* ---------- where things are ---------- */
const TOUCH = 0.2; // things may touch by this much
const over = (p, q) =>
  p.left + TOUCH < q.right && q.left + TOUCH < p.right && p.top + TOUCH < q.bottom && q.top + TOUCH < p.bottom;
const within = (p, q) =>
  p.left > q.left - TOUCH && p.right < q.right + TOUCH && p.top > q.top - TOUCH && p.bottom < q.bottom + TOUCH;
const apart = (p, q) =>
  Math.hypot(Math.max(0, q.left - p.right, p.left - q.right), Math.max(0, q.top - p.bottom, p.top - q.bottom));
const wide = b => b.right - b.left;
const middle = b => (b.top + b.bottom) / 2;
const isSquare = b => Math.abs(wide(b) - (b.bottom - b.top)) < 0.01;
const inOrder = list =>
  [...list].sort((p, q) => (Math.abs(middle(p) - middle(q)) > 2 ? middle(p) - middle(q) : p.left - q.left));
const names = list => list.map(t => t.name);
// How many squares a word needs. A space between words is half a square.
const boxLength = word => [...word].reduce((sum, ch) => sum + (/\s/.test(ch) ? 0.5 : 1), 0);
const same = (a, b) => [...a].sort().join("|") === [...b].sort().join("|");
// The lines of squares to write in, as text. An empty square is □, a gap is a space, and a wide gap is three.
function squareLines({ boxes, texts }) {
  const lines = [];
  let last;
  for (const s of inOrder(boxes.filter(isSquare))) {
    const ch = texts.find(t => within(t, s))?.name || "□",
      gap = last && Math.abs(middle(last) - middle(s)) < 1 ? (s.left - last.right) / wide(s) : -1;
    if (gap < -0.1) lines.push(ch);
    else lines.push(lines.pop() + (gap > 1 ? "   " : gap > 0.1 ? " " : "") + ch);
    last = s;
  }
  return lines;
}

// What each QR code opens. Drawing one takes a while, and it's always the same, so each is worked out once.
const opened = new Set();
function watchCodes() {
  const draw = qrCode,
    drawn = {};
  qrCode = text => (opened.add(text), (drawn[text] ||= draw(text)));
}
const checkLink = link => {
  if ([...opened].join() !== link) fail("The QR code opens the right page", [...opened]);
  opened.clear();
};

/* ---------- rules for every sheet ---------- */
function checkPage({ texts, pics, boxes, lines, codes, bunnies }, words) {
  for (const code of codes) {
    if (code.dots < 200) fail("Every QR code has its dots", code.dots);
    if (!within(code, { left: 5, right: 205, top: 5, bottom: 290 }))
      fail("Every QR code is on the page", `${code.left}, ${code.top}`);
    for (const t of [...texts, ...pics, ...boxes, ...lines])
      if (over(t, code)) fail("Every QR code has clear space around it, so that it scans", t.name);
  }
  const credits = texts.filter(t => t.name.endsWith("www.missleesgames.com")),
    cards = texts.filter(t => t.name === "빙고 Bingo").length || 1;
  if (credits.length !== cards || bunnies.length !== cards) fail("Every page, or bingo card, has the bunny and the web address once", credits.length);
  for (const b of bunnies) {
    if (b.top < 5 || b.bottom > 292) fail("The bunny is on the page", b.bottom);
    for (const t of [...texts, ...pics, ...boxes, ...lines, ...codes]) if (over(t, b)) fail("The bunny isn't on top of anything", t.name);
  }
  const things = [...texts, ...pics];
  for (const t of [...things, ...boxes])
    if (t.left < 5 || t.right > 205 || t.top < 5 || t.bottom > 290)
      fail("Everything is on the page, clear of the edges and the page number", t.name);
  things.forEach((t, i) => {
    for (const other of things.slice(i + 1))
      if (over(t, other)) fail("Nothing is on top of anything else", `${t.name} and ${other.name}`);
  });
  for (const b of boxes)
    for (const t of [...things, ...lines, ...boxes])
      if (t !== b && over(t, b) && !within(t, b) && !(boxes.includes(t) && within(b, t)))
        fail("Nothing sticks out of its box", t.name);
  // A square has guide lines behind its letter.
  for (const line of lines)
    for (const t of things)
      if (over(line, t) && !boxes.some(b => isSquare(b) && within(line, b) && within(t, b)))
        fail("Nothing is across a line to cut, fold or write on", t.name);
  // English is at least 4.3 mm, about 12 point, so that young children can read it. The web address is for parents, and the numbers
  // beside strokes have little room. Long titles, which are in quotes here, and long phrases have to be smaller to fit.
  for (const t of texts)
    if (t.size < (/^\d$/.test(t.name) ? 2.8 : /^“|www\.missleesgames\.com$/.test(t.name) ? 3 : /^[가-힣]$/.test(t.name) && !words.includes(t.name) ? 3 : !words.includes(t.name) ? 4.3 : boxLength(t.name) <= 9 ? 4 : boxLength(t.name) <= 13 ? 2.7 : 0))
      fail("Text is big enough to read", t.name);
  for (const p of pics) if (wide(p) < 10) fail("Pictures are big enough to see", p.name);
}
const longest = page => Math.max(...page.pics.map(p => boxLength(p.name)));
function checkSquares(page) {
  if (longest(page) <= 13 && page.boxes.some(b => isSquare(b) && wide(b) < 10))
    fail("Squares are big enough to write in", longest(page));
}
// The word nearest to each picture is its own, or the one that shares its box.
function checkLabels({ texts, pics, boxes }, words) {
  const labels = texts.filter(t => words.includes(t.name));
  for (const p of pics) {
    const box = boxes.find(b => within(p, b)),
      near = labels.filter(t => !box || within(t, box)).sort((a, b) => apart(a, p) - apart(b, p))[0];
    if (near?.name !== p.name) fail("Each picture has its own word beside it", `${p.name} has ${near?.name}`);
  }
}

/* ---------- rules for each sheet ---------- */
const RULES = {
  trace(pages, words) {
    for (const page of pages) {
      const lines = squareLines(page);
      checkSquares(page);
      checkLabels(page, words);
      names(inOrder(page.pics)).forEach((word, i) => {
        const [letters = "", empty] = lines.slice(i * 2);
        if (letters.split(/\s/.test(word) ? "   " : " ").some(part => part !== word))
          fail("Tracing spells out each word, with repeats further apart than the words in a phrase", letters);
        if (empty !== letters.replace(/\S/g, "□")) fail("Tracing has an empty square under each letter", word);
      });
    }
  },
  match(pages, words) {
    for (const page of pages) {
      const pics = inOrder(page.pics);
      if (!same(names(pics), names(page.texts.filter(t => words.includes(t.name))))) fail("Match up has a word for each picture", names(pics));
      inOrder(page.texts.filter(t => words.includes(t.name))).forEach((t, i) => {
        if (Math.abs(middle(t) - middle(pics[i])) > 1) fail("Match up has a picture level with each word", t.name);
        if (t.name === pics[i].name && words.indexOf(t.name) === words.lastIndexOf(t.name))
          fail("Match up never puts a picture beside its own word", t.name);
      });
    }
  },
  write(pages, words) {
    for (const page of pages) {
      const box = page.boxes.find(b => !isSquare(b)),
        boxed = inOrder(page.texts.filter(t => within(t, box))),
        choices = names(boxed),
        answers = names(inOrder(page.pics)),
        lines = squareLines(page);
      checkSquares(page);
      if (!same(choices, answers)) fail("Write the word has each answer once in its box", choices);
      if (longest(page) <= 13 && boxed.some(t => t.size !== boxed[0].size))
        fail("Write the word has the same size of text for every word in its box", choices);
      if (choices.some((w, i) => w === answers[i] && words.indexOf(w) === words.lastIndexOf(w)))
        fail("Write the word never lists a word in the same place as its picture", choices);
      if (lines.join("|") !== answers.map(w => w.replace(/\S/g, "□")).join("|"))
        fail("Write the word has a square for each letter, with gaps where the spaces are", lines);
    }
  },
  search(pages, words) {
    const hidden = names(pages.flatMap(page => page.pics)),
      single = words.filter(w => /^[가-힣]{2,10}[?!.]?$/.test(w));
    if (!same(hidden, new Set(single))) fail("A word search hides every single word of two or more syllables", hidden);
    if (hidden.length < 5 || hidden.length <= words.length / 2)
      fail("A word search has at least five words, and most of the set", hidden);
    for (const page of pages) {
      checkLabels(page, words);
      checkGrid(page);
    }
  },
  cards(pages, words) {
    for (const page of pages) checkLabels(page, words);
  },
  bingo(pages, words) {
    const size = words.length < 8 ? 4 : 6,
      note = `all ${size} pictures`,
      cards = [];
    for (const page of pages) checkLabels(page, words);
    for (const page of pages)
      for (const part of [0, 1, 2, 3]) {
        const here = t => (t.left > 105 ? 1 : 0) + (t.top > 148.5 ? 2 : 0) === part;
        cards.push(page.pics.filter(here).map(p => p.id));
        if (!page.texts.some(t => here(t) && t.name.includes(note))) fail("Bingo says how to win", "a card");
      }
    if (cards.length !== 24 || cards.some(card => card.length !== size || new Set(card).size !== size))
      fail("Bingo has 24 cards, with six different pictures on each, or four for a small set", cards.length);
    // How many cards can be all different, and so how many times each choice of pictures may be used.
    let choices = 1;
    for (let i = 0; i < size; i++) choices = (choices * (words.length - i)) / (i + 1);
    const used = cards.map(card => cards.filter(other => same(card, other)).length);
    if (Math.max(...used) > Math.ceil(24 / choices))
      fail("Few bingo cards are the same, so that few children win together", used);
  },
};
const backwards = text => [...text].reverse().join("");
const hasBottom = ch => (ch.charCodeAt(0) - 0xac00) % 28 > 0;
function countIn(text, word) {
  let n = 0;
  for (let i = text.indexOf(word); i >= 0; i = text.indexOf(word, i + 1)) n++;
  return n;
}
const bottoms = { grids: [], words: [] }; // which syllables have a bottom letter, in one set's word searches
function checkGrid(page) {
  const squares = inOrder(page.boxes.filter(isSquare)),
    letters = squares.map(s => page.texts.find(t => within(t, s)).name),
    size = Math.sqrt(letters.length),
    hidden = names(page.pics).map(w => w.replace(/[?!.]/g, "")),
    ends = [...Array(size).keys()];
  const line = (r, c, down, across) =>
    r >= 0 && c >= 0 && r < size && c < size ? letters[r * size + c] + line(r + down, c + across, down, across) : "";
  const straight = ends.flatMap(i => [line(i, 0, 0, 1), line(0, i, 1, 0)]).join("|"),
    slanted = ends.flatMap(i => [
      line(0, i, 1, 1),
      line(0, i, 1, -1),
      line(i + 1, 0, 1, 1),
      line(i + 1, size - 1, 1, -1),
    ]),
    ways = [straight, ...slanted].join("|"),
    everyWay = ways + "|" + backwards(ways);
  // How often a word can be read in the grid, and how often it should be, because it's part of a hidden word.
  const found = w => (w.length > 1 ? countIn(everyWay, w) : letters.filter(ch => ch === w).length),
    due = w => hidden.reduce((n, h) => n + countIn(h, w) + (w.length > 1 ? countIn(backwards(h), w) : 0), 0);
  for (const w of hidden) {
    if (!countIn(straight, w)) fail("Every word in a word search can be found, across or down", w);
    if (found(w) !== due(w)) fail("Every word in a word search has one place of its own", w);
  }
  for (const w of NEVER) if (found(w) > due(w)) fail("A word search never spells a word to avoid", w);
  bottoms.grids.push(...letters.map(hasBottom));
  bottoms.words.push(...hidden.flatMap(w => [...w].map(hasBottom)));
}

// Makes every sheet for each set, a number of times, and returns the broken rules and the sheets each set is offered.
function checkSheets(sets, times) {
  watchCodes();
  bunny = { naturalWidth: 280, naturalHeight: 320 };
  const offered = {},
    share = list => list.filter(Boolean).length / list.length;
  let made = 0;
  for (const set of sets) {
    const words = set.words.map(clean),
      rows = words.map((word, id) => ({ word, im: { naturalWidth: 640, naturalHeight: 640, word, id } })),
      sheets = sheetsFor(words).filter(([, sheet]) => words.length >= sheet.min);
    offered[set.title] = sheets.map(([kind]) => kind);
    where = set.title;
    // Written out here, so that one that's gone from the list is noticed. The test of which sets suit a word search is separate.
    const kinds = ["trace", "match", "write", "cards", "bingo"].filter(kind => words.length >= ({ match: 2, write: 2, bingo: 5 }[kind] || 1));
    if (!same(offered[set.title].filter(kind => kind !== "search"), kinds)) fail("Every set has all of its worksheets", offered[set.title]);
    bottoms.grids = [];
    bottoms.words = [];
    for (const [kind, sheet] of sheets) {
      const versions = new Set();
      where = `${set.title}, ${sheet.name}`;
      for (let t = 0; t < times; t++) {
        let pages;
        try {
          // The quotes keep the title apart from a word that is the same.
          pages = sheet.make(`“${set.title}”`, rows, setLink({ id: "set-mxzrytf3ifua4" })).map(make => make().drawn);
        } catch (e) {
          fail("Every sheet can be made", e);
          break;
        }
        made++;
        if (kind !== "bingo") checkLink("https://www.missleesgames.com/?set=set-mxzrytf3ifua4");
        versions.add(JSON.stringify(pages));
        for (const page of pages) {
          checkPage(page, words);
          if (page.codes.length !== (kind === "bingo" ? 0 : 1)) fail("Every page has a QR code, except in bingo", page.codes.length);
        }
        if (kind !== "bingo") {
          const counts = pages.map(page => page.pics.length);
          if (Math.max(...counts) - Math.min(...counts) > 1) fail("Words are shared evenly between the pages", counts);
          if (kind !== "search" && !same(names(pages.flatMap(page => page.pics)), words))
            fail("Every word is on the sheet once, with its picture", kind);
        }
        if (RULES[kind]) RULES[kind](pages, words);
        else fail("Every kind of worksheet has rules of its own", kind);
      }
      const varies = !SAME_EACH_TIME.includes(kind);
      if (varies && versions.size === 1 && times >= 10 && words.length >= 5) fail("Puzzles are new each time", kind);
      if (!varies && versions.size > 1) fail("Tracing and flash cards are the same each time", kind);
    }
    const [grids, own] = [share(bottoms.grids), share(bottoms.words)];
    if (bottoms.grids.length > 400 && Math.abs(grids - own) > 0.1)
      fail("Spare squares have bottom letters as often as the words", `${grids.toFixed(2)}, not ${own.toFixed(2)}`);
  }
  where = "NEVER, in word-search.js";
  NEVER.forEach((w, i) => {
    if (!/^[가-힣]{1,3}$/.test(w) || NEVER.indexOf(w) !== i) fail("Words to avoid are whole syllables, listed once", w);
  });
  return { broken: Object.entries(broken).map(([rule, list]) => [rule, ...list]), offered, made };
}

// The basics have one page. The others have a page to explain, and one of questions.
function checkHomeworkPages(id, pages, count) {
  if (pages.length !== count) fail("Every lesson has all its pages of homework", pages.length);
  if (new Set(pages.map(page => JSON.stringify(page))).size !== pages.length) fail("No two pages of homework are the same", id);
  if (pages.some(page => page.texts.length < 10)) fail("Every page of homework has something on it", id);
  checkLink(`https://www.missleesgames.com/?learn=${id}`);
}
// Makes the homework for every lesson. words: each word that has a picture, as { word, pronunciation }.
function checkHomework(words) {
  bunny = { naturalWidth: 280, naturalHeight: 320 };
  watchCodes();
  const pictured = Object.fromEntries(words.map(p => [p.word, { ...p, im: { naturalWidth: 640, naturalHeight: 640, word: p.word } }]));
  where = "HOMEWORK, in homework.js";
  if (Object.keys(HOMEWORK).join() !== Object.keys(LESSONS).join()) fail("Every lesson has homework, in the same order", Object.keys(HOMEWORK));
  for (const [id, work] of Object.entries(HOMEWORK)) {
    where = LESSONS[id].name;
    const needed = homeworkWords(work),
      without = needed.filter(w => !pictured[w]);
    if (without.length) {
      fail("Every word in the homework has a picture", without);
      continue;
    }
    const pages = homeworkPages(id, pictured).map(draw => draw().drawn);
    checkHomeworkPages(id, pages, LESSONS[id].group === "Sound rules" ? 2 : 1);
    for (const page of pages) {
      checkPage(page, needed);
      if (page.codes.length !== 1) fail("Every page of homework has a QR code", page.codes.length);
      if (page.boxes.some(b => isSquare(b) && wide(b) < 10)) fail("Squares are big enough to write in", id);
    }
    if (needed.some(w => !pages.some(page => page.pics.some(p => p.name === w)))) fail("Every word in the homework is on a page", needed);
    const changes = w => saidAs(pictured[w]) !== "";
    for (const row of work.hunt || []) {
      const [letter, ...list] = row.split(" "),
        // Letters with this one inside them, such as ㄲ for ㄱ, would make the number to find look wrong.
        holds = [...Object.entries(DOUBLES), ...Object.entries(MIXED)].filter(([, parts]) => parts.includes(letter)).map(([l]) => l);
      if (list.length !== 4 || new Set(list).size !== 4) fail("A letter hunt has four different words", row);
      if (!list.some(w => timesIn(letter, w)) || list.every(w => timesIn(letter, w))) fail("A letter hunt has words with the letter, and one without", row);
      if (list.some(w => [...w].flatMap(letters).some(l => holds.includes(l)))) fail("A letter hunt has no letter with the right one inside it", row);
    }
    const taught = work.trace ? LESSONS[id].hear.letters.map(([l]) => l) : [];
    if (work.hunt && work.hunt.map(row => row[0]).join() !== taught.join()) fail("There's a letter hunt for each letter in the lesson", taught);
    if (LESSONS[id].group === "Sound rules") {
      const has = text => pages[0].texts.some(t => t.name.includes(text));
      if (!["not how you spell it", "When does it happen?", "You write", "You say"].every(has)) fail("A sound rule says when the sound changes, and that the spelling doesn't", id);
      for (const [w] of work.examples || []) if (!changes(w)) fail("The examples of a sound rule aren't said the way they're spelt", w);
      if (!work.but?.[1]) fail("A sound rule shows a word where it doesn't happen", id);
      if (!changes(work.say[0])) fail("The example of a sound rule isn't said the way it's spelt", work.say[0]);
    }
    if (work.match) {
      const [yes, no] = work.match.map(list => list.split(" "));
      if (yes.length + no.length !== 8) fail("There are eight words to choose from", [...yes, ...no]);
      if (!yes.every(changes)) fail("Words that match a rule aren't said the way they're spelt", yes.filter(w => !changes(w)));
      if (yes.some(w => no.includes(w))) fail("No word both matches the rule and doesn't", yes);
    }
    for (const w of work.ends || []) if (!"ㄱㄷㅂ".includes(lastSound(letters(w.at(-1))[2]) || "-")) fail("Every word ends with ㄱ, ㄷ or ㅂ", w);
    const same = (work.say || []).filter(w => !changes(w));
    // One of these words sounds the same…, or Two of these words sound the same…
    if (same.length !== { One: 1, Two: 2 }[/(One|Two) of these words sounds? the same/.exec(work.hint)?.[1]] && (same.length || /the same/.test(work.hint))) fail("Words to write aren't said the way they're spelt, unless the hint says so", same);
    const others = [...(work.match || []).flatMap(list => list.split(" ")), ...(work.ends || []), ...(work.pick || [])],
      twice = (work.say || []).filter(w => others.includes(w));
    if (twice.length) fail("No question gives away the answer to another, by using the same word", twice);
  }
  checkSentenceHomework(pictured);
  checkChallengeHomework(pictured);
  return { broken: Object.entries(broken).map(([rule, list]) => [rule, ...list]), made: Object.keys({ ...HOMEWORK, ...SENTENCE_HOMEWORK, ...CHALLENGE_HOMEWORK }).length };
}
function checkSentenceHomework(pictured) {
  where = "SENTENCE_HOMEWORK, in sentence-homework.js";
  if (Object.keys(SENTENCE_HOMEWORK).join() !== Object.keys(SENTENCE_LESSONS).join()) fail("Every lesson has homework, in the same order", Object.keys(SENTENCE_HOMEWORK));
  for (const [id, work] of Object.entries(SENTENCE_HOMEWORK)) {
    const lesson = SENTENCE_LESSONS[id];
    where = lesson.name;
    const needed = sentenceHomeworkWords(work),
      without = needed.filter(w => !pictured[w]);
    if (without.length) {
      fail("Every word in the homework has a picture", without);
      continue;
    }
    const pages = sentenceHomeworkPages(id, pictured).map(draw => draw().drawn);
    checkHomeworkPages(id, pages, 2);
    for (const page of pages) {
      checkPage(page, needed);
      if (page.codes.length !== 1) fail("Every page of homework has a QR code", page.codes.length);
      if (page.boxes.some(b => isSquare(b) && wide(b) < 10)) fail("Squares are big enough to write in", id);
    }
    if (needed.some(w => !pages.some(page => page.pics.some(p => p.name === w)))) fail("Every word in the homework is on a page", needed);
    if (!(work.titles || ["What is it for?", "When do you need it?", "Which one is it?"]).every(text => pages[0].texts.some(t => t.name === text)))
      fail("A little word's page says what it's for, when it's needed and which form to use", id);
    // A lesson that isn't about the bottom letter explains its choice in cards, or in a few lines.
    const byBottom = lesson.pair && !lesson.labels;
    if (!byBottom && !work.titles) fail("A lesson that isn't about the bottom letter has its own headings", id);
    if (byBottom ? !work.forms : !(work.cards || work.how) || !work.strip) fail("The page says how to choose, and so does the top of the questions", id);
    if (byBottom && work.forms.map(w => littleWord(lesson, w)).join() !== lesson.pair.join()) fail("There's an example of each form, in order", work.forms);
    // Either every form has to be written, or a word that's given in brackets has to be changed.
    const answers = work.write.map(q => (q.say ? inPieces(q.say)[1] : littleWord(lesson, q.word))),
      given = work.write.map(q => /\(([가-힣 ]+)\)$/.exec(q.means)?.[1]);
    if (given.some(Boolean)) {
      if (given.some((word, i) => !word || word === answers[i])) fail("Every word in brackets has to be changed", id);
    } else if (lesson.pair && new Set(answers).size !== lesson.pair.flatMap(form => form.split(", ")).length) fail("Every form is an answer", id);
    for (const q of work.order) {
      const { mixed } = q,
        inOrder = sentenceOf(lesson, q).split(" ").map((_, i) => i).join();
      if ([...mixed].sort().join() !== inOrder || mixed.join() === inOrder) fail("The words to put in order are all there, and mixed up", mixed);
    }
    for (const q of work.circle) if (q.of && !q.means) fail("A question says what it means", q.word);
    const asked = [...work.circle.flatMap(q => (q.of ? [q.word] : q.slice(1))), ...[...work.write, ...work.order].map(q => q.word), ...work.mine.words.map(w => (Array.isArray(w) ? w[0] || w[1] : w))],
      twice = asked.filter((w, i) => asked.indexOf(w) !== i || work.forms?.includes(w));
    if (twice.length) fail("No question gives away the answer to another, by using the same word", twice);
  }
}
function checkChallengeHomework(pictured) {
  const orders = new Set();
  where = "CHALLENGE_HOMEWORK, in challenge-homework.js";
  if (Object.keys(CHALLENGE_HOMEWORK).join() !== Object.keys(CHALLENGE_LESSONS).join()) fail("Every lesson has homework, in the same order", Object.keys(CHALLENGE_HOMEWORK));
  for (const [id, work] of Object.entries(CHALLENGE_HOMEWORK)) {
    const lesson = CHALLENGE_LESSONS[id],
      { page1, page2 } = work;
    where = lesson.name;
    const needed = challengeHomeworkWords(id),
      without = needed.filter(w => !pictured[w]);
    if (without.length) {
      fail("Every word in the homework has a picture", without);
      continue;
    }
    const pages = challengeHomeworkPages(id, pictured).map(draw => draw().drawn);
    checkHomeworkPages(id, pages, 2);
    for (const page of pages) {
      checkPage(page, needed);
      if (page.codes.length !== 1) fail("Every page of homework has a QR code", page.codes.length);
      const lowest = Math.max(...[...page.texts, ...page.pics, ...page.lines].filter(t => !t.name.endsWith("missleesgames.com")).map(t => t.bottom));
      if (lowest > 278) fail("Everything ends above the web address", lowest);
    }
    if (needed.some(w => !pages.some(page => page.pics.some(p => p.name === w)))) fail("Every word in the homework is on a page", needed);
    if (!lesson.idioms && !page1.length) fail("The first page explains the lesson", id);
    const both = [work.what, ...[...page1, ...page2].flatMap(b => [b.title || b.asks, ...(b.text ? [b.text] : []), ...(b.note ? [b.note] : [])])];
    if (both.some(text => text.length !== 2 || !text.every(clean))) fail("Everything is in Korean and English", id);
    const kinds = page2.map(b => b.kind);
    if (kinds.at(-1) !== "own" || kinds.length < 3) fail("There are two kinds of question, then something of their own to write", kinds);
    const seen = new Set([...sentencesIn(lesson), ...page1.flatMap(b => (b.kind === "pairs" ? b.pairs.flat().map(q => noBrackets(q.say)) : (b.rows || []).flat().map(([korean]) => noBrackets(korean))))]);
    for (const { kind, items = [], bank, pairs, order } of page2) {
      for (const q of items) {
        const pieces = inPieces(q.say);
        if (pieces.length !== 3) fail("A question has one space", q.say);
        if (kind === "choose" && q.choices.filter(c => c === pieces[1]).length !== 1) fail("One of the choices is right", q.say);
        if (q.means.includes(pieces[1])) fail("The English doesn't give the answer away", q.say);
        if (seen.has(noBrackets(q.say))) fail("The questions have new sentences", q.say);
        seen.add(noBrackets(q.say));
      }
      const answers = items.map(q => inPieces(q.say)[1]),
        over = (bank || []).filter(w => !answers.includes(w)).length;
      if (bank && (new Set(bank).size !== bank.length || new Set(answers).size !== answers.length || !answers.every(w => bank.includes(w)))) fail("Each word in the list is used once", bank);
      if (over !== (over && page2.find(b => b.bank === bank).asks[1].includes("One is left over") ? 1 : 0)) fail("The question says if a word in the list is left over", bank);
      if (bank && bank.join() === answers.join()) fail("The list isn't in the order of the answers", bank);
      if (!pairs) continue;
      if (new Set(pairs.map(([, right]) => right[0])).size !== pairs.length) fail("Everything to join is different", id);
      if (order.slice().sort().join() !== pairs.map((_, i) => i).join() || order.some((n, i) => n === i)) fail("Everything to join is there, and never beside its own", order);
      if (orders.has(order.join())) fail("No two lessons have the same pattern of lines", order);
      orders.add(order.join());
    }
    // Which side the right one is on can't be a pattern.
    for (const { kind, items } of page2) if (kind === "choose" && new Set(items.map(q => q.choices.indexOf(inPieces(q.say)[1]))).size < 2) fail("The right choice isn't always in the same place", id);
  }
}
