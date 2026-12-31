// Checks what the first page says about the version, and its panel, when a device is up to date, behind or offline.
// test_screens.py runs this on the first page. The answers from the website are made up here.
const problems = [];
const expect = async (what, find, right) => {
  if (!(await soon(() => find()?.includes(right), 5000))) problems.push(`${what}: “${find()}” doesn't have “${right}”`);
};
const line = () => document.querySelector(".version-line")?.textContent;
const panel = () => document.querySelector(".version-panel")?.innerText;
const mine = versionName(RELEASED);
// Without a Z, these are the time where the Mac is.
for (const [released, right] of [["2030-03-04T05:06:00", "4 Mar, 5:06 am"], ["2030-12-31T12:00:00", "31 Dec, 12:00 pm"], ["2030-01-01T00:09:00", "1 Jan, 12:09 am"], ["", "Not known"]])
  if (versionName(released) !== right) problems.push(`${released} is shown as ${versionName(released)}, not ${right}`);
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

await until(() => document.querySelector(".friends button"));
document.querySelector(".friends button").click();
if (!DEVICE.app) {
  await until(() => document.querySelector(".doorways"));
  if (line()) problems.push("The version shows in a browser");
  return { problems };
}
await until(line); // the character's drawings have to arrive first
await expect("Up to date", line, `Version ${mine} · Up to date`);

document.querySelector(".version-line").click();
await expect("The panel", panel, "Up to date");
await expect("The panel", panel, "Just now");
await expect("Not saved for offline", panel, "Make available offline");
Object.assign(offline, { state: "saving", done: 45, total: 100 });
drawOffline();
await expect("Saving", panel, "Saving… 45%");
Object.assign(offline, { done: 97, size: 2.2e6 });
reportOffline("new");
await expect("New files", panel, "3 new files aren't saved for offline yet, about 2 MB.");
reportOffline("saved");
await expect("Saved for offline", panel, "Ready to use offline");
if (!document.querySelector(".version-line [aria-label='Ready to use offline']")) problems.push("The first page doesn't show that it's ready to use offline");
answer = "";
await lookForUpdate();
await expect("Offline", line, "Can't check");
await expect("Offline", panel, "connected to the internet");

// An older answer that arrives after a newer one is ignored.
answer = VERSION;
const older = lookForUpdate();
answer = "";
await Promise.all([older, lookForUpdate()]);
if (found.state !== "offline") problems.push(`An older answer replaced a newer one: ${found.state}`);

// The new version is announced a little before its page arrives.
answer = NEWER;
page = "the old page";
await lookForUpdate();
await expect("Nearly ready", line, `Version ${mine} · Update waiting`);
await expect("Nearly ready", panel, "Try again in a few minutes");
page = `VERSION = "${NEWER}", RELEASED = "${THEIRS}"`;
await lookForUpdate();
await expect("Waiting", panel, versionName(THEIRS));
if (updates) problems.push("It updated while the panel was open");
[...document.querySelectorAll(".version-panel button")].find(b => b.textContent === "Update now")?.click();
await soon(() => updates, 5000);
if (updates !== 1) problems.push(`Update now updated ${updates} times`);

// A strange answer, such as a school network's own sign-in page, isn't a new version.
answer = "<html>";
await lookForUpdate();
await expect("A strange answer", line, "Can't check");
return { problems };
