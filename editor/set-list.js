/* ---------- the list of sets ---------- */
// The list of sets. Levels fold away, and the level of the set being edited opens by itself. A search looks through every
// level, at set names and words.
const unfolded = new Set();
let lastShown = "";
function drawNav() {
  compare();
  const nav = $("#sets"),
    find = clean($("#find").value).toLowerCase(),
    focused = nav.contains(document.activeElement) ? document.activeElement.dataset.key : "",
    shown = set() ? current + set().level : "",
    moved = shown !== lastShown;
  if (moved && shown) unfolded.add(set().level);
  lastShown = shown;
  const groups = LEVELS.flatMap(level => {
    const all = sets.filter(s => s.level === level),
      list = all.filter(s => !find || clean(s.title).toLowerCase().includes(find) || wordsFound(s, find).length);
    return list.length ? [levelGroup(level, list, find)] : [];
  });
  nav.replaceChildren(...groups);
  $("#none").hidden = !find || groups.length > 0;
  if (focused) nav.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  if (moved) nav.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  showChanges();
}
const wordsFound = (s, find) =>
  [...s.pairs, ...extras(s)].map(p => clean(p.word)).filter(w => w.toLowerCase().includes(find));
function levelGroup(level, list, find) {
  const open = !!find || unfolded.has(level),
    needsWork = list.some(s => todo(s) || s.pairs.filter(ready).length < 2),
    edits = list.filter(s => changes.byId.get(s.id).state !== "published").length;
  return el(
    "li",
    {},
    el(
      "button",
      {
        class: "level",
        "data-key": "level-" + level,
        "aria-expanded": String(open),
        disabled: !!find,
        onclick: () => {
          unfolded.has(level) ? unfolded.delete(level) : unfolded.add(level);
          drawNav();
        },
      },
      el("span", {}, levelName(level)),
      needsWork && !open ? el("small", { class: "todo" }, "Unfinished") : null,
      edits && !open ? el("small", { class: "pill edited" }, `${edits} changed`) : null,
      el("small", { title: list.length === 1 ? "1 set" : list.length + " sets" }, String(list.length)),
    ),
    open ? el("ul", {}, ...list.map(s => navItem(s, find))) : null,
  );
}
function navItem(s, find) {
  const n = s.pairs.filter(ready).length,
    t = todo(s),
    found = find ? wordsFound(s, find) : [],
    state = changes.byId.get(s.id).state,
    problem = n < 2 ? "Needs at least 2 finished words" : t ? `${t} unfinished` : "";
  return el(
    "li",
    {},
    el(
      "button",
      {
        "data-key": s.id,
        "aria-current": String(s.id === current),
        onclick: () => {
          current = s.id;
          lastKey = "";
          draw();
          scrollTo(0, 0);
        },
      },
      el("span", {}, s.title || "Untitled set"),
      state === "published" ? null : pill(state),
      el("small", { title: n === 1 ? "1 word" : n + " words" }, String(n)),
      problem ? el("small", { class: "todo line" }, problem) : null,
      found.length ? el("small", { class: "line" }, found.slice(0, 4).join(", ")) : null,
    ),
  );
}
