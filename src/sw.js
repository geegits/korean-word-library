/* Keeps pictures, art and audio on the device, so that they show at once on later visits.
   build.py copies this to docs/sw.js, as it has to be a file of its own. src/core/saved-files.js starts it.
   The page itself and version.txt are never kept, so updates still arrive as usual. */
const KEPT = "files"; // saved-files.js uses this name too

addEventListener("install", () => skipWaiting());
addEventListener("activate", e => e.waitUntil(clients.claim()));
addEventListener("fetch", e => {
  const { request } = e,
    { origin, pathname } = new URL(request.url),
    folder = pathname.split("/")[1];
  // Audio played straight from its address is asked for in parts, which a kept copy can't answer.
  if (request.method !== "GET" || origin !== location.origin || request.headers.has("range")) return;
  if (["pictures", "small", "audio"].includes(folder)) e.respondWith(kept(e));
  if (folder === "art") e.respondWith(kept(e, true));
});

// Answers with the kept copy, or fetches the file and keeps it. A picture or clip gets a new name whenever it changes, so its copy
// never goes out of date. Art keeps its name, so refresh fetches it again in the background, ready for next time.
async function kept(e, refresh) {
  const cache = await caches.open(KEPT).catch(() => null), // some private windows don't allow it
    copy = await cache?.match(e.request).catch(() => null);
  if (copy && !refresh) return copy;
  const fresh = fetch(e.request).then(res => {
    if (cache && res.status === 200) e.waitUntil(cache.put(e.request, res.clone()).catch(() => {})); // the device may be full
    return res;
  });
  if (!copy) return fresh;
  e.waitUntil(fresh.catch(() => {})); // offline
  return copy;
}
