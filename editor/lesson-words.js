/* ---------- the words that the lessons in Learn use ---------- */
// The lessons are in src/learn/lessons.js, which this only reads. Most of their words come from the sets, with the set's picture and
// recording. The others, and single sounds such as 가, are kept in sets/lessons.json.
let lessonWords = [], // the words no set has: {word, asset}
  lessonSounds = [],
  publishedLessons = { words: [], sounds: "" },
  learnAt = null; // what the Learn lessons tab shows: "" for every lesson, "all" for every word, or a lesson's id. null is the sets.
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
const lessonUses = ({ hear, watch, compare, sort, try: tries, ask }) => [
  ...new Set([
    ...(hear.words || hear.letters.map(([, sound]) => sound)),
    ...(compare?.pairs.flat() || []),
    ...[...[watch].flat(), ...(sort?.words || []), ...tries.words, ...ask].flatMap(q => q.pair || q.word || q.build),
  ]),
];
const lessonGroups = () => [...new Set(Object.values(LESSONS).map(l => l.group))];
const lessonsIn = group => Object.keys(LESSONS).filter(id => LESSONS[id].group === group);
const lessonsWith = word => Object.keys(LESSONS).filter(id => lessonUses(LESSONS[id]).includes(word));
const allLessonWords = () => [...new Set(Object.values(LESSONS).flatMap(lessonUses))].map(lessonWord);
const lessonCount = (n, one) => (n ? [n === 1 ? "1 " + one : `${n} ${one}s`] : []);
function lessonSize(id) {
  const words = lessonUses(LESSONS[id]).map(lessonWord),
    sounds = words.filter(w => w.sound).length;
  return [...lessonCount(words.length - sounds, "word"), ...lessonCount(sounds, "sound")].join(", ");
}

/* ---------- what changed since publishing ---------- */
function compareLessons() {
  const was = new Map(publishedLessons.words.map(p => [clean(p.word), p])),
    known = new Set([...was.keys(), ...publishedLessons.sounds.split(/\s+/)]),
    heard = text => (known.has(text) && newSounds.has(text) ? ["recording"] : []);
  return new Map(
    [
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
  const lesson = LESSONS[learnAt];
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
  $("#learn h2").textContent = all ? "All lesson words" : "Learn lessons";
  $("#learn-total").textContent = all
    ? "Every word the lessons use, in one list. Press the speaker to hear it."
    : `${Object.keys(LESSONS).length} lessons, ${words.length} words. ${only} are only in lessons.`;
  $("#learn-find").placeholder = all ? "Find a word" : "Find a lesson or word";
  $("#all-words").textContent = all ? "‹ All lessons" : "All words";
  drawLessonList();
}
function drawLessonList() {
  const find = clean($("#learn-find").value).toLowerCase(),
    body = learnAt === "all" ? wordList(find) : lessonCards(find);
  $("#learn-body").replaceChildren(...(body.length ? body : [el("p", { class: "hint" }, "No lessons or words match.")]));
}
const lessonLetter = ({ letter, colour }) => {
  const tile = el("span", { class: "letter", lang: "ko", "aria-hidden": "true" }, letter);
  tile.style.background = colour;
  return tile;
};
const foundIn = (id, find) => lessonUses(LESSONS[id]).filter(w => w.includes(find));
const lessonFits = (id, find) => !find || LESSONS[id].name.toLowerCase().includes(find) || foundIn(id, find).length > 0;
function lessonCards(find) {
  return lessonGroups().flatMap(group => {
    const ids = lessonsIn(group).filter(id => lessonFits(id, find));
    if (!ids.length) return [];
    return [
      el("h3", {}, group, " ", el("small", {}, ids.length === 1 ? "1 lesson" : ids.length + " lessons")),
      cards(
        ids.map(id => {
          const found = find ? foundIn(id, find) : [];
          return el(
            "button",
            { class: "card", onclick: () => openLearn(id) },
            lessonLetter(LESSONS[id]),
            el(
              "span",
              { class: "about" },
              el("b", {}, LESSONS[id].name),
              LESSONS[id].about ? el("small", { lang: "ko" }, LESSONS[id].about) : null,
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
    inGroup = group => words.filter(w => lessonsWith(w.word).some(id => LESSONS[id].group === group)),
    kinds = [
      ["all", "All", words],
      ["only", "Only in lessons", words.filter(w => !w.having.length)],
      ["said", "Said differently", words.filter(w => pronounce(w.word) !== w.word)],
      ...lessonGroups().map(group => [group, group, inGroup(group)]),
      ["sounds", "Single sounds", everything.filter(w => w.sound)],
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
        { label: group },
        ...lessonsIn(group).map(id => el("option", { value: id, selected: id === lessonFilter.lesson }, LESSONS[id].name)),
      ),
    ),
  );
  const list = lessonFilter.lesson
      ? lessonUses(LESSONS[lessonFilter.lesson]).map(lessonWord)
      : kinds.find(([id]) => id === lessonFilter.chip)[2],
    shown = list.filter(w => w.word.includes(find));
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
    shown.length ? lessonRows(shown, true) : el("p", { class: "hint" }, "No words match."),
  ];
}

/* ---------- one lesson ---------- */
function drawLessonNav() {
  const find = clean($("#lesson-find").value).toLowerCase(),
    groups = lessonGroups().flatMap(group => {
      const ids = lessonsIn(group).filter(id => lessonFits(id, find));
      return ids.length
        ? [
            el("h4", { class: "group" }, group),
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
                    el("span", {}, LESSONS[id].name),
                    el("small", { title: lessonSize(id) }, String(lessonUses(LESSONS[id]).length)),
                  ),
                ),
              ),
            ),
          ]
        : [];
    });
  $("#lesson-list").replaceChildren(...(groups.length ? groups : [el("p", { class: "hint" }, "No lessons or words match.")]));
}
function drawLesson(id) {
  const lesson = LESSONS[id],
    words = lessonUses(lesson).map(lessonWord),
    part = (title, hint, list) =>
      list.length ? [el("h3", {}, title), el("p", { class: "hint" }, hint), lessonRows(list, false)] : [];
  drawLessonNav();
  $('#lesson-list [aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  $("#lesson").replaceChildren(
    el(
      "div",
      { class: "lesson-top" },
      lessonLetter(lesson),
      el("div", {}, el("h2", {}, lesson.name), el("p", { class: "hint" }, lesson.group)),
      el("button", { class: "btn", onclick: () => openPreview("?learn=" + id) }, "Open the lesson"),
    ),
    ...part(
      "Only in lessons",
      "No word set has these, so changing one only changes the lessons.",
      words.filter(w => !w.sound && !w.having.length),
    ),
    ...part(
      "From your word sets",
      "These share their picture and recording with a set, so changing one changes the games too.",
      words.filter(w => w.having.length),
    ),
    ...part("Single sounds", "Letters and syllables that students tap to hear.", words.filter(w => w.sound)),
  );
}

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
    showLessons
      ? el(
          "span",
          { class: "tags" },
          ...lessonsWith(word).map(id => {
            const tag = el("button", { title: "Open this lesson's words", onclick: () => openLearn(id) }, LESSONS[id].name);
            tag.style.background = LESSONS[id].colour;
            return tag;
          }),
        )
      : null,
    el(
      "span",
      { class: "from" },
      ...(having.length
        ? [
            showLessons ? "Also in " : "In ",
            el("button", { class: "link", onclick: () => openSet(having[0].id) }, clean(having[0].title) || "Untitled set"),
            having.length > 1
              ? el("span", { title: having.slice(1).map(s => clean(s.title)).join(", ") }, ` and ${having.length - 1} more`)
              : null,
          ]
        : showLessons && !sound
          ? [el("small", { class: "pill" }, "Only in lessons")]
          : []
      ).filter(Boolean),
      el("span", { class: "state" }),
    ),
    playButton(() => word, `Play ${word}`),
    ...menu("More for " + word, () => [
      ["Try new takes", () => chooseTake(word)],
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
$("#all-lessons").onclick = () => openLearn();
for (const b of document.querySelectorAll("[data-tab]")) b.onclick = () => (b.dataset.tab === "learn" ? openLearn() : goHome());
