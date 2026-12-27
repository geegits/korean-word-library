/* ---------- opening the home screen app ---------- */
// iPhones and iPads show a picture from docs/opening/ while the app opens. The page starts with the same picture in the same place, then
// fades it away once the first page is ready. This runs before the rest of the page, so the picture is kept on the device to be ready at once.
// iPads get a plain picture instead, as they stretch the wrong one when they're sideways. The page then shows the rabbit itself, from the
// upright picture, in the middle of the screen. The rabbit is the same size either way up.
const closeOpening = (() => {
  const KEY = "kwl-opening",
    link = navigator.standalone && [...document.querySelectorAll("link[rel=apple-touch-startup-image]")].find(l => matchMedia(l.media).matches);
  if (!link) return () => {};
  const [, w, h, scale] = link.href.match(/(\d+)x(\d+)-(\d)\.png/).map(Number),
    plain = link.href.includes("plain-"),
    width = plain ? Math.min(w, h) : w,
    height = plain ? Math.max(w, h) : h,
    href = new URL(`opening/${width}x${height}-${scale}.png`, document.baseURI).href;
  let kept, cover, seen;
  try {
    kept = JSON.parse(localStorage.getItem(KEY));
    // Only when the app opens, not when it updates itself or comes back from a word list.
    if (kept?.href === href && !sessionStorage.getItem(KEY)) {
      cover = document.createElement("div");
      cover.id = "opening";
      if (plain) cover.className = "arrives";
      cover.innerHTML = `<img alt="" decoding="sync" width="${width}" height="${height}" style="bottom:${(h - height) / 2}px" src="${kept.data}">`;
      document.body.prepend(cover);
      seen = new Promise(r => requestAnimationFrame(r));
    }
    sessionStorage.setItem(KEY, 1);
  } catch {}
  async function keep() {
    try {
      const picture = await (await fetch(href)).blob(),
        reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(KEY, JSON.stringify({ href, data: reader.result }));
        } catch {} // the device may be full
      };
      if (picture.type === "image/png") reader.readAsDataURL(picture);
    } catch {}
  }
  if (kept?.href !== href) addEventListener("load", () => setTimeout(keep, 3000));
  return async () => {
    if (!cover) return;
    // Waits for the pictures on screen, but never for long.
    const showing = [...document.querySelectorAll("#app img")].filter(im => im.getBoundingClientRect().top < innerHeight);
    await Promise.race([Promise.all(showing.map(im => im.decode().catch(() => {}))), new Promise(r => setTimeout(r, 500))]);
    // A short pause, as the device is still busy starting up and would skip the start of the fade.
    await new Promise(r => setTimeout(r, 100));
    // Where the rabbit has only just arrived, it stays long enough to be seen.
    if (plain) await new Promise(async r => setTimeout(r, 900 - (performance.now() - (await seen))));
    cover.addEventListener("transitionend", () => cover.remove()); // a set time could cut the fade short
    cover.classList.add("gone"); // taps go through to the page from here
  };
})();
