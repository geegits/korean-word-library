/* ---------- home ---------- */
const app = $("#app");
const LEVELS = JSON.parse($("#levels").textContent);
const levelName = id => LEVELS.find(v => v.id === id).name;
const setsAt = level => sets.filter(s => s.level === level);
// Students pick a level, then a style, then a word set.
function home() {
  stopGame();
  dress();
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el("div", { class: "head" }, el("h1", {}, "Korean Word Library")),
      el("h2", { class: "step-title" }, "Choose your level"),
      el("div", { class: "levels" }, ...LEVELS.map((v, i) => levelTile(v.id, i))),
      el(
        "p",
        { class: "site" },
        "Miss Lee's Games: free Korean word games and printable worksheets for primary school children.",
      ),
    ),
  );
  scrollTo(0, 0);
}
function levelTile(level, i) {
  const n = setsAt(level).length,
    tile = el(
      "button",
      { disabled: !n, onclick: () => stylePage(level) },
      el("b", {}, levelName(level)),
      el("small", {}, n ? `${n} word set${n === 1 ? "" : "s"}` : "Coming soon"),
    );
  tile.style.setProperty("--c", [...COLORS, ...MORE_COLORS][i]);
  return tile;
}
function stylePage(level) {
  app.replaceChildren(
    el("nav", { class: "top-bar" }, el("div", {}, backButton("All levels", home))),
    el(
      "div",
      { class: "page" },
      el("h1", { class: "step-title" }, "Choose your style"),
      styleTiles(() => setList(level)),
    ),
  );
  scrollTo(0, 0);
}
function setList(level) {
  stopGame();
  dress();
  for (const src of mapPictures()) new Image().src = src; // so the map is ready when a set is chosen
  app.replaceChildren(
    el("nav", { class: "top-bar" }, el("div", {}, backButton("All levels", home), styleButton())),
    el(
      "div",
      { class: "page" },
      el("div", { class: "head" }, el("h1", {}, levelName(level))),
      el("div", { class: "sets" }, ...setsAt(level).map(card)),
    ),
  );
  scrollTo(0, 0);
}
function card(s) {
  return el(
    "section",
    { class: "set light" },
    el("h2", {}, s.title),
    el("div", { class: "thumbs" }, ...s.pairs.slice(0, 4).map(pic)),
    el("p", {}, `${s.pairs.length} words`),
    el("button", { class: "btn main", style: "flex:none;margin-top:auto", onclick: () => menu(s) }, "Play"),
    el("button", { class: "btn", style: "flex:none", onclick: () => chooseSheet(s) }, "Worksheets"),
  );
}
// An arrow back to the page before, always at the top left.
function backButton(text, go) {
  const b = el("button", { class: "btn back", onclick: () => go() });
  b.innerHTML = I.prev;
  b.append(text);
  return b;
}
