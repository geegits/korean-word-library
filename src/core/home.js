/* ---------- home ---------- */
const app = $("#app");
const TITLE = $("h1", app).textContent; // set in the word editor
const LEVELS = JSON.parse($("#levels").textContent);
const levelName = id => LEVELS.find(v => v.id === id).name;
const setsAt = level => sets.filter(s => s.level === level);
// Splits sets into their groups, in the order the groups first appear. Sets without a group come last.
function inGroups(list) {
  const names = [...new Set(list.map(s => s.group || ""))].sort((a, b) => !a - !b);
  return names.map(name => ({ name, sets: list.filter(s => (s.group || "") === name) }));
}
// For parents, teachers and search engines, so it's left out of the home screen app.
const wordLists = () => (isApp() ? null : el("a", { href: "words/" }, "See all the word lists"));
// Students pick a level, then a word set. The first time on a device, they pick a character before that, which sets the style.
function home() {
  if (visit({})) return;
  stopGame();
  dress();
  if (!pickedStyle()) return pickFriend();
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el("div", {}, el("b", { class: "brand" }, "Miss Lee's Games"), styleButton(home)),
    ),
    el(
      "div",
      { class: "page" },
      el(
        "div",
        { class: "welcome" },
        holdPlace(el("div", { class: "head" }, el("h1", {}, TITLE)), scenePicture(theme)),
        learnButton(),
      ),
      el("h2", { class: "step-title" }, "Choose your level"),
      el("div", { class: "levels" }, ...LEVELS.map((v, i) => levelTile(v.id, i))),
      addToHome(),
      isApp()
        ? null
        : el(
            "p",
            { class: "site" },
            "Miss Lee's Games: free Korean word games and printable worksheets for primary school children. ",
            wordLists(),
          ),
    ),
  );
  startScroll();
  loadEarly([friendPicture()]);
  loadMap();
}
function pickFriend() {
  app.replaceChildren(
    el(
      "div",
      { class: "page pick-friend" },
      el("p", { class: "brand" }, "Miss Lee's Games"),
      el("h1", {}, "Who do you want to play with?"),
      friendTiles(home),
      el("p", {}, "You can change this at any time. ", wordLists()),
    ),
  );
  scrollTo(0, 0);
}
function levelTile(level, i) {
  const n = setsAt(level).length,
    tile = el(
      "button",
      {
        disabled: !n,
        onpointerenter: () => loadCovers(level), // a moment before the tap
        onclick: () => setList(level),
      },
      el("b", {}, levelName(level)),
      el("small", {}, n ? `${n} word set${n === 1 ? "" : "s"}` : "Coming soon"),
    );
  tile.style.setProperty("--c", [...COLORS, ...MORE_COLORS][i]);
  return tile;
}
// last: the set to come back to, if there is one.
function setList(level, last) {
  if (visit({ level, last: last?.id })) return;
  const groups = inGroups(setsAt(level));
  stopGame();
  dress();
  const friend = readyArt(friendPicture(), "beside");
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el(
        "div",
        {},
        backButton("All levels", home),
        styleButton(() => setList(level)),
      ),
    ),
    el(
      "div",
      { class: "page" },
      holdPlace(
        el("div", { class: "head small" }, friend, el("h1", {}, levelName(level))),
        scenePicture(theme),
        friend,
      ),
      ...groups.flatMap(({ name, sets }) => [
        groups.length > 1 || name ? el("h2", { class: "group-title" }, name || "Other sets") : null,
        el("div", { class: "sets" }, ...sets.map(card)),
      ]),
    ),
  );
  startScroll();
  const button = last && $(`[data-set="${last.id}"]`);
  if (backTo == null) button?.closest(".set").scrollIntoView({ block: "center" });
  button?.focus({ preventScroll: true });
  loadMap(); // so it's ready when a set is chosen
}
// The small copy of a set's first picture, if build.py made one.
const coverOf = s => (s.cover ? { img: s.cover } : s.pairs[0]);
const loadCovers = level => loadEarly(setsAt(level).map(s => coverOf(s).img));
function card(s) {
  const print = el("button", { class: "btn print", "aria-label": "Print worksheets", onclick: () => chooseSheet(s) });
  print.innerHTML = PRINTER;
  print.append("Print");
  return el(
    "section",
    { class: "set light" },
    pic(coverOf(s)),
    el("div", {}, el("h3", {}, s.title), el("p", {}, `${s.pairs.length} words`)),
    el("button", { class: "btn main", "data-set": s.id, onclick: () => menu(s) }, "Play"),
    print,
  );
}
// An arrow back to the page before, always at the top left.
function backButton(text, go) {
  const b = el("button", { class: "btn back", onclick: () => go() });
  b.innerHTML = I.prev;
  b.append(text);
  return b;
}
