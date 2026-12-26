/* ---------- changing a word's romanisation ---------- */
// The website works out how each word is written in English letters. This is for a word it gets wrong: a box for each syllable,
// because each sound goes under its own. The change goes to the same word in every set.
const sameWord = p => sets.flatMap(s => s.pairs).filter(q => clean(q.word) === clean(p.word));
function chooseSounds(p) {
  const word = clean(p.word),
    spoken = q => soundsFor(q).map(part => part.filter(([, sound]) => sound)).filter(part => part.length),
    worked = spoken({ word }),
    now = spoken({ word, romanisation: p.romanisation }).flat();
  if (!now.length) return toast(word ? "This word has no Korean letters to romanise." : "Type a word first.");
  let n = 0;
  const boxes = [],
    note = el("p", { class: "note", role: "alert" });
  const box = ([syllable, sound]) => {
    const input = el("input", {
      value: now[n++][1],
      placeholder: sound,
      "aria-label": `The sound of ${syllable}`,
      maxlength: "8",
      autocomplete: "off",
      autocapitalize: "off",
      spellcheck: false,
    });
    boxes.push(input);
    return el("label", {}, el("span", { lang: "ko" }, syllable), input);
  };
  const automatic = worked.flat().map(([, sound]) => sound);
  function use(sounds) {
    const own = sounds.join(" ") === automatic.join(" ") ? "" : sounds.join(" "),
      words = sameWord(p);
    d.close();
    if (words.every(q => (q.romanisation || "") === own)) return;
    remember();
    for (const q of words) {
      if (own) q.romanisation = own;
      else delete q.romanisation;
    }
    draw();
    touch();
    const where = sets.filter(s => s.pairs.some(q => words.includes(q))).length;
    toast(`${word} is now “${sounds.join(" ")}”${where > 1 ? ` in the ${where} sets that have it` : ""}.`, "Undo", undo);
  }
  const send = e => {
    e.preventDefault();
    const sounds = boxes.map(b => clean(b.value).toLowerCase()),
      wrong = sounds.findIndex(sound => !/^[a-z]+$/.test(sound));
    if (wrong < 0) return use(sounds);
    note.textContent = "Each syllable needs a sound, in English letters with no spaces.";
    boxes[wrong].focus();
  };
  const d = el(
    "dialog",
    { class: "text sounds", "aria-label": `Romanisation of ${word}` },
    el(
      "form",
      { onsubmit: send },
      el("h2", {}, "Change romanisation"),
      el("p", { class: "hint" }, "Students see each sound under its syllable when they turn on Romanisation in a learning game."),
      el("div", { class: "syllables" }, ...worked.map(part => el("div", {}, ...part.map(box)))),
      note,
      el(
        "div",
        {},
        p.romanisation
          ? el("button", { class: "quiet", type: "button", onclick: () => use(automatic) }, `Back to “${automatic.join(" ")}”`)
          : null,
        el("button", { class: "btn", type: "button", onclick: () => d.close() }, "Cancel"),
        el("button", { class: "btn main" }, "Save"),
      ),
    ),
  );
  d.addEventListener("close", () => d.remove());
  document.body.append(d);
  d.showModal();
  boxes[0].select();
}

/* ---------- every word with a changed romanisation ---------- */
// One entry for each word, with the sets that use the change and any that have the word without it.
function ownSounds() {
  const words = new Map();
  for (const s of sets)
    for (const p of s.pairs) if (p.romanisation && clean(p.word) && !words.has(clean(p.word))) words.set(clean(p.word), p);
  return [...words]
    .sort(([a], [b]) => a.localeCompare(b, "ko"))
    .map(([word, p]) => {
      const having = same => sets.filter(s => s.pairs.some(q => clean(q.word) === word && ((q.romanisation || "") === p.romanisation) === same));
      return { word, p, used: having(true), missed: having(false) };
    });
}
function listSounds() {
  const automatic = word =>
    soundsFor({ word })
      .flat()
      .map(([, sound]) => sound)
      .filter(Boolean)
      .join(" ");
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
    chooseSounds(p);
  };
  const d = el(
    "dialog",
    { class: "review", "aria-label": "Changed romanisations" },
    el("h2", {}, "Changed romanisations"),
    el(
      "div",
      { class: "list own-list" },
      el(
        "ul",
        {},
        ...ownSounds().map(({ word, p, used, missed }) =>
          el(
            "li",
            {},
            el("b", { lang: "ko" }, word, el("span", { lang: "ko-Latn" }, p.romanisation)),
            el("button", { class: "btn", "aria-label": `Change ${word}`, onclick: () => change(p) }, "Change"),
            el("p", {}, `The website's own version: ${automatic(word)}`),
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
$("#list-sounds").onclick = listSounds;
