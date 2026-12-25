/* ---------- links in the home-screen app ---------- */
// Opened from an iPad's home screen, or installed on another device. Newer versions may only answer the second question.
const isApp = () => !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
// An iPad says it's a Mac, but no Mac has a touch screen.
const isApple = () => /iPhone|iPod|iPad|Macintosh/.test(navigator.userAgent);
const isPhoneOrTablet = () =>
  /iPhone|iPod|iPad|Android/.test(navigator.userAgent) || (isApple() && navigator.maxTouchPoints > 1);
// An app keeps no history, or a swipe from the side of the screen would leave a game for a page visited before.
// So a link there takes the place of the page it's on. The word lists in words/ use this file too.
document.addEventListener("click", e => {
  const link = e.target.closest("a[href]");
  if (!link || link.download || link.origin !== location.origin || !isApp()) return;
  e.preventDefault();
  location.replace(link.href);
});
