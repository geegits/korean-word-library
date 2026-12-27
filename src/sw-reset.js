/* The reset, for if devices ever get stuck on an old or broken page. It takes the place of sw.js on every device: it deletes the kept copy
   of the page and never keeps another, so the page always comes from the internet. Pictures, art and audio are still kept.
   To use it, set KEEP_PAGE to False in build.py, then build and publish. README.md explains when.
   It's a whole file of its own, sharing nothing with sw.js, so that a mistake there can't also be here. Keep it simple. */
const KEPT = "files"; // saved-files.js uses this name too

addEventListener("install", () => skipWaiting());
addEventListener("activate", e => e.waitUntil(Promise.all([caches.delete("page").catch(() => {}), clients.claim()])));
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
