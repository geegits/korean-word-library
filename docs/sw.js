/* Keeps pictures, art and audio on the device, so that they show at once on later visits, and a copy of the page, for when the internet
   is slow or missing. build.py copies this to docs/sw.js, as it has to be a file of its own. src/core/saved-files.js starts it.
   The page always comes from the internet when it can, so that a mistake in one version can't stop the next from arriving. The kept copy
   is only for when it can't. version.txt is never kept. If this file itself goes wrong, src/sw-reset.js takes its place. */
const KEPT = "files", // saved-files.js uses this name too
  PAGE = "page", // sw-reset.js uses this name too
  PATIENCE = 5000, // how long to wait for the page before showing the kept copy
  late = () => new Promise(done => setTimeout(done, PATIENCE));

addEventListener("install", e => {
  skipWaiting();
  // So that even the first visit leaves a copy. It never waits for long, as this file could be the one that fixes a problem.
  e.waitUntil(Promise.race([newPage(fetch("/"), saving => saving), late()]).catch(() => {}));
});
addEventListener("activate", e => e.waitUntil(clients.claim()));
addEventListener("fetch", e => {
  const { request } = e,
    { origin, pathname } = new URL(request.url),
    folder = pathname.split("/")[1];
  // Audio played straight from its address is asked for in parts, which a kept copy can't answer.
  if (request.method !== "GET" || origin !== location.origin || request.headers.has("range")) return;
  if (["pictures", "small", "audio", "art"].includes(folder)) e.respondWith(kept(e));
  // Every level, set and game is the same page, with a different ending to its address.
  else if (pathname === "/" && request.mode === "navigate") e.respondWith(openPage(e));
  // updates.js asks for the new page before it reloads. It's kept before that's answered, so the reload can't bring back the old one.
  else if (pathname === "/") e.respondWith(newPage(fetch(request), saving => saving));
});

// Answers with the kept copy, or fetches the file and keeps it. Every file gets a new name whenever it changes, so its copy never
// goes out of date.
async function kept(e) {
  const cache = await caches.open(KEPT).catch(() => null), // some private windows don't allow it
    copy = await cache?.match(e.request).catch(() => null);
  if (copy) return copy;
  const res = await fetch(e.request);
  if (cache && res.status === 200) e.waitUntil(cache.put(e.request, res.clone()).catch(() => {})); // the device may be full
  return res;
}

// Answers with the page from the internet, or the kept copy if that fails or isn't all here in time. A late page is still kept for next time.
// It must always answer: browsers look for a new version of this file only after it has, so one that never did could hardly be replaced.
async function openPage(e) {
  const arriving = fetch(e.request),
    whole = newPage(arriving, saving => void e.waitUntil(saving));
  e.waitUntil(whole.catch(() => {}));
  const res = await Promise.race([whole, late()]).catch(() => null),
    page = res && (res.ok || res.type === "opaqueredirect") ? res : null; // a redirect could be to a school's own sign-in page
  return page || (await Promise.race([caches.match("/", { cacheName: PAGE }), late()]).catch(() => null)) || arriving;
}

// Waits for all of the page, and keeps a copy if it really is this website's, not an error or a page from a school's network.
async function newPage(arriving, keep) {
  const res = await arriving;
  if (!res.ok) return res;
  const text = await res.clone().text();
  if (/ VERSION = "[0-9a-f]{12}"/.test(text) && text.trimEnd().endsWith("</html>")) await keep(savePage(text));
  return res;
}
async function savePage(text) {
  try {
    const cache = await caches.open(PAGE);
    await cache.put("/", new Response(text, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
  } catch {} // the device may be full
}
