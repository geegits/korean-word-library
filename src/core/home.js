/* ---------- home ---------- */
const app = $("#app");
const LEVELS = ["1", "2", "3", "4", "5", "6", "7", "general"];
const levelName = level => (level === "general" ? "General" : "Level " + level);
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
      el("div", { class: "levels" }, ...LEVELS.map(levelTile)),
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
  tile.style.setProperty("--c", COLORS[i]);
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
function menu(s) {
  const played = G?.set === s ? G.mode : null;
  stopGame();
  dress();
  // Fetch the pictures and audio now, so they are ready when a game starts.
  for (const p of [...s.pairs, ...(s.distractors || []), s.diagram || {}]) if (p.img) new Image().src = p.img;
  for (const src of [friendPicture(), ...GAME_PICTURES]) new Image().src = src;
  loadClips(s);
  const can = gamesFor(s),
    groups = [...new Set(can.map(m => GAMES[m].group))];
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el(
        "div",
        {},
        backButton("All sets", () => setList(s.level)),
        styleButton(),
      ),
    ),
    el(
      "div",
      { class: "page" },
      el("div", { class: "head" }, el("h1", {}, s.title)),
      el(
        "div",
        { class: "menu" },
        ...groups.map(name =>
          el(
            "section",
            {},
            el("h2", {}, name),
            el(
              "div",
              { class: "grid" },
              ...can
                .filter(m => GAMES[m].group === name)
                .map(m =>
                  el(
                    "button",
                    { onclick: () => play(s, m), id: "play-" + m },
                    el("span", { "aria-hidden": "true" }, GAMES[m].icon),
                    GAMES[m].name,
                  ),
                ),
            ),
          ),
        ),
      ),
    ),
  );
  scrollTo(0, 0);
  // Coming back from a game, stay where it is in the list.
  if (played) $("#play-" + played)?.scrollIntoView({ block: "center" });
}
