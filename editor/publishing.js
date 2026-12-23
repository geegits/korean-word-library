/* ---------- publishing ---------- */
// Shows publishing in the middle of the screen, a line for each stage. It can only be closed once the words have been sent.
const STAGES = [
  ["audio", "Recording new words"],
  ["build", "Building the games"],
  ["send", "Sending to GitHub"],
  ["live", "Updating the students' website"],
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
      if (name === "live") closable("Keep editing");
    },
    warn: name => mark(rows[STAGES.findIndex(([id]) => id === name)], "warn"),
    // state: "done", "warn" or "bad"
    finish(state, heading, text) {
      mark(rows[Math.max(at, 0)], state);
      title.textContent = heading;
      box.note(text);
      d.classList.add(state);
      closable(state === "bad" ? "Close" : "Done");
      if (d.open) button.focus();
    },
    get open() {
      return d.open;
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
    left = sets.reduce((a, s) => a + todo(s), 0);
  const notes = [
    n
      ? `${n === 1 ? "1 new picture" : n + " new pictures"} will be public, and will stay in the project's history even if you remove ${n === 1 ? "it" : "them"} later. Check there are no photos or names of children.`
      : "",
    left || short ? "Unfinished words, and sets with fewer than 2 finished words, won't appear in the games." : "",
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
  box.note("This usually takes 1 to 3 minutes.");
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
    took(sent);
    const voice = sent.audioProblem ? ` New words will use each device's own voice for now. ${sent.audioProblem}` : "";
    box.stage("live");
    if (voice) box.warn("audio");
    box.note(
      "Your words have been sent. This last step usually takes a minute or two, and you can keep editing." + voice,
    );
    say("Sent. Waiting for the students' website to update…");
    let live = false;
    for (let i = 0; i < 24 && !live; i++) {
      await new Promise(r => setTimeout(r, 8000));
      if (changed || dirty) break;
      live = await api("live").then(
        r => r.live,
        () => false, // the words have been sent, so a failed check isn't a failed publish
      );
    }
    if (live) {
      const text = "Students can see your latest words.";
      if (!box.open) toast("Published. " + text);
      box.finish("done", "Published!", text + voice);
      say("Published. " + text);
    } else if (!changed && !dirty) {
      const text = "The students' website is taking longer than usual, so check it in a few minutes.";
      box.finish("warn", "Sent to GitHub", text + voice);
      say("Sent. Check the website in a few minutes.");
    }
  } catch (err) {
    say("Not published", true);
    $("#publish").disabled = false;
    box.finish("bad", "Not published", err.message);
  } finally {
    b.textContent = "Publish to students";
  }
};
