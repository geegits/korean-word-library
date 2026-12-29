/* ---------- the set being edited ---------- */
function addRow(key) {
  remember();
  const p = { id: uid(), word: "" };
  (set()[key] ||= []).push(p);
  draw();
  $(`[data-id="${p.id}"] .word`).focus();
}
function addList(text, key) {
  const lines = text
    .split(/[\n,]+/)
    .map(clean)
    .filter(Boolean);
  if (!lines.length) return;
  const s = set();
  // A set's own word can't also be a distraction word.
  let known = new Set([...s.pairs, ...(key === "distractors" ? extras(s) : [])].map(p => clean(p.word))),
    skipped = 0;
  remember("", { id: s.id, key, text });
  setDraft(s.id, key, "");
  s[key] = (s[key] || []).filter(started);
  for (const l of lines) {
    const word = clean(l.replace(EMOJI_END, ""));
    if (!word) continue;
    if (known.has(word)) {
      skipped++;
      continue;
    }
    known.add(word);
    s[key].push({ id: uid(), word });
  }
  draw();
  touch();
  $("#list-" + key).focus();
  if (skipped)
    toast(
      skipped === 1
        ? "Skipped 1 word that's already in this set."
        : `Skipped ${skipped} words that are already in this set.`,
    );
}
function draw() {
  questions.show = null;
  const s = set(),
    main = $("#main");
  $("#home").hidden = !!s || learnAt !== null;
  main.hidden = !s;
  learnAt === null ? (lastOpen.set = current) : (lastOpen.lesson = learnAt);
  $("#side-sets").hidden = learnAt !== null;
  $("#side-lessons").hidden = learnAt === null;
  for (const b of document.querySelectorAll("[data-tab]"))
    b.setAttribute("aria-current", String((b.dataset.tab === "learn") === (learnAt !== null)));
  drawNav();
  drawLearn();
  if (!s) return main.replaceChildren();
  const choice = (label, key, options) =>
    el(
      "label",
      { class: "field" },
      label,
      el(
        "select",
        {
          onchange: e => {
            remember();
            s[key] = key === "perRound" ? +e.target.value : e.target.value;
            if (s.question === "belong" && !s.questions?.length) s.questions = [newQuestion()];
            if (key === "level") place(s);
            if (key === "question" || key === "level") draw();
            touch();
          },
        },
        ...options.map(([v, t]) => el("option", { value: String(v), selected: s[key] == v }, t)),
      ),
    );
  const list = listBox("pairs", "Add words", "사과, 바나나, 딸기");
  // Sets move among the others in their level and group.
  const i = sets.indexOf(s),
    peers = sets.filter(q => together(q, s)),
    at = peers.indexOf(s),
    move = by => {
      const j = sets.indexOf(peers[at + by]);
      remember();
      [sets[i], sets[j]] = [sets[j], s];
      draw();
      touch();
    };
  const parts = [
    el(
      "div",
      { class: "top" },
      el("input", {
        class: "name",
        value: s.title,
        "aria-label": "Set name",
        oninput: e => {
          remember("t" + s.id);
          s.title = e.target.value;
          touch();
        },
      }),
      choice(
        "Level",
        "level",
        levelIds().map(level => [level, levelName(level)]),
      ),
      groupChoice(s),
      choice("Words per round", "perRound", [
        [4, "4"],
        [6, "6"],
        [8, "8"],
      ]),
      choice("Game speed", "speed", [
        ["slow", "Slow"],
        ["medium", "Medium"],
        ["fast", "Fast"],
      ]),
      choice("Question type", "question", [
        ["match", "Match words and pictures"],
        ["belong", "Find all that belong"],
      ]),
      el("button", { class: "btn", id: "open-set", onclick: () => openPreview("?set=" + s.id) }, "Open the set"),
    ),
    s.question === "belong" ? questions(s) : null,
    el(
      "div",
      { class: "add" },
      list,
      el("button", { class: "btn", onclick: () => addList(list.value, "pairs") }, "Add words"),
      el("button", { class: "btn", onclick: () => pick(true, addPictures) }, "Add pictures"),
    ),
    el(
      "p",
      { class: "hint" },
      "Type or paste several words at once, separated by commas or new lines. Drop pictures anywhere here: a file named 사과.jpg goes to the word 사과, or adds it if it isn't here yet.",
    ),
    el("ul", { class: "rows" }, ...s.pairs.map(p => row(p))),
    el(
      "div",
      { class: "end" },
      el("button", { class: "btn", onclick: () => addRow("pairs") }, "Add one word"),
      el("button", { class: "quiet", disabled: at === 0, onclick: () => move(-1) }, "Move set up"),
      el("button", { class: "quiet", disabled: at === peers.length - 1, onclick: () => move(1) }, "Move set down"),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            sets.splice(i, 1);
            current = (peers[at + 1] || peers[at - 1])?.id || "";
            draw();
            touch();
            toast(`Deleted ${s.title || "the set"}.`, "Undo", undo);
          },
        },
        "Delete set",
      ),
    ),
    distractions(s),
    diagram(s),
  ];
  main.replaceChildren(...parts.filter(Boolean));
  showReady();
  showChanges();
}
// Students can only open a set once it has enough words, and so can a preview.
function showReady() {
  const button = $("#open-set");
  if (!button || !set()) return;
  button.disabled = set().pairs.filter(ready).length < 2;
  button.title = button.disabled ? "It needs at least 2 finished words first" : "See it as students will";
}
// The heading a set goes under in its level: one that's used already, a new one, or none.
function groupChoice(s) {
  const now = groupOf(s),
    names = [...new Set([...sets.map(groupOf), now])].filter(Boolean).sort((a, b) => a.localeCompare(b)),
    NEW = "+";
  const change = async e => {
    let name = e.target.value === NEW ? "" : e.target.value.slice(1);
    if (e.target.value === NEW) {
      e.target.value = "=" + now;
      const typed = await askText("New group", "", "Add group", v => (v ? "" : "Type a name for the group."));
      if (!typed) return;
      name = names.find(v => v.toLowerCase() === typed.toLowerCase()) || typed;
    }
    if (name === now) return;
    remember();
    if (name) s.group = name;
    else delete s.group;
    place(s);
    draw();
    touch();
  };
  const option = (value, text) => el("option", { value, selected: value === "=" + now }, text);
  return el(
    "label",
    { class: "field" },
    "Group",
    el(
      "select",
      { onchange: change },
      option("=", "None"),
      ...names.map(v => option("=" + v, v)),
      option(NEW, "New group…"),
    ),
  );
}
// Words that have been typed or pasted, but not added yet. They're kept on this computer, so that they aren't lost.
const DRAFTS = "editor-drafts",
  drafts = new Map(recall(DRAFTS));
const draftOf = (id, key) => drafts.get(id + " " + key) || "";
function setDraft(id, key, text) {
  const had = !!draftOf(id, key);
  clean(text) ? drafts.set(id + " " + key, text) : drafts.delete(id + " " + key);
  keep(DRAFTS, [...drafts]);
  if (id === newest.id && had !== !!draftOf(id, key)) touch(); // a new set is saved once it has something in it
}
const hasDraft = s => !!(draftOf(s.id, "pairs") || draftOf(s.id, "distractors"));
// A box for typing or pasting several words into one of the set's lists.
function listBox(key, label, placeholder) {
  const { id } = set();
  const box = el("textarea", {
    id: "list-" + key,
    value: draftOf(id, key),
    oninput: () => setDraft(id, key, box.value),
    lang: "ko",
    "aria-label": label,
    placeholder,
    spellcheck: false,
    onkeydown: e => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        addList(box.value, key);
      }
    },
  });
  return box;
}
// A ⋯ button, and the list it opens. items() gives each line's text and what it does.
function menu(label, items) {
  const list = el("div", { class: "menu", popover: "auto" }),
    button = el("button", { class: "more", "aria-label": label, title: "More" }, "⋯"),
    away = () => list.hidePopover();
  button.popoverTargetElement = list;
  list.addEventListener("beforetoggle", e => {
    if (e.newState !== "open") return removeEventListener("scroll", away);
    list.replaceChildren(
      ...items().map(([text, act]) =>
        el(
          "button",
          {
            onclick: () => {
              away();
              act();
            },
          },
          text,
        ),
      ),
    );
    addEventListener("scroll", away, { once: true });
  });
  // Under the button, or above it at the bottom of the window.
  list.addEventListener("toggle", e => {
    if (e.newState !== "open") return;
    const b = button.getBoundingClientRect(),
      below = b.bottom + 4,
      h = list.offsetHeight;
    list.style.left = Math.max(8, b.right - list.offsetWidth) + "px";
    list.style.top = (below + h > innerHeight ? b.top - h - 4 : below) + "px";
    list.firstChild.focus();
  });
  return [button, list];
}
// One word: its picture, the word, its English, a sentence, its sound and a menu. What needs saying about it goes underneath.
// key: the list this word is in, "pairs" or "distractors".
function row(p, key = "pairs") {
  const s = set(),
    distracts = key === "distractors",
    li = el("li", { "data-id": p.id }),
    note = el("div", { class: "note" }),
    // A pronunciation of its own is only for the word it was written for.
    own = { word: clean(p.word), pronunciation: p.pronunciation },
    tile = el("button", {
      class: "pic",
      "aria-label": "Choose a picture",
      title: "Choose, drag or paste a picture",
      onclick: () => pick(false, ([f]) => setPicture(p, f)),
    });
  const word = el("input", {
    class: "word",
    value: p.word || "",
    lang: "ko",
    "aria-label": "Korean word",
    placeholder: "단어",
    autocomplete: "off",
    spellcheck: false,
    oninput: e => {
      remember("w" + p.id);
      p.word = e.target.value;
      if (own.pronunciation && clean(p.word) === own.word) p.pronunciation = own.pronunciation;
      else delete p.pronunciation;
      show();
      touch();
    },
    onkeydown: e => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      const next = li.nextElementSibling;
      next ? $(".word", next).focus() : addRow(key);
    },
  });
  const english = el("input", {
    class: "english",
    value: p.english || "",
    lang: "en",
    "aria-label": "English (optional)",
    title: "Shows under the word in the learning games, unless English is turned off in their Help menu",
    placeholder: "English (optional)",
    autocomplete: "off",
    oninput: e => {
      remember("n" + p.id);
      p.english = e.target.value;
      touch();
    },
    onkeydown: e => {
      if (e.key === "Enter" && !e.isComposing) $(".english", li.nextElementSibling || li).focus();
    },
  });
  const sentence = el("input", {
    class: "sentence",
    value: p.sentence || "",
    lang: "ko",
    "aria-label": "Sentence (optional)",
    placeholder: "Sentence (optional)",
    autocomplete: "off",
    spellcheck: false,
    oninput: e => {
      remember("s" + p.id);
      p.sentence = e.target.value;
      show();
      touch();
    },
  });
  // At the end of the sentence's box, once there's a sentence.
  const saySentence = playButton(() => p.sentence, "Play the sentence");
  saySentence.classList.add("say-sentence");
  function show() {
    const w = clean(p.word),
      t = clean(p.sentence);
    tile.replaceChildren(
      p.asset ? el("img", { src: "/pictures/" + p.asset, alt: "" }) : "Add picture",
    );
    sentence.title = t; // a long one doesn't all fit
    saySentence.hidden = !t;
    li.classList.toggle("todo", distracts ? hasPic(p) && !w : started(p) && !ready(p));
    if (distracts) {
      note.textContent =
        !w && hasPic(p)
          ? "Needs a word."
          : w && s.pairs.some(q => clean(q.word) === w)
            ? "This is also one of the set's words, so it won't be used as a distraction."
            : "";
      return;
    }
    note.textContent =
      w && !hasPic(p)
        ? "Needs a picture."
        : !w && hasPic(p)
          ? "Needs a word."
          : w && t && !t.includes(w)
            ? `To use this in Complete the sentence, include “${w}” exactly as written.`
            : "";
  }
  const sound = () => p.word,
    remove = () => {
      remember();
      s[key] = s[key].filter(q => q !== p);
      draw();
      touch();
      toast(`Removed ${clean(p.word) || "the word"}.`, "Undo", undo);
    },
    removePicture = () => {
      remember();
      delete p.asset;
      draw();
      touch();
      toast("Removed the picture.", "Undo", undo);
    };
  li.append(
    tile,
    word,
    playButton(sound, "Play the word"),
    ...(distracts ? [] : [english, sentence, saySentence]),
    ...menu("More for " + (clean(p.word) || "this word"), () => [
      ["Try new takes", () => chooseTake(p.word, distracts ? "" : p.sentence)],
      ["Record my voice", () => (clean(p.word) ? recordVoice(clean(p.word)) : toast("Type a word first."))],
      ...(!distracts && clean(p.sentence) ? [["Record my voice for the sentence", () => recordVoice(clean(p.sentence))]] : []),
      ...(distracts ? [] : [["Change pronunciation", () => choosePronunciation(p)]]),
      ...(p.asset ? [["Remove picture", removePicture]] : []),
      ["Remove word", remove],
    ]),
    el("div", { class: "about-word" }, el("span", { class: "state" }), note),
  );
  show();
  return li;
}
// Distraction words become the set's own words, so that questions can use them.
function moveToWords(s) {
  remember();
  const known = new Set(s.pairs.map(p => clean(p.word))),
    moved = extras(s).filter(p => started(p) && !known.has(clean(p.word)));
  s.pairs = [...s.pairs.filter(started), ...moved];
  s.distractors = [];
  draw();
  touch();
  toast(`Moved ${moved.length === 1 ? "1 word" : moved.length + " words"}.`, "Undo", undo);
}
function distractions(s) {
  const words = extras(s),
    list = listBox("distractors", "Add distraction words", "나비, 버스, 토끼");
  return el(
    "details",
    {
      open: words.length > 0 || distractions.open === s.id || !!draftOf(s.id, "distractors"),
      ontoggle: e => (distractions.open = e.target.open ? s.id : ""),
    },
    el("summary", {}, "Distraction words (optional)"),
    el(
      "p",
      { class: "hint" },
      "Extra words that appear only as wrong answers. They aren't on flash cards or worksheets. Pictures are optional, but Picture ninja, Word miner, Fishing pond, Word train, Toy shop and Penalty shootout can only use the ones that have a picture.",
    ),
    el(
      "div",
      { class: "add" },
      list,
      el("button", { class: "btn", onclick: () => addList(list.value, "distractors") }, "Add distraction words"),
    ),
    el("ul", { class: "rows" }, ...words.map(p => row(p, "distractors"))),
    s.question === "belong" && words.length
      ? el("button", { class: "btn", onclick: () => moveToWords(s) }, "Move all to this set's words")
      : null,
  );
}
