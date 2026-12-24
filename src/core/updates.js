/* ---------- new versions ---------- */
// The website updates itself, without being closed and opened again. It looks for a new version when it comes back on
// screen and every few minutes, but never reloads during a game or while a dialog is open. The same page then opens again.
const VERSION = "{{version}}",
  UPDATE = "update", // kept until the site is closed: the version last tried, when, and the page to return to
  RETRY = 10 * 60 * 1000; // if the old page still came back, it was a saved copy, which lasts up to 10 minutes
let newer = "",
  here = {};
function lastUpdate() {
  try {
    return JSON.parse(sessionStorage.getItem(UPDATE)) || {};
  } catch {
    return {}; // nothing kept, or this browser doesn't allow it
  }
}
// Each page calls this first, saying what it shows. True means the new version is loading instead.
function visit(place) {
  here = place;
  return update();
}
// y: how far down the page is scrolled, when it's only being shown again.
function update(y) {
  if (!newer || !navigator.onLine) return false;
  try {
    sessionStorage.setItem(UPDATE, JSON.stringify({ tried: newer, at: Date.now(), place: { ...here, y } }));
  } catch {
    return false; // without this it could reload again and again
  }
  location.reload();
  return true;
}
async function lookForUpdate() {
  if (document.hidden) return;
  try {
    const res = await fetch("version.txt?" + Date.now(), { cache: "no-store" }),
      latest = res.ok ? (await res.text()).trim() : "";
    if (!/^[0-9a-f]{12}$/.test(latest) || latest === VERSION) return;
    const { tried, at } = lastUpdate();
    if (latest === tried && Date.now() - at < RETRY) return;
    // Fetches the page itself too, as it can arrive a little later. The reload then uses this copy.
    const page = await (await fetch(location.href, { cache: "reload" })).text();
    if (page.includes(`"${latest}"`)) newer = latest;
  } catch {
    return; // offline
  }
  if (!G && !$("dialog[open]")) update(scrollY);
}
// Opens the page that was showing before an update, the set named in the address by its page in words/, or the first page.
function openFirst() {
  const asked = new URLSearchParams(location.search),
    { tried, at, place = { set: asked.get("set") } } = lastUpdate(),
    find = id => sets.find(s => s.id === id),
    s = find(place.set);
  if (tried) sessionStorage.setItem(UPDATE, JSON.stringify({ tried, at }));
  if (s) menu(s);
  else if (!setsAt(place.level).length) home();
  else if (place.styles) stylePage(place.level);
  else setList(place.level, find(place.last));
  if (place.y != null) scrollTo(0, place.y);
  if (s && !tried && asked.has("worksheets")) chooseSheet(s);
}
history.scrollRestoration = "manual"; // or the browser scrolls to where the page before was
document.addEventListener("visibilitychange", lookForUpdate);
addEventListener("online", lookForUpdate); // a device that was asleep can take a moment to connect
setInterval(lookForUpdate, 5 * 60 * 1000);
