/* ---------- questions ---------- */
const newQuestion = () => ({ id: uid(), clue: "", auto: true, words: [] });
// For sets that ask students to find every word that belongs, such as "Words that start with ㄱ". The set's words are listed
// once, and each question ticks its own.
function questions(s) {
  const list = (s.questions ||= []),
    boxes = list.map(q => questionBox(s, q));
  // Runs after every change, as the ticks follow the words. It leaves the clue being typed alone.
  questions.show = () => boxes.forEach(b => b.show());
  questions.show();
  return el(
    "section",
    { class: "questions" },
    el("h2", {}, "Questions"),
    el(
      "p",
      { class: "hint" },
      "Picture ninja, Whack-a-mole, Balloon pop and Group sort ask these. Tick the words that belong to each clue. Every other word counts as wrong, so check the ticks when you add words. The other games match words and pictures as usual.",
    ),
    ...boxes.map(b => b.box),
    el(
      "button",
      {
        class: "btn",
        onclick: () => {
          remember();
          const q = newQuestion();
          list.push(q);
          questions.open = q.id;
          draw();
          touch();
          $(`[data-question="${q.id}"] input`).focus();
        },
      },
      "Add a question",
    ),
  );
}
function questionBox(s, q) {
  const name = el("b", { lang: "ko" }),
    count = el("small"),
    note = el("div", { class: "note" }),
    chips = el("div", { class: "chips" });
  const show = () => {
    const on = ticked(s.pairs, q),
      letter = letterOf(q.clue),
      words = s.pairs.filter(started),
      wrong = words.length - on.length + extras(s).filter(p => clean(p.word)).length;
    name.textContent = clean(q.clue) || "New question";
    count.textContent = on.length === 1 ? "1 word" : on.length + " words";
    const focused = document.activeElement?.dataset?.chip;
    chips.replaceChildren(
      ...words.map(p =>
        el(
          "button",
          {
            class: "chip",
            lang: "ko",
            "data-chip": p.id,
            "aria-pressed": String(on.includes(p.id)),
            onclick: () => {
              remember();
              q.words = on.includes(p.id) ? on.filter(id => id !== p.id) : [...on, p.id];
              q.auto = false;
              touch();
            },
          },
          clean(p.word) || "(no word)",
        ),
      ),
    );
    if (focused) $(`[data-chip="${focused}"]`, chips)?.focus();
    note.replaceChildren(
      ...(!clean(q.clue)
        ? ["Type a clue for students to see."]
        : letter && !q.auto
          ? [
              el(
                "button",
                {
                  onclick: () => {
                    remember();
                    q.auto = true;
                    touch();
                  },
                },
                `Tick every word that starts with ${letter}`,
              ),
            ]
          : !on.length
            ? ["Tick at least one word."]
            : !wrong
              ? ["Leave at least one word unticked, or add a distraction word, so there's something to choose between."]
              : letter
                ? [`Words that start with ${letter} are ticked automatically.`]
                : []),
    );
    note.classList.toggle("fine", !!(clean(q.clue) && on.length && wrong));
  };
  const box = el(
    "details",
    {
      "data-question": q.id,
      open: s.questions.length === 1 || questions.open === q.id,
      ontoggle: e => e.target.open && (questions.open = q.id),
    },
    el("summary", {}, name, " ", count),
    el(
      "div",
      { class: "clue" },
      el("input", {
        value: q.clue,
        "aria-label": "Clue students see",
        placeholder: "Clue, such as ㄱ or Animals",
        autocomplete: "off",
        maxlength: "40",
        oninput: e => {
          remember("c" + q.id);
          q.clue = e.target.value;
          touch();
        },
      }),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            s.questions = s.questions.filter(x => x !== q);
            draw();
            touch();
            toast(`Removed ${clean(q.clue) || "the question"}.`, "Undo", undo);
          },
        },
        "Remove question",
      ),
    ),
    chips,
    note,
  );
  return { box, show };
}
