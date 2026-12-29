/* ---------- Help with the words ---------- */
// In the games for learning words, and the lessons about sentences, a menu shows how each word is said, in Hangul under it, and what it means, under that. Each time
// the website opens, the meanings are on and the pronunciation is off. They then stay as they were left until it's closed.
let showEnglish = true,
  showSaid = false;
function helpMenu(g) {
  const pairs = wordsIn(g.set, g.mode),
    // Each example is one of the set's own words, and a short one, so that it fits.
    long = p => Math.abs(syllables(p.word).length - 2) * 8 + Math.abs(clean(p.english).length - 5),
    example = fits => pairs.filter(fits).sort((a, b) => long(a) - long(b))[0],
    said = example(saidAs),
    meant = example(p => clean(p.english));
  return helpWith(said, meant, () => g.layout?.());
}
// said and meant are the words to show as examples, if there's anything to turn on. changed is called after each switch.
function helpWith(said, meant, changed) {
  if (!said && !meant) return null;
  const row = (name, { word }, example, on, set) => {
    const b = el(
      "button",
      {
        class: "switch",
        role: "switch",
        "aria-checked": on(),
        "aria-label": name,
        onclick: () => {
          set(!on());
          b.setAttribute("aria-checked", on());
          light();
          changed();
        },
      },
      el("span", {}, el("b", {}, name), el("small", {}, el("span", { lang: "ko" }, word), " → " + example)),
      el("i"),
    );
    return b;
  };
  const menu = el(
      "div",
      { class: "menu", hidden: true },
      said &&
        row(
          "Pronunciation",
          said,
          `[${saidAs(said)}]`,
          () => showSaid,
          on => (showSaid = on),
        ),
      meant &&
        row(
          "English",
          meant,
          clean(meant.english),
          () => showEnglish,
          on => (showEnglish = on),
        ),
    ),
    // Fills the screen behind the menu, so that a tap anywhere else only closes it.
    away = el("div", { class: "away", hidden: true, onclick: () => open(false) }),
    button = el("button", { class: "btn", "aria-expanded": false, onclick: () => open(menu.hidden) }, "Help"),
    open = yes => {
      menu.hidden = away.hidden = !yes;
      button.setAttribute("aria-expanded", yes);
    },
    light = () => button.classList.toggle("on", !!((showSaid && said) || (showEnglish && meant)));
  light();
  return el(
    "div",
    {
      class: "help",
      onkeydown: e => {
        if (e.key !== "Escape" || menu.hidden) return;
        open(false);
        button.focus();
      },
    },
    away,
    menu,
    button,
  );
}

// In brackets, as dictionaries write it. Words said the way they're spelt don't have one.
function pronunciation(p) {
  const said = saidAs(p);
  return said ? el("span", { class: "said", lang: "ko", hidden: true }, `[${said}]`) : null;
}
// A note in brackets, as in "Goodbye (to someone leaving)", stays in one piece, so a long meaning breaks before it.
function meaning(p) {
  const [text, main, note] = clean(p.english).match(/^([^(]*)(.*)$/);
  if (!text) return null;
  return el("span", { class: "english", lang: "en", hidden: true }, main, note ? el("span", {}, note) : null);
}
// Shows or hides the meanings on the screen, all at one size: the biggest, up to most, that fits the longest on one line. If that
// would be too small, it goes on two, and the others get the same space, so that the cards stay level.
function fitHelp(g, width, most) {
  for (const s of g.stage.querySelectorAll(".said")) s.hidden = !showSaid;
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
  for (const m of all) {
    Object.assign(m.style, { fontSize: size + "px", minHeight: lines * 1.25 + "em" });
    // Without this, browsers even out the lines, and "Good night" is split up.
    m.classList.toggle("note-below", m.children.length > 0 && wide(m.textContent) * size > width);
  }
}
// Sizes the writing on a card that turns over.
function fitCard(g, card, word) {
  const w = card.clientWidth,
    h = card.clientHeight;
  const size = textSize(word.textContent, w * 0.8, h * 0.4),
    said = word.parentElement.querySelector(".said");
  word.style.fontSize = size + "px";
  if (said) said.style.fontSize = Math.max(12, size * 0.5) + "px";
  fitHelp(g, w - 56, Math.min(w * 0.12, Math.max(12, h * 0.094)));
}
