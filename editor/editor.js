/* ---------- buttons, drag and paste ---------- */
$("#find").oninput = drawNav;
$("#find").onkeydown = e => {
  if (e.key === "Enter") $("#sets ul button")?.click();
  if (e.key === "Escape") {
    e.target.value = "";
    drawNav();
  }
};
// The list of sets scrolls by itself, below the header, however tall that is.
new ResizeObserver(() => document.documentElement.style.setProperty("--head", $("header").offsetHeight + "px")).observe(
  $("header"),
);
$("#new").onclick = () => newSet(set().level, groupOf(set()));
$("#undo").onclick = undo;
$("#preview").onclick = async () => {
  const w = open("", "word-preview");
  if (await save()) w.location = "/preview/";
  else w.close();
};
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === "z" && !e.target.matches("textarea")) {
    e.preventDefault();
    undo();
  }
});
const files = e => [...(e.dataTransfer || e.clipboardData).files].filter(f => f.type.startsWith("image/"));
addEventListener("dragover", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  if (set()) (e.target.closest?.(".rows>li") || $("#main")).classList.add("drop");
});
addEventListener("dragleave", e => {
  if (!e.relatedTarget) document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
});
function receive(e, f) {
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
  !!$("dialog") ||
  [...document.querySelectorAll("textarea")].some(box => clean(box.value)) ||
  (document.hasFocus() && !!document.activeElement?.matches("input, textarea, select"));
async function lookForChanges() {
  if (document.hidden || !code || busy()) return;
  try {
    const now = await api("version");
    if (busy() || (!now.restart && now.code === code && now.rev === rev && now.base === base)) return;
    if (now.restart) {
      await api("restart", "").catch(() => {});
      await untilBack();
    }
  } catch {
    return; // stopped, or an older server
  }
  if (busy()) return;
  sessionStorage.setItem(RETURN, JSON.stringify({ id: current, y: scrollY }));
  location.reload();
}
// Waits for the Mac app to start the server again.
async function untilBack() {
  for (let i = 0; i < 40; i++) {
    await new Promise(done => setTimeout(done, 250));
    if (await api("version").catch(() => null)) return;
  }
  throw new Error("The editor didn't start again.");
}
function returnTo() {
  const { id = "", y = 0 } = JSON.parse(sessionStorage.getItem(RETURN)) || {};
  sessionStorage.removeItem(RETURN);
  if (sets.some(s => s.id === id)) current = id;
  draw();
  scrollTo(0, y);
}
if (location.protocol !== "file:")
  api("state")
    .then(async s => {
      ({ sets, levels, maxLevels, title: siteTitle = "", maxTitle } = s);
      for (const q of sets) if (!levels.some(v => v.id === q.level)) q.level = "general";
      savedSets = setTexts(forSaving());
      took(s);
      returnTo();
      say(changed ? "Not published yet" : "Students have your latest words");
      ({ code } = await api("version"));
      addEventListener("focus", lookForChanges);
      document.addEventListener("visibilitychange", lookForChanges);
      setInterval(lookForChanges, 20000);
    })
    .catch(e => say(e.message, true));
