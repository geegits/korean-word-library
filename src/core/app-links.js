/* ---------- links in the home-screen app ---------- */
// Opened from an iPad's home screen, or installed on another device. Newer versions may only answer the second question.
const isApp = () => !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
// In the app, nothing can be highlighted, dragged out or saved from a menu, whether it's held with a finger or a pencil, or right-clicked.
// iPhones and iPads need the styles, and other devices the events. In a browser, base.css has gentler rules for the games.
if (isApp()) {
  const rules =
    "-webkit-touch-callout: none; -webkit-user-select: none; user-select: none; -webkit-user-drag: none; -webkit-tap-highlight-color: transparent;";
  const style = document.createElement("style");
  style.textContent = `*, ::before, ::after { ${rules.replaceAll(";", " !important;")} }`;
  document.head.append(style);
  for (const type of ["contextmenu", "selectstart", "dragstart"])
    document.addEventListener(type, e => e.preventDefault(), true);
}
// An iPad says it's a Mac, but no Mac has a touch screen.
const isApple = () => /iPhone|iPod|iPad|Macintosh/.test(navigator.userAgent);
const isPhoneOrTablet = () =>
  /iPhone|iPod|iPad|Android/.test(navigator.userAgent) || (isApple() && navigator.maxTouchPoints > 1);
// An app keeps no history, or a swipe from the side of the screen would leave a game for a page visited before.
// So a link there takes the place of the page it's on. The word lists in words/ and the 404 page use this file too.
document.addEventListener("click", e => {
  const link = e.target.closest("a[href]");
  if (!link || link.download || link.origin !== location.origin || !isApp()) return;
  e.preventDefault();
  location.replace(link.href);
});
