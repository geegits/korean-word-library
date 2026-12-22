/* ---------- Group sort ---------- */
// The groups are this set and up to two others. A word that is in more than one of them is left out.
function groupsFor(set) {
  const others = sets.filter(s => s !== set && s.pairs.filter(ready).length > 1),
    at = sets.indexOf(set);
  const near = [...others.filter(s => sets.indexOf(s) > at), ...others.filter(s => sets.indexOf(s) < at)].slice(0, 2);
  return near.length ? [set, ...near] : [];
}
function groupPairs(set) {
  const gs = groupsFor(set),
    words = gs.map(s => new Set(s.pairs.filter(ready).map(p => clean(p.word))));
  const lists = gs.map((s, i) =>
    shuffle(s.pairs.filter(p => ready(p) && !words.some((w, j) => j !== i && w.has(clean(p.word)))))
      .slice(0, gs.length === 2 ? 6 : 4)
      .map(p => ({ ...p, id: s.id + p.id, group: s.id })),
  );
  return lists.filter(l => l.length).length > 1 ? lists.flat() : [];
}
function sortGame(g) {
  const buckets = groupsFor(g.set)
    .filter(s => g.all.some(p => p.group === s.id))
    .map((s, i) => {
      const b = el("button", { class: "bucket", onclick: () => put(b) }, s.title || "Untitled set", el("small"));
      b.group = s.id;
      b.n = 0;
      b.style.setProperty("--c", COLORS[[3, 1, 6][i]]);
      return b;
    });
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
    card = el("button", { class: "gcard" }, pic(p), el("span", {}, p.word));
    draggable(card, { free: () => !locked && !g.paused, target: at, drop: put, tap: () => speak(p.word) });
    g.stage.className = "sort";
    g.stage.replaceChildren(card, el("div", { class: "buckets" }, ...buckets));
    g.layout = () => (card.lastChild.style.fontSize = textSize(p.word, card.clientWidth * 0.84, 34) + "px");
    g.layout();
  });
}
