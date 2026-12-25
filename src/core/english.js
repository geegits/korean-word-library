/* ---------- English meanings ---------- */
// In the games for learning words, a switch shows what each word means, in small letters under it. It's off to start with, then
// stays as it was left on this device.
let showEnglish = prefs.get("english") === "1";
function englishSwitch(g) {
  const b = el(
    "button",
    {
      class: "switch",
      role: "switch",
      "aria-checked": showEnglish,
      onclick: () => {
        showEnglish = !showEnglish;
        prefs.set("english", showEnglish ? 1 : 0);
        b.setAttribute("aria-checked", showEnglish);
        g.layout?.();
      },
    },
    "English",
    el("i"),
  );
  return b;
}
// A note in brackets, as in "Goodbye (to someone leaving)", stays in one piece, so a long meaning breaks before it.
function meaning(p) {
  const [text, main, note] = clean(p.english).match(/^([^(]*)(.*)$/);
  if (!text) return null;
  return el("span", { class: "english", lang: "en", hidden: true }, main, note ? el("span", {}, note) : null);
}
// Shows or hides the meanings on the screen, all at one size: the biggest, up to most, that fits the longest on one line. If that
// would be too small, it goes on two, and the others get the same space, so that the cards stay level.
function fitEnglish(g, width, most) {
  const all = [...g.stage.querySelectorAll(".english")];
  for (const m of all) m.hidden = !showEnglish;
  if (!showEnglish || !all.length) return;
  // Apple's letters are wider apart at small sizes, so they're measured at a smaller one than they'll have. Even so, some browsers
  // draw them a little wider than they measured.
  const small = most * 0.6;
  width *= 0.98;
  cv.font = `600 ${small}px ${getComputedStyle(all[0]).fontFamily}`;
  const wide = text => cv.measureText(text.trim()).width / small,
    onTwo = m => {
      const words = m.textContent.split(" "),
        parts = m.children.length
          ? [[m.firstChild.data, m.lastChild.textContent]]
          : words.map((_, i) => [words.slice(0, i).join(" "), words.slice(i).join(" ")]);
      return Math.min(...parts.map(lines => Math.max(...lines.map(wide))));
    };
  const one = width / Math.max(...all.map(m => wide(m.textContent))),
    lines = one < most * 0.7 ? 2 : 1,
    size = lines === 1 ? Math.min(most, one) : Math.min(most * 0.8, width / Math.max(...all.map(onTwo)));
  for (const m of all) Object.assign(m.style, { fontSize: size + "px", minHeight: lines * 1.25 + "em" });
}
// Sizes the writing on a card that turns over.
function fitCard(g, card, word) {
  const w = card.clientWidth,
    h = card.clientHeight;
  word.style.fontSize = textSize(word.textContent, w * 0.8, h * 0.4) + "px";
  fitEnglish(g, w - 56, Math.min(w * 0.12, Math.max(12, h * 0.094)));
}
