// Checks the Shared device switch: after 15 minutes without a tap, the next student starts afresh. test_screens.py runs this.
const problems = [];
const check = (what, ok) => ok || problems.push(what);
const minutes = n => skip(n * 60 * 1000);
// While it's asleep, or in another app, nothing on the page runs, so nothing is cleared until someone comes back.
let asleep = false;
Object.defineProperty(document, "hidden", { get: () => asleep });
const sleep = async n => {
  asleep = true;
  await minutes(n);
  asleep = false;
};
const tap = () => document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
const comeBack = () => document.dispatchEvent(new Event("visibilitychange", { bubbles: true }));
muted = true;
update = () => false;
const lesson = lessonIds()[0],
  newest = lessonIds().at(-1);
const leaveThings = () => {
  chosen = "hanok";
  prefs.set("theme", "hanok");
  prefs.set("learn-" + lesson, 3);
  prefs.set("learn-" + newest, 2);
  sets[0].best = { quiz: { n: 8, s: 8, t: 9 } };
  sets[0].last = "quiz";
  muted = true;
  prefs.set("muted", 1);
  saveBest();
};
const kept = () => pickedStyle() === "hanok" && starsFor(lesson) === 3 && starsFor(newest) === 2 && muted && prefs.get("muted") === "1" && !!sets[0].best.quiz && prefs.get("best").includes("quiz");
const cleared = () => !pickedStyle() && !muted && !prefs.get("muted") && !sets[0].last && !starsFor(lesson) && !starsFor(newest) && !sets[0].best.quiz && !prefs.get("best");
const choosing = () => !!document.querySelector(".friends") && !document.querySelector(".doorways, dialog[open]") && !G;

await until(() => document.querySelector(".friends button"));
leaveThings();
prefs.set("offline", "saved");
if (!DEVICE.app) {
  prefs.set("shared", 1);
  tap();
  await sleep(60);
  comeBack();
  tap();
  check("A browser cleared something", kept());
  return { problems };
}
home();
tap();
await sleep(60);
comeBack();
tap();
check("It cleared a device that isn't shared", kept());

document.querySelector(".version-line").click();
const button = () => document.querySelector(".shared .switch");
check("The switch isn't off to start with", button().getAttribute("aria-checked") === "false");
button().click();
check("The switch doesn't turn on", button().getAttribute("aria-checked") === "true" && isShared());
fillVersionPanel(document.querySelector(".version-panel"));
check("The switch doesn't stay on", button().getAttribute("aria-checked") === "true");
check("Turning it on cleared something", kept());
document.querySelector(".version-panel").close();

// Taps keep it going, however long the lesson.
for (let i = 0; i < 5; i++) {
  await sleep(14);
  comeBack();
  tap();
}
check("It cleared while someone was using it", kept());

// From a page with a window open, when someone comes back to it.
learnPage();
document.querySelector(".print-all").click();
await sleep(16);
check("It cleared while it was asleep", kept());
comeBack();
check("It didn't clear after a break", cleared());
check("It didn't go back to choosing a character", choosing());
check("The switch turned itself off", isShared());
check("It forgot what's saved for offline", prefs.get("offline") === "saved");

// Left on the screen, it clears by itself, but not before.
leaveThings();
tap();
learnPage();
await minutes(14);
check("It cleared too soon", kept());
await minutes(2);
check("It didn't clear by itself", cleared() && choosing());

// From a game, when a tap is the first thing to happen.
leaveThings();
tap();
play(sets.find(s => gamesFor(s).includes("quiz")), "quiz");
await settled();
check("The game didn't open", !!G);
await sleep(16);
tap();
check("A tap after a break didn't clear", cleared() && choosing());

// With nothing left to clear, choosing a character isn't interrupted.
const tiles = document.querySelector(".friends");
await sleep(16);
tap();
check("It drew the page again for nothing", tiles.isConnected);

// When the app is closed, then opened again.
leaveThings();
tap();
await sleep(5);
lastTap = +prefs.get("tapped");
check("The time of the last tap wasn't saved", Math.abs(Date.now() - lastTap - 5 * 60 * 1000) < 11000);
openFirst();
check("Opening it soon after cleared something", kept());
await sleep(11);
learnPage();
openFirst();
check("Opening it after a break didn't clear", cleared() && choosing());

// Turned off again, it keeps everything.
prefs.set("shared", 0);
leaveThings();
await sleep(60);
tap();
check("It cleared after being turned off", kept());
return { problems };
