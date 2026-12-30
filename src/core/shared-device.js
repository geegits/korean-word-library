/* ---------- shared devices ---------- */
// For devices that several students use, such as a school's iPads. A teacher turns this on in the version panel, once on each device,
// in the home screen app. After a while without a tap, the stars, best scores and character are cleared, ready for someone else.
const SHARED_BREAK = 15 * 60 * 1000;
const isShared = () => isApp() && prefs.get("shared") === "1";
let lastTap = +prefs.get("tapped") || 0;
// The time is saved too, for when the app is closed and opened again, but not for every tap in a fast game.
function keepTime() {
  const now = Date.now();
  if (Math.abs(now - (+prefs.get("tapped") || 0)) > 10000) prefs.set("tapped", now);
  lastTap = now;
}
const lessonIds = () => Object.keys({ ...LESSONS, ...STEP_LESSONS });
// Clears what the last student left, if it's been long enough, and says whether it did.
function clearShared() {
  if (!isShared() || Math.abs(Date.now() - lastTap) < SHARED_BREAK) return false;
  if (!pickedStyle() && !muted && !sets.some(s => Object.keys(s.best).length) && !lessonIds().some(starsFor)) return false; // there's nothing to clear
  for (const s of sets) {
    s.best = {};
    delete s.last;
  }
  hasWalked = false;
  chosen = "";
  showEnglish = true;
  showSaid = false;
  muted = false; // or the next student wouldn't know why there's no sound
  prefs.remove("muted");
  prefs.remove("best");
  prefs.remove("theme");
  for (const id of lessonIds()) prefs.remove("learn-" + id);
  keepTime();
  return true;
}
// Goes back to choosing a character, from wherever the last student was.
function freshStart() {
  if (!clearShared()) return false;
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  for (const id in leftAt) delete leftAt[id];
  home();
  return true;
}
function sharedSwitch() {
  const b = el(
    "button",
    {
      class: "switch",
      role: "switch",
      "aria-checked": isShared(),
      "aria-label": "Shared device",
      onclick: () => {
        prefs.set("shared", isShared() ? 0 : 1);
        keepTime();
        b.setAttribute("aria-checked", isShared());
      },
    },
    el("span", {}, el("b", {}, "Shared device"), el("small", {}, "Clears stars, scores and character after 15 minutes without use")),
    el("i"),
  );
  return el("div", { class: "shared" }, b);
}
// The app can be left open for days, so this looks when someone comes back to it, and once a minute while it's on the screen.
if (isApp()) {
  addEventListener("visibilitychange", () => document.hidden || freshStart());
  setInterval(() => document.hidden || freshStart(), 60 * 1000);
  for (const kind of ["pointerdown", "keydown", "click"]) {
    addEventListener(
      kind,
      () => {
        if (!isShared()) return;
        freshStart(); // in case this tap is the first thing to happen after a break
        keepTime();
      },
      true,
    );
  }
}
