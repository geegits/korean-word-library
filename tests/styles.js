// Checks that a tap on a character always counts, even if its pictures are slow to come. test_screens.py runs this.
const problems = [];
const check = (what, ok) => ok || problems.push(what);
// Pictures come only when they're let in.
let letIn;
const slowly = () => {
  const here = new Promise(done => (letIn = done));
  HTMLImageElement.prototype.decode = () => here;
};
const names = Object.keys(THEMES);
const tile = id => [...document.querySelectorAll(".friends button")][names.indexOf(id)];
const list = () => document.querySelector(".friends");
const style = () => `${prefs.get("theme")} ${document.documentElement.dataset.theme}`;
const using = id => style() === `${id} ${id}`;
const title = () => document.querySelector("#app h1")?.textContent;
const open = () => {
  document.querySelector(".style-button").click();
  slowly();
};
const button = () => document.querySelector(".style-button img").getAttribute("src");
muted = true;

// The first time, there's nothing to close.
await until(() => tile("moon"));
slowly();
tile("moon").click();
check("The first choice doesn't show that it's waiting", list().getAttribute("aria-busy") === "true");
letIn();
await until(() => document.querySelector(".doorways"));
check("The first choice wasn't used", using("moon"));

// While it waits, it shows that, and another character can be tapped instead.
open();
check("It looks busy before a tap", !list().hasAttribute("aria-busy"));
tile("hanok").click();
check("It doesn't show that it's waiting", list().getAttribute("aria-busy") === "true" && getComputedStyle(tile("hanok").querySelector("i")).animationName === "hop");
check("It changed before the pictures came", using("moon"));
const first = letIn;
slowly();
tile("palace").click();
first();
await skip(100);
check("It used the first of two taps", using("moon") && !!list());
letIn();
await until(() => !document.querySelector("dialog"));
check("It didn't use the second of two taps", using("palace"));

// Closing the window early keeps the choice, and the page is drawn with it.
for (const [id, close] of [
  ["jeju", () => [...document.querySelectorAll("dialog .btn")].at(-1).click()],
  ["cat", () => document.querySelector("dialog").close()],
]) {
  open();
  tile(id).click();
  close();
  check(`Closing didn't use ${id}`, await soon(() => using(id) && button().includes(`${id}-friend-small`), 5000));
  const old = document.querySelector(".doorways");
  letIn();
  await skip(2000);
  check(`The page was drawn twice for ${id}`, old.isConnected);
}

// Closing it without a tap changes nothing.
open();
document.querySelector("dialog").close();
await skip(2000);
check("Closing without a tap changed the style", using("cat"));

// The back button leaves the page, so the choice is kept but the old page mustn't come back.
document.querySelector(".doorway.learn").click();
await until(() => document.querySelector(".lesson-card"));
open();
tile("soccer").click();
history.back();
await until(() => document.querySelector(".doorways"));
letIn();
await skip(2000);
check("Going back lost the choice", using("soccer") && button().includes("soccer-friend-small"));
check("The old page came back", title() === "What do you want to do?" && !!document.querySelector(".doorways"));
return { problems };
