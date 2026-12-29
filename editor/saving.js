/* ---------- saving and undo ---------- */
async function api(path, body) {
  let res;
  try {
    res = await fetch("/api/" + path, body === undefined ? {} : { method: "POST", headers: { "X-Editor": "1" }, body });
  } catch {
    throw Object.assign(
      new Error("The editor has stopped. Double-click “Miss Lee's Word Studio” in your project folder to start it again."),
      { offline: true },
    );
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Something went wrong."), { code: res.status });
  return data;
}
const say = (text, bad) => {
  $("#status").textContent = text;
  $("#status").className = bad ? "bad" : "";
};
function took(s) {
  ({ rev, base } = s);
  changed = s.changed;
  newPictures = s.newPictures;
  if (s.published) ({ published, publishedLevels, publishedTitle = "", publishedLessons } = s);
  newSounds = new Set(s.newSounds);
  $("#publish").disabled = !changed;
  drawNav();
}
// The letter a clue asks for, if it's about first letters: "ㄱ", or "Words that start with ㄱ".
function letterOf(clue) {
  const found = clean(clue).match(/[ㄱ-ㅎ]/g) || [];
  return found.length === 1 && (clean(clue).length === 1 || /start|begin|시작/i.test(clue)) ? found[0] : "";
}
const firstLetter = word =>
  "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor((clean(word).charCodeAt(0) - 0xac00) / 588)];
// The ids of the words that belong to a question. With auto, a clue about a first letter ticks them, now and as words are added.
function ticked(pairs, q) {
  const letter = q.auto && letterOf(q.clue);
  return pairs
    .filter(p => started(p) && (letter ? firstLetter(p.word) === letter : q.words.includes(p.id)))
    .map(p => p.id);
}
const tidy = p => ({
  id: p.id,
  word: clean(p.word),
  ...(p.asset ? { asset: p.asset } : {}),
});
const asSaved = ({ questions, pairs, distractors, diagram, ...s }) => ({
  ...s,
  title: clean(s.title) || "Untitled set",
  pairs: pairs
    .filter(inUse)
    .map(p => ({
      ...tidy(p),
      ...(clean(p.english) ? { english: clean(p.english) } : {}),
      ...(p.pronunciation && clean(p.word) ? { pronunciation: p.pronunciation } : {}),
      ...(clean(p.sentence) ? { sentence: clean(p.sentence) } : {}),
    })),
  ...(questions?.some(q => clean(q.clue) || q.words.length)
    ? {
        questions: questions.map(q => ({
          id: q.id,
          clue: clean(q.clue),
          auto: q.auto,
          words: ticked(pairs, q),
        })),
      }
    : {}),
  ...(distractors?.some(started) ? { distractors: distractors.filter(started).map(tidy) } : {}),
  ...(diagram?.asset
    ? { diagram: { asset: diagram.asset, points: diagram.points.map(q => ({ ...q, word: clean(q.word) })) } }
    : {}),
});
// A new set isn't saved until something in it is edited, and goes away if it's left before then.
let newest = { id: "", text: "" };
const untouched = s => s.id === newest.id && !hasDraft(s) && JSON.stringify(asSaved(s)) === newest.text;
const forSaving = () => sets.filter(s => !untouched(s)).map(asSaved);
function dropUntouched(next) {
  const s = sets.find(untouched);
  if (!s || s.id === next) return;
  sets = sets.filter(q => q !== s);
  // Undo shouldn't bring it back.
  past = past.filter(step => step !== newest.before && !step.includes(s.id));
  $("#undo").disabled = !past.length;
}
// Each set as it was last saved, to tell which ones have really been edited.
let savedSets = new Map();
const setTexts = list => new Map(list.map(s => [s.id, JSON.stringify(s)]));
const toSend = list => JSON.stringify({ rev, sets: list, levels, title: siteTitle || undefined, lessons: lessonWords });
function save() {
  clearTimeout(timer);
  return (saving = saving.then(async () => {
    if (!dirty || stuck) return !dirty;
    dirty = false;
    try {
      const list = forSaving(),
        state = await api("sets", toSend(list)),
        texts = setTexts(list);
      noteEdited([...texts.keys()].filter(id => texts.get(id) !== savedSets.get(id)));
      savedSets = texts;
      took(state);
      if (!dirty) say(changed ? "Saved. Not published yet" : "Saved");
      return true;
    } catch (e) {
      dirty = true;
      if (e.code === 409) {
        stuck = true;
        say("Not saved", true);
        if (
          await ask(
            "Your word sets were changed somewhere else, such as by Claude or in another tab. Load the latest version? Your last unsaved edit will be lost.",
            "Load latest",
            "Not yet",
          )
        ) {
          dirty = false;
          location.reload();
        }
        stuck = false;
      } else {
        say(e.message, true);
        timer = setTimeout(save, 3000);
      }
      return false;
    }
  }));
}
function touch() {
  dirty = true;
  say("Saving…");
  clearTimeout(timer);
  timer = setTimeout(save, 500);
  drawNav();
  showReady();
  questions.show?.();
}
addEventListener("pagehide", () => {
  if (dirty && !stuck)
    fetch("/api/sets", {
      method: "POST",
      keepalive: true,
      headers: { "X-Editor": "1" },
      body: toSend(forSaving()),
    });
});

/* ---------- undo ---------- */
// Call before each change. Typing in one box counts as a single step. typed is a list of words that was
// just added, which undo puts back in its box.
function remember(key = "", typed) {
  if (key && key === lastKey) return;
  lastKey = key;
  past.push(JSON.stringify({ sets, lessonWords, levels, siteTitle, current, learnAt, typed }));
  if (past.length > 100) past.shift();
  $("#undo").disabled = false;
}
function undo() {
  if (!past.length) return;
  const { sound } = JSON.parse(past.at(-1));
  if (sound) return undoRecording(sound);
  let typed;
  ({ sets, lessonWords, levels, siteTitle, current, learnAt, typed } = JSON.parse(past.pop()));
  if (typed && !draftOf(typed.id, typed.key)) setDraft(typed.id, typed.key, typed.text);
  lastKey = "";
  $("#undo").disabled = !past.length;
  $(".toast")?.remove();
  draw();
  touch();
}
// Recordings are saved on their own, so nothing else is put back with one. id is the recording before, and now the one that
// replaced it. It goes after the step that was last when it was chosen, as saving it takes a moment.
let undoing = false,
  recordings = 0;
function rememberRecording(sound, last) {
  past.splice(last ? past.lastIndexOf(last) + 1 : 0, 0, JSON.stringify({ sound, n: ++recordings }));
  if (past.length > 100) past.shift();
  $("#undo").disabled = false;
}
async function undoRecording({ text, id, now }) {
  if (undoing) return;
  undoing = true;
  const step = past.at(-1),
    drop = () => {
      past = past.filter(s => s !== step);
      lastKey = "";
      $("#undo").disabled = !past.length;
    };
  try {
    await sendTake(text, id, now);
    drop();
    toast(`${text} has its last recording back.`);
  } catch (e) {
    const gone = e.code === 410;
    if (gone) drop(); // so that it isn't in the way of the steps before it
    toast(gone ? `The last recording of ${text} can't be brought back any more.` : e.message);
  }
  undoing = false;
}
