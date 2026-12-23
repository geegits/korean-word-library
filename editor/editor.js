/* ---------- buttons, drag and paste ---------- */
$("#find").oninput = drawNav;
$("#find").onkeydown = e => {
  if (e.key === "Enter") $("#sets ul button")?.click();
  if (e.key === "Escape") {
    e.target.value = "";
    drawNav();
  }
};
// The list of sets scrolls by itself, below the header, however tall that is.
new ResizeObserver(() => document.documentElement.style.setProperty("--head", $("header").offsetHeight + "px")).observe(
  $("header"),
);
$("#new").onclick = () => {
  $("#find").value = "";
  remember();
  const s = {
    id: "set-" + uid(),
    title: "New set",
    level: set()?.level || "general",
    perRound: 8,
    speed: "slow",
    pairs: [],
  };
  sets.push(s);
  current = s.id;
  draw();
  touch();
  $(".name").select();
};
$("#undo").onclick = undo;
$("#preview").onclick = async () => {
  const w = open("", "word-preview");
  if (await save()) w.location = "/preview/";
  else w.close();
};
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === "z" && !e.target.matches("textarea")) {
    e.preventDefault();
    undo();
  }
});
const files = e => [...(e.dataTransfer || e.clipboardData).files].filter(f => f.type.startsWith("image/"));
addEventListener("dragover", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  (e.target.closest?.(".rows>li") || $("#main")).classList.add("drop");
});
addEventListener("dragleave", e => {
  if (!e.relatedTarget) document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
});
function receive(e, f) {
  if (!set() || !f.length) return;
  e.preventDefault();
  const p = [...set().pairs, ...extras(set())].find(p => p.id === e.target.closest?.(".rows>li")?.dataset.id);
  f.length === 1 && p ? setPicture(p, f[0]) : addPictures(f);
}
addEventListener("drop", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  receive(e, files(e));
});
addEventListener("paste", e => receive(e, files(e)));

if (location.protocol !== "file:")
  api("state")
    .then(s => {
      sets = s.sets;
      for (const q of sets) if (!LEVELS.includes(q.level)) q.level = "general";
      took(s);
      current = sets[0]?.id || "";
      draw();
      say(changed ? "Not published yet" : "Students have your latest words");
    })
    .catch(e => say(e.message, true));
