/* ---------- Help with the words ---------- */
// In the games for learning words, a menu shows how each word is said, in English letters under each syllable, and what it means,
// in small letters under that. Both are off to start with, then stay as they were left on this device.
let showEnglish = prefs.get("english") === "1",
  showSounds = prefs.get("sounds") === "1";
const soundsOf = p =>
  soundsFor(p)
    .flat()
    .map(([, sound]) => sound)
    .filter(Boolean)
    .join(" ");
function helpMenu(g) {
  const pairs = wordsIn(g.set, g.mode),
    meant = pairs.filter(p => clean(p.english)),
    // The example is one of the set's own words, and a short one, so that it fits.
    long = p => Math.abs(syllables(p.word).length - 2) * 8 + Math.abs(clean(p.english).length - 5),
    example = [...(meant.length ? meant : pairs)].sort((a, b) => long(a) - long(b))[0],
    { word, english } = example;
  const row = (name, example, on, set) => {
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
          g.layout?.();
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
      row(
        "Romanisation",
        soundsOf(example),
        () => showSounds,
        on => prefs.set("sounds", (showSounds = on) ? 1 : 0),
      ),
      meant.length
        ? row(
            "English",
            clean(english),
            () => showEnglish,
            on => prefs.set("english", (showEnglish = on) ? 1 : 0),
          )
        : null,
    ),
    // Fills the screen behind the menu, so that a tap anywhere else only closes it.
    away = el("div", { class: "away", hidden: true, onclick: () => open(false) }),
    button = el("button", { class: "btn", "aria-expanded": false, onclick: () => open(menu.hidden) }, "Help"),
    open = yes => {
      menu.hidden = away.hidden = !yes;
      button.setAttribute("aria-expanded", yes);
    },
    light = () => button.classList.toggle("on", showSounds || (showEnglish && meant.length > 0));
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

// A word that can show its sounds. fitKorean writes it.
function korean(p) {
  const b = el("b", { lang: "ko" }, p.word);
  b.word = p.word;
  b.parts = soundsFor(p);
  return b;
}
const SOUND = 0.38; // how big the sounds are, beside the Korean. The smallest they get is in word-help.css.
const SOUND_LINE = 1.35 + SOUND * 1.25; // the height of a line of Korean with its sounds, and the gap before the next
// The ways to put a phrase on one line or more, each with the width of its longest line. Sizes are for Korean that is 1 high.
function soundLines(sounds, most = 3) {
  const font = getComputedStyle(document.body).fontFamily,
    // The gaps are the ones in word-help.css.
    wide = part =>
      part.reduce((sum, [c, sound]) => {
        cv.font = "600 100px 'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
        const letter = cv.measureText(c).width / 100;
        cv.font = `600 100px ${font}`;
        return sum + Math.max(letter, (cv.measureText(sound).width / 100) * SOUND * 1.03) + 0.12;
      }, 0),
    parts = sounds.map(part => ({ part, w: wide(part) })),
    ways = [];
  const split = (from, lines) => {
    if (from === parts.length) ways.push({ lines, w: Math.max(...lines.map(line => line.reduce((sum, p) => sum + p.w + 0.3, -0.3))) });
    else if (lines.length < most) for (let to = from + 1; to <= parts.length; to++) split(to, [...lines, parts.slice(from, to)]);
  };
  split(0, []);
  // The best way for each number of lines, the fewest first.
  return [1, 2, 3].map(n => ways.filter(way => way.lines.length === n).sort((a, b) => a.w - b.w)[0]).filter(Boolean);
}
// Writes a word with its sounds, on the lines given, or without them.
function writeKorean(b, way) {
  b.classList.toggle("sounds", !!way);
  if (!way) {
    b.removeAttribute("role");
    b.removeAttribute("aria-label");
    b.textContent = b.word;
    return;
  }
  // A screen reader says the whole word, not each piece.
  b.setAttribute("role", "img");
  b.setAttribute("aria-label", b.word);
  b.replaceChildren(
    ...way.lines.map(line =>
      el(
        "span",
        {},
        ...line.map(({ part }) => el("span", {}, ...part.map(([c, sound]) => el("span", {}, c, el("small", { lang: "ko-Latn" }, sound))))),
      ),
    ),
  );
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
  if (showSounds) {
    const size = way => Math.min((w * 0.84) / way.w, (h * 0.5) / (way.lines.length * SOUND_LINE), h * 0.3),
      best = soundLines(word.parts).reduce((a, b) => (size(b) > size(a) ? b : a));
    writeKorean(word, best);
    word.style.fontSize = size(best) + "px";
  } else {
    writeKorean(word);
    word.style.fontSize = textSize(word.word, w * 0.8, h * 0.4) + "px";
  }
  fitEnglish(g, w - 56, Math.min(w * 0.12, Math.max(12, h * 0.094)));
}
