/* ---------- the landing page ---------- */
// Shown whenever no set is open: the sets edited lately, then every set by level. Both lists are remembered on this
// computer, as a convenience.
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
function openSet(id) {
  current = id;
  lastKey = "";
  draw();
  scrollTo(0, 0);
}
function goHome() {
  current = "";
  lastKey = "";
  $("#home-find").value = "";
  draw();
  scrollTo(0, 0);
}
function newSet(level) {
  $("#find").value = "";
  remember();
  const s = { id: "set-" + uid(), title: "New set", level, perRound: 8, speed: "slow", pairs: [] };
  sets.push(s);
  openSet(s.id);
  touch();
  $(".name").select();
}
function drawHome() {
  const home = $("#home"),
    find = clean($("#home-find").value).toLowerCase(),
    focused = home.contains(document.activeElement) ? document.activeElement.dataset.key : "",
    recent = find
      ? []
      : recall(EDITED)
          .flatMap(id => sets.find(s => s.id === id) || [])
          .slice(0, 4),
    words = sets.reduce((n, s) => n + s.pairs.filter(ready).length, 0),
    groups = LEVELS.flatMap(level => {
      const list = sets.filter(s => s.level === level && fits(s, find));
      if (find && !list.length) return [];
      const add = el(
        "button",
        { class: "card add-set", "data-key": "add-" + level, onclick: () => newSet(level) },
        "+ New set",
      );
      return [levelCards(level, list, find, add)];
    });
  $("#total").textContent =
    `${sets.length === 1 ? "1 set" : sets.length + " sets"}, ${words === 1 ? "1 word" : words + " words"}`;
  $("#home-sets").replaceChildren(
    ...(recent.length
      ? [el("section", {}, el("h3", {}, "Carry on editing"), cards(recent.map(s => setCard(s, "recent-", find))))]
      : []),
    ...groups,
    ...(groups.length ? [] : [el("p", { class: "hint" }, "No sets or words match.")]),
  );
  const allFolded = LEVELS.every(level => folded.has(level));
  $("#fold-all").textContent = allFolded ? "Show all levels" : "Hide all levels";
  $("#fold-all").onclick = () => fold(LEVELS, !allFolded);
  $("#fold-all").disabled = !!find;
  if (focused) home.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
}
const cards = list => el("div", { class: "cards" }, ...list);
// A level folds away, except while searching.
function levelCards(level, list, find, add) {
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
    ),
    open ? cards([...list.map(s => setCard(s, "", find)), ...(find ? [] : [add])]) : null,
  );
}
function setCard(s, key, find) {
  const { state, problem, count } = summary(s),
    p = s.pairs.find(hasPic),
    found = find ? wordsFound(s, find) : [];
  return el(
    "button",
    { class: "card", "data-key": key + s.id, onclick: () => openSet(s.id) },
    el(
      "span",
      { class: "thumb", "aria-hidden": "true" },
      p?.asset ? el("img", { src: "/pictures/" + p.asset, alt: "", loading: "lazy" }) : p ? clean(p.emoji) : null,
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
$("#home-find").oninput = drawHome;
$("#home-find").onkeydown = e => {
  if (e.key === "Enter" && clean(e.target.value)) $("#home-sets .card")?.click();
  if (e.key === "Escape") {
    e.target.value = "";
    drawHome();
  }
};
$("#to-home").onclick = $("#all-sets").onclick = goHome;
