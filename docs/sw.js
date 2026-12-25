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
  if (["pictures", "small", "audio", "art"].includes(folder)) e.respondWith(kept(e));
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
