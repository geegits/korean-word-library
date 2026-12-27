// Checks that the browser's back button, which is also the one on Android, goes back one step at a time in a lesson.
// test_screens.py runs this on the first page, and on a lesson opened from a link.
const problems = [];
const wait = ms => new Promise(done => setTimeout(done, ms));
const linked = !!location.search;
const lesson = LESSONS.vowels;
const app = document.querySelector("#app");
const title = () => app.querySelector("h1")?.textContent || "";
const part = () => app.querySelectorAll(".lesson-dots .on").length;
const step = () => history.state?.step || 0;
// find gives the button, which can take a while to appear when the computer is busy.
const press = async find => {
  for (let i = 0; i < 60 && !find(); i++) await wait(50);
  find().click();
  await wait(150);
};
const back = async (n = 1) => {
  history.go(-n);
  await wait(150);
};
const next = () => app.querySelector(".lesson-foot .main");
const expect = (what, found, right) => {
  if (found !== right) problems.push(`${what}: ${found}, not ${right}`);
};
muted = true;
if (!linked) {
  await press(() => app.querySelector(".friends button"));
  await press(() => app.querySelector(".doorway.learn"));
  await press(() => app.querySelector(".lesson-card"));
}
const start = history.length;
expect("The first step", title(), lesson.name);
await press(() => next());
const second = app.querySelector(".lesson-screen").textContent;
await press(() => next());
expect("Steps in the history", history.length - start, 2);
expect("After two steps", step(), 2);
await back();
expect("Back to the second step", app.querySelector(".lesson-screen")?.textContent, second);
await press(() => app.querySelector('.lesson-foot [aria-label="Back"]'));
expect("The page's own Back", `${step()} ${title()} ${part()}`, `0 ${lesson.name} 1`);
await press(() => next());
await press(() => next());
expect("Forward again adds no extra pages", history.length - start, 2);

// From the end, back returns to the last question, and starting again goes back to the first step.
for (let i = 0; i < 20 && !app.querySelector(".lesson-end, .lesson-stars"); i++) {
  next().disabled = false;
  await press(() => next());
}
if (!app.querySelector(".lesson-end, .lesson-stars")) problems.push("The lesson doesn't end");
await back();
expect("Back from the end", `${part()} ${next()?.textContent}`, "4 Finish");
if (app.querySelector(".lesson-dots").style.visibility) problems.push("The dots are missing after going back from the end");
next().disabled = false;
await press(() => next());
await press(() => [...app.querySelectorAll("button")].find(b => b.textContent === "Do it again"));
expect("Do it again", `${step()} ${title()}`, `0 ${lesson.name}`);

// The Learn button leaves from any step, and the lesson isn't left behind in the history.
await press(() => next());
await press(() => next());
await press(() => app.querySelector(".top-bar .back"));
await wait(150);
expect("Learn", `${location.search} ${title()} ${history.state?.trail?.length}`, `?learn=lessons Learn sounds ${linked ? 0 : 1}`);
if (!linked) {
  await press(() => app.querySelector(".lesson-card"));
  await back();
  expect("Back from the first step", title(), "Learn sounds");
  await back();
  expect("Back from the list", title(), "What do you want to do?");
}
return { problems };
