/* ---------- addresses ---------- */
// Each page has its own address, so the browser's back button works, refreshing stays put and any page can be shared:
// ?level=1&styles, ?level=1, ?set=<id> and ?set=<id>&game=quiz, with &question=<id> for one question of a set.
// The same pages are described in the code as { level, styles }, { level, last }, { set } and { set, game, only }.
let here = {},
  opened = false;
function addressOf({ level, styles, set, game, only }) {
  const q = new URLSearchParams();
  if (set) q.set("set", set);
  else if (level) q.set("level", level);
  if (!set && styles) q.set("styles", "");
  if (game) q.set("game", game);
  if (only) q.set("question", only);
  return `${q}` && `?${q}`;
}
function placeAt(address) {
  const q = new URLSearchParams(address);
  return q.get("set")
    ? { set: q.get("set"), game: q.get("game"), only: q.get("question") }
    : { level: q.get("level"), styles: q.has("styles") };
}
// Opened from an iPad's home screen, or installed on another device. Newer versions may only answer the second question.
const isApp = () => !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
const depth = ({ level, set, game }) => (set ? (game ? 3 : 2) : level ? 1 : 0);
// Each page calls this first, saying what it shows. True means the new version is loading instead.
function visit(place) {
  setAddress(place, newer);
  return update();
}
// A page further in is added to the browser's history, and one beside it takes its place. For a page further out it goes
// back to it if it can, so the back button never leads in circles. trail: the addresses of the pages before this one.
function setAddress(place, reloading) {
  here = place;
  const from = location.search,
    to = addressOf(place),
    trail = history.state?.trail || [],
    at = trail.lastIndexOf(to),
    // Not when it's an app on an iPad's home screen, where a swipe from the edge would then leave the game.
    add = opened && !isApp() && depth(place) > depth(placeAt(from));
  opened = true;
  if (to === from) return;
  try {
    if (at >= 0 && !reloading) history.go(at - trail.length);
    else if (add) history.pushState({ trail: [...trail, from] }, "", location.pathname + to);
    else history.replaceState({ trail: at < 0 ? trail : trail.slice(0, at) }, "", location.pathname + to);
  } catch {
    // Safari allows only so many changes in a short time. The page still opens, with the address as it was.
  }
}
// Opens a page from its description, or the nearest one there is, as a set may have been deleted.
function show(place) {
  const find = id => sets.find(s => s.id === id),
    s = find(place.set);
  if (s && gamesFor(s).includes(place.game)) {
    preload(s);
    play(s, place.game, place.only);
  } else if (s) menu(s);
  else if (!setsAt(place.level).length) home();
  else if (place.styles) stylePage(place.level);
  else setList(place.level, find(place.last));
}
addEventListener("popstate", () => {
  if (addressOf(here) === location.search) return; // already showing, as one of the page's own buttons went back
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  show({ ...placeAt(location.search), last: here.set });
});
// In an app, a swipe from the side of the screen would still go to any page visited before, such as a word list.
// Stopping it also stops a tap there from being a click, so plain taps are passed on.
const EDGE = 30;
let edgeTouch = null;
document.addEventListener(
  "touchstart",
  e => {
    const { clientX: x, clientY: y } = e.touches[0];
    edgeTouch = null;
    if (!isApp() || !e.cancelable || (x > EDGE && x < innerWidth - EDGE) || e.target.closest("select, input")) return;
    e.preventDefault();
    if (e.touches.length === 1) edgeTouch = { x, y };
  },
  { passive: false },
);
document.addEventListener("touchend", e => {
  const { clientX: x, clientY: y } = e.changedTouches[0],
    from = edgeTouch;
  edgeTouch = null;
  if (!from || Math.hypot(x - from.x, y - from.y) > 10) return;
  const button = e.target.closest("button, a");
  if (button) button.click();
  else e.target.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: x, clientY: y }));
});
