// Checks that pages with and without a scroll bar are the same width, so that nothing moves sideways between them.
// test_screens.py runs this on the website and on the word lists.
const problems = [];
const root = document.documentElement;
const bar = () => innerWidth - root.clientWidth;
const check = (page, keeps = true) => {
  if (bar() > 0 !== keeps) problems.push(`${page}: ${bar()} pixels kept for the scroll bar`);
};
if (location.pathname.includes("words")) {
  document.querySelector("main").replaceChildren("A short page");
  check("A short word list");
} else {
  muted = true;
  await until(() => document.querySelector(".friends button"));
  check("Choosing a character");
  document.querySelector(".friends button").click();
  await until(() => document.querySelector(".doorway"));
  const fits = [];
  const pages = {
    "The first page": home,
    "The levels": levelsPage,
    "The map": () => menu(sets[0]),
    ...Object.fromEntries([...new Set(sets.map(s => s.level))].map(level => [`The sets in ${level}`, () => setList(level)])),
    ...Object.fromEntries(LEARN_TABS.map(([id]) => [`Learn, ${id}`, () => learnPage(id)])),
  };
  for (const [name, open] of Object.entries(pages)) {
    open();
    check(name);
    // A window on top of the page doesn't move it.
    const width = document.querySelector("#app").offsetWidth;
    showVersion();
    if (document.querySelector("#app").offsetWidth !== width) problems.push(`${name}: a window makes it ${document.querySelector("#app").offsetWidth} wide, not ${width}`);
    document.querySelector("dialog[open]").close();
    fits.push(root.scrollHeight <= innerHeight);
  }
  if (new Set(fits).size < 2) problems.push("The window should be tall enough for some pages, but not all");
  play(sets[0], "quiz");
  await until(() => !document.querySelector("#game").hidden);
  check("A game", false);
}
return { problems };
