/* ---------- Random wheel and Open the box ---------- */
function reveal(g, p, wordFirst, next) {
  const word = el("b", {}, p.word),
    said = pronunciation(p),
    a = el("div", {}, ...(wordFirst ? [word, said] : [pic(p)])),
    b = el("div", { class: wordFirst ? "both" : "" }, ...(wordFirst ? [pic(p)] : [word, said]), meaning(p)),
    card = flipCard(a, b),
    hint = "Tap to check",
    behind = g.layout; // for the boxes
  card.setAttribute("aria-label", hint);
  card.onclick = () => {
    if (g.paused) return;
    turnCard(card, hint);
    speak(p.word);
    r.classList.add("checked"); // shows Next
  };
  const r = el(
    "div",
    { class: "reveal" },
    card,
    el(
      "p",
      {},
      wordFirst
        ? "Read the word aloud, then tap the card to check."
        : "Say the word aloud, then tap the card to check.",
    ),
    el(
      "button",
      {
        class: "btn main",
        onclick: () => {
          if (g.paused) return;
          r.remove();
          g.layout = behind;
          next();
        },
      },
      "Next",
    ),
  );
  g.stage.append(r);
  g.layout = () => {
    behind?.();
    fitCard(g, card, word);
  };
  g.layout();
}
function boxGame(g) {
  let left = g.rounds[g.round].length;
  g.timeEl.style.visibility = "hidden";
  roundText(g);
  g.layout = () => {
    const n = g.rounds[g.round]?.length || 1;
    g.stage.style.gridTemplateColumns = `repeat(${Math.max(1, Math.min(n, Math.round(Math.sqrt((n * innerWidth) / innerHeight))))},minmax(0,1fr))`;
  };
  g.layout();
  g.stage.className = "boxes zoom";
  g.stage.replaceChildren(
    ...g.rounds[g.round].map((p, i) => {
      const b = el(
        "button",
        {
          "aria-label": "Box " + (i + 1),
          onclick: () => {
            if (g.paused) return;
            snd.ok();
            reveal(g, p, false, () => {
              b.classList.add("gone");
              if (!--left) nextRound(g, boxGame);
            });
          },
        },
        gamePicture("gift"),
        el("span", {}, String(i + 1)),
      );
      b.style.setProperty("--c", COLORS[i % 8]);
      return b;
    }),
  );
}
function wheelGame(g) {
  let left = [...g.rounds[g.round]],
    rot = 0,
    spin = null;
  g.timeEl.style.visibility = "hidden";
  roundText(g);
  g.layout = null;
  const disc = el("div", { class: "disc" }),
    go = el("button", { class: "btn main", onclick: () => start() }, "Spin");
  g.stage.className = "wheel";
  g.stage.replaceChildren(disc, go);
  const turn = () => (disc.lastChild.style.transform = `rotate(${rot}deg)`);
  const draw = () => {
    const n = left.length,
      at = (a, r) => {
        const t = ((a - 90) * Math.PI) / 180;
        return `${(r * Math.cos(t)).toFixed(2)} ${(r * Math.sin(t)).toFixed(2)}`;
      };
    const w = svgEl(
      `<svg viewBox="-104 -104 208 208"><g>${left
        .map((p, i) => {
          const a = (i * 360) / n,
            b = ((i + 1) * 360) / n,
            mid = (a + b) / 2,
            c = COLORS[g.all.indexOf(p) % 8];
          return (
            (n === 1
              ? `<circle r="100" fill="${c}"/>`
              : `<path d="M0 0L${at(a, 100)}A100 100 0 ${b - a > 180 ? 1 : 0} 1 ${at(b, 100)}Z" fill="${c}" stroke="#fff" stroke-width="1"/>`) +
            `<text transform="rotate(${mid - 90}) translate(94 0)" text-anchor="end" dominant-baseline="central" fill="#fff" font-weight="600" font-family="Apple SD Gothic Neo,Malgun Gothic,sans-serif" font-size="${Math.min(16, 150 / n, textSize(p.word, 68, 16))}"></text>`
          );
        })
        .join(
          "",
        )}<circle r="13" fill="#fff"/></g><circle r="101" fill="none" stroke="#e0ac4e" stroke-width="5"/></svg>`,
    );
    w.querySelectorAll("text").forEach((t, i) => (t.textContent = left[i].word));
    disc.replaceChildren(el("div", { class: "needle" }), w.firstChild);
    turn();
  };
  function start() {
    if (spin || g.paused) return;
    const k = (Math.random() * left.length) | 0,
      stop = (-(k + 0.5) * 360) / left.length;
    spin = { k, t: 0, from: rot, by: 1440 + ((((stop - rot) % 360) + 360) % 360), tick: 0 };
    go.disabled = true;
  }
  g.step = dt => {
    if (!spin || spin.t >= 1) return;
    spin.t = Math.min(1, spin.t + dt / 3.4);
    rot = spin.from + spin.by * (1 - (1 - spin.t) ** 3);
    turn();
    const tick = (rot / (360 / left.length)) | 0;
    if (tick !== spin.tick) {
      spin.tick = tick;
      tone(700, 0, 0.03, "square", 0.03);
    }
    if (spin.t < 1) return;
    const p = left[spin.k];
    snd.ok();
    g.after(500, () =>
      reveal(g, p, true, () => {
        left = left.filter(q => q !== p);
        rot %= 360;
        spin = null;
        go.disabled = false;
        if (left.length) draw();
        else nextRound(g, wheelGame);
      }),
    );
  };
  draw();
}
