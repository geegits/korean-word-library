/* ---------- changing how a word is said ---------- */
// The website works out how each word is said, in Hangul. This is for a word it gets wrong. The change goes to the same word in every set.
const sameWord = p => sets.flatMap(s => s.pairs).filter(q => clean(q.word) === clean(p.word));
function choosePronunciation(p) {
  const word = clean(p.word),
    automatic = pronounce(word);
  if (!/[가-힣]/.test(word)) return toast(word ? "This word has no Korean letters." : "Type a word first.");
  const box = el("input", {
      value: saidAs(p) || spelt(word),
      lang: "ko",
      "aria-label": `How ${word} is said`,
      maxlength: "60",
      autocomplete: "off",
      spellcheck: false,
    }),
    note = el("p", { class: "note", role: "alert" });
  function use(said) {
    const own = said === automatic ? "" : said,
      words = sameWord(p);
    d.close();
    if (words.every(q => (q.pronunciation || "") === own)) return;
    remember();
    for (const q of words) {
      if (own) q.pronunciation = own;
      else delete q.pronunciation;
    }
    draw();
    touch();
    const where = sets.filter(s => s.pairs.some(q => words.includes(q))).length;
    toast(`${word} is now said [${said}]${where > 1 ? ` in the ${where} sets that have it` : ""}.`, "Undo", undo);
  }
  const send = e => {
    e.preventDefault();
    const said = clean(box.value.replace(/[[\]]/g, "")).replace(/\s+/g, " ");
// Anything in the word that isn't Hangul, such as a number, stays as it is.
    if (sameShape(said, spelt(word)) && [...said].every((c, i) => /[가-힣\s]/.test(c) || c === spelt(word)[i])) return use(said);
    note.textContent = `Type it in Hangul, with the same number of syllables and the same spaces as ${spelt(word)}.`;
    box.focus();
  };
  const d = el(
    "dialog",
    { class: "text", "aria-label": `Pronunciation of ${word}` },
    el(
      "form",
      { onsubmit: send },
      el("h2", {}, "Change pronunciation"),
      el("p", { class: "hint" }, "Type ", el("b", { lang: "ko" }, word), " the way it's said. Students see it under the word when they turn on Pronunciation in a learning game."),
      box,
      note,
      el(
        "div",
        {},
        p.pronunciation ? el("button", { class: "quiet", type: "button", onclick: () => use(automatic) }, `Back to [${automatic}]`) : null,
        el("button", { class: "btn", type: "button", onclick: () => d.close() }, "Cancel"),
        el("button", { class: "btn main" }, "Save"),
      ),
    ),
  );
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
  box.select();
}

/* ---------- every word with a changed pronunciation ---------- */
// One entry for each word, with the sets that use the change and any that have the word without it.
function ownPronunciations() {
  const words = new Map();
  for (const s of sets)
    for (const p of s.pairs) if (p.pronunciation && clean(p.word) && !words.has(clean(p.word))) words.set(clean(p.word), p);
  return [...words]
    .sort(([a], [b]) => a.localeCompare(b, "ko"))
    .map(([word, p]) => {
      const having = same => sets.filter(s => s.pairs.some(q => clean(q.word) === word && ((q.pronunciation || "") === p.pronunciation) === same));
      return { word, p, used: having(true), missed: having(false) };
    });
}
function listPronunciations() {
  const links = list =>
    list.flatMap((s, i) => [
      i ? ", " : "",
      el(
        "button",
        {
          onclick: () => {
            d.close();
            openSet(s.id);
          },
        },
        `${clean(s.title) || "Untitled set"} (${levelName(s.level)})`,
      ),
    ]);
  const change = p => {
    d.close();
    choosePronunciation(p);
  };
  const d = el(
    "dialog",
    { class: "review", "aria-label": "Changed pronunciations" },
    el("h2", {}, "Changed pronunciations"),
    el(
      "div",
      { class: "list own-list" },
      el(
        "ul",
        {},
        ...ownPronunciations().map(({ word, p, used, missed }) =>
          el(
            "li",
            {},
            el("b", { lang: "ko" }, word, el("span", {}, `[${p.pronunciation}]`)),
            el("button", { class: "btn", "aria-label": `Change ${word}`, onclick: () => change(p) }, "Change"),
            el("p", {}, `The website's own version: [${pronounce(word)}]`),
            el("p", {}, "In ", ...links(used)),
            missed.length ? el("p", { class: "differs" }, "Different in ", ...links(missed), ". To use this one everywhere, press Change, then Save.") : null,
          ),
        ),
      ),
    ),
    el("div", {}, el("button", { class: "btn main", onclick: () => d.close() }, "Done")),
  );
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
}
$("#list-pronunciations").onclick = listPronunciations;
