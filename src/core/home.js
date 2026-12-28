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
// Students choose to learn sounds or play with words. The first time on a device, they pick a character before that, which sets the style.
function home() {
  if (visit({})) return;
  stopGame();
  dress();
  if (!pickedStyle()) return pickFriend();
  const levels = LEVELS.filter(v => setsAt(v.id).length).length;
  app.replaceChildren(
    el(
      "nav",
      { class: "top-bar" },
      el("div", {}, el("b", { class: "brand" }, "Miss Lee's Games"), styleButton(home)),
    ),
    el(
      "div",
      { class: "page" },
      banner("What do you want to do?"),
      // The two are equally important, so they're the same size.
      el(
        "div",
        { class: "doorways" },
        door("learn", "Learn Korean", `${Object.keys({ ...LESSONS, ...SENTENCE_LESSONS }).length} lessons, from letters to sentences`, () => learnPage(), [
          letterTile("ㄱ", true),
          el("b", {}, "+"),
          letterTile("ㅏ", true),
          el("b", {}, "="),
          letterTile("가", true),
        ]),
        door(
          "play",
          "Play with words",
          `${Object.keys(GAMES).length} games in ${levels} level${levels === 1 ? "" : "s"}`,
          levelsPage,
          ["quiz", "race", "balloon", "fishing"].map(gameIcon),
        ),
      ),
      isApp() ? versionLine() : null, // for checking a row of iPads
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
  loadMap();
}
// The style's picture, with its character. A phone held sideways has no room for it, so it shows the character by itself.
function banner(text) {
  const picture = readyArt(drawing(`themes/${theme}`), "banner-picture"),
    friend = readyArt(friendPicture(), "beside");
  return holdPlace(el("div", { class: "head banner" }, picture, friend, el("h1", {}, text)), picture, friend);
}
const door = (kind, name, about, go, drawings) =>
  el(
    "button",
    { class: `doorway ${kind}`, onclick: () => go() },
    el("span", { class: "doorway-art", "aria-hidden": "true" }, ...drawings),
    el("span", { class: "doorway-name" }, el("b", {}, name), el("small", {}, about)),
  );
// Behind Play with words: students pick a level, then a word set.
function levelsPage() {
  if (visit({ levels: true })) return;
  stopGame();
  dress();
  const friend = readyArt(friendPicture(), "beside");
  app.replaceChildren(
    el("nav", { class: "top-bar" }, el("div", {}, backButton("Home", home), styleButton(levelsPage))),
    el(
      "div",
      { class: "page" },
      holdPlace(el("div", { class: "head" }, friend, el("h1", {}, TITLE)), scenePicture(theme), friend),
      el("h2", { class: "group-title" }, "Choose your level"),
      el("div", { class: "levels" }, ...LEVELS.map((v, i) => levelTile(v.id, i))),
    ),
  );
  startScroll();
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
// A tile like a lesson's: its number in its own colour, or a star if its name doesn't end with one.
function levelTile(level, i) {
  const n = setsAt(level).length,
    number = levelName(level).match(/\d{1,2}$/)?.[0],
    sign = number ? el("i", {}, number) : svgEl(`<svg viewBox="0 0 42 42">${STAR}</svg>`, "level-star"),
    tile = el(
      "button",
      {
        disabled: !n,
        onpointerenter: () => loadCovers(level), // a moment before the tap
        onclick: () => setList(level),
      },
      sign,
      el("span", {}, el("b", {}, levelName(level)), el("small", {}, n ? `${n} word set${n === 1 ? "" : "s"}` : "Coming soon")),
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
        backButton("All levels", levelsPage),
        styleButton(() => setList(level)),
      ),
    ),
    el(
      "div",
      { class: "page" },
      holdPlace(
        el("div", { class: "head" }, friend, el("h1", {}, levelName(level))),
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
// A set's tile looks like a lesson's on the Learn page. Tapping it opens the set, apart from its Print button. Letters at the end of
// a title, such as "First sounds ㄷ ㅁ ㅂ", go on the line below.
function card(s) {
  const [, name, sounds] = s.title.match(/^(.+?)\s+([ㄱ-ㅣ](?:\s*[ㄱ-ㅣ])*)$/) || [, s.title],
    count = `${s.pairs.length} words`;
  const print = el("button", { class: "btn print", "aria-label": `Print worksheets for ${s.title}`, onclick: () => chooseSheet(s) });
  print.innerHTML = PRINTER;
  print.append("Print");
  return el(
    "section",
    { class: "set light" },
    el(
      "button",
      { class: "set-open", "data-set": s.id, "aria-label": `${s.title}, ${count}`, onclick: () => menu(s) },
      pic(coverOf(s)),
      el("span", {}, el("b", {}, name), el("small", {}, ...(sounds ? [el("span", { lang: "ko" }, sounds), " · "] : []), count)),
    ),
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
