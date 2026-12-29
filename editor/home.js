/* ---------- the landing page ---------- */
// Shown whenever no set or lesson is open: the sets with edits that students don't have yet, then every set by level. The order
// they were edited in and the folded levels are remembered on this computer, as a convenience.
const EDITED = "editor-edited",
  FOLDED = "editor-folded";
function recall(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return []; // nothing kept yet, or this browser doesn't allow it
  }
}
function keep(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {} // not allowed here
}
const noteEdited = ids => ids.length && keep(EDITED, [...new Set([...ids, ...recall(EDITED)])].slice(0, 8));
const folded = new Set(recall(FOLDED));
function fold(levels, away) {
  for (const level of levels) away ? folded.add(level) : folded.delete(level);
  keep(FOLDED, [...folded]);
  drawHome();
}
/* ---------- moving between pages ---------- */
// Going back to a page returns to the same place on it, and each tab goes back to the page that was open in it.
const places = new Map(), // how far down each page was
  lastOpen = { set: "", lesson: "" };
const pageNow = () => (learnAt === null ? "set " + current : "lesson " + learnAt);
// id is a set or "" for all of them, and lesson is null, or what learnAt can be.
function openPage(id, lesson, back) {
  places.set(pageNow(), scrollY);
  dropUntouched(id);
  current = sets.some(s => s.id === id) ? id : "";
  learnAt = lesson;
  lastKey = "";
  showSide(false);
  draw();
  scrollTo(0, (back && places.get(pageNow())) || 0);
}
const openSet = id => openPage(id, null);
// Pressing it again goes to the top.
const goHome = () => openPage("", null, pageNow() !== "set ");
function openTab(tab) {
  const lessons = tab === "learn";
  if (lessons === (learnAt !== null)) return lessons ? openLearn() : goHome();
  lessons ? openPage("", lastOpen.lesson, true) : openPage(lastOpen.set, null, true);
}
// In a narrow window, the list on the left is behind a button.
function showSide(open) {
  $(".cols").classList.toggle("side-open", open);
  $("#show-side").setAttribute("aria-expanded", String(open));
}
const sideOpen = () => $(".cols").classList.contains("side-open");
$("#show-side").onclick = () => {
  showSide(!sideOpen());
  if (sideOpen()) $(".side:not([hidden]) input").focus();
};
addEventListener("pointerdown", e => e.target.closest?.("nav, #show-side") || showSide(false));
addEventListener("keydown", e => {
  if (e.key !== "Escape" || !sideOpen()) return;
  showSide(false);
  $("#show-side").focus();
});

function newSet(level, group) {
  $("#find").value = "";
  dropUntouched();
  remember();
  const s = {
    id: "set-" + uid(),
    title: "New set",
    level,
    ...(group ? { group } : {}),
    perRound: 8,
    speed: "slow",
    pairs: [],
  };
  place(s);
  newest = { id: s.id, text: JSON.stringify(asSaved(s)), before: past.at(-1) };
  openSet(s.id);
  $(".name").select();
}
/* ---------- the website's title ---------- */
async function renameSite() {
  const problem = text => (text ? "" : "Type a title for the website."),
    title = await askText("Change the website's title", siteTitle, "Change", problem, maxTitle);
  if (!title || title === siteTitle) return;
  remember();
  siteTitle = title;
  touch();
}
/* ---------- levels ---------- */
const levelProblem = id => name =>
  !name
    ? "Type a name for the level."
    : levels.some(v => v.id !== id && v.name.toLowerCase() === name.toLowerCase())
      ? `There's already a level called ${name}.`
      : "";
async function addLevel() {
  // Suggests the number after the highest one in use.
  const n = 1 + Math.max(0, ...levels.map(v => Number(v.name.match(/^Level (\d+)$/)?.[1] || 0)));
  const name = await askText("Add a level", "Level " + n, "Add level", levelProblem());
  if (!name) return;
  remember();
  const level = { id: uid(), name },
    at = levels.findIndex(v => v.id === "general");
  // Students see General last.
  levels.splice(at === levels.length - 1 ? at : levels.length, 0, level);
  touch();
  const added = $(`[data-key="fold-${level.id}"]`);
  added.scrollIntoView({ block: "center" });
  added.focus({ preventScroll: true });
}
async function renameLevel(id) {
  const level = levels.find(v => v.id === id),
    name = await askText("Rename " + level.name, level.name, "Rename", levelProblem(id));
  if (!name || name === level.name) return;
  remember();
  level.name = name;
  touch();
}
function deleteLevel(id) {
  const { name } = levels.find(v => v.id === id);
  remember();
  levels = levels.filter(v => v.id !== id);
  touch();
  toast(`Deleted ${name}.`, "Undo", undo);
}
function drawHome() {
  const home = $("#home"),
    find = clean($("#find").value).toLowerCase(),
    focused = home.contains(document.activeElement) ? document.activeElement.dataset.key : "",
    recent = find
      ? []
      : recall(EDITED)
          .flatMap(id => sets.find(s => s.id === id) || [])
          .filter(s => changes.byId.get(s.id).state !== "published")
          .slice(0, 4),
    words = sets.reduce((n, s) => n + s.pairs.filter(ready).length, 0),
    groups = levelIds().flatMap(level => {
      const list = sets.filter(s => s.level === level && fits(s, find));
      if (find && !list.length) return [];
      return [levelCards(level, list, find)];
    });
  $("#total").textContent =
    `${sets.length === 1 ? "1 set" : sets.length + " sets"}, ${words === 1 ? "1 word" : words + " words"}. Drag a set to move it.`;
  $("#home-sets").replaceChildren(
    ...(recent.length
      ? [el("section", {}, el("h3", {}, "Carry on editing"), cards(recent.map(s => setCard(s, "recent-", find))))]
      : []),
    ...groups,
    ...(groups.length ? [] : [el("p", { class: "hint" }, "No sets or words match.")]),
  );
  const allFolded = levelIds().every(level => folded.has(level));
  $("#fold-all").textContent = allFolded ? "Show all levels" : "Hide all levels";
  $("#fold-all").onclick = () => fold(levelIds(), !allFolded);
  $("#fold-all").disabled = !!find;
  $("#add-level").disabled = levels.length >= maxLevels;
  $("#add-level").title = levels.length >= maxLevels ? `There can be up to ${maxLevels} levels` : "";
  if (focused) home.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
}
const cards = list => el("div", { class: "cards" }, ...list);
// A level folds away, except while searching. A new set goes in the group it's added from.
function levelCards(level, list, find) {
  const groups = list.length ? inGroups(list) : [{ name: "", sets: [] }],
    add = name =>
      el(
        "button",
        {
          class: "card add-set",
          "data-key": `add-${level}-${name}`,
          "data-end": JSON.stringify([level, name]),
          onclick: () => newSet(level, name),
        },
        "+ New set",
      );
  const open = !!find || !folded.has(level);
  return el(
    "section",
    {},
    el(
      "h3",
      {},
      el(
        "button",
        {
          class: "level",
          "data-key": "fold-" + level,
          "aria-expanded": String(open),
          disabled: !!find,
          onclick: () => fold([level], open),
        },
        levelName(level),
        ...(open ? [] : hiddenNotes(list)),
        el("small", {}, list.length === 1 ? "1 set" : list.length + " sets"),
      ),
      find
        ? null
        : el(
            "button",
            {
              class: "quiet",
              "data-key": "rename-" + level,
              "aria-label": `Rename ${levelName(level)}`,
              onclick: () => renameLevel(level),
            },
            "Rename",
          ),
      find || list.length || level === "general"
        ? null
        : el(
            "button",
            { class: "quiet", "aria-label": `Delete ${levelName(level)}`, onclick: () => deleteLevel(level) },
            "Delete",
          ),
    ),
    ...(open
      ? groups.flatMap(({ name, sets }) => [
          groupTitle("h4", groups, name),
          cards([...sets.map(s => setCard(s, "", find)), ...(find ? [] : [add(name)])]),
        ])
      : []),
  );
}
function setCard(s, key, find) {
  const { state, problem, count } = summary(s),
    p = s.pairs.find(hasPic),
    found = find ? wordsFound(s, find) : [];
  return el(
    "button",
    { class: "card", "data-key": key + s.id, ...(key || find ? {} : dragging(s)), onclick: () => openSet(s.id) },
    el(
      "span",
      { class: "thumb", "aria-hidden": "true" },
      p?.asset
        ? el("img", { src: "/pictures/" + p.asset, alt: "", loading: "lazy", draggable: false })
        : null,
    ),
    el(
      "span",
      { class: "about" },
      el("b", {}, s.title || "Untitled set"),
      el("small", {}, [key ? levelName(s.level) : "", count].filter(Boolean).join(", ")),
      problem ? el("small", { class: "todo" }, problem) : null,
      found.length ? el("small", {}, found.slice(0, 4).join(", ")) : null,
    ),
    state === "published" ? null : pill(state),
  );
}
$("#add-level").onclick = addLevel;
$("#to-home").onclick = $("#all-sets").onclick = goHome;
