/* ---------- Group sort ---------- */
// A set with questions uses them as the groups. Otherwise they are this set and up to two others under the same heading in its
// level, but never one with questions, as its words could belong in other groups too. Nor are two sets used together if one
// names the other in "apart", because some words suit both, such as 게임 in Hobbies and Words from English. A word that's in
// more than one group is left out.
const apart = (a, b) => !!(a.apart?.includes(b.id) || b.apart?.includes(a.id));
function groupPairs(set, only) {
  const questions = questionsFor(set, "sort");
  if (questions.length) return questionGroups(questions, only);
  const others = setsAt(set.level).filter(
      s => s !== set && s.group === set.group && !s.questions && s.pairs.filter(ready).length > 1,
    ),
    at = sets.indexOf(set),
    chosen = [set];
  for (const s of [...others.filter(s => sets.indexOf(s) > at), ...others.filter(s => sets.indexOf(s) < at)])
    if (chosen.length < 3 && !chosen.some(c => apart(c, s))) chosen.push(s);
  return sortInto(
    chosen.map(s => ({ title: s.title || "Untitled set", words: unique(s.pairs.filter(ready)) })),
  );
}
// Up to three questions, chosen at random. If too few words fit only one of them, or there's only one question, its other
// group is everything that doesn't belong.
function questionGroups(questions, only) {
  if (!only)
    for (const n of [3, 2])
      for (let i = 0; i < 10 && questions.length >= n; i++) {
        const some = shuffle(questions).slice(0, n),
          pairs = sortInto(questions.filter(q => some.includes(q)).map(q => ({ title: q.clue, words: q.right })));
        if (new Set(pairs.map(p => p.group)).size === n) return pairs;
      }
  const q = questions.find(q => q.id === only) || shuffle(questions)[0];
  return sortInto([
    { title: q.clue, words: q.right },
    { title: q.clue.length > SHORT ? "Other words" : "Not " + q.clue, words: q.wrong },
  ]);
}
// Marks each word with its group, or returns none if there's nothing to choose between.
function sortInto(groups) {
  const lists = groups.map((group, at) =>
    shuffle(group.words.filter(p => !groups.some(g => g !== group && g.words.some(q => q.word === p.word))))
      .slice(0, groups.length === 2 ? 6 : 4)
      .map(p => ({ ...p, id: at + p.id, group: at, title: group.title })),
  );
  return lists.filter(l => l.length).length > 1 ? lists.flat() : [];
}
const SHORT = 12; // letters in a title that can be shown large
function sortGame(g) {
  const titles = [];
  for (const p of g.all) titles[p.group] = p.title;
  const large = g.set.questions && titles.every(t => t.length <= SHORT);
  const buckets = titles
    .map((title, group) => {
      const b = el("button", { class: "bucket", onclick: () => put(b) }, title, el("small"));
      b.group = group;
      b.n = 0;
      b.style.setProperty("--c", COLORS[[3, 1, 6][group]]);
      if (large) b.style.fontSize = "clamp(24px, 5vw, 56px)";
      return b;
    })
    .filter(Boolean);
  let cur, card, locked;
  const at = (x, y) =>
    document
      .elementsFromPoint(x, y)
      .map(e => e.closest(".bucket"))
      .find(Boolean);
  function put(b) {
    if (locked || g.paused) return;
    if (b.group !== cur.group) {
      miss(g, cur);
      g.msg.textContent = "Try another group.";
      return shake(b);
    }
    locked = true;
    hit(g, cur);
    speak(cur.word);
    $("small", b).textContent = "✓ " + ++b.n;
    card.style.visibility = "hidden";
    g.after(700, g.nextWord);
  }
  run(g, p => {
    cur = p;
    locked = false;
    card = el("button", { class: "gcard" }, hasPic(p) ? pic(p) : null, el("span", {}, p.word));
    draggable(card, { free: () => !locked && !g.paused, target: at, drop: put, tap: () => speak(p.word) });
    g.stage.className = "sort";
    g.stage.replaceChildren(card, el("div", { class: "buckets" }, ...buckets));
    g.layout = () => (card.lastChild.style.fontSize = textSize(p.word, card.clientWidth * 0.84, 34) + "px");
    g.layout();
  });
}
