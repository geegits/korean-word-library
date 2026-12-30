/* ---------- addresses ---------- */
// Each page has its own address, so the browser's back button works, refreshing stays put and any page can be shared:
// ?play=levels, ?level=1, ?learn=lessons, ?learn=sentences, ?learn=<lesson>, ?set=<id> and ?set=<id>&game=quiz, with &question=<id> for one question of a set.
// The same pages are described in the code as { levels }, { level, last }, { learn }, { set } and { set, game, only }.
let here = {},
  opened = false;
function addressOf({ levels, level, learn, set, game, only }) {
  const q = new URLSearchParams();
  if (set) q.set("set", set);
  else if (learn) q.set("learn", learn);
  else if (level) q.set("level", level);
  else if (levels) q.set("play", "levels");
  if (game) q.set("game", game);
  if (only) q.set("question", only);
  return `${q}` && `?${q}`;
}
function placeAt(address) {
  const q = new URLSearchParams(address);
  return q.get("set")
    ? { set: q.get("set"), game: q.get("game"), only: q.get("question") }
    : q.get("learn")
      ? { learn: OLD_LESSONS[q.get("learn")] || q.get("learn") }
      : { level: q.get("level"), levels: q.has("play") };
}
const depth = ({ levels, level, learn, set, game }) =>
  set ? (game ? 4 : 3) : learn ? (lessonAt(learn) ? 2 : 1) : level ? 2 : levels ? 1 : 0;
// The browser tab says which set is open, then which game. The other pages keep the title in page.html.
const TAB_TITLE = document.title;
function nameTab({ learn, set, game }) {
  const s = learn ? { title: lessonAt(learn)?.name || (LEARN_TABS.find(([id]) => id === learn) || LEARN_TABS[0])[2] } : sets.find(s => s.id === set);
  document.title = s ? [s.title, GAMES[game]?.name, "Miss Lee's Games"].filter(Boolean).join(" | ") : TAB_TITLE;
}
// A double tap would press whatever has just appeared under the finger: an answer, a level or the next step. So for a moment after the
// screen changes, taps do nothing. This goes by when the finger touched, not when the page got to it, as a slow device can be late.
const SETTLING = 400;
let changedAt = -SETTLING;
const screenChanged = () => (changedAt = performance.now());
const tooSoon = e => e.timeStamp - changedAt < SETTLING; // app-links.js uses this too, as it makes clicks of its own on an iPad
let touched = null; // the start of the latest tap
for (const kind of ["pointerdown", "click"])
  addEventListener(
    kind,
    e => {
      if (!e.isTrusted || (kind === "click" && !e.detail)) return; // a click with no detail is from a keyboard
      if (kind === "pointerdown") touched = e;
      if (!tooSoon(touched || e)) return;
      e.stopPropagation();
      e.preventDefault();
    },
    true,
  );
// Each page calls this first, saying what it shows. True means the new version is loading instead.
function visit(place) {
  screenChanged();
  setAddress(place, newer);
  return update(backTo);
}
// Going back to a page returns to how far down it was, and any other page opens at the top. A page's height changes with
// its width, so this is forgotten if the screen has been turned.
const leftAt = {}; // how far down each address was when it was left, until the site is closed
let backTo; // for the page being opened, if there is one to return to
function rememberScroll(place) {
  if (opened) leftAt[addressOf(here)] = { y: scrollY, width: innerWidth };
  const left = depth(place) < depth(here) && leftAt[addressOf(place)];
  backTo = left && left.width === innerWidth ? left.y : undefined;
}
const startScroll = () => scrollTo(0, backTo ?? 0);
// A page further in is added to the browser's history, and one beside it takes its place. For a page further out it goes
// back to it if it can, so the back button never leads in circles. trail: the addresses of the pages before this one.
// Not when it's an app on an iPad's home screen, where a swipe from the edge would then leave the game. Android's
// apps need it for the device's own back button.
const addsPages = () => !(isApp() && isApple());
function setAddress(place, reloading) {
  rememberScroll(place);
  here = place;
  const from = location.search,
    to = addressOf(place),
    trail = history.state?.trail || [],
    at = trail.lastIndexOf(to),
    steps = stepsBack(),
    add = opened && addsPages() && depth(place) > depth(placeAt(from));
  opened = true;
  if (to === from) return nameTab(place);
  try {
    if (at >= 0 && !reloading) history.go(at - trail.length);
    else if (steps && !add) {
      // Leaves a lesson that was opened from a link: its first step becomes the new page.
      rewound = () => history.replaceState({ trail: trail.slice(0, -steps) }, "", location.pathname + to);
      history.go(-steps);
    } else if (add) history.pushState({ trail: [...trail, from] }, "", location.pathname + to);
    else history.replaceState({ trail: at < 0 ? trail : trail.slice(0, at) }, "", location.pathname + to);
  } catch {
    // Safari allows only so many changes in a short time. The page still opens, with the address as it was.
  }
  nameTab(place); // after the address, or the page before would get this name in the browser's history
}
// Each step of a lesson is also added to the history, with the lesson's own address, so that the back button goes back one step.
let rewound; // what to do once the history has gone back to a lesson's first step, if anything
function addStep(step) {
  if (!addsPages()) return;
  try {
    history.pushState({ trail: [...(history.state?.trail || []), location.search], step }, "");
  } catch {
    // too many changes in a short time, as above
  }
}
// How many steps of the open lesson are in the history before this one.
function stepsBack() {
  const trail = history.state?.trail || [],
    first = trail.indexOf(location.search);
  return first < 0 ? 0 : trail.length - first;
}
// Opens a page from its description, or the nearest one there is, as a set may have been deleted.
function show(place) {
  const find = id => sets.find(s => s.id === id),
    s = find(place.set);
  if (s && gamesFor(s).includes(place.game)) {
    preload(s);
    play(s, place.game, place.only);
  } else if (s) menu(s);
  else if (lessonAt(place.learn)) openLesson(place.learn);
  else if (place.learn) learnPage(LEARN_TABS.some(([id]) => id === place.learn) ? place.learn : "lessons");
  else if (setsAt(place.level).length) setList(place.level, find(place.last));
  else if (place.levels) levelsPage();
  else home();
}
addEventListener("popstate", () => {
  if (rewound) {
    rewound();
    rewound = null;
    return nameTab(here);
  }
  if (addressOf(here) === location.search) {
    // Another step of the same lesson, or already showing, as one of the page's own buttons went back.
    if (lessonAt(here.learn)) showStep(history.state?.step || 0);
    return;
  }
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  useStyle(); // if a character was tapped just before
  show({ ...placeAt(location.search), last: here.set });
});
