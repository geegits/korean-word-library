/* ---------- the map of games ---------- */
// Each kind of game is a place on the map, in the order of the picture's quarters: top left, top right, bottom left, bottom right.
const GROUPS = ["Learn the words", "Match and choose", "Spell and build", "Action games"];
function menu(s) {
  const played = G?.set === s ? GROUPS.indexOf(GAMES[G.mode].group) : -1;
  stopGame();
  dress();
  // Fetch the pictures and audio now, so they are ready when a game starts.
  for (const p of [...s.pairs, ...(s.distractors || []), s.diagram || {}]) if (p.img) new Image().src = p.img;
  for (const src of [friendPicture(), ...GAME_PICTURES]) new Image().src = src;
  loadClips(s);
  const places = GROUPS.map((group, i) => {
    const place = THEMES[theme].places[i];
    return el(
      "button",
      { class: "place", onclick: () => openPlace(s, group, place) },
      // The style's character waits where the student last played.
      i === played ? artwork(friendPicture(), "here") : null,
      el("span", {}, el("b", {}, group), el("small", {}, place)),
    );
  });
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el(
        "div",
        {},
        backButton("All sets", () => setList(s.level)),
        styleButton(() => menu(s)),
      ),
    ),
    el(
      "div",
      { class: "page wide" },
      el("h1", { class: "step-title" }, s.title),
      el("div", { class: "map" }, artwork(mapPicture()), ...places),
    ),
  );
  scrollTo(0, 0);
  places[played]?.focus({ preventScroll: true });
}
// The games at one place, on top of the map.
function openPlace(s, group, place) {
  const d = el(
    "dialog",
    { class: "light wide" },
    el("h2", {}, group),
    el("p", {}, place),
    el(
      "div",
      { class: "games" },
      ...gamesFor(s)
        .filter(m => GAMES[m].group === group)
        .map(m =>
          el(
            "button",
            {
              onclick: () => {
                d.close();
                play(s, m);
              },
            },
            el("span", { "aria-hidden": "true" }, GAMES[m].icon),
            GAMES[m].name,
          ),
        ),
    ),
    el("div", { class: "row" }, el("button", { class: "btn", onclick: () => d.close() }, "Back to the map")),
  );
  // Tapping the map around it closes it too.
  d.addEventListener("click", e => e.target === d && d.close());
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}
