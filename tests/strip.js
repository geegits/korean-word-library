// Checks the strip that offers to add the games to a phone's or tablet's home screen. test_screens.py runs this on the first page.
const problems = [];
const wait = ms => new Promise(done => setTimeout(done, ms));
const expect = (what, found, right) => {
  if (found !== right) problems.push(`${what}: ${found}, not ${right}`);
};
const app = document.querySelector("#app");
const strip = () => app.querySelector(".add-strip");
const box = () => !!app.querySelector(".add-home")?.checkVisibility();
const doors = async () => {
  for (let i = 0; i < 60 && !app.querySelector(".doorways"); i++) await wait(50);
  await wait(100);
};
muted = true;
app.querySelector(".friends button").click();
await doors();
expect("On a computer, the strip", !!strip(), false);
expect("On a computer, the box", box(), false);

Object.defineProperty(navigator, "maxTouchPoints", { value: 5 }); // as an iPad says
home();
await doors();
expect("The first page's strip", !!strip(), !DEVICE.app);
expect("The box, with the strip", box(), false);
if (DEVICE.app) return { problems };
const line = strip().querySelector("b");
if (line.offsetHeight > 24) problems.push(`The strip's words take more than one line: ${line.textContent}`);
strip().querySelector(".btn").click();
await wait(100);
expect("The guide", !!document.querySelector("dialog.guide")?.open, true);
document.querySelector("dialog.guide").close();

menu(sets[0]);
await wait(400);
expect("A word set's strip", !!strip(), true);
if (document.documentElement.scrollHeight > innerHeight) problems.push("The map no longer fits the screen");
strip().querySelector(".strip-close").click();
await wait(100);
expect("The strip, once closed", !!strip(), false);
menu(sets[1]);
expect("Another set's strip", !!strip(), false);
home();
await doors();
expect("The first page's strip, once closed", !!strip(), false);
expect("The box, without the strip", box(), true);
return { problems };
