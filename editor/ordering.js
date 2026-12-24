/* ---------- dragging sets into a new order ---------- */
// Sets can be dragged on the landing page and in the list on the left, also into another group or level. The buttons on
// a set's page do the same with a keyboard.
// This follows the mouse instead of using the browser's own dragging, which is for files and behaves differently in the app.
let dragged = "", // the id of the set being dragged
  press = null, // where the mouse went down on a set, and what follows it once it moves
  mouse = { x: 0, y: 0 };
const homeOf = s => JSON.stringify([s.level, groupOf(s)]);
// Puts a set in a level and group: beside another set there, or at the end.
function moveSet(s, level, group, other, after) {
  const order = [...new Set(sets.map(homeOf))], // keeps the groups in their order, whichever set comes first in them
    before = JSON.stringify(sets.map(q => [q.id, homeOf(q)])),
    old = homeOf(s),
    moved = { ...s, level, group },
    list = sets.filter(q => q !== s);
  if (!group) delete moved.group;
  list.splice(other ? list.indexOf(other) + (after ? 1 : 0) : list.length, 0, moved);
  const next = [...new Set([...order, homeOf(moved)])].flatMap(home => list.filter(q => homeOf(q) === home));
  if (JSON.stringify(next.map(q => [q.id, homeOf(q)])) === before) return;
  remember();
  sets = next;
  draw();
  touch();
  if (homeOf(moved) !== old)
    toast(
      `Moved ${clean(s.title) || "the set"} to ${[levelName(level), group].filter(Boolean).join(", ")}.`,
      "Undo",
      undo,
    );
}
// Where the set would go if it were dropped now: beside a set, or at the end of a group, on its "New set" card.
function spotFor({ x, y }) {
  const at = document.elementFromPoint(x, y)?.closest("[data-set], [data-end]");
  if (!at || at.dataset.set === dragged) return null;
  const box = at.getBoundingClientRect(),
    after = at.closest("nav") ? y > box.top + box.height / 2 : x > box.left + box.width / 2;
  return { at, after: !!at.dataset.set && after };
}
function clearMarks() {
  for (const e of document.querySelectorAll(".drop-before, .drop-after, .dragging"))
    e.classList.remove("drop-before", "drop-after", "dragging");
}
function showDrag() {
  clearMarks();
  const spot = spotFor(mouse);
  spot?.at.classList.add(spot.after ? "drop-after" : "drop-before");
  for (const e of document.querySelectorAll(`[data-set="${CSS.escape(dragged)}"]`)) e.classList.add("dragging");
  press.ghost.style.transform = `translate(${mouse.x - press.dx}px, ${mouse.y - press.dy}px)`;
}
function startDrag() {
  const box = press.from.getBoundingClientRect();
  dragged = press.from.dataset.set;
  press.dx = press.x - box.left;
  press.dy = press.y - box.top;
  press.ghost = el("div", { class: "ghost", "aria-hidden": "true" }, clean(sets.find(s => s.id === dragged).title));
  press.ghost.style.width = box.width + "px";
  document.body.append(press.ghost);
  document.body.classList.add("sorting");
  press.scroll = setInterval(scrollNearEdge, 16);
}
// Scrolls whatever the mouse is over when it's held near the top or bottom.
function scrollNearEdge() {
  const list = $("#sets"),
    inList = !!list.offsetParent && mouse.x < list.getBoundingClientRect().right,
    top = inList ? list.getBoundingClientRect().top : $("header").offsetHeight,
    by = mouse.y < top + 40 ? -10 : mouse.y > innerHeight - 40 ? 10 : 0;
  if (!by) return;
  (inList ? list : document.scrollingElement).scrollBy(0, by);
  showDrag();
}
function endDrag() {
  if (dragged) {
    clearInterval(press.scroll);
    press.ghost.remove();
    document.body.classList.remove("sorting");
    clearMarks();
  }
  dragged = "";
  press = null;
}
addEventListener("pointerdown", e => {
  const from = e.target.closest?.("[data-set]");
  if (from && e.button === 0 && e.pointerType === "mouse")
    press = { from, x: e.clientX, y: e.clientY, held: e.buttons };
});
addEventListener("pointermove", e => {
  if (!press) return;
  // Let go outside the window. Some assistive tools never say that a button is held.
  if (press.held && !e.buttons) return endDrag();
  mouse = { x: e.clientX, y: e.clientY };
  if (!dragged && Math.hypot(mouse.x - press.x, mouse.y - press.y) < 6) return; // still a click
  if (!dragged) startDrag();
  showDrag();
});
addEventListener("pointerup", e => {
  if (!dragged) return endDrag();
  mouse = { x: e.clientX, y: e.clientY };
  const spot = spotFor(mouse),
    s = sets.find(q => q.id === dragged),
    noClick = e => e.stopPropagation(); // letting go over a set shouldn't open it
  endDrag();
  addEventListener("click", noClick, true);
  setTimeout(() => removeEventListener("click", noClick, true));
  if (!spot || !s) return;
  const other = sets.find(q => q.id === spot.at.dataset.set);
  if (other) moveSet(s, other.level, groupOf(other), other, spot.after);
  else moveSet(s, ...JSON.parse(spot.at.dataset.end));
});
addEventListener("pointercancel", endDrag);
addEventListener("blur", endDrag);
addEventListener("keydown", e => e.key === "Escape" && endDrag());
