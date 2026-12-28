/* ---------- the words and sentences that the lessons in Learn use ---------- */
// The lessons are in src/learn/lessons.js, sentences.js and challenge.js, which this only reads. Most of their words come from the sets, with the set's picture and
// recording. The others, and single sounds such as 가, are kept in sets/lessons.json.
let lessonWords = [], // the words no set has: {word, asset}
  lessonSounds = [],
  lessonSentences = [], // the sentences no set has
  publishedLessons = { words: [], sounds: "", sentences: [] },
  learnAt = null; // what the Learn lessons tab shows: "" for every lesson, "all" for every word, or a lesson's id. null is the sets.
const allLessons = { ...LESSONS, ...STEP_LESSONS };
const lessonFilter = { chip: "all", lesson: "" };

// The word a lesson shows. Students get the first set that has it with a picture, as in learn.js.
function lessonWord(word) {
  const having = sets.filter(s => s.pairs.some(p => clean(p.word) === word)),
    from = having.find(s => s.pairs.filter(ready).length > 1 && s.pairs.some(p => clean(p.word) === word && hasPic(p))),
    own = lessonWords.find(p => clean(p.word) === word);
  return {
    word,
    from,
    having: from ? [from, ...having.filter(s => s !== from)] : having,
    pair: from ? from.pairs.find(p => clean(p.word) === word && hasPic(p)) : own,
    sound: !having.length && !own && lessonSounds.includes(word),
  };
}
const lessonUses = lesson => (lesson.steps ? wordsShownIn(lesson) : soundLessonUses(lesson));
const soundLessonUses = ({ hear, watch, compare, sort, try: tries, ask }) => [
  ...new Set([
    ...(hear.words || hear.letters.map(([, sound]) => sound)),
    ...(compare?.pairs.flat() || []),
    ...[...[watch].flat(), ...(sort?.words || []), ...tries.words, ...ask].flatMap(q => q.pair || q.word || q.build),
  ]),
];
const lessonGroups = () => [...new Set(Object.values(allLessons).map(l => l.group))];
const lessonsIn = group => Object.keys(allLessons).filter(id => lessonAt(id).group === group);
const lessonsWith = word => Object.keys(allLessons).filter(id => lessonUses(lessonAt(id)).includes(word));
const allLessonWords = () => [...new Set(Object.values(allLessons).flatMap(lessonUses))].map(lessonWord);
// The sentences a lesson plays, each with the words in sets that have it. One that has no recording is only shown, so it's left out.
const played = new Map(Object.entries(STEP_LESSONS).map(([id, lesson]) => [id, playedIn(lesson)]));
const sentencesOf = id =>
  (played.get(id) || []).flatMap(({ text, means }) => {
    const having = sets.filter(s => s.pairs.some(p => clean(p.sentence) === text || clean(p.word) === text)),
      own = lessonSentences.includes(text) || lessonWords.some(p => clean(p.word) === text);
    return having.length || own ? [{ text, means, having }] : [];
  });
const allSentences = () => [...new Map([...played.keys()].flatMap(sentencesOf).map(s => [s.text, s])).values()];
const lessonsSaying = text => [...played.keys()].filter(id => played.get(id).some(s => s.text === text));
// The consonants a lesson teaches, with what students hear when they tap each one: ㄱ says 그. Silent ㅇ is left out, as 으 is a vowel's sound.
const consonantsIn = lesson =>
  (lesson.hear?.letters || []).filter(([letter]) => /^[ㄱ-ㅎ]$/.test(letter) && letter !== "ㅇ").map(([letter, text]) => ({ letter, text }));
const lessonCount = (n, one) => (n ? [n === 1 ? "1 " + one : `${n} ${one}s`] : []);
function lessonSize(id) {
  const words = lessonUses(lessonAt(id)).map(lessonWord),
    sounds = words.filter(w => w.sound).length;
  return [
    ...lessonCount(sentencesOf(id).length, "sentence"),
    ...lessonCount(words.length - sounds, "word"),
    ...lessonCount(sounds, "sound"),
  ].join(", ");
}

/* ---------- what changed since publishing ---------- */
function compareLessons() {
  const was = new Map(publishedLessons.words.map(p => [clean(p.word), p])),
    before = new Set(publishedLessons.sentences || []),
    known = new Set([...was.keys(), ...before, ...publishedLessons.sounds.split(/\s+/)]),
    heard = text => (known.has(text) && newSounds.has(text) ? ["recording"] : []);
  return new Map(
    [
      ...lessonSentences.map(word => {
        const what = heard(word);
        return { word, what, state: !before.has(word) ? "new" : what.length ? "edited" : "published" };
      }),
      ...lessonWords.map(p => {
        const word = clean(p.word),
          old = was.get(word),
          what = old ? [...((p.asset || "") !== (old.asset || "") ? ["picture"] : []), ...heard(word)] : [];
        return { word, what, state: !old ? "new" : what.length ? "edited" : "published" };
      }),
      ...lessonSounds.map(word => ({ word, what: heard(word), state: heard(word).length ? "edited" : "published" })),
    ].map(w => [w.word, w]),
  );
}
function showLessonChanges() {
  for (const li of document.querySelectorAll("[data-lesson-word]")) {
    const { word, from, pair } = lessonWord(li.dataset.lessonWord),
      w = from ? changes.byId.get(from.id)?.words.get(pair.id) : changes.lessons.get(word);
    $(".state", li).replaceChildren(
      ...(w && w.state !== "published" ? [pill(w.state)] : []),
      w?.state === "edited" ? "Changed: " + w.what.join(", ") : "",
    );
  }
  const known = new Set(textsOf(published));
  for (const li of document.querySelectorAll("[data-lesson-sentence]")) {
    const text = li.dataset.lessonSentence,
      state = changes.lessons.get(text)?.state || (known.has(text) ? (newSounds.has(text) ? "edited" : "published") : "new");
    $(".state", li).replaceChildren(
      ...(state !== "published" ? [pill(state)] : []),
      state === "edited" ? "Changed: recording" : "",
    );
  }
}

/* ---------- opening it ---------- */
function openLearn(at = "") {
  dropUntouched();
  current = "";
  lastKey = "";
  learnAt = at;
  lessonFilter.chip = "all";
  lessonFilter.lesson = "";
  $("#learn-find").value = "";
  draw();
  scrollTo(0, 0);
}
function drawLearn() {
  const lesson = lessonAt(learnAt);
  $("#learn").hidden = learnAt === null || !!lesson;
  $("#lesson-cols").hidden = !lesson;
  if (!lesson) $("#lesson").replaceChildren();
  if (learnAt === null) return;
  lesson ? drawLesson(learnAt) : drawLessonHome();
  showLessonChanges();
}

/* ---------- every lesson, or every word ---------- */
function drawLessonHome() {
  const all = learnAt === "all",
    words = allLessonWords().filter(w => !w.sound),
    only = words.filter(w => !w.having.length).length;
  $("#learn h2").textContent = all ? "All lesson words and sentences" : "Learn lessons";
  $("#learn-total").textContent = all
    ? "Everything the lessons use, in one list. Press the speaker to hear it."
    : `${Object.keys(allLessons).length} lessons, ${words.length} words and ${allSentences().length} sentences. ${only} of the words are only in lessons.`;
  $("#learn-find").placeholder = all ? "Find a word or sentence" : "Find a lesson, word or sentence";
  $("#all-words").textContent = all ? "‹ All lessons" : "All words and sentences";
  $("#record-consonants").hidden = all;
  drawLessonList();
}
function drawLessonList() {
  const find = clean($("#learn-find").value).toLowerCase(),
    body = learnAt === "all" ? wordList(find) : lessonCards(find);
  $("#learn-body").replaceChildren(...(body.length ? body : [el("p", { class: "hint" }, "Nothing matches.")]));
}
const lessonLetter = ({ letter, colour }) => {
  const tile = el("span", { class: "letter", lang: "ko", "aria-hidden": "true" }, letter);
  tile.style.background = colour;
  return tile;
};
const foundIn = (id, find) => [...lessonUses(lessonAt(id)), ...sentencesOf(id).map(s => s.text)].filter(w => w.includes(find));
const groupName = group =>
  Object.values(CHALLENGE_LESSONS).some(l => l.group === group) ? "Challenge: " + group : sentenceGroup(group);
const sentenceGroup = group => (Object.values(SENTENCE_LESSONS).some(l => l.group === group) ? "Sentences: " + group : group);
const lessonFits = (id, find) => !find || lessonAt(id).name.toLowerCase().includes(find) || foundIn(id, find).length > 0;
function lessonCards(find) {
  return lessonGroups().flatMap(group => {
    const ids = lessonsIn(group).filter(id => lessonFits(id, find));
    if (!ids.length) return [];
    return [
      el("h3", {}, groupName(group), " ", el("small", {}, ids.length === 1 ? "1 lesson" : ids.length + " lessons")),
      cards(
        ids.map(id => {
          const found = find ? foundIn(id, find) : [];
          return el(
            "button",
            { class: "card", onclick: () => openLearn(id) },
            lessonLetter(lessonAt(id)),
            el(
              "span",
              { class: "about" },
              el("b", {}, lessonAt(id).name),
              lessonAt(id).about ? el("small", { lang: "ko" }, lessonAt(id).about) : null,
              el("small", {}, found.length ? found.slice(0, 4).join(", ") : lessonSize(id)),
            ),
          );
        }),
      ),
    ];
  });
}
function wordList(find) {
  const everything = allLessonWords(),
    words = everything.filter(w => !w.sound),
    inGroup = group => words.filter(w => lessonsWith(w.word).some(id => lessonAt(id).group === group)),
    kinds = [
      ["all", "All words", words],
      ["only", "Only in lessons", words.filter(w => !w.having.length)],
      ["said", "Said differently", words.filter(w => pronounce(w.word) !== w.word)],
      ...lessonGroups().filter(group => groupName(group) === group).map(group => [group, group, inGroup(group)]),
      ["sounds", "Single sounds", everything.filter(w => w.sound)],
      ["sentences", "Whole sentences", allSentences()],
    ];
  const choose = (chip, lesson = "") => {
    Object.assign(lessonFilter, { chip, lesson });
    drawLessonList();
    showLessonChanges();
    (lesson || !chip ? $("#learn-body select") : $("#learn-body [aria-pressed=true]"))?.focus();
  };
  const picker = el(
    "select",
    { class: "chip", "aria-label": "Pick a lesson", onchange: e => (e.target.value ? choose("", e.target.value) : choose("all")) },
    el("option", { value: "" }, "Pick a lesson"),
    ...lessonGroups().map(group =>
      el(
        "optgroup",
        { label: groupName(group) },
        ...lessonsIn(group).map(id => el("option", { value: id, selected: id === lessonFilter.lesson }, lessonAt(id).name)),
      ),
    ),
  );
  const list = lessonFilter.lesson
      ? lessonUses(lessonAt(lessonFilter.lesson)).map(lessonWord)
      : kinds.find(([id]) => id === lessonFilter.chip)[2],
    shown = list.filter(w => !w.text && w.word.includes(find)),
    said = (lessonFilter.lesson ? sentencesOf(lessonFilter.lesson) : lessonFilter.chip === "sentences" ? list : lessonFilter.chip === "all" && find ? allSentences() : [])
      .filter(s => s.text.includes(find));
  return [
    el(
      "div",
      { class: "chips" },
      ...kinds.map(([id, name, { length }]) =>
        el(
          "button",
          { class: "chip", "aria-pressed": String(id === lessonFilter.chip), onclick: () => choose(id) },
          `${name} ${length}`,
        ),
      ),
      picker,
    ),
    ...(said.length ? [sentenceRows(said, true)] : []),
    ...(shown.length ? [lessonRows(shown, true)] : []),
    ...(shown.length || said.length ? [] : [el("p", { class: "hint" }, "Nothing matches.")]),
  ];
}

/* ---------- one lesson ---------- */
function drawLessonNav() {
  const find = clean($("#lesson-find").value).toLowerCase(),
    groups = lessonGroups().flatMap(group => {
      const ids = lessonsIn(group).filter(id => lessonFits(id, find));
      return ids.length
        ? [
            el("h4", { class: "group" }, groupName(group)),
            el(
              "ul",
              {},
              ...ids.map(id =>
                el(
                  "li",
                  {},
                  el(
                    "button",
                    { "aria-current": String(id === learnAt), onclick: () => openLearn(id) },
                    el("span", {}, lessonAt(id).name),
                    el("small", { title: lessonSize(id) }, String(lessonUses(lessonAt(id)).length + sentencesOf(id).length)),
                  ),
                ),
              ),
            ),
          ]
        : [];
    });
  $("#lesson-list").replaceChildren(...(groups.length ? groups : [el("p", { class: "hint" }, "Nothing matches.")]));
}
function drawLesson(id) {
  const lesson = lessonAt(id),
    words = lessonUses(lesson).map(lessonWord),
    sentences = sentencesOf(id),
    consonants = consonantsIn(lesson),
    part = (title, hint, list) =>
      list.length
        ? [el("h3", {}, title), el("p", { class: "hint" }, hint), list[0].text ? sentenceRows(list, false) : lessonRows(list, false)]
        : [];
  drawLessonNav();
  $('#lesson-list [aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  $("#lesson").replaceChildren(
    el(
      "div",
      { class: "lesson-top" },
      lessonLetter(lesson),
      el("div", {}, el("h2", {}, lesson.name), el("p", { class: "hint" }, groupName(lesson.group))),
      el("button", { class: "btn", onclick: () => openPreview("?learn=" + id) }, "Open the lesson"),
    ),
    ...part(
      "Sentences",
      "Press the speaker to hear one, or ⋯ to try new takes. If a set has the same sentence, its recording changes there too.",
      sentences,
    ),
    ...part(
      lesson.steps ? "Words only in lessons" : "Only in lessons",
      "No word set has these, so changing one only changes the lessons.",
      words.filter(w => !w.sound && !w.having.length),
    ),
    ...part(
      lesson.steps ? "Words from your word sets" : "From your word sets",
      "These share their picture and recording with a set, so changing one changes the games too.",
      words.filter(w => w.having.length),
    ),
    ...part("Single sounds", "Letters and syllables that students tap to hear.", words.filter(w => w.sound)),
    consonants.length
      ? el("button", { class: "btn", onclick: () => recordVoice(consonants) }, "Record the consonants in my voice")
      : "",
  );
}

/* ---------- a sentence ---------- */
// The sentence itself is changed in the set that has it, or in src/learn/sentences.js, so only its recording is changed here.
const sentenceRows = (list, showLessons) =>
  el("ul", { class: "lesson-rows sentence-rows" + (showLessons ? " with-lessons" : "") }, ...list.map(s => sentenceRow(s, showLessons)));
function sentenceRow({ text, means, having }, showLessons) {
  return el(
    "li",
    { "data-lesson-sentence": text },
    el("div", {}, el("b", { lang: "ko" }, text), means ? el("small", {}, means) : null),
    showLessons ? lessonTags(lessonsSaying(text)) : null,
    el(
      "span",
      { class: "from" },
      ...(having.length ? setLinks(having, showLessons) : showLessons ? [el("small", { class: "pill" }, "Only in lessons")] : []),
      el("span", { class: "state" }),
    ),
    playButton(() => text, `Play ${text}`),
    ...menu("More for " + text, () => [
      ["Try new takes", () => chooseTake(text)],
      ["Record my voice", () => recordVoice([{ text }])],
    ]),
  );
}
const lessonTags = ids =>
  el(
    "span",
    { class: "tags" },
    ...ids.map(id => {
      const tag = el("button", { title: "Open this lesson", onclick: () => openLearn(id) }, lessonAt(id).name);
      tag.style.background = lessonAt(id).colour;
      return tag;
    }),
  );
const setLinks = (having, showLessons) =>
  [
    showLessons ? "Also in " : "In ",
    el("button", { class: "link", onclick: () => openSet(having[0].id) }, clean(having[0].title) || "Untitled set"),
    having.length > 1
      ? el("span", { title: having.slice(1).map(s => clean(s.title)).join(", ") }, ` and ${having.length - 1} more`)
      : null,
  ].filter(Boolean);

/* ---------- a word ---------- */
async function setLessonPicture(word, file) {
  const { from, pair, having } = lessonWord(word);
  if (pair) {
    const before = pair.asset;
    await setPicture(pair, file);
    if (from && pair.asset !== before) toast(`Changed the picture in ${clean(from.title) || "its set"} too.`, "Undo", undo);
    return;
  }
  if (having.length) return toast(`Add this picture in ${clean(having[0].title) || "its set"} instead.`);
  const asset = await upload(file);
  if (!asset) return;
  remember();
  lessonWords.push({ word, asset });
  draw();
  touch();
}
const lessonRows = (words, showLessons) =>
  el("ul", { class: "lesson-rows" + (showLessons ? " with-lessons" : "") }, ...words.map(w => lessonRow(w, showLessons)));
function lessonRow({ word, having, pair, sound }, showLessons) {
  const said = pronounce(word),
    choose = () => pick(false, ([f]) => setLessonPicture(word, f));
  return el(
    "li",
    { "data-lesson-word": word },
    sound
      ? el("span")
      : el(
          "button",
          { class: "pic", "aria-label": `Choose a picture for ${word}`, title: "Choose, drag or paste a picture", onclick: choose },
          pair?.asset ? el("img", { src: "/pictures/" + pair.asset, alt: "", loading: "lazy" }) : "Add picture",
        ),
    el("b", { lang: "ko" }, word),
    el("span", { class: "said", lang: "ko" }, said === word ? "" : `[${said}]`),
    showLessons ? lessonTags(lessonsWith(word)) : null,
    el(
      "span",
      { class: "from" },
      ...(having.length ? setLinks(having, showLessons) : showLessons && !sound ? [el("small", { class: "pill" }, "Only in lessons")] : []),
      el("span", { class: "state" }),
    ),
    playButton(() => word, `Play ${word}`),
    ...menu("More for " + word, () => [
      ["Try new takes", () => chooseTake(word)],
      ["Record my voice", () => recordVoice([{ text: word }])],
      ...(sound ? [] : [["Change picture", choose]]),
    ]),
  );
}

$("#learn-find").oninput = () => {
  drawLessonList();
  showLessonChanges();
};
$("#lesson-find").oninput = drawLessonNav;
for (const box of [$("#learn-find"), $("#lesson-find")])
  box.onkeydown = e => {
    if (e.key !== "Escape") return;
    e.target.value = "";
    e.target.oninput();
  };
$("#all-words").onclick = () => openLearn(learnAt === "all" ? "" : "all");
$("#record-consonants").onclick = () => recordVoice(Object.values(LESSONS).flatMap(consonantsIn));
$("#all-lessons").onclick = () => openLearn();
for (const b of document.querySelectorAll("[data-tab]")) b.onclick = () => (b.dataset.tab === "learn" ? openLearn() : goHome());
