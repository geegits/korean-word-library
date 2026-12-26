/* ---------- what publishing will change ---------- */
// The sets as they were last published, and the texts that have a different recording since then.
let published = [],
  newSounds = new Set();
const NAMES = { new: "New", edited: "Edited", published: "Published", unfinished: "Unfinished" };
const pill = state => el("small", { class: "pill " + state }, NAMES[state]);
const usable = (p, distracts) => (distracts ? !!clean(p.word) : ready(p));
const textsOf = list => list.flatMap(s => [...s.pairs, ...extras(s)].flatMap(p => [clean(p.word), clean(p.sentence)]));

// What is different about one word, in a few words each.
function wordChanges(now, was, known) {
  const p = now.p,
    q = was.p,
    text = clean(p.word);
  return [
    text !== clean(q.word) ? `was ${clean(q.word) || "blank"}` : "",
    (p.asset || "") !== (q.asset || "") ? "picture" : "",
    clean(p.english) !== clean(q.english) ? "English" : "",
    (p.pronunciation || "") !== (q.pronunciation || "") ? "pronunciation" : "",
    clean(p.sentence) !== clean(q.sentence) ? "sentence" : "",
    [text, clean(p.sentence)].some(t => newSounds.has(t) && known.has(t)) ? "recording" : "",
    now.distracts !== was.distracts ? (now.distracts ? "now a distraction word" : "now one of the set's words") : "",
  ].filter(Boolean);
}
// One set against its published version. words maps each word's id to its state and what changed.
function compareSet(s, old, known) {
  const listed = set => [
    ...set.pairs.map(p => ({ p, distracts: false })),
    ...extras(set).map(p => ({ p, distracts: true })),
  ];
  const now = listed(s).filter(w => started(w.p)),
    left = old ? listed(old) : [],
    words = new Map(),
    matches = new Map();
  const match = same => {
    for (const w of now) {
      const i = matches.has(w) ? -1 : left.findIndex(o => same(w.p, o.p));
      if (i >= 0) matches.set(w, left.splice(i, 1)[0]);
    }
  };
  match((p, o) => p.id === o.id);
  match((p, o) => clean(p.word) && clean(p.word) === clean(o.word)); // removed, then added again
  for (const w of now) {
    const was = matches.get(w),
      what = was ? wordChanges(w, was, known) : [];
    words.set(w.p.id, {
      word: clean(w.p.word) || "(no word)",
      what,
      state: !usable(w.p, w.distracts) ? "unfinished" : !was ? "new" : what.length ? "edited" : "published",
    });
  }
  const notes = old ? setNotes(s, old, matches) : [],
    finished = s.pairs.filter(ready).length > 1,
    touched = left.length || notes.length || now.some(w => !matches.has(w) || words.get(w.p.id).what.length);
  return {
    set: s,
    words,
    notes,
    finished,
    removed: left.map(o => clean(o.p.word) || "(no word)"),
    state: !old ? "new" : touched ? "edited" : "published",
  };
}
function setNotes(s, old, matches) {
  const differs = (key, normal) => String(s[key] || normal) !== String(old[key] || normal),
    kept = new Map([...matches].map(([w, o]) => [o.p.id, w.p.id])),
    order = [...matches].filter(([w]) => !w.distracts).map(([, o]) => old.pairs.indexOf(o.p));
  // Words that come or go show up by themselves, so a question only counts the ticks on words in both versions.
  const asked = (set, id) =>
    JSON.stringify(
      (set.questions || [])
        .filter(q => clean(q.clue) || q.words.length)
        .map(q => [clean(q.clue), !!q.auto, q.auto ? [] : q.words.map(id).filter(Boolean).sort()]),
    );
  const both = new Set(kept.values()),
    places = set =>
      JSON.stringify(set.diagram ? [set.diagram.asset, set.diagram.points.map(q => [q.x, q.y, clean(q.word)])] : null);
  return [
    (clean(s.title) || "Untitled set") !== clean(old.title) ? `Name was “${clean(old.title)}”` : "",
    differs("level", "general") ? `Moved from ${levelName(old.level || "general")}` : "",
    groupOf(s) !== groupOf(old) ? (groupOf(s) ? `Group is now “${groupOf(s)}”` : "No group now") : "",
    differs("perRound", 8) ? "Words per round" : "",
    differs("speed", "slow") ? "Game speed" : "",
    differs("question", "match") ? "Question type" : "",
    asked(s, id => both.has(id) && id) !== asked(old, id => kept.get(id)) ? "Questions" : "",
    places(s) !== places(old) ? "Labelled diagram" : "",
    order.some((n, i) => n >= 0 && i && n < order[i - 1]) ? "Order of the words" : "",
  ].filter(Boolean);
}
// Everything that differs from what students have now.
let changes;
function compare() {
  const known = new Set(textsOf(published)),
    list = sets.map(s =>
      compareSet(
        s,
        published.find(o => o.id === s.id),
        known,
      ),
    ),
    removed = published.filter(o => !sets.some(s => s.id === o.id));
  // Only counts sets that are in the same level and group in both versions.
  const home = s => (s.level || "general") + " " + groupOf(s),
    inOrder = (all, level, other) =>
      inGroups(all.filter(s => (s.level || "general") === level))
        .flatMap(g => g.sets)
        .filter(s => other.some(o => o.id === s.id && home(o) === home(s)))
        .map(s => s.id)
        .join();
  changes = {
    byId: new Map(list.map(c => [c.set.id, c])),
    list: list.filter(c => c.state !== "published" && !untouched(c.set)),
    removed,
    moved: levelIds().filter(level => inOrder(sets, level, published) !== inOrder(published, level, sets)),
  };
  const was = id => publishedLevels.find(v => v.id === id),
    named = list => list.map(v => v.name).join(", "),
    added = levels.filter(v => !was(v.id)),
    renamed = levels.filter(v => was(v.id) && was(v.id).name !== v.name),
    gone = publishedLevels.filter(v => !levels.some(l => l.id === v.id));
  changes.names = [
    siteTitle !== publishedTitle ? `Website title: ${publishedTitle} is now ${siteTitle}` : "",
    added.length ? "New level: " + named(added) : "",
    ...renamed.map(v => `Level renamed: ${was(v.id).name} is now ${v.name}`),
    gone.length ? "Deleted level: " + named(gone) : "",
  ].filter(Boolean);
  changes.lessons = compareLessons();
  changes.inLessons = [...changes.lessons.values()].filter(w => w.state !== "published");
  changes.count = changes.list.length + (changes.inLessons.length ? 1 : 0) + removed.length + changes.moved.length + changes.names.length;
}
// Marks each word on the page, and counts the changes beside the Publish button.
function showChanges() {
  const words = changes.byId.get(current)?.words;
  for (const li of document.querySelectorAll(".rows > li")) {
    const w = words?.get(li.dataset.id),
      spot = $(".state", li);
    // Most words are published, so only the others say so.
    spot.replaceChildren(
      ...(w && w.state !== "published" ? [pill(w.state)] : []),
      w?.state === "edited" ? "Changed: " + w.what.join(", ") : "",
    );
  }
  const b = $("#changes"),
    n = changes.count;
  b.hidden = !n;
  b.textContent = n === 1 ? "See 1 change" : `See ${n} changes`;
}
// Lists the changes by set. Resolves to true if Publish was pressed.
function reviewChanges(warnings) {
  return new Promise(done => {
    const go = id => {
      d.close();
      openSet(id);
    };
    const line = (label, items, state) =>
      items.length
        ? el(
            "li",
            {},
            state ? pill(state) : el("small", { class: "pill" }, label),
            el("span", { lang: "ko" }, items.join(", ")),
          )
        : null;
    const card = c => {
      const words = [...c.words.values()],
        named = state =>
          words.filter(w => w.state === state).map(w => w.word + (w.what.length ? ` (${w.what.join(", ")})` : ""));
      return el(
        "section",
        {},
        el(
          "h3",
          {},
          el("button", { onclick: () => go(c.set.id) }, clean(c.set.title) || "Untitled set"),
          el("small", {}, levelName(c.set.level)),
          pill(c.state),
        ),
        c.finished
          ? null
          : el("p", { class: "note" }, "Students won't see this set until it has at least 2 finished words."),
        el(
          "ul",
          {},
          line("", named("new"), "new"),
          line("", named("edited"), "edited"),
          line("Removed", c.removed),
          line("Set", c.notes),
          line("", named("unfinished"), "unfinished"),
        ),
      );
    };
    const fromLessons = state =>
      changes.inLessons.filter(w => w.state === state).map(w => w.word + (w.what.length ? ` (${w.what.join(", ")})` : ""));
    const lessons = changes.inLessons.length
      ? el(
          "section",
          {},
          el(
            "h3",
            {},
            el(
              "button",
              {
                onclick: () => {
                  d.close();
                  openLearn();
                },
              },
              "Learn lessons",
            ),
          ),
          el("ul", {}, line("", fromLessons("new"), "new"), line("", fromLessons("edited"), "edited")),
        )
      : null;
    const others = [
      ...changes.names,
      changes.removed.length ? "Deleted: " + changes.removed.map(s => clean(s.title)).join(", ") : "",
      changes.moved.length ? "New order of sets in " + changes.moved.map(levelName).join(", ") : "",
    ].filter(Boolean);
    const d = el(
      "dialog",
      { class: "review", "aria-label": "What will be published" },
      el("h2", {}, "What will be published"),
      el(
        "div",
        { class: "list" },
        ...changes.list.map(card),
        lessons,
        ...others.map(text => el("section", {}, el("p", {}, text))),
        changes.count
          ? null
          : el("p", {}, "Your words are the same as the students have. Only supporting files will be sent."),
      ),
      ...warnings.map(text => el("p", { class: "note" }, text)),
      el(
        "div",
        {},
        el("button", { class: "btn", onclick: () => d.close() }, "Keep editing"),
        el("button", { class: "btn main", disabled: !changed, onclick: () => d.close("yes") }, "Publish"),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(d.returnValue === "yes");
    });
    document.body.append(d);
    d.showModal();
  });
}
