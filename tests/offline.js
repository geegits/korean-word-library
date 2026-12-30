// Checks the copy of the page that src/sw.js keeps: that it opens when the internet is missing or slow, that it never stops a new version
// from arriving, and that src/sw-reset.js gets rid of it. test_screens.py runs this on the first page, with a pretend website that can be
// changed while it's open. Each visit is in a frame, which a browser opens in the same way as a tab. It has a few parts, each with a pretend website of its own, which
// run at the same time, as much of this is waiting.
const problems = [],
  log = [];
const pretend = changes => fetch("/pretend?" + encodeURIComponent(JSON.stringify(changes)), { cache: "no-store" });
const version = letter => letter.repeat(12);
const letterIn = html => /VERSION = "(\w)\1{11}"/.exec(html || "")?.[1];
const copy = async () => letterIn(await (await caches.match("/", { cacheName: "page" }))?.text());
// These answers come later, unlike those that clock.js waits for. The slow internet is real here, so nothing skips it.
async function until(right, ms = 8000) {
  for (const end = Date.now() + ms; Date.now() < end; await wait(50)) if (await right()) return true;
  return false;
}
function expect(what, is, right) {
  log.push(`${what}: ${is}`);
  if (is !== right) problems.push(`${what}: ${is}, not ${right}`);
}
let visits = 0;
// Opens the website and says which version it is, or what else the page shows, and how long that took.
async function visit(look = () => {}, patience = 8000) {
  const frame = document.createElement("iframe"),
    began = Date.now();
  frame.style.cssText = "position:fixed;inset:0;width:1000px;height:700px";
  frame.src = "/?visit=" + ++visits;
  const opened = new Promise(done => (frame.onload = () => done(true)));
  document.body.append(frame);
  let page = null;
  if (await Promise.race([opened, wait(patience)])) {
    try {
      page = frame.contentDocument;
    } catch {} // the browser's own page about an error
  }
  const ms = Date.now() - began,
    seen = page?.querySelector("script") ? letterIn(page.documentElement.outerHTML) : page?.body?.textContent.trim() || "nothing";
  if (page) await look(page);
  frame.remove();
  return { seen, ms };
}
muted = true;

// The first visit leaves a copy, without a second one.
expect("The first visit keeps a copy", await until(async () => navigator.serviceWorker.controller && (await copy()) === "a"), true);
await visit(page => until(() => page.querySelector(".friends img")?.complete)); // keeps the drawings too
expect("The drawings are kept as well", await until(async () => (await (await caches.open("files")).keys()).length > 0), true);

let went;

if (DEVICE.part === "offline") {
  await pretend({ internet: "off" }).catch(() => {});
  // A picture that isn't kept has a placeholder, until the internet is back.
  const unseen = pic(sets[9].pairs[0]),
    picture = unseen.firstChild,
    address = picture.src;
  document.body.append(unseen);
  expect("A picture that isn't kept has a placeholder", await until(() => picture.src === ASLEEP && picture.naturalWidth > 0), true);
  went = await visit(async page => {
    const ready = () => [...page.querySelectorAll(".friends img")].some(im => im.complete && im.naturalWidth);
    expect("The first page is drawn offline", await until(ready), true);
  });
  expect("Offline", went.seen, "a");

  await pretend({ internet: "on" });
  dispatchEvent(new Event("online"));
  expect("The picture comes back", await until(() => picture.src === address && picture.naturalWidth > 0), true);
  unseen.remove();

  // Saving everything in advance, with fewer files than usual so that it's quick.
  const all = [...everyFile()],
    savedFiles = async () => new Set((await (await caches.open("files")).keys()).map(r => r.url)),
    some = new Set([...all.filter((_, i) => i % 12 === 0), ...LESSON_WORDS.map(p => new URL(p.img, location.href).href)]);
  let kept = await savedFiles();
  expect("Lesson pictures are on the list", LESSON_WORDS.length > 0 && LESSON_WORDS.every(p => all.includes(new URL(p.img, location.href).href)), true);
  const list = everyFile;
  everyFile = () => some;
  await checkOffline();
  expect("Before saving", offline.state, "no");
  await pretend({ internet: "off" }).catch(() => {});
  await saveEverything();
  expect("Without internet, saving stops", offline.state, "stopped");
  await pretend({ internet: "on" });
  prefs.set("offline", "started");
  const before = await savedFiles();
  dispatchEvent(new Event("online"));
  document.dispatchEvent(new Event("visibilitychange"));
  await checkOffline();
  await wait(500);
  // Not how many there are, as the clean-up may have deleted some that this shorter list doesn't have.
  expect("Files fetched without a tap", [...(await savedFiles())].filter(url => !before.has(url)).length, 0);
  expect("Before a second tap", offline.state, "stopped");
  await saveEverything();
  expect("After it", offline.state, "saved");
  kept = await savedFiles();
  expect("Files that weren't saved", [...some].filter(url => !kept.has(url)).length, 0);
  await dropOldFiles();
  kept = await savedFiles();
  expect("Files the clean-up deleted by mistake", [...some].filter(url => !kept.has(url)).length, 0);
  // A new version with another picture is noticed and measured, but not fetched until it's asked for.
  const extra = all.find(url => !some.has(url) && !kept.has(url));
  some.add(extra);
  await checkOffline();
  expect("With a new file", offline.state, "new");
  expect("Its size", offline.size, (await (await fetch(extra + "?size")).blob()).size);
  expect("It's fetched without a tap", (await savedFiles()).has(extra), false);
  await saveEverything();
  expect("After another tap", offline.state, "saved");

  // Playing a game while the last few files are waiting. There are always fewer of them than the four that fetch.
  const realFetch = fetch,
    realCaches = caches.open.bind(caches);
  let asked = [];
  fetch = (url, ...more) => (asked.push(String(url)), realFetch(url, ...more));
  const saveAfterGame = async count => {
    const added = all.filter(url => !some.has(url)).slice(0, count);
    added.forEach(url => some.add(url));
    asked = [];
    G = {};
    const saving = saveEverything();
    await wait(300);
    expect("Files fetched during a game", asked.length, 0);
    G = null;
    await saving;
    return added;
  };
  for (const count of [1, 3]) {
    const added = await saveAfterGame(count);
    expect(`After a game, with ${count} left`, offline.state, "saved");
    expect("Each file is fetched once", asked.sort().join(" "), added.sort().join(" "));
    expect("The count", offline.done, offline.total);
  }
  // A device with no space left.
  caches.open = async name => {
    const cache = await realCaches(name);
    return { keys: () => cache.keys(), put: () => Promise.reject(new DOMException("", "QuotaExceededError")) };
  };
  await saveAfterGame(1);
  expect("With no space left", offline.state, "full");
  caches.open = realCaches;
  await saveEverything();
  expect("Once there's space", offline.state, "saved");
  fetch = realFetch;
  prefs.set("offline", "");
  everyFile = list;
}

if (DEVICE.part === "new versions") {
  await pretend({ version: version("b") });
  went = await visit();
  expect("A new version opens at once", went.seen, "b");
  expect("It's kept", await until(async () => (await copy()) === "b"), true);

  await pretend({ page: "error", version: version("e") });
  expect("When the website has an error", (await visit()).seen, "b");
  await pretend({ page: "sign in" });
  expect("A school's sign-in page still shows", (await visit()).seen, "Sign in to the school's wifi");
  expect("Neither is kept", await copy(), "b");

  // Update now: the new page is kept before the reload, so slow internet can't bring back the old one.
  let updated = 0;
  update = () => !!newer && !!++updated; // instead of loading the page again
  await pretend({ page: "right", version: version("f") });
  await lookForUpdate(true);
  expect("Update now updates", updated, 1);
  expect("Update now replaces the copy first", await copy(), "f");

  // A version so broken that nothing in it runs, not even its own check for updates.
  await pretend({ page: "broken", version: version("0") });
  const works = page => !!page.querySelector(".friends, .doorways");
  let working;
  await visit(async page => (working = await until(() => works(page), 1500)));
  expect("The broken version works", working, false);
  await pretend({ page: "right", version: version("1") });
  went = await visit(async page => (working = await until(() => works(page))));
  expect("Its fix arrives on the next visit", went.seen, "1");
  expect("The fix works", working, true);
}

if (["slow", "stalled"].includes(DEVICE.part)) {
  const internet = DEVICE.part;
  await pretend({ internet, version: version("b") });
  went = await visit();
  expect(`With ${internet} internet`, went.seen, "a");
  expect(`With ${internet} internet, it opens after about 5 seconds (${went.ms})`, went.ms > 4500 && went.ms < 7000, true);
  expect(`With ${internet} internet, the new one is kept for next time`, await until(async () => (await copy()) === "b"), true);
  await pretend({ internet: "off" }).catch(() => {});
  expect(`After ${internet} internet, the one that was kept opens`, (await visit()).seen, "b");
}

if (DEVICE.part.startsWith("reset")) {
  // The reset, from the usual file, or from one with a mistake that stops every page from opening. Browsers look for a new file by
  // themselves about a second after a visit.
  const slowVisit = () => visit(() => wait(1500), 2000);
  const [from, letter] = DEVICE.part === "reset" ? ["usual", "2"] : ["faulty", "3"];
  await pretend({ worker: from });
  const arrived = async () => (from === "usual" ? (await slowVisit(), await copy()) : (await slowVisit()).seen === "nothing");
  expect(`The ${from} file arrives`, !!(await until(arrived, 15000)), true);
  await pretend({ worker: "reset", version: version(letter) });
  let opened = 0;
  do went = await slowVisit();
  while (++opened < 5 && ((await caches.has("page")) || went.seen !== letter));
  expect(`After the reset from the ${from} file, the newest version opens`, went.seen, letter);
  expect(`After the reset from the ${from} file, the copy is gone`, await caches.has("page"), false);
  expect(`After the reset from the ${from} file, the pictures are kept`, (await (await caches.open("files")).keys()).length > 0, true);
  log.push(`visits needed: ${opened}`);
}
return { problems, log };
