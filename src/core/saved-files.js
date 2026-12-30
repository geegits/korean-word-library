/* ---------- pictures, audio and the page, kept on the device ---------- */
// src/sw.js does the keeping. The pages in words/ start it too, from pages.py. It's left out of the word editor's preview, which always shows the newest files.
if (location.pathname === "/" && navigator.serviceWorker) {
  navigator.serviceWorker.register("sw.js").catch(() => {}); // the site works without it
  addEventListener("load", () => setTimeout(dropOldFiles, 5000));
}
// Every picture, recording and drawing that the games and lessons use.
function everyFile() {
  const words = [...sets.flatMap(s => [...s.pairs, ...(s.distractors || [])]), ...LESSON_WORDS],
    pictures = [...sets.flatMap(s => [s.cover, s.diagram?.img]), ...words.map(p => p.img)];
  return new Set([...pictures, ...Object.values(CLIPS), ...Object.keys(ART).map(drawing)].filter(Boolean).map(file => new URL(file, location.href).href));
}
// Deletes kept files that nothing uses any more.
async function dropOldFiles() {
  try {
    const cache = await caches.open("files"),
      used = everyFile();
    for (const { url } of await cache.keys()) if (!used.has(url)) await cache.delete(url);
  } catch {}
}

/* ---------- making everything available offline ---------- */
// A button in the version panel, in updates.js, saves every file in advance. Nothing is ever fetched without a tap, not even new files or the
// rest after an interruption, as the device could be using someone's mobile data by then. The owner chose this.
const ALL_FILES = 49, // about how many megabytes that is. A test says when it's out of date.
  ALL_FILES_OLDER = 104; // on a device that can't show the lighter pictures
// state: "unknown", "no", "saving", "stopped" part of the way, "full" if the device has no space left, "saved", or
// "new" if there are more files since then. size: how many bytes the new ones are, once that's known.
const offline = { state: "unknown", done: 0, total: 1, size: 0 };
function reportOffline(state) {
  offline.state = state;
  drawVersion();
}
async function notKept(cache) {
  const kept = new Set((await cache.keys()).map(r => r.url)),
    files = [...everyFile()],
    missing = files.filter(url => !kept.has(url));
  Object.assign(offline, { total: files.length, done: files.length - missing.length });
  return missing;
}
const pageKept = async () => !!(await caches.match("/", { cacheName: "page" }));
// The preference "offline" is "started" after the first tap, and "saved" once everything has been.
async function checkOffline() {
  if (["saving", "full"].includes(offline.state) || !window.caches) return;
  try {
    const missing = await notKept(await caches.open("files")),
      all = !missing.length && (await pageKept());
    if (offline.state === "saving") return; // the button was tapped in the meantime
    reportOffline(all ? "saved" : { started: "stopped", saved: "new" }[prefs.get("offline")] || "no");
    if (offline.state === "new") await measure(missing);
  } catch {} // some private windows don't allow it, and then there's no button
}
// Asks how big the new files are, without fetching them.
async function measure(files) {
  const left = [...files];
  let size = 0;
  const askSome = async () => {
    while (left.length) {
      const res = await fetch(left.pop(), { method: "HEAD" });
      size += res.ok ? +res.headers.get("content-length") : NaN;
    }
  };
  await Promise.all([1, 2, 3, 4].map(askSome)).catch(() => (size = 0));
  offline.size = size || 0;
  if (offline.state === "new") drawVersion();
}
async function saveEverything() {
  if (offline.state === "saving") return;
  reportOffline("saving");
  let problem = "";
  try {
    const cache = await caches.open("files"),
      missing = await notKept(cache);
    drawOffline();
    const fetchSome = async () => {
      while (true) {
        while (G) await new Promise(r => setTimeout(r, 1000)); // so that a game stays smooth
        // Only after the wait, as the others may have taken the last files, or stopped, in the meantime.
        const url = !problem && missing.pop();
        if (!url) return;
        try {
          const res = await fetch(url, { priority: "low" });
          if (res.status !== 200) throw new Error("file " + res.status);
          await cache.put(url, res);
          offline.done++;
          drawOffline();
        } catch (e) {
          problem = e.name === "QuotaExceededError" ? "full" : "stopped";
        }
      }
    };
    await Promise.all([1, 2, 3, 4].map(fetchSome));
    // The page is kept too, by src/sw.js, usually long before this.
    if (!problem && !(await pageKept())) {
      await fetch("/");
      if (!(await pageKept())) problem = "stopped";
    }
  } catch {
    problem = "stopped";
  }
  if (!problem) prefs.set("offline", "saved");
  reportOffline(problem || "saved");
}
// From the button. The browser is asked not to clear the files when the device is short of space.
function makeOffline() {
  if (prefs.get("offline") !== "saved") prefs.set("offline", "started");
  navigator.storage?.persist?.().catch(() => {});
  saveEverything();
}
// The part of the version panel about this. It's drawn on its own while files arrive, so that the panel's other buttons stay put.
function fillOffline(box) {
  const { state, done, total, size } = offline,
    count = total - done,
    percent = Math.floor((done / total) * 100),
    button = text => el("button", { class: "btn", onclick: makeOffline }, text);
  box.hidden = state === "unknown";
  box.replaceChildren(
    ...{
      unknown: () => [],
      no: () => [
        button("Make available offline"),
        el("p", {}, `Saves every word set and lesson on this device, so they work without the internet. It's about ${showsAvif ? ALL_FILES : ALL_FILES_OLDER} MB, so use wifi.`),
      ],
      saving: () => [
        el("progress", { max: 100, value: percent, "aria-label": "Saving" }),
        el("p", {}, `Saving… ${percent}%. Keep the app open.`),
      ],
      stopped: () => [button("Carry on saving"), el("p", {}, `It stopped at ${percent}%. Check that this device is connected to the internet.`)],
      full: () => [button("Try again"), el("p", {}, `It stopped at ${percent}%, as this device has no space left.`)],
      new: () => [
        button("Save the new files"),
        el("p", {}, `${count === 1 ? "1 new file isn't" : `${count} new files aren't`} saved for offline yet${size ? `, ${megabytes(size)}` : ""}.`),
      ],
      saved: () => [el("p", { class: "offline-ready" }, offlineSign(), "Ready to use offline")],
    }[state](),
  );
}
const megabytes = size => (size < 1e6 ? "less than 1 MB" : `about ${Math.round(size / 1e6)} MB`);
const offlineSign = () => svgEl('<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"/><path d="M12 6v8M8.5 11l3.5 3.5 3.5-3.5M7.5 18h9"/></svg>', "version-sign latest");
function drawOffline() {
  const box = $(".offline"),
    percent = Math.floor((offline.done / offline.total) * 100);
  if (box && box.percent !== percent) fillOffline(box);
  if (box) box.percent = percent;
}
