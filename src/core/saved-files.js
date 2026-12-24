/* ---------- pictures and audio kept on the device ---------- */
// src/sw.js does the keeping. The pages in words/ start it too, from pages.py. It's left out of the word editor's preview, which always shows the newest files.
if (location.pathname === "/" && navigator.serviceWorker) {
  navigator.serviceWorker.register("sw.js").catch(() => {}); // the site works without it
  addEventListener("load", () => setTimeout(dropOldFiles, 5000));
}
// Deletes kept pictures and clips that no word uses any more.
async function dropOldFiles() {
  try {
    const cache = await caches.open("files"),
      pictures = sets.flatMap(s => [s.cover, s.diagram?.img, ...[...s.pairs, ...(s.distractors || [])].map(p => p.img)]),
      used = new Set([...pictures, ...Object.values(CLIPS)].filter(Boolean).map(file => new URL(file, location.href).href));
    for (const { url } of await cache.keys())
      if (!used.has(url) && !new URL(url).pathname.startsWith("/art/")) await cache.delete(url);
  } catch {}
}
