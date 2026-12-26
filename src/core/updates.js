/* ---------- new versions ---------- */
// The website updates itself, without being closed and opened again. It looks for a new version when it comes back on
// screen and every few minutes, but never reloads during a game or a lesson, or while a dialog is open. The same page then opens again.
const VERSION = "{{version}}",
  UPDATE = "update", // kept until the site is closed: the version last tried, when, and the page to return to
  RETRY = 10 * 60 * 1000; // if the old page still came back, it was a saved copy, which lasts up to 10 minutes
let newer = "";
function lastUpdate() {
  try {
    return JSON.parse(sessionStorage.getItem(UPDATE)) || {};
  } catch {
    return {}; // nothing kept, or this browser doesn't allow it
  }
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
  if (!G && !$(".lesson, dialog[open]")) update(scrollY);
}
// Opens the page that was showing before an update, or the one in the address. A set's page in words/ can ask for its worksheets.
function openFirst() {
  const asked = location.search,
    { tried, at, place = placeAt(asked) } = lastUpdate(),
    s = sets.find(s => s.id === place.set);
  if (tried) sessionStorage.setItem(UPDATE, JSON.stringify({ tried, at }));
  show(place);
  if (place.y != null) scrollTo(0, place.y);
  if (s && new URLSearchParams(asked).has("worksheets")) chooseSheet(s);
}
history.scrollRestoration = "manual"; // or the browser scrolls to where the page before was
document.addEventListener("visibilitychange", lookForUpdate);
addEventListener("online", lookForUpdate); // a device that was asleep can take a moment to connect
setInterval(lookForUpdate, 5 * 60 * 1000);
