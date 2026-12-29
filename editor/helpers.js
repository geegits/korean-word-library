/* ---------- helpers, and what is open in the editor ---------- */
const $ = (s, r = document) => r.querySelector(s);
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props))
    k.startsWith("on")
      ? e.addEventListener(k.slice(2), v)
      : k in e && typeof v !== "string"
        ? (e[k] = v)
        : v != null && e.setAttribute(k, v);
  if ("value" in props) e.value = props.value;
  e.append(...kids.filter(k => k != null));
  return e;
}
// Enter also finishes a Korean syllable while it's being typed, which isn't a press of its own.
const pressedEnter = e => e.key === "Enter" && !e.isComposing && e.keyCode !== 229;
const clean = s =>
  String(s || "")
    .normalize("NFC")
    .trim();
// The levels, in the order students see them. The editor shows General first.
let levels = [],
  publishedLevels = [],
  maxLevels = 0;
// The title on the page of levels on the students' website.
let siteTitle = "",
  publishedTitle = "",
  maxTitle = 0;
const levelIds = () => ["general", ...levels.map(v => v.id).filter(id => id !== "general")];
const levelName = id => [...levels, ...publishedLevels].find(v => v.id === id)?.name || "General";
const groupOf = s => clean(s.group);
// Splits sets into their groups, in the order students see them. Sets without a group come last.
function inGroups(list) {
  const names = [...new Set(list.map(groupOf))].sort((a, b) => !a - !b);
  return names.map(name => ({ name, sets: list.filter(s => groupOf(s) === name) }));
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const hasPic = p => !!p.asset;
const ready = p => !!clean(p.word) && hasPic(p);
const started = p => !!clean(p.word) || hasPic(p);
const inUse = p => started(p) || !!clean(p.english) || !!clean(p.sentence);
// Distraction words are only ever wrong answers. They need a word, but not a picture.
const extras = s => s.distractors || [];
const todo = s =>
  s.pairs.filter(p => started(p) && !ready(p)).length + extras(s).filter(p => hasPic(p) && !clean(p.word)).length;
// Emojis look different on each device, so they aren't used as pictures. One pasted after a word is left out.
const EMOJI_END =
  /\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[0-9#*]\ufe0f?\u20e3)[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\ufe0f\u200d\u20e3]*)\s*$/u;

let sets = [],
  rev = "",
  base = "",
  current = "",
  changed = false,
  newPictures = 0,
  past = [],
  lastKey = "",
  dirty = false,
  timer,
  saving = Promise.resolve(),
  stuck = false;
const together = (a, b) => a.level === b.level && groupOf(a) === groupOf(b);
// Puts a set after the others in its level and group.
function place(s) {
  sets = sets.filter(q => q !== s);
  const last = sets.findLastIndex(q => together(q, s));
  sets.splice(last < 0 ? sets.length : last + 1, 0, s);
}
const set = () => sets.find(s => s.id === current);

/* ---------- messages ---------- */
function ask(text, yes = "OK", no) {
  return new Promise(done => {
    const d = el(
      "dialog",
      {},
      el("p", {}, text),
      el(
        "div",
        {},
        no ? el("button", { class: "btn", onclick: () => d.close() }, no) : null,
        el("button", { class: "btn main", onclick: () => d.close("yes") }, yes),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(d.returnValue === "yes");
    });
    document.body.append(d);
    d.showModal();
  });
}
// Asks for a short text. problem(text) says what's wrong with it, if anything. Resolves to "" if cancelled.
function askText(title, value, yes, problem, max = 24) {
  return new Promise(done => {
    const input = el("input", { value, "aria-label": title, maxlength: String(max), autocomplete: "off" }),
      note = el("p", { class: "note", role: "alert" });
    let answer = "";
    const send = e => {
      e.preventDefault();
      note.textContent = problem(clean(input.value));
      if (note.textContent) return input.focus();
      answer = clean(input.value);
      d.close();
    };
    const d = el(
      "dialog",
      { class: "text" },
      el(
        "form",
        { onsubmit: send },
        el("h2", {}, title),
        input,
        note,
        el(
          "div",
          {},
          el("button", { class: "btn", type: "button", onclick: () => d.close() }, "Cancel"),
          el("button", { class: "btn main" }, yes),
        ),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(answer);
    });
    document.body.append(d);
    d.showModal();
    input.select();
  });
}
function toast(text, label, act) {
  $(".toast")?.remove();
  const t = el(
    "div",
    { class: "toast", role: "status" },
    el("span", {}, text),
    label
      ? el(
          "button",
          {
            onclick: () => {
              t.remove();
              act();
            },
          },
          label,
        )
      : null,
  );
  document.body.append(t);
  setTimeout(() => t.remove(), 9000);
}
