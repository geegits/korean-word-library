/* ---------- home ---------- */
const app = $("#app");
function home() {
  stopGame();
  dress();
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el("div", { class: "head" }, el("h1", {}, "Korean Word Library"), el("div", { class: "side" }, styleButton())),
      el("div", { class: "sets" }, ...sets.map(card)),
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
function menu(s) {
  stopGame();
  dress();
  // Fetch the pictures and audio now, so they are ready when a game starts.
  for (const p of [...s.pairs, s.diagram || {}]) if (p.img) new Image().src = p.img;
  for (const src of [friendPicture(), ...GAME_PICTURES]) new Image().src = src;
  loadClips(s);
  const can = gamesFor(s),
    groups = [...new Set(can.map(m => GAMES[m].group))];
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el(
        "div",
        { class: "head" },
        el("h1", {}, s.title),
        el(
          "div",
          { class: "side" },
          el("button", { class: "btn", onclick: () => home() }, "Back to sets"),
          styleButton(),
        ),
      ),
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
                    { onclick: () => play(s, m) },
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
}
