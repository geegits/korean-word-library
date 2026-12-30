/* ---------- Labelled diagram ---------- */
function diagramPairs(set) {
  return (set.diagram?.points || [])
    .filter(q => clean(q.word))
    .map((q, i) => ({ id: "d" + i, word: q.word, x: q.x, y: q.y }));
}
function diagramGame(g) {
  let sel = null,
    left = g.all.length;
  g.clock = true;
  setScore(g);
  g.msg.textContent = "";
  const img = el("img", { alt: "", draggable: false }),
    box = el("div", { class: "dots" }, img);
  const dots = [...g.all]
    .sort((a, b) => a.y - b.y)
    .map((p, i) => {
      const d = el(
        "button",
        { class: "dot", "aria-label": "Point " + (i + 1), onclick: () => sel && put(sel, d) },
        String(i + 1),
      );
      d.pair = p;
      d.style.left = p.x * 100 + "%";
      d.style.top = p.y * 100 + "%";
      return d;
    });
  const near = (x, y) =>
    dots
      .filter(d => !d.done)
      .map(d => {
        const r = d.getBoundingClientRect();
        return [Math.hypot(r.x + r.width / 2 - x, r.y + r.height / 2 - y), d];
      })
      .filter(a => a[0] < 60)
      .sort((a, b) => a[0] - b[0])[0]?.[1];
  const select = t => {
    sel?.classList.remove("sel");
    sel = t;
    t?.classList.add("sel");
  };
  function put(t, d) {
    if (g.paused || d.done) return;
    if (t.word !== d.pair.word) {
      miss(g, g.all.find(p => p.word === t.word)); // the word in the wrong place, not the one that belongs there
      g.msg.textContent = "Try another place.";
      return shake(t);
    }
    d.done = true;
    d.classList.add("done");
    d.textContent = t.word;
    hit(g, d.pair);
    speak(t.word);
    select(null);
    t.remove();
    g.msg.textContent = "";
    if (!--left) {
      g.clock = false;
      g.after(1500, () => finish(g));
    } else g.layout();
  }
  const tags = shuffle(g.all).map(p => {
    const t = el("button", { class: "tag", lang: "ko" }, p.word);
    t.word = p.word;
    draggable(t, {
      free: () => !g.paused,
      target: near,
      drop: d => put(t, d),
      tap: () => {
        select(sel === t ? null : t);
        if (sel) speak(t.word);
      },
    });
    return t;
  });
  const tray = el("div", { class: "tags" }, ...tags);
  box.append(...dots);
  g.stage.className = "dia";
  g.stage.replaceChildren(box, tray);
  g.layout = () => {
    if (!img.naturalWidth) return;
    const H = g.stage.clientHeight - tray.offsetHeight - 22,
      k = Math.min((g.stage.clientWidth - 28) / img.naturalWidth, H / img.naturalHeight);
    img.style.width = img.naturalWidth * k + "px";
    img.style.height = img.naturalHeight * k + "px";
    // On a phone the picture is small, so full-size dots would hide what they point at.
    box.style.setProperty("--dot", Math.round(Math.max(28, Math.min(44, img.naturalWidth * k * 0.07))) + "px");
  };
  img.onload = () => G === g && g.layout();
  img.src = g.set.diagram.img;
}
