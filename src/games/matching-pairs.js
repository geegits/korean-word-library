/* ---------- Matching pairs ---------- */
function pairsRound(g) {
  const pairs = g.rounds[g.round];
  let open = [],
    found = 0;
  g.tries ||= 0;
  g.clock = true;
  roundText(g);
  setScore(g);
  const cards = shuffle(
    pairs.flatMap(p => [
      [p, true],
      [p, false],
    ]),
  ).map(([p, isWord], i) => {
    const back = el("div");
    back.innerHTML = I.star;
    const c = flipCard(back, el("div", {}, isWord ? el("b", { lang: "ko" }, p.word) : pic(p)));
    c.style.setProperty("--c", COLORS[g.round % 2 ? 5 : 3]);
    const label = () =>
      c.setAttribute(
        "aria-label",
        c.classList.contains("up") ? (isWord ? p.word : "Picture") : `Card ${i + 1}, face down`,
      );
    Object.assign(c, {
      pair: p,
      isWord,
      flip(up) {
        c.classList.toggle("up", up);
        label();
      },
    });
    label();
    c.onclick = () => tap(c);
    return c;
  });
  g.stage.className = "memory zoom";
  g.stage.replaceChildren(...cards);
  g.layout = () => {
    const W = g.stage.clientWidth - 24,
      H = g.stage.clientHeight - 12,
      n = cards.length;
    let best = { w: 0 };
    for (let c = 2; c <= n; c++) {
      const rows = Math.ceil(n / c),
        w = Math.min((W - (c - 1) * 10) / c, ((H - (rows - 1) * 10) / rows) * 1.2, 240);
      if (w > best.w + 0.5 || (w > best.w - 0.5 && n % c === 0 && n % best.c)) best = { w, c };
    }
    g.stage.style.gridTemplateColumns = `repeat(${best.c},auto)`;
    g.stage.style.setProperty("--cw", best.w + "px");
    g.stage.style.setProperty("--ch", best.w / 1.2 + "px");
    cards.forEach(c => {
      if (c.isWord) c.querySelector("b").style.fontSize = textSize(c.pair.word, best.w * 0.84, best.w * 0.32) + "px";
    });
  };
  g.layout();
  function tap(c) {
    if (g.paused || open.length > 1 || c.classList.contains("up")) return;
    c.flip(true);
    open.push(c);
    if (c.isWord) speak(c.pair.word);
    else snd.drop();
    if (open.length < 2) return;
    g.tries++;
    const [a, b] = open;
    if (a.isWord !== b.isWord && a.pair.word === b.pair.word) {
      found++;
      g.score++;
      g.after(450, () => {
        [a, b].forEach(x => x.classList.add("done"));
        snd.ok();
        setScore(g);
        open = [];
        if (!b.isWord) speak(a.pair.word);
      });
      if (found === pairs.length) {
        g.clock = false;
        g.after(1700, () => nextRound(g, pairsRound));
      }
    } else
      g.after(1300, () => {
        [a, b].forEach(x => x.flip(false));
        open = [];
      });
  }
}
