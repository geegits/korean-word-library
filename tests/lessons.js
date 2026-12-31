// Goes through the lessons, with the rules in screen-rules.js. test_screens.py runs this on each device.
await chooseCharacter();
// Every lesson from start to finish, with nothing to scroll and every button in place.
// They run at five times the speed, without the movement, so that they don't take minutes.
const media = matchMedia,
  checked = [],
  others = []; // sentences that no word set has, and whether they have a recording
window.setTimeout = (does, ms) => setTimer(does, ms / 5);
window.matchMedia = q => (q.includes("reduced-motion") ? { matches: true } : media(q));
learnPage();
await checkPage("Learn");
// Each lesson has a page for search engines, in the same place in the list. pages.py makes them from src/learn/lesson-pages.json.
const listed = new DOMParser().parseFromString(await (await fetch("lessons/")).text(), "text/html"),
  linked = [...listed.querySelectorAll(".lessons a")].map(a => a.getAttribute("href").split("/").pop()),
  written = await Promise.all(linked.map(async name => new URL(new DOMParser().parseFromString(await (await fetch("lessons/" + name)).text(), "text/html").querySelector(".go a").getAttribute("href"), location.href).searchParams.get("learn"))),
  inOrder = LEARN_TABS.flatMap(([, , , lessons]) => [...new Set(Object.values(lessons).map(l => l.group))].flatMap(group => Object.keys(lessons).filter(id => lessons[id].group === group)));
if (written.join() !== inOrder.join()) problems.push(`lesson-pages.json has ${written.join()}, but the lessons are ${inOrder.join()}`);
for (const [id, lesson] of Object.entries(LESSONS)) {
  const { name } = lesson;
  for (const word of wordsOf(lesson)) {
    const isSound = lesson.hear.letters?.some(([, sound]) => sound === word) || lesson.watch.build === word || (lesson.watch.build && lesson.ask.some(q => q.word === word)) || (lesson.compare && [...word].length === 1 && !lessonWord(word).img);
    if (!isSound && !lessonWord(word).img) problems.push(`${name}: ${word} has no picture`);
    if (!CLIPS[word]) problems.push(`${name}: ${word} has no recording`);
  }
  for (const [one, other] of [...(lesson.compare?.pairs || []), ...lesson.ask.flatMap(q => (q.pair ? [q.pair] : []))]) {
    const letter = [...one].map((c, i) => letters(c).filter((l, j) => l !== letters([...other][i])[j]).length);
    if (one.length !== other.length || letter.reduce((a, b) => a + b) !== 1) problems.push(`${name}: ${one} and ${other} don't differ by one letter`);
  }
  // Every letter that's taught has to be practised too.
  const asked = lesson.ask.flatMap(q => q.pair || [q.word]),
    practised = [...lesson.try.words.map(w => w.word), ...asked],
    has = (words, letter) => words.some(w => [...w].some(c => letters(c).includes(letter)));
  for (const [letter] of lesson.hear.letters || []) {
    const taught = letters(letter).pop();
    if (!has(asked, taught)) problems.push(`${name}: no question about ${taught}`);
    if (lesson.compare && !has(lesson.compare.pairs.flat(), taught)) problems.push(`${name}: ${taught} isn't compared`);
  }
  if (!lesson.hear.letters) {
    // Students have to see when a rule happens, and words where it doesn't.
    if (!lesson.rule && !lesson.when) problems.push(`${name}: nothing says when it happens`);
    if (!lesson.sort?.words.some(w => w.yes) || lesson.sort.words.every(w => w.yes)) problems.push(`${name}: no words to sort`);
    const ends = practised.flatMap(w => [...w].map(c => letters(c)[2])),
      said = practised.map(pronounce);
    for (const [row, sound] of lesson.changes === "self" ? lesson.rule.rows : [])
      for (const l of row.split(" ")) if (l !== sound && !ends.includes(l)) problems.push(`${name}: ${l} isn't practised`);
    for (const l of [...(lesson.when?.turns || []).map(t => t[1]), ...(id === "h-puffs" ? lesson.rule.flatMap(r => r.rows).map(r => r[2]) : [])])
      if (!has(said, l)) problems.push(`${name}: ${l} isn't practised`);
  }
  for (const { word, wrong } of lesson.ask) if (wrong?.includes(lesson.watch.build ? word : pronounce(word))) problems.push(`${name}: a wrong answer for ${word} is right`);
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  const next = () => app.querySelector(".lesson-foot .main"),
    checkLesson = async what => {
      await checkPage(`${name}, ${what}`, 30);
      // A long formula keeps each letter's sums on one line, without spilling out of its box.
      for (const e of app.querySelectorAll(".rule-lines .rule-sums, .rule-card.small"))
        if (e.scrollWidth > e.clientWidth + 1) problems.push(`${name}, ${what}: the formula is too wide`);
      if (document.documentElement.scrollHeight > innerHeight) problems.push(`${name}, ${what}: taller than the screen by ${document.documentElement.scrollHeight - innerHeight}`);
    };
  await checkLesson("hear it");
  if (lesson.partners) {
    next().click();
    await checkLesson("partners");
  }
  if (lesson.when) {
    next().click();
    await checkLesson("when it happens");
  }
  const watches = [lesson.watch].flat();
  if (lesson.rule && [lesson.rule].flat().length !== watches.length) problems.push(`${name}: each side of the rule needs a word to watch`);
  for (const _ of watches) {
    if (lesson.rule) {
      next().click();
      await checkLesson("the rule");
    }
    next().click();
    if (!(await hurry(() => app.querySelector(".sat")))) problems.push(`${name}: the letter doesn't hop by itself`);
    await checkLesson("watch it");
  }
  if (lesson.compare) {
    next().click();
    if (app.querySelectorAll(".twin").length !== lesson.compare.pairs.length * 2) problems.push(`${name}: there's nothing to compare`);
    for (const b of app.querySelectorAll(".twin"))
      if (b.scrollWidth > b.clientWidth || b.querySelector("b").offsetHeight > 1.6 * parseFloat(getComputedStyle(b).fontSize)) problems.push(`${name}: ${b.textContent} doesn't fit beside its picture`);
    const pictured = lesson.compare.pairs.filter(pair => pair.every(w => lessonWord(w).img)).length;
    if (pictured && pictured < lesson.compare.pairs.length) problems.push(`${name}: only some of the words to compare have pictures`);
    await checkLesson("compare");
  }
  if (lesson.sort) {
    next().click();
    const cards = [...app.querySelectorAll(".sort-words button")];
    for (const yes of [false, true])
      for (const [i, w] of lesson.sort.words.entries())
        if (!!w.yes === yes) {
          const { at = 0 } = w,
            differs = [at, at + 1].some(i => [...pronounce(w.word)][i] !== [...w.word][i]);
          if (!lesson.when && lesson.changes === "vowel" && differs !== yes) problems.push(`${name}: ${w.word} is on the wrong side`);
          if (!next().disabled) problems.push(`${name}: the sorting can be skipped`);
          const lit = () => cards[i].querySelectorAll(".drawn").length;
          if (lit()) problems.push(`${name}: ${w.word} gives away the answer`);
          cards[i].click();
          if (lit() > 0 !== yes && !lesson.when) problems.push(`${name}: ${w.word} lights up ${lit()} letters`);
          if (lesson.when && (lit() === 2) !== yes) problems.push(`${name}: ${w.word} lights up ${lit()} letters`);
          await checkLesson(`sorting ${w.word}`);
        }
    if (next().disabled) problems.push(`${name}: the sorting can't be finished`);
  }
  for (const q of lesson.try.words) {
    const { word, hop, at } = q,
      way = q.missing ? "build" : q.changes || lesson.changes || "hop";
    next().click();
    if (!next().disabled) problems.push(`${name}: ${word} can be skipped`);
    const middle = e => (({ left, top, width, height }) => ({ clientX: left + width / 2, clientY: top + height / 2 }))(e.getBoundingClientRect()),
      drag = (tile, to) => {
        const touch = (type, at) => (type === "pointerdown" ? tile : window).dispatchEvent(new PointerEvent(type, { pointerId: 7, buttons: 1, bubbles: true, ...at }));
        touch("pointerdown", middle(tile));
        touch("pointermove", to);
        touch("pointerup", to);
      },
      target = app.querySelector(".empty-seat, .changing");
    if (way === "build") {
      const open = () => [...app.querySelectorAll(".letter-place:not(.filled)")],
        tiles = () => [...app.querySelectorAll(".choice:not(:disabled)")];
      for (const p of open()) if (p.offsetWidth < 30 || p.offsetHeight < 26) problems.push(`${name}: a place in ${word} is too small to hit`);
      await checkLesson(`${word} to do`);
      drag(tiles()[0], { clientX: 5, clientY: 5 });
      // Every letter in every place, wrong ones first.
      for (const p of open().sort((a, b) => !!a.letter - !!b.letter)) {
        for (const b of tiles().filter(b => b.textContent !== p.letter)) drag(b, middle(p));
        if (!next().disabled || p.classList.contains("filled")) problems.push(`${name}: ${word} accepts the wrong letter`);
        if (!p.letter) continue;
        const b = tiles().find(b => b.textContent === p.letter);
        if (!b) problems.push(`${name}: ${word} has no ${p.letter} left to use`);
        else drag(b, middle(p));
      }
      await hurry(() => !next().disabled && app.querySelector(".built"));
      if (next().disabled || !app.querySelector(".built")) problems.push(`${name}: ${word} can't be built`);
      const built = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent).join("");
      if (built !== word) problems.push(`${name}: ${word} becomes ${built}`);
      await checkLesson(word);
      continue;
    }
    for (const letter of app.querySelectorAll(".hopper")) {
      const part = letter.getBoundingClientRect().height / letter.parentElement.offsetHeight;
      if (part < 0.08 || part > (way === "vowel" || (way === "join" && letters([...word][at + 1])[0] === "ㅇ") ? 0.7 : 0.42)) problems.push(`${name}: a letter in ${word} isn't picked out properly`);
    }
    // Which syllable changes, and which of its letters
    const [box, part] = { next: [at + 1, 0], join: [at + 1, 0], last: [at, 2], self: [at, 2], vowel: [at, 1] }[way] || [],
      right = part === undefined ? null : letters([...pronounce(word)][box])[part],
      tiles = [...app.querySelectorAll(".carry")],
      tile = right ? tiles.find(b => b.textContent === right) : tiles[0];
    if (!tile) {
      problems.push(`${name}: ${word} needs ${right}, which isn't one of the choices`);
      break;
    }
    await checkLesson(`${word} to do`);
    if (way === "silent") {
      const { clientX, clientY } = middle(tile);
      drag(tile, { clientX: clientX - 6, clientY: clientY - 12 });
      if (!next().disabled) problems.push(`${name}: ㅎ in ${word} goes without leaving its box`);
      drag(tile, { clientX: 20, clientY: 90 });
      await hurry(() => !next().disabled);
      if (next().disabled) problems.push(`${name}: ㅎ in ${word} can't be sent away`);
      const now = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent).join("");
      if (now.slice(at, at + 2) !== pronounce(word).slice(at, at + 2)) problems.push(`${name}: ${word} becomes ${now}`);
      await checkLesson(word);
      continue;
    }
    drag(tile, { clientX: 5, clientY: 5 });
    for (const other of tiles) if (other !== tile) drag(other, middle(target));
    if (!next().disabled) problems.push(`${name}: ${word} accepts the wrong place or letter`);
    drag(tile, middle(target));
    if (getComputedStyle(app.querySelector(".said-line")).pointerEvents !== "none") problems.push(`${name}: the tap that answers ${word} can say it twice`);
    if (next().disabled) problems.push(`${name}: ${word} can't be dragged`);
    const now = [...app.querySelectorAll(".sound-box > b")].map(b => b.textContent),
      expected = [...word];
    for (const i of way === "hop" ? [hop, hop + 1] : way === "join" ? [at, at + 1] : [box]) expected[i] = [...pronounce(word)][i];
    if (now.join("") !== expected.join("")) problems.push(`${name}: ${word} becomes ${now.join("")}`);
    await checkLesson(word);
  }
  for (let i = 0; i < 40; i++) {
    const picked = pickAsks(lesson.ask).filter(q => q.pair);
    if (picked.length && new Set(picked.map(q => q.pair.indexOf(q.word))).size < 2) problems.push(`${name}: every answer is on the same side`);
  }
  let missed = 0;
  for (const { word, pair } of lesson.ask) {
    next().click();
    if (pair) {
      if (!next().disabled) problems.push(`${name}: ${pair} can be skipped`);
      await checkLesson(`${pair} to do`);
      const tiles = [...app.querySelectorAll(".twin")];
      tiles[0].click();
      if (next().disabled) missed++, tiles[1].click();
      if (next().disabled || tiles.some(b => b.disabled)) problems.push(`${name}: ${pair} can't be answered, then compared`);
      await checkLesson(pair);
      continue;
    }
    const choices = [...app.querySelectorAll(".ways-said .btn, .lesson-heard .choice")];
    if (app.querySelector(".ask-rule")) {
      // A wrong answer shows the rule, and leaves the answers where they were.
      const high = () => choices[0].getBoundingClientRect().top,
        before = high();
      choices.find(b => b.textContent !== `[${pronounce(word)}]`).click();
      missed++;
      if (!app.querySelector(".ask-rule .rule-card, .ask-rule .rule-line")) problems.push(`${name}: a wrong answer for ${word} doesn't show the rule`);
      if (Math.abs(high() - before) > 10) problems.push(`${name}: the answers for ${word} move by ${Math.round(high() - before)}`);
    }
    choices.find(b => b.textContent === (lesson.watch.build ? word : `[${pronounce(word)}]`)).click();
    if (next().disabled) problems.push(`${name}: the right answer for ${word} isn't accepted`);
    await checkLesson(word);
  }
  next().click();
  const score = 1 - missed / lesson.ask.length;
  if (starsFor(id) !== (missed ? (score > 0.6 ? 2 : 1) : 3)) problems.push(`${name}: getting ${missed ? missed + " wrong" : "everything right"} gives ${starsFor(id)} stars`);
  await checkLesson("the end");
  next().click();
  if (!app.querySelector(".lesson-card")) problems.push(`${name}: Finish doesn't go back to Learn`);
  checked.push(id);
}
// The lessons about sentences, on their own tab. Every step is done wrong first, then right.
learnPage("sentences");
await checkPage("Learn, Sentences");
for (const [id, lesson] of Object.entries(SENTENCE_LESSONS)) {
  const { name, steps } = lesson,
    fail = text => problems.push(`${name}: ${text}`),
    next = () => app.querySelector(".lesson-foot .main"),
    has = sets.flatMap(s => s.pairs.map(p => clean(p.sentence)));
  for (const word of wordsShownIn(lesson)) if (!lessonWord(word).img) fail(`${word} has no picture`);
  // Words that are shown by themselves have their meaning, which Help shows or hides.
  for (const s of lesson.steps)
    for (const word of s.kind === "sort" ? s.words.map(w => w.word) : s.kind === "tag" ? [s.word, s.who || s.other] : [])
      if (!clean(lessonWord(word).english)) fail(`${word} has no English`);
  for (const text of sentencesIn(lesson)) {
    // test_screens.py checks that the others are in sets/lessons.json.
    if (!has.includes(text)) others.push([text, !!CLIPS[text]]);
    else if (!CLIPS[text]) fail(`${text} has no recording`);
  }
  if (!["First sentences", "Adding details", "Saying more"].includes(lesson.group)) fail(`its group is ${lesson.group}`);
  // Every form is practised, every form is asked about, and no question has a word that was practised before it.
  const wordsIn = kind => steps.filter(s => s.kind === kind).map(s => s.word);
  const fills = scored => new Set(steps.filter(s => s.kind === "fill" && !!s.scored === scored).map(s => inPieces(s.say)[1]));
  if (lesson.choices) {
    for (const scored of [false, true]) if (fills(scored).size !== lesson.choices.length) fail(`not every answer is ${scored ? "asked about" : "practised"}`);
  } else if (lesson.pair && !lesson.labels) for (const kind of ["join", "ask"])
    if (new Set(wordsIn(kind).map(w => littleWord(lesson, w))).size < 2) fail(`only one form in ${kind}`);
  const scored = steps.filter(s => s.kind === "ask" || s.scored).map(s => s.word);
  for (const w of scored) if (steps.some(s => (s.kind === "join" || (["tag", "fill"].includes(s.kind) && !s.scored)) && s.word === w)) fail(`${w} is asked about after it's practised`);
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  // English starts on, and Help hides and shows it on every screen.
  const help = app.querySelector(".help > .btn"),
    english = () => [...app.querySelectorAll(".english")].filter(shown).length;
  if (!english()) fail("no English to begin with");
  help.click();
  await drawn();
  checkCorners(`${name}, Help`, [app.querySelector(".help .menu")]);
  app.querySelector(".help .switch").click();
  if (english()) fail("Help doesn't hide the English");
  app.querySelector(".help .switch").click();
  app.querySelector(".help .away").click();
  if (!english() || shown(app.querySelector(".help .menu"))) fail("Help doesn't show the English again, then close");
  for (const [i, s] of steps.entries()) {
    const what = `${i + 1}, ${s.kind} ${s.word || ""}`,
      checkStep = async when => {
        await checkPage(`${name}, ${what}${when}`, 30);
        const over = document.documentElement.scrollHeight - innerHeight;
        if (over > 0) fail(`${what}${when}: taller than the screen by ${over}`);
        for (const e of app.querySelectorAll(".lesson-screen *"))
          if (shown(e) && !e.closest("svg, .pic, .sound-box, .drawn") && !e.querySelector(".drawn") && e.scrollWidth > e.clientWidth + 1 && e.clientWidth) fail(`${what}${when}: ${describe(e)} doesn't fit`);
      },
      held = () => next().disabled || fail(`${what} can be skipped`),
      find = (where, text) => [...app.querySelectorAll(where)].find(b => (b.querySelector("b[lang]") || b).textContent === text);
    if (i) next().click();
    await checkStep("");
    if (s.kind === "when") {
      // A tap anywhere in a box that has a sound plays it, once.
      const usual = speak,
        said = [];
      speak = text => said.push(text);
      for (const b of app.querySelectorAll(".need")) {
        const line = b.querySelector("button"),
          text = line?.textContent;
        said.length = 0;
        b.click();
        if (said.join() !== (text || "")) fail(`${what}: a tap on the box of ${b.textContent} plays ${said.join() || "nothing"}`);
        line?.click();
        if (line && said.length !== 2) fail(`${what}: a tap on ${text} doesn't play it once`);
      }
      speak = usual;
    }
    if (s.kind === "watch") {
      if (!(await hurry(() => app.querySelector(".sat") && app.querySelector(".empty-seat")?.textContent === littleWord(lesson, s.word)))) fail(`${what}: nothing joins on`);
    } else if (s.kind === "sort") {
      held();
      for (const w of s.words) {
        if (s.plain) continue;
        if (!!w.yes !== needsFirst(lesson, w.word)) fail(`${w.word} is on the wrong side`);
        if (!w.why.includes(w.word + littleWord(lesson, w.word))) fail(`the reason for ${w.word} doesn't show it with its little word`);
      }
      for (const w of [...s.words].sort((a, b) => !!a.yes - !!b.yes)) {
        held();
        find(".sort-words button", w.word).click();
        await checkStep(` ${w.word}`);
      }
    } else if (s.kind === "join" || s.kind === "ask") {
      held();
      const right = !s.say && littleWord(lesson, s.word),
        choice = l => (s.kind === "join" ? find(".choice", l) : find(".ways-said .btn", s.say ? sentenceOf(lesson, s) : sentenceWith(s, l)));
      if (s.kind === "join") {
        // A tap is a press and a release in the same place.
        const tap = b => {
          const { left, top, width, height } = b.getBoundingClientRect(),
            at = { pointerId: 7, buttons: 1, bubbles: true, clientX: left + width / 2, clientY: top + height / 2 };
          b.dispatchEvent(new PointerEvent("pointerdown", at));
          window.dispatchEvent(new PointerEvent("pointerup", at));
        };
        tap(choice(lesson.pair.find(l => l !== right)));
        held();
        await checkStep(", wrong");
        tap(choice(right));
      } else choice(right).click();
    } else if (s.kind === "tag") {
      held();
      if (!s.scored) {
        find(".twin", s.who || s.other).click();
        held();
        await checkStep(", wrong");
      }
      find(".twin", s.word).click();
    } else if (s.kind === "fill") {
      held();
      const right = inPieces(s.say)[1],
        choices = s.choices || lesson.choices;
      if (!choices.includes(right)) fail(`${what}: the answer isn't there`);
      if (!s.scored)
        for (const wrong of choices.filter(c => c !== right)) {
          find(".choice", wrong).click();
          held();
          await checkStep(", wrong");
        }
      find(".choice", right).click();
    } else if (s.kind === "order") {
      held();
      const pieces = sentenceOf(lesson, s).replace(".", "").split(" ");
      find(".order-piece", pieces.at(-1)).click();
      if (app.querySelector(".order-place").textContent) fail("the last one can go first");
      await checkStep(", wrong");
      for (const piece of pieces) find(".order-piece", piece).click();
    } else if (s.kind === "mine") {
      held();
      for (const b of app.querySelectorAll(".mine-words button")) {
        b.click();
        await checkStep(` ${b.ariaLabel}`);
      }
    }
    if (next().disabled) fail(`${what} can't be finished`);
    const spelled = ["english", "swap", "rule"].includes(s.kind) || s.rows?.every(r => !r.means); // the English is part of what it explains
    if (!spelled && !english()) fail(`${what} has no English`);
    await checkStep(", done");
  }
  next().click();
  if (starsFor(id) !== 3) fail(`getting everything right gives ${starsFor(id)} stars`);
  await checkPage(`${name}, the end`);
  next().click();
  if (!(await hurry(() => app.querySelector('.learn-tabs [aria-selected="true"]')?.textContent.includes("Sentences")))) fail("Finish doesn't go back to the Sentences tab");
  checked.push(id);
}
// The challenge lessons, on their own tab. Every question is answered wrong first, apart from the ones that give the stars.
// Homework printed long ago opens word-families, which is why it's written out here.
for (const [old, id] of [["word-families", "family-hak"], ...Object.entries(OLD_LESSONS)])
  if (CHALLENGE_LESSONS[old] || !CHALLENGE_LESSONS[id] || placeAt(`?learn=${old}`).learn !== id) problems.push(`${old}: homework that's already printed doesn't open ${id}`);
learnPage("challenge");
await checkPage("Learn, Challenge");
for (const [id, lesson] of Object.entries(CHALLENGE_LESSONS)) {
  const { name, steps, idioms, answers } = lesson,
    fail = text => problems.push(`${name}: ${text}`),
    next = () => app.querySelector(".lesson-foot .main"),
    english = () => [...app.querySelectorAll(".english")].filter(shown).length,
    find = (where, text) => [...app.querySelectorAll(where)].find(b => (b.querySelector("b[lang]") || b).textContent === text);
  for (const word of challengeWords(lesson)) {
    if (!lessonWord(word).img) fail(`${word} has no picture`);
    if (!CLIPS[word]) fail(`${word} has no recording`);
    if (!clean(lessonWord(word).english)) fail(`${word} has no English`);
  }
  for (const text of sentencesIn(lesson)) {
    if (!CLIPS[text]) fail(`${text} has no recording`);
    if (!sets.some(s => s.pairs.some(p => clean(p.sentence) === text || clean(p.word) === text))) others.push([text, !!CLIPS[text]]);
  }
  for (const { text, means } of playedIn(lesson)) if (!means) fail(`${text} has no English`);
  // Every idiom is asked about once, and the questions aren't in the order they were taught.
  const asked = steps.filter(s => s.scored).map(s => s.word);
  if (new Set(asked).size < 4) fail("fewer than four questions give the stars");
  if (idioms) {
    if ([...asked].sort().join() !== idioms.map(q => q.word).sort().join()) fail("not every idiom is asked about");
    if (asked.join() === idioms.map(q => q.word).join()) fail("the questions are in the order they were taught");
    if (answers.length !== idioms.length || answers.some((a, i) => a.split(" ")[0] !== idioms[i].word.split(" ")[0])) fail("the answers don't match the idioms");
  }
  document.querySelector(`.lesson-card[aria-label^="${name}"]`).click();
  for (const [i, s] of steps.entries()) {
    const what = `${i + 1}, ${s.kind} ${s.word || ""}`,
      checkStep = async when => {
        await checkPage(`${name}, ${what}${when}`, 30);
        const over = document.documentElement.scrollHeight - innerHeight;
        if (over > 0) fail(`${what}${when}: taller than the screen by ${over}`);
        for (const e of app.querySelectorAll(".lesson-screen *"))
          if (shown(e) && !e.closest("svg, .pic") && e.scrollWidth > e.clientWidth + 1 && e.clientWidth) fail(`${what}${when}: ${describe(e)} doesn't fit`);
      },
      held = () => next().disabled || fail(`${what} can be skipped`);
    if (i) next().click();
    await checkStep("");
    if (!english()) fail(`${what} has no English`);
    app.querySelector(".help > .btn").click();
    app.querySelector(".help .switch").click();
    if (english()) fail(`${what}: Help doesn't hide the English`);
    app.querySelector(".help .switch").click();
    app.querySelector(".help .away").click();
    if (s.kind === "guess") {
      held();
      for (const [wrong] of s.not) find(".meanings .btn", wrong).click(), held();
      await checkStep(", wrong");
      find(".meanings .btn", s.means[0]).click();
    } else if (s.kind === "real") {
      if (s.lines.filter(line => line.yes).length !== 1) fail(`${what}: one of them has to be the idiom`);
      if (shown(app.querySelector(".real-lines .english"))) fail(`${what}: the English gives the answer away`);
      for (const line of [...s.lines].sort((a, b) => !!a.yes - !!b.yes)) {
        held();
        find(".talk-line", noBrackets(line.say[0])).click();
        await checkStep(`, ${line.yes ? "right" : "wrong"}`);
      }
    } else if (s.kind === "which") {
      held();
      find(".idiom-choices .btn", answers[idioms.findIndex(q => q.word === s.word)]).click();
    } else if (s.kind === "gap" || s.kind === "finish") {
      const right = inPieces(s.say)[1],
        hidden = clean(s.because?.[0]).includes(noStop(noBrackets(s.say)));
      if (s.choices.filter(c => c === right).length !== 1) fail(`${what}: one choice has to be right`);
      if (hidden) fail(`${what}: the answer is on the screen`);
      held();
      if (!s.scored)
        for (const wrong of s.choices.filter(c => c !== right)) {
          find(".choices .choice", wrong).click();
          held();
          await checkStep(", wrong");
        }
      find(".choices .choice", right).click();
      if (app.querySelector(".said-line b").textContent !== noBrackets(s.say)) fail(`${what}: the whole sentence doesn't show`);
    } else if (s.kind === "sort") {
      for (const q of [...s.words].sort((a, b) => !!a.yes - !!b.yes)) {
        held();
        find(".challenge-card", q.word).click();
        if (!app.querySelector(".real-why").textContent.includes(q.why[0])) fail(`${what}: ${q.word} has no reason`);
        await checkStep(`, ${q.word}`);
      }
    } else if (s.kind === "root" || s.kind === "word") {
      if (s.kind === "word" && s.drawn && getComputedStyle(app.querySelector(".pic")).visibility !== "hidden") fail(`${what}: the picture gives the answer away`);
      if (s.kind === "root")
        for (const [wrong] of s.not) {
          held();
          find(".meanings .btn", wrong).click();
        }
      held();
      const usual = speak,
        said = [];
      speak = text => said.push(text);
      find(".meanings .btn", s.means[0]).click();
      await hurry(() => said.length);
      find(".meanings .btn", s.means[0]).click();
      speak = usual;
      if (said.join() !== [s.kind === "root" ? s.means[0] : s.word, s.means[0]].join()) fail(`${what}: the right answer plays ${said.join() || "nothing"}`);
    } else if (s.kind === "people" || s.kind === "mine") {
      held();
      for (const b of app.querySelectorAll(".mine-words button")) {
        b.click();
        await checkStep(` ${b.ariaLabel}`);
      }
    }
    if (next().disabled) fail(`${what} can't be finished`);
    await checkStep(", done");
  }
  next().click();
  if (starsFor(id) !== 3) fail(`getting everything right gives ${starsFor(id)} stars`);
  await checkPage(`${name}, the end`);
  next().click();
  const onTab = () => app.querySelector('.learn-tabs [aria-selected="true"]')?.textContent === "Challenge";
  if (!(await hurry(onTab))) {
    fail("Finish doesn't go back to the Challenge tab");
    learnPage("challenge");
  }
  checked.push(id);
}
return { pages, problems, checked, others, all: Object.keys({ ...LESSONS, ...STEP_LESSONS }) };
