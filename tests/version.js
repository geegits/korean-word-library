// Checks what the first page says about the version, and its panel, when a device is up to date, behind or offline.
// test_screens.py runs this on the first page. The answers from the website are made up here.
const problems = [];
const wait = ms => new Promise(done => setTimeout(done, ms));
const expect = (what, text, right) => {
  if (!text?.includes(right)) problems.push(`${what}: “${text}” doesn't have “${right}”`);
};
const line = () => document.querySelector(".version-line")?.textContent;
const panel = () => document.querySelector(".version-panel")?.innerText;
const mine = versionName(RELEASED);
const NEWER = "0123456789ab",
  THEIRS = "2030-03-04T05:06:00Z";
let answer = VERSION, // what version.txt says, or nothing when offline
  page = "",
  updates = 0;
const real = window.fetch;
window.fetch = async (address, ...how) => {
  const asksVersion = String(address).startsWith("version.txt");
  if (!asksVersion && address !== location.href) return real(address, ...how);
  if (!answer) throw new Error("offline");
  return new Response(asksVersion ? answer + "\n" : page);
};
update = () => !!newer && !!++updates; // instead of loading the page again
muted = true;

await wait(300);
document.querySelector(".friends button").click();
if (!DEVICE.app) {
  for (let i = 0; i < 50 && !document.querySelector(".doorways"); i++) await wait(100);
  if (!document.querySelector(".doorways")) problems.push("The first page didn't open");
  if (line()) problems.push("The version shows in a browser");
  return { problems };
}
for (let i = 0; i < 50 && !line(); i++) await wait(100); // the character's drawings have to arrive first
await wait(200);
expect("Up to date", line(), `Version ${mine} · Up to date`);

document.querySelector(".version-line").click();
await wait(100);
expect("The panel", panel(), "Up to date");
expect("The panel", panel(), "Just now");
expect("Not saved for offline", panel(), "Make available offline");
Object.assign(offline, { state: "saving", done: 45, total: 100 });
drawOffline();
expect("Saving", panel(), "Saving… 45%");
Object.assign(offline, { done: 97, size: 2.2e6 });
reportOffline("new");
expect("New files", panel(), "3 new files aren't saved for offline yet, about 2 MB.");
reportOffline("saved");
expect("Saved for offline", panel(), "Ready to use offline");
if (!document.querySelector(".version-line [aria-label='Ready to use offline']")) problems.push("The first page doesn't show that it's ready to use offline");
answer = "";
await lookForUpdate();
expect("Offline", line(), "Can't check");
expect("Offline", panel(), "connected to the internet");

// The new version is announced a little before its page arrives.
answer = NEWER;
page = "the old page";
await lookForUpdate();
expect("Nearly ready", line(), `Version ${mine} · Update waiting`);
expect("Nearly ready", panel(), "Try again in a few minutes");
page = `VERSION = "${NEWER}", RELEASED = "${THEIRS}"`;
await lookForUpdate();
expect("Waiting", panel(), versionName(THEIRS));
if (updates) problems.push("It updated while the panel was open");
[...document.querySelectorAll(".version-panel button")].find(b => b.textContent === "Update now")?.click();
await wait(100);
if (updates !== 1) problems.push(`Update now updated ${updates} times`);

// A strange answer, such as a school network's own sign-in page, isn't a new version.
answer = "<html>";
await lookForUpdate();
expect("A strange answer", line(), "Can't check");
return { problems };
