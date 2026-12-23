/* ---------- Balloon pop ---------- */
function balloonGame(g) {
  g.lives = 3;
  // p is missing when every balloon that belongs has to be popped.
  const show = p => {
    const clue = p ? pic(p) : clueText(g),
      arena = arcade(g, p, clue),
      n = innerWidth < innerHeight ? 3 : 5,
      bs = (p ? pickWords(g, p, n) : firstWords(n)).map((w, i) => {
        const b = el("button", { class: "balloon", onclick: () => tap(b) }, el("i", {}, el("b", {}, w)));
        return Object.assign(b, { word: w, lane: i, y: 0.75 + Math.random() * 0.5 });
      });
    bs.forEach((b, i) => b.style.setProperty("--c", COLORS[(i * 3 + g.score) % 8]));
    arena.append(...bs);
    let W, H, w;
    function firstWords(n) {
      const words = [];
      for (let i = 0; i < n; i++) words.push(nextWord(g, words)?.word);
      return words.filter(Boolean);
    }
    // Sends a balloon up again from the bottom. When there's a clue, it brings another word.
    function again(b) {
      b.y = 1.02 + Math.random() * 0.2;
      if (p || !g.step) return;
      b.word = nextWord(
        g,
        bs.filter(x => x !== b).map(x => x.word),
      )?.word;
      b.hidden = !b.word;
      b.found = false;
      b.classList.remove("pop");
      $("i", b).replaceChildren(el("b", {}, b.word || ""));
      g.layout();
    }
    g.layout = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      if (!p) fitClue(clue);
      w = Math.min((W / bs.length) * 0.94, 190, H * 0.6);
      bs.forEach(b => {
        b.style.setProperty("--w", w + "px");
        $("b", b).style.fontSize = textSize(b.word || "-", w * 0.82, w * 0.3) + "px";
      });
    };
    g.layout();
    g.step = dt =>
      bs.forEach(b => {
        b.y -= (dt * pace(g)) / 8.5;
        if (b.y * H < -w * 1.3) again(b);
        b.style.transform = `translate(${(W / bs.length) * (b.lane + 0.5) - w / 2 + Math.sin(b.y * 9 + b.lane) * w * 0.03}px,${b.y * H}px)`;
      });
    g.step(0);
    function tap(b) {
      if (g.paused || !g.step || b.found || b.classList.contains("pop")) return;
      speak(b.word);
      const right = foundBy(g, p, b.word);
      if (!right) {
        b.classList.add("pop");
        miss(g, p);
        if (!p) g.after(700, () => again(b));
        return;
      }
      if (!p) {
        b.found = true;
        $("i", b).append(mark(true));
        if (foundOne(g, right)) {
          g.step = null;
          return bs.forEach(x => x !== b && x.classList.add("pop"));
        }
        g.after(500, () => b.classList.add("pop"));
        return g.after(1000, () => again(b));
      }
      g.step = null;
      hit(g, p);
      $("i", b).append(mark(true));
      bs.forEach(x => x !== b && x.classList.add("pop"));
      g.after(1100, g.nextWord);
    }
  };
  asksAll(g.set, g.mode) ? findAll(g, show) : run(g, show);
}
