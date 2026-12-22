/* ---------- home ---------- */
const app = $("#app"),
  warn = () =>
    storageOk
      ? null
      : el(
          "p",
          { class: "note" },
          "Your latest changes couldn't be saved online. Check your connection and that you're signed in to Claude.",
        );
let editing = null,
  view = "loading",
  busySet = null;
function home(refresh) {
  editing = null;
  busySet = null;
  view = "home";
  stopGame();
  dress();
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el(
        "div",
        { class: "head" },
        el("h1", {}, MODE === "edit" ? "Korean Word Library editor" : "Korean Word Library"),
        el(
          "div",
          { class: "side" },
          styleButton(),
          MODE === "play"
            ? null
            : el(
                "button",
                {
                  class: "btn main",
                  onclick: () => {
                    const s = makeSet("New set", [makePair(), makePair(), makePair(), makePair()]);
                    sets.push(s);
                    save(s);
                    edit(s);
                  },
                },
                "New set",
              ),
        ),
      ),
      warn(),
      MODE === "edit" ? publishBar() : null,
      sets.length
        ? el("div", { class: "sets" }, ...sets.map(card))
        : el(
            "p",
            {},
            MODE === "play"
              ? "There are no words here yet."
              : "No sets yet. Choose “New set” to add your first words and pictures.",
          ),
      MODE === "play"
        ? owner
          ? el(
              "div",
              { class: "row foot" },
              el("button", { class: "btn", onclick: openEditor }, "Back to the editor"),
              el("span", {}, "These are the words you last marked as ready."),
            )
          : null
        : el(
            "div",
            { class: "row foot" },
            el("span", {}, "Sets are saved to your Claude account and appear on all your devices."),
            el("claude-share"),
          ),
    ),
  );
  if (refresh !== true) scrollTo(0, 0);
}
function publishBar() {
  if (!draftsReady) return null;
  const list = publishable(sets),
    same = JSON.stringify(list) === JSON.stringify(published());
  let just = false;
  try {
    just = sessionStorage.getItem("kwl-published") === "1";
    if (same) sessionStorage.removeItem("kwl-published");
  } catch {}
  const text = !list.length
    ? "Finish a set with at least 2 words, then mark it as ready."
    : same
      ? just
        ? "Marked as ready. Now ask Claude to update the students' page."
        : "Nothing has changed since you last marked your words as ready."
      : "You have changes that aren't marked as ready. Words you mark as ready are public.";
  return el(
    "div",
    { class: "publish", role: "status" },
    el("span", {}, text),
    el(
      "div",
      { class: "row" },
      el("button", { class: "btn", onclick: openPreview }, "Preview ready words"),
      el(
        "button",
        { class: "btn main", disabled: same || !list.length, onclick: e => publishSets(e.currentTarget) },
        "Mark as ready",
      ),
    ),
  );
}
function card(s) {
  const good = s.pairs.filter(ready),
    can = good.length > 1;
  return el(
    "section",
    { class: "set light" },
    el("h2", {}, s.title || "Untitled set"),
    el("div", { class: "thumbs" }, ...good.slice(0, 4).map(pic)),
    el("p", {}, can ? `${good.length} words` : "Needs at least 2 finished pairs to play"),
    MODE === "edit"
      ? null
      : el(
          "button",
          { class: "btn main", style: "flex:none;margin-top:auto", disabled: !can, onclick: () => menu(s) },
          "Play",
        ),
    MODE === "play"
      ? null
      : el(
          "button",
          { class: "btn main", style: "flex:none;margin-top:auto", onclick: () => edit(s) },
          "Edit words and pictures",
        ),
    MODE === "play" && !KIDS
      ? null
      : el(
          "button",
          { class: "btn", style: "flex:none", disabled: !good.length, onclick: () => chooseSheet(s) },
          "Worksheets",
        ),
  );
}
function menu(s) {
  editing = null;
  busySet = null;
  view = "menu";
  stopGame();
  dress();
  // Fetch the pictures now, so they are ready when a game starts.
  for (const p of [...s.pairs, s.diagram || {}]) if (srcOf(p)) new Image().src = srcOf(p);
  const can = gamesFor(s),
    groups = [...new Set(can.map(m => GAMES[m].group))];
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el(
        "div",
        { class: "head" },
        el("h1", {}, s.title || "Untitled set"),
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
