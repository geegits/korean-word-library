/* ---------- new versions ---------- */
// The website updates itself, without being closed and opened again. It looks for a new version when it comes back on
// screen and every few minutes, but never reloads during a game or a lesson, or while a dialog is open. The same page then opens again.
const VERSION = "{{version}}",
  RELEASED = "{{released}}", // when this version was made
  UPDATE = "update", // kept until the site is closed: the version last tried, when, and the page to return to
  RETRY = 10 * 60 * 1000; // if the old page still came back, it was a saved copy, which lasts up to 10 minutes
let newer = "";
// What the last look found: "checking", "latest", "waiting" or "offline". released: the newest version's date, if it's known.
const found = { state: "checking", released: "", at: 0 };
function report(state, released = "") {
  Object.assign(found, { state, released, at: state === "offline" ? found.at : Date.now() });
  drawVersion();
}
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
// now: the student or teacher asked for the update, so it doesn't wait for a dialog to close.
let looks = 0;
async function lookForUpdate(now) {
  if (document.hidden) return;
  const look = ++looks,
    tell = (...what) => look === looks && report(...what); // two can overlap, and only the later one says what it found
  if (now === true) {
    found.state = "checking"; // so that a tap on the button is seen to do something
    drawVersion();
  }
  try {
    const res = await fetch("version.txt?" + Date.now(), { cache: "no-store" }),
      latest = res.ok ? (await res.text()).trim() : "";
    if (!/^[0-9a-f]{12}$/.test(latest)) return tell("offline");
    if (latest === VERSION) return tell("latest", RELEASED);
    const { tried, at } = lastUpdate();
    if (now !== true && latest === tried && Date.now() - at < RETRY) return tell("waiting", found.released);
    // Fetches the page itself too, as it can arrive a little later. The reload then uses this copy, which src/sw.js keeps as well.
    const page = await (await fetch(location.href, { cache: "reload" })).text();
    const ready = page.includes(`"${latest}"`);
    if (ready) newer = latest;
    tell("waiting", ready ? /RELEASED = "([^"]+)"/.exec(page)?.[1] : "");
    if (!ready) return;
  } catch {
    return tell("offline");
  }
  if (now === true) return update(scrollY);
  if (!G && !$(".lesson, dialog[open]")) update(scrollY);
}
// The version on the first page of the home screen app, so that a teacher can see at a glance whether every iPad has the latest one. A tap shows more.
const SIGNS = {
  checking: ["Checking…", "M6 12h.01M12 12h.01M18 12h.01"],
  latest: ["Up to date", "M6 12.5l4 4 8-9"],
  waiting: ["Update waiting", "M12 6v7M12 17.5v.01"],
  offline: ["Can't check", "M9 9.5a3 3 0 1 1 3.5 3v1.5M12.5 17.8v.01"],
};
const clock = d => `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, "0")} ${d.getHours() < 12 ? "am" : "pm"}`;
function versionName(released) {
  const d = new Date(released);
  if (isNaN(d)) return "Not known";
  return `${d.getDate()} ${"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[d.getMonth()]}, ${clock(d)}`;
}
const versionSign = () => svgEl(`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"/><path d="${SIGNS[found.state][1]}"/></svg>`, `version-sign ${found.state}`);
function versionLine() {
  if (!found.at) lookForUpdate();
  checkOffline();
  const b = el("button", { class: "version-line", onclick: showVersion });
  fillVersionLine(b);
  return b;
}
// Once everything is saved for offline, there's a second sign after the words.
function fillVersionLine(b) {
  b.replaceChildren(versionSign(), `Version ${versionName(RELEASED)} · ${SIGNS[found.state][0]}`);
  if (offline.state !== "saved") return;
  const sign = offlineSign();
  sign.setAttribute("role", "img");
  sign.ariaLabel = "Ready to use offline";
  b.append(sign);
}
function showVersion() {
  const d = el("dialog", { class: "light version-panel" });
  fillVersionPanel(d);
  openWindow(d);
  lookForUpdate();
  checkOffline(); // games save files too as they're played
}
function fillVersionPanel(d) {
  const { state, released, at } = found,
    rows = {
      "This device": versionName(RELEASED),
      Latest: state === "offline" ? "Not known" : state === "checking" ? "Checking…" : versionName(released),
      "Last checked": !at ? "Not yet" : Date.now() - at < 60000 ? "Just now" : clock(new Date(at)),
      Screen: `${innerWidth} × ${innerHeight}`,
    },
    note = {
      offline: "Check that this device is connected to the internet.",
      // The new page can take a few minutes to arrive everywhere.
      waiting: released ? "" : "It's nearly ready. Try again in a few minutes.",
    }[state];
  const saving = el("div", { class: "offline" });
  fillOffline(saving);
  d.replaceChildren(
    el("h2", {}, "About this app"),
    el("p", { class: "version-now" }, versionSign(), SIGNS[state][0]),
    note ? el("p", {}, note) : "",
    el("dl", {}, ...Object.entries(rows).map(([name, value]) => el("div", {}, el("dt", {}, name), el("dd", {}, value)))),
    sharedSwitch(),
    saving,
    el(
      "div",
      { class: "row" },
      el("button", { class: "btn main", onclick: () => lookForUpdate(true) }, state === "waiting" ? "Update now" : "Check again"),
      el("button", { class: "btn", onclick: () => d.close() }, "Close"),
    ),
  );
}
function drawVersion() {
  const line = $(".version-line"),
    panel = $(".version-panel");
  if (line) fillVersionLine(line);
  if (panel) fillVersionPanel(panel);
}
// Opens the page that was showing before an update, or the one in the address. A page in words/ can ask for its set's worksheets, and one in lessons/ for its homework.
function openFirst() {
  if (clearShared()) return show({}); // a shared device, after a break
  const asked = location.search,
    { tried, at, place = placeAt(asked) } = lastUpdate(),
    s = sets.find(s => s.id === place.set);
  if (tried) sessionStorage.setItem(UPDATE, JSON.stringify({ tried, at }));
  show(place);
  if (place.y != null) scrollTo(0, place.y);
  if (s && new URLSearchParams(asked).has("worksheets")) chooseSheet(s);
  const homework = new URLSearchParams(asked).get("homework");
  if (lessonAt(homework)) chooseHomework(LEARN_TABS.find(([id]) => id === tabOf(homework))[4](), homework);
}
history.scrollRestoration = "manual"; // or the browser scrolls to where the page before was
document.addEventListener("visibilitychange", lookForUpdate);
addEventListener("online", lookForUpdate); // a device that was asleep can take a moment to connect
setInterval(lookForUpdate, 5 * 60 * 1000);
