/* ---------- pictures that can't be shown ---------- */
// Without internet, a picture that isn't kept on the device can't be shown, and Safari puts a question mark in a small box instead.
// Word pictures get this sleeping picture frame, which can't be mistaken for a word. It's in the page, so it always shows.
const ASLEEP =
  "data:image/webp;base64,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";
const missing = new Map(); // each picture that's missing, and its address
document.addEventListener(
  "error",
  e => {
    const im = e.target;
    if (im.tagName !== "IMG" || im.src === ASLEEP) return;
    missing.set(im, im.src);
    // Other artwork, such as a character or a building, is just left out.
    if (/\/(pictures|small)\//.test(im.src)) im.src = ASLEEP;
    else im.style.visibility = "hidden";
  },
  true, // as this event doesn't bubble
);
// They're tried again once the internet is back.
addEventListener("online", () => {
  for (const [im, src] of missing) {
    missing.delete(im);
    if (!im.isConnected) continue;
    im.style.visibility = "";
    im.src = src;
  }
});
