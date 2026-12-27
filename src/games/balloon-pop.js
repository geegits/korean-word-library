/* ---------- Balloon pop ---------- */
function balloonGame(g) {
  g.lives = HEARTS;
  // p is missing when every balloon that belongs has to be popped.
  const show = p => {
    const clue = p ? pic(p) : clueText(g),
      arena = arcade(g, p, clue),
      n = innerWidth < innerHeight ? 3 : 5,
      bs = (p ? pickWords(g, p, n) : firstWords(n)).map((w, i) => {
        const b = el("button", { class: "balloon", onclick: () => tap(b) }, el("i", {}, el("b", {}, w)));
        return Object.assign(b, { word: w, lane: i, y: 0.75 + Math.random() * 0.5 });
      });
    bs.forEach((b, i) => b.style.setProperty("--c", COLORS[(i * 3 + g.left.length) % 8]));
    arena.append(...bs);
    const { now, move, halt } = glider(g),
      speed = pace(g) / 8500; // arena heights in a thousandth of a second
    let W, H, w;
    // How far down the arena a balloon is, from 0 to 1. It was at b.y when it was last sent off, or it's been stopped there.
    const height = b => (b.stopped ? b.y : b.y - speed * (now() - b.sent));
    // It sways a little as it rises.
    const spot = (b, y) => ({
      transform: `translate(${(W / bs.length) * (b.lane + 0.5) - w / 2 + Math.sin(y * 9 + b.lane) * w * 0.03}px,${y * H}px)`,
    });
    const send = (b, y) => {
      const end = (-w * 1.35) / H,
        far = Math.max(0.01, y - end),
        steps = Math.ceil(far * 24);
      Object.assign(b, { y, sent: now(), stopped: false });
      move(
        b,
        Array.from({ length: steps + 1 }, (_, i) => spot(b, y - (far * i) / steps)),
        b.sent,
        { duration: far / speed, fill: "forwards" },
      );
    };
    const stop = b => {
      Object.assign(b, { y: height(b), stopped: true });
      halt(b);
      b.style.transform = spot(b, b.y).transform;
    };
    const pop = b => {
      stop(b);
      b.classList.add("pop");
    };
    const fit = b => ($("b", b).style.fontSize = textSize(b.word || "-", w * 0.82, w * 0.3) + "px");
    function firstWords(n) {
      const words = [];
      for (let i = 0; i < n; i++) words.push(nextWord(g, words)?.word);
      return words.filter(Boolean);
    }
    // Sends a balloon up again from the bottom. When there's a clue, it brings another word.
    function again(b) {
      send(b, 1.02 + Math.random() * 0.2);
      if (p || !g.step) return;
      b.word = nextWord(
        g,
        bs.filter(x => x !== b).map(x => x.word),
      )?.word;
      b.hidden = !b.word;
      b.found = false;
      b.classList.remove("pop");
      $("i", b).replaceChildren(el("b", {}, b.word || ""));
      fit(b);
    }
    g.layout = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      if (!p) fitClue(clue);
      w = Math.min((W / bs.length) * 0.94, 190, H * 0.6);
      bs.forEach(b => {
        b.style.setProperty("--w", w + "px");
        fit(b);
        if (b.stopped) stop(b);
        else send(b, b.sent == null ? b.y : height(b));
      });
    };
    g.layout();
    g.step = () => {
      g.freeze(false);
      bs.forEach(b => !b.stopped && height(b) * H < -w * 1.3 && again(b));
    };
    function tap(b) {
      if (g.paused || !g.step || b.found || b.classList.contains("pop")) return;
      speak(b.word);
      const right = foundBy(g, p, b.word);
      if (!right) {
        pop(b);
        miss(g, p);
        if (!p) g.after(700, () => again(b));
        return;
      }
      if (!p) {
        b.found = true;
        $("i", b).append(mark(true));
        if (foundOne(g, right)) {
          g.step = null;
          return bs.forEach(x => (x === b ? stop(x) : pop(x)));
        }
        g.after(500, () => pop(b));
        return g.after(1000, () => again(b));
      }
      g.step = null;
      hit(g, p);
      $("i", b).append(mark(true));
      bs.forEach(x => (x === b ? stop(x) : pop(x)));
      g.after(1100, g.nextWord);
    }
  };
  g.asksAll ? findAll(g, show) : run(g, show);
}
