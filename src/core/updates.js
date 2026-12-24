/* ---------- new versions ---------- */
// The website updates itself, without being closed and opened again. It looks for a new version when it comes back on
// screen and every few minutes, but never reloads during a game or while a dialog is open. The same page then opens again.
const VERSION = "{{version}}",
  UPDATE = "update"; // kept until the site is closed: the version already tried, and the page to return to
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
function update() {
  if (!newer || !navigator.onLine) return false;
  try {
    sessionStorage.setItem(UPDATE, JSON.stringify({ tried: newer, place: { ...here, y: scrollY } }));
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
    if (!/^[0-9a-f]{12}$/.test(latest) || latest === VERSION || latest === lastUpdate().tried) return;
    // Fetches the page itself too, as it can arrive a little later. The reload then uses this copy.
    const page = await (await fetch(location.href, { cache: "reload" })).text();
    if (page.includes(`"${latest}"`)) newer = latest;
  } catch {
    return; // offline
  }
  if (!G && !$("dialog[open]")) update();
}
// Opens the page that was showing before an update, or the first page.
function openFirst() {
  const { tried, place = {} } = lastUpdate(),
    s = sets.find(s => s.id === place.set);
  if (tried) sessionStorage.setItem(UPDATE, JSON.stringify({ tried }));
  if (s) menu(s);
  else if (!setsAt(place.level).length) home();
  else if (place.styles) stylePage(place.level);
  else setList(place.level);
  if (place.y) scrollTo(0, place.y);
}
document.addEventListener("visibilitychange", lookForUpdate);
setInterval(lookForUpdate, 5 * 60 * 1000);
