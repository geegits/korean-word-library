/* ---------- the labelled diagram ---------- */
function diagram(s) {
  const d = s.diagram,
    box = el(
      "details",
      { open: !!d || diagram.open === s.id, ontoggle: e => (diagram.open = e.target.open ? s.id : "") },
      el("summary", {}, "Labelled diagram (optional)"),
    );
  const choose = () =>
    pick(false, async ([f]) => {
      const asset = await upload(f, 1200);
      if (!asset) return;
      remember();
      s.diagram = { asset, points: d?.points || [] };
      draw();
      touch();
    });
  if (!d) {
    box.append(
      el("p", { class: "hint" }, "Add one picture, such as a body or a classroom, then click the places to name."),
      el("button", { class: "btn", onclick: choose }, "Add diagram picture"),
    );
    return box;
  }
  const pic = el(
    "div",
    {
      class: "dots",
      onclick: e => {
        const r = pic.getBoundingClientRect();
        remember();
        d.points.push({
          x: +((e.clientX - r.x) / r.width).toFixed(4),
          y: +((e.clientY - r.y) / r.height).toFixed(4),
          word: "",
        });
        draw();
        touch();
        $(".places li:last-child input").focus();
      },
    },
    el("img", { src: "/pictures/" + d.asset, alt: "Diagram", draggable: false }),
    ...d.points.map((q, i) =>
      el("span", { class: "dot", style: `left:${q.x * 100}%;top:${q.y * 100}%` }, String(i + 1)),
    ),
  );
  box.append(
    el(
      "p",
      { class: "hint" },
      "Click the picture to mark a place, then type its word. The game needs at least 2 places.",
    ),
    pic,
    el(
      "ul",
      { class: "places" },
      ...d.points.map((q, i) =>
        el(
          "li",
          {},
          el("span", { class: "dot" }, String(i + 1)),
          el("input", {
            value: q.word,
            lang: "ko",
            "aria-label": "Word for place " + (i + 1),
            oninput: e => {
              remember("d" + s.id + i);
              q.word = e.target.value;
              touch();
            },
          }),
          el("button", { class: "quiet", "aria-label": "Listen", title: "Listen", onclick: () => speak(q.word) }, "🔊"),
          el("button", { class: "quiet", onclick: () => chooseTake(q.word) }, "Try other takes"),
          el(
            "button",
            {
              class: "quiet",
              "aria-label": "Remove place " + (i + 1),
              onclick: () => {
                remember();
                d.points.splice(i, 1);
                draw();
                touch();
              },
            },
            "✕",
          ),
        ),
      ),
    ),
    el(
      "div",
      { class: "end" },
      el("button", { class: "btn", onclick: choose }, "Change picture"),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            delete s.diagram;
            draw();
            touch();
            toast("Removed the diagram.", "Undo", undo);
          },
        },
        "Remove diagram",
      ),
    ),
  );
  return box;
}
