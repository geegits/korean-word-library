/* ---------- adding the games to a home screen ---------- */
// Android's browsers can offer to install the games, and say so with this event. Apple's can't, so they get a guide instead.
let installOffer = null;
if (isPhoneOrTablet()) {
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); // so it's shown by the button, not by itself
    installOffer = e;
  });
  addEventListener("appinstalled", () => $(".add-home")?.remove());
}
const GUIDE_ICONS = {
  dots: '<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/></svg>',
  upDots:
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="12" cy="19" r="1.2"/></svg>',
  share: '<svg viewBox="0 0 24 24"><path d="M12 15V3M8 6.5L12 3l4 3.5M8 10H5.5v11h13V10H16"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
};
// The box under the levels, on phones and tablets that aren't using the app already.
function addToHome() {
  if (isApp() || !isPhoneOrTablet()) return null;
  const device = /iPhone|iPod/.test(navigator.userAgent) ? "iPhone" : isApple() ? "iPad" : "device";
  return el(
    "section",
    { class: "add-home light" },
    el("img", { src: "icon.png?v=2", alt: "" }),
    el("div", {}, el("b", {}, `Put the games on your ${device}`), el("small", {}, "Opens full screen, like an app.")),
    el("button", { class: "btn main", onclick: install }, "Add to Home Screen"),
  );
}
async function install() {
  const offer = installOffer;
  if (!offer) return showGuide();
  installOffer = null; // each offer can be used only once
  try {
    await offer.prompt();
  } catch {
    showGuide();
  }
}
// The steps depend on the device and its browser. Each has words, and a drawing of what to tap.
function guideSteps() {
  const ua = navigator.userAgent,
    icon = name => {
      const i = el("i");
      i.innerHTML = GUIDE_ICONS[name];
      return i;
    },
    bar = name => el("div", { class: "tap-bar" }, el("span", {}, "missleesgames.com"), el("span", { class: "tap" }, icon(name))),
    item = (name, text) => el("div", { class: "tap" }, icon(name), text),
    add = ["Scroll down and tap Add to Home Screen.", item("plus", "Add to Home Screen")],
    last = ["Tap Add. The games are now on your Home Screen."];
  if (!isApple())
    return {
      steps: [
        ["Tap the three dots, next to the web address.", bar("upDots")],
        ["Tap Add to Home screen or Install app.", item("plus", "Add to Home screen")],
        ["Follow the steps. The games are now on your Home screen."],
      ],
      note: "No three dots? Look for your browser's menu.",
    };
  // Browsers inside other apps can't add anything to the Home Screen.
  if (!/Safari\//.test(ua))
    return { steps: [["Open missleesgames.com in Safari."], ["Tap Add to Home Screen again there."]], note: "" };
  const version = +(/Version\/(\d+)/.exec(ua)?.[1] || 0), // only Safari has one
    note = "Can't see Add to Home Screen? Tap View More.";
  if (/iPhone|iPod/.test(ua) && version >= 26)
    return {
      steps: [["Tap the three dots, at the bottom right.", bar("dots")], ["Tap Share.", item("share", "Share")], add, last],
      note: "No three dots? Tap the Share button instead.",
    };
  // Other browsers can have the address at the top or the bottom, with the button on either side of it.
  if (!version)
    return { steps: [["Tap the Share button, next to the web address.", item("share", "Share")], add, last], note };
  const where = /iPhone|iPod/.test(ua) ? "bottom of the screen" : "top right";
  return { steps: [[`Tap the Share button, at the ${where}.`, bar("share")], add, last], note };
}
function showGuide() {
  const { steps, note } = guideSteps(),
    d = el(
      "dialog",
      { class: "light guide" },
      el("h2", {}, "Add to Home Screen"),
      el("ol", {}, ...steps.map(([text, drawing]) => el("li", {}, el("p", {}, text), drawing))),
      note ? el("p", { class: "note" }, note) : null,
      el("div", { class: "row" }, el("button", { class: "btn main", onclick: () => d.close() }, "OK")),
    );
  d.addEventListener("click", e => e.target === d && d.close());
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}
