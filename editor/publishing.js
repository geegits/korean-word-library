/* ---------- publishing ---------- */
// Shows publishing in the middle of the screen, a line for each stage. It can only be closed once that has finished.
const STAGES = [
  ["audio", "Recording new words"],
  ["build", "Building the games"],
  ["send", "Sending to GitHub"],
];
function publishBox() {
  const title = el("h2", {}, "Publishing to students"),
    note = el("p", { role: "status" }),
    rows = STAGES.map(([, text]) => el("li", {}, el("i", { "aria-hidden": "true" }), text)),
    button = el("button", { class: "btn main", onclick: () => d.close() }),
    d = el("dialog", { class: "publishing" }, title, el("ol", {}, ...rows), note, el("div", {}, button));
  let at = -1;
  const mark = (row, state) => (row.className = state);
  const closable = text => {
    button.textContent = text;
    button.hidden = !text;
  };
  const box = {
    note: text => (note.textContent = text),
    // Stages only move forward, as an answer about an earlier one can arrive late.
    stage(name) {
      const next = STAGES.findIndex(([id]) => id === name);
      if (next <= at) return;
      at = next;
      rows.forEach((row, i) => mark(row, i < at ? "done" : i === at ? "now" : ""));
    },
    warn: name => mark(rows[STAGES.findIndex(([id]) => id === name)], "warn"),
    // state: "done" or "bad"
    finish(state, heading, text) {
      mark(rows[Math.max(at, 0)], state);
      title.textContent = heading;
      box.note(text);
      d.classList.add(state);
      closable(state === "bad" ? "Close" : "Done");
      if (d.open) button.focus();
    },
  };
  closable("");
  d.addEventListener("cancel", e => button.hidden && e.preventDefault());
  // Some browsers let a second press of Escape through.
  d.addEventListener("close", () => (button.hidden ? d.showModal() : d.remove()));
  document.body.append(d);
  d.showModal();
  return box;
}
$("#publish").onclick = $("#changes").onclick = async () => {
  const b = $("#publish");
  if (!(await save())) return;
  const n = newPictures,
    short = sets.filter(s => s.pairs.filter(ready).length < 2).length,
    left = sets.reduce((a, s) => a + todo(s), 0),
    waiting = sets.filter(hasDraft).map(s => clean(s.title) || "Untitled set");
  const notes = [
    n
      ? `${n === 1 ? "1 new picture" : n + " new pictures"} will be public, and will stay in the project's history even if you remove ${n === 1 ? "it" : "them"} later. Check there are no photos or names of children.`
      : "",
    left || short
      ? "Unfinished words, and sets with fewer than 2 finished words, won't appear in the games. They still go on GitHub, which anyone can see."
      : "",
    waiting.length ? `Some words you typed haven't been added yet, so they won't be published. They're in ${waiting.join(", ")}.` : "",
  ].filter(Boolean);
  if (!(await reviewChanges(notes))) return;
  // Publishing deletes pictures no word uses any more, so undo can't go back past it.
  past = [];
  lastKey = "";
  $("#undo").disabled = true;
  $(".toast")?.remove();
  b.disabled = true;
  b.textContent = "Publishing…";
  say("Publishing…");
  const box = publishBox();
  box.stage("audio");
  box.note("New recordings can take a minute or two.");
  const watch = setInterval(
    () =>
      api("stage").then(
        r => r.stage && box.stage(r.stage),
        () => {}, // the publish itself reports any problem
      ),
    400,
  );
  try {
    const sent = await api("publish", "").finally(() => clearInterval(watch));
    // With another computer's words added, this page's are out of date, so they're loaded as soon as this is closed. Keeping the old rev
    // tells lookForChanges, and stops this page's words from being saved over the others.
    if (sent.rev !== rev) $("dialog.publishing").addEventListener("close", () => setTimeout(lookForChanges));
    took({ ...sent, rev });
    const voice = sent.audioProblem ? ` New words will use each device's own voice for now. ${sent.audioProblem}` : "";
    box.stage("send"); // a quick publish can finish before the last stage was asked about
    if (voice) box.warn("audio");
    box.finish("done", "Sent!", "The students' website usually updates in a minute or two." + voice);
    say("Sent. The students' website usually updates in a minute or two.");
  } catch (err) {
    say("Not published", true);
    $("#publish").disabled = false;
    box.finish("bad", "Not published", err.message);
  } finally {
    b.textContent = "Publish to students";
  }
};
