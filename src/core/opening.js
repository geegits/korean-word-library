/* ---------- opening the home screen app ---------- */
// iPhones and iPads show a picture from docs/opening/ while the app opens. The page starts with the same picture in the same place, then
// fades it away once the first page is ready. This runs before the rest of the page, so the picture is kept on the device to be ready at once.
const closeOpening = (() => {
  const KEY = "kwl-opening",
    link = navigator.standalone && [...document.querySelectorAll("link[rel=apple-touch-startup-image]")].find(l => matchMedia(l.media).matches);
  if (!link) return () => {};
  let kept, cover;
  try {
    kept = JSON.parse(localStorage.getItem(KEY));
    // Only when the app opens, not when it updates itself or comes back from a word list.
    if (kept?.href === link.href && !sessionStorage.getItem(KEY)) {
      const [, width, height] = link.href.match(/(\d+)x(\d+)-\d\.png/);
      cover = document.createElement("div");
      cover.id = "opening";
      cover.innerHTML = `<img alt="" decoding="sync" width="${width}" height="${height}" src="${kept.data}">`;
      document.body.prepend(cover);
    }
    sessionStorage.setItem(KEY, 1);
  } catch {}
  async function keep() {
    try {
      const picture = await (await fetch(link.href)).blob(),
        reader = new FileReader();
      reader.onload = () => {
        try {
          localStorage.setItem(KEY, JSON.stringify({ href: link.href, data: reader.result }));
        } catch {} // the device may be full
      };
      if (picture.type === "image/png") reader.readAsDataURL(picture);
    } catch {}
  }
  if (kept?.href !== link.href) addEventListener("load", () => setTimeout(keep, 3000));
  return async () => {
    if (!cover) return;
    // Waits for the pictures on screen, but never for long.
    const showing = [...document.querySelectorAll("#app img")].filter(im => im.getBoundingClientRect().top < innerHeight);
    await Promise.race([Promise.all(showing.map(im => im.decode().catch(() => {}))), new Promise(r => setTimeout(r, 500))]);
    // A short pause, as the device is still busy starting up and would skip the start of the fade.
    await new Promise(r => setTimeout(r, 100));
    cover.addEventListener("transitionend", () => cover.remove()); // a set time could cut the fade short
    cover.classList.add("gone"); // taps go through to the page from here
  };
})();
