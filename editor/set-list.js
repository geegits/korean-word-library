/* ---------- the list of sets ---------- */
// The list of sets, beside every page. Levels fold away, and the level of the set being edited opens by itself. A search looks through every
// level, at set names, words and their English.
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
  const groups = levelIds().flatMap(level => {
    const all = sets.filter(s => s.level === level),
      list = all.filter(s => fits(s, find));
    return list.length ? [levelGroup(level, list, find)] : [];
  });
  nav.replaceChildren(...groups);
  $("#all-sets").setAttribute("aria-current", String(!set()));
  $("#none").hidden = !find || groups.length > 0;
  if (focused) nav.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  if (moved) nav.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  showChanges();
  if (learnAt !== null) showLessonChanges();
  else if (!set()) drawHome();
}
const fits = (s, find) => !find || clean(s.title).toLowerCase().includes(find) || wordsFound(s, find).length > 0;
// The words a search finds. One found by its English says so.
const wordsFound = (s, find) =>
  [...s.pairs, ...extras(s)].flatMap(p => {
    const word = clean(p.word),
      english = clean(p.english);
    return word.toLowerCase().includes(find) ? [word] : english.toLowerCase().includes(find) ? [`${word} (${english})`] : [];
  });
// A heading for a group, unless none of the sets have one.
const groupTitle = (tag, groups, name) =>
  groups.length > 1 || name ? el(tag, { class: "group" }, name || "Other sets") : null;
// What a folded level says about the sets inside it.
function hiddenNotes(list) {
  const edits = list.filter(s => changes.byId.get(s.id).state !== "published").length;
  return [
    list.some(s => summary(s).problem) ? el("small", { class: "todo" }, "Unfinished") : null,
    edits ? el("small", { class: "pill edited" }, `${edits} changed`) : null,
  ];
}
function levelGroup(level, list, find) {
  const open = !!find || unfolded.has(level),
    groups = inGroups(list);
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
      ...(open ? [] : hiddenNotes(list)),
      el("small", { title: list.length === 1 ? "1 set" : list.length + " sets" }, String(list.length)),
    ),
    ...(open
      ? groups.flatMap(({ name, sets }) => [
          groupTitle("h4", groups, name),
          el("ul", {}, ...sets.map(s => navItem(s, find))),
        ])
      : []),
  );
}
// Lets a set be dragged. While searching, only some of the sets are showing, so they stay put.
const dragging = s => ({ "data-set": s.id });
// What the list and the landing page say about a set.
function summary(s) {
  const n = s.pairs.filter(ready).length,
    all = s.pairs.filter(inUse).length,
    t = todo(s);
  return {
    all,
    count: (all === 1 ? "1 word" : all + " words") + (n < all ? `, ${n} finished` : ""),
    state: changes.byId.get(s.id).state,
    problem: n < 2 ? "Needs at least 2 finished words" : t ? `${t} unfinished` : "",
  };
}
function navItem(s, find) {
  const { state, problem, count, all } = summary(s),
    found = find ? wordsFound(s, find) : [];
  return el(
    "li",
    {},
    el(
      "button",
      {
        "data-key": s.id,
        ...(find ? {} : dragging(s)),
        "aria-current": String(s.id === current),
        onclick: () => openSet(s.id),
      },
      el("span", {}, s.title || "Untitled set"),
      state === "published" ? null : pill(state),
      el("small", { title: count }, String(all)),
      problem ? el("small", { class: "todo line" }, problem) : null,
      found.length ? el("small", { class: "line" }, found.slice(0, 4).join(", ")) : null,
    ),
  );
}
