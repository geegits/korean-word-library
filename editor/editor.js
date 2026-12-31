/* ---------- buttons, drag and paste ---------- */
$("#find").oninput = drawNav;
$("#find").onkeydown = e => {
  if (pressedEnter(e) && clean(e.target.value)) $("#sets ul button")?.click();
  if (e.key === "Escape") {
    e.target.value = "";
    drawNav();
  }
};
// The list of sets scrolls by itself, below the header, however tall that is.
new ResizeObserver(() => document.documentElement.style.setProperty("--head", $("header").offsetHeight + "px")).observe(
  $("header"),
);
$("#new").onclick = () => (set() ? newSet(set().level, groupOf(set())) : newSet("general", ""));
for (const b of document.querySelectorAll("[data-tab]")) b.onclick = () => openTab(b.dataset.tab);
// Things that are rarely needed.
$("#add-level").after(
  ...menu("More for all word sets", () => {
    const own = ownPronunciations().length;
    return [
      ...(siteTitle ? [["Change the website's title", renameSite]] : []),
      ...(own ? [[`See changed pronunciations (${own})`, listPronunciations]] : []),
    ];
  }),
);
$("#undo").onclick = undo;
async function openPreview(place = "") {
  const w = open("", "word-preview");
  if (await save()) w.location = "/preview/" + place;
  else w.close();
}
$("#preview").onclick = () => openPreview();
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === "z" && !e.target.matches("textarea") && !$("dialog")) {
    e.preventDefault();
    undo();
  }
});
const files = e => [...(e.dataTransfer || e.clipboardData).files].filter(f => f.type.startsWith("image/"));
addEventListener("dragover", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  if (set()) (e.target.closest?.(".rows>li") || $("#main")).classList.add("drop");
  else e.target.closest?.("[data-lesson-word]")?.classList.add("drop");
});
addEventListener("dragleave", e => {
  if (!e.relatedTarget) document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
});
function receive(e, f) {
  const lessonRow = e.target.closest?.("[data-lesson-word]");
  if (lessonRow && f.length) {
    e.preventDefault();
    return setLessonPicture(lessonRow.dataset.lessonWord, f[0]);
  }
  if (!set() || !f.length) return;
  e.preventDefault();
  const p = [...set().pairs, ...extras(set())].find(p => p.id === e.target.closest?.(".rows>li")?.dataset.id);
  f.length === 1 && p ? setPicture(p, f[0]) : addPictures(f);
}
addEventListener("drop", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  receive(e, files(e));
});
addEventListener("paste", e => receive(e, files(e)));

/* ---------- starting, and picking up changes made elsewhere ---------- */
// Loads the editor again when its code or the word sets were changed somewhere else, such as by Claude. It waits until
// nothing is being typed, saved or chosen, then opens the same set again.
const RETURN = "editor-return";
let code = "";
const busy = () =>
  dirty ||
  stuck ||
  uploads > 0 ||
  !!press ||
  sets.some(untouched) ||
  !!$("dialog") ||
  [...document.querySelectorAll("textarea:not([id^=list-])")].some(box => clean(box.value)) ||
  (document.hasFocus() && !!document.activeElement?.matches("input, textarea, select"));
async function lookForChanges() {
  if (document.hidden || !code || busy()) return;
  const lastSave = saving;
  try {
    await lastSave;
    const now = await api("version");
    // If something was saved meanwhile, that answer is out of date.
    if (busy() || saving !== lastSave || (!now.restart && now.code === code && now.rev === rev && now.base === base))
      return;
    if (now.restart) {
      await api("restart", "");
      await untilBack();
    }
  } catch {
    return; // stopped, or an older server
  }
  if (busy()) return;
  sessionStorage.setItem(RETURN, JSON.stringify({ id: current, learn: learnAt, y: scrollY, open: lastOpen, places: [...places] }));
  location.reload();
}
// Waits for the server to start again with its new code.
async function untilBack() {
  for (let i = 0; i < 40; i++) {
    await new Promise(done => setTimeout(done, 250));
    const now = await api("version").catch(() => null);
    if (now && !now.restart) return;
  }
  throw new Error("The editor didn't start again.");
}
function returnTo() {
  const { id = "", learn = null, y = 0, open = {}, places: were = [] } = JSON.parse(sessionStorage.getItem(RETURN)) || {};
  sessionStorage.removeItem(RETURN);
  if (sets.some(s => s.id === id)) current = id;
  else if (!learn || learn === "all" || lessonAt(learn)) learnAt = learn;
  Object.assign(lastOpen, open);
  if (!lessonAt(lastOpen.lesson) && lastOpen.lesson !== "all") lastOpen.lesson = "";
  for (const [page, down] of were) places.set(page, down);
  $("#loading").hidden = true;
  $("header").inert = false;
  $(".cols").hidden = false;
  draw();
  scrollTo(0, y);
}
// Gets what another computer has published, before anything can be edited. Returns what to say if that isn't possible. When this page has
// loaded itself again, it's already been done.
async function getLatest() {
  if (sessionStorage.getItem(RETURN)) return "";
  const note = $("#loading p");
  try {
    const { checked, newer } = await api("look", "");
    if (!checked) return "Couldn't check for new words";
    if (!newer) return "";
    note.textContent = "Getting the latest words…";
    const { restart } = await api("latest", "");
    // If it can't start again now, lookForChanges tries later.
    if (restart) await api("restart", "").then(untilBack).catch(() => {});
  } catch (e) {
    return e.code === 404 ? "" : "Couldn't get the latest words"; // 404 is an older server
  }
  // This page's own code might be newer too.
  sessionStorage.setItem(RETURN, "{}");
  location.reload();
  return new Promise(() => {});
}
let openedWith = ""; // what went wrong with that, if anything
if (location.protocol !== "file:")
  getLatest()
    .then(text => {
      openedWith = text;
      return api("state");
    })
    .then(async s => {
      ({ sets, levels, maxLevels, title: siteTitle = "", maxTitle } = s);
      lessonWords = s.lessons.words;
      lessonSentences = s.lessons.sentences || [];
      lessonSounds = s.lessons.sounds.split(/\s+/).filter(Boolean);
      for (const q of sets) if (!levels.some(v => v.id === q.level)) q.level = "general";
      savedSets = setTexts(forSaving());
      took(s);
      returnTo();
      say(openedWith || (changed ? "Not published yet" : "Students have your latest words"));
      ({ code } = await api("version"));
      addEventListener("focus", lookForChanges);
      document.addEventListener("visibilitychange", lookForChanges);
      setInterval(lookForChanges, 20000);
    })
    .catch(e => {
      say(e.message, true);
      $("#loading p").textContent = e.message;
      $("#loading i").hidden = true;
    });
