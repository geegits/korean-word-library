/* ---------- Balloon pop ---------- */
function balloonGame(g) {
  g.lives = 3;
  run(g, p => {
    const arena = arcade(g, p),
      n = innerWidth < innerHeight ? 3 : 5,
      bs = pickWords(g, p, n).map((w, i) => {
        const b = el("button", { class: "balloon", onclick: () => tap(b) }, el("i", {}, el("b", {}, w)));
        return Object.assign(b, { word: w, lane: i, y: 0.75 + Math.random() * 0.5 });
      });
    bs.forEach((b, i) => b.style.setProperty("--c", COLORS[(i * 3 + g.score) % 8]));
    arena.append(...bs);
    let W, H, w;
    g.layout = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      w = Math.min((W / bs.length) * 0.94, 190, H * 0.6);
      bs.forEach(b => {
        b.style.setProperty("--w", w + "px");
        $("b", b).style.fontSize = textSize(b.word, w * 0.82, w * 0.3) + "px";
      });
    };
    g.layout();
    g.step = dt =>
      bs.forEach(b => {
        b.y -= (dt * pace(g)) / 8.5;
        if (b.y * H < -w * 1.3) b.y = 1.02 + Math.random() * 0.2;
        b.style.transform = `translate(${(W / bs.length) * (b.lane + 0.5) - w / 2 + Math.sin(b.y * 9 + b.lane) * w * 0.03}px,${b.y * H}px)`;
      });
    g.step(0);
    function tap(b) {
      if (g.paused || !g.step || b.classList.contains("pop")) return;
      speak(b.word);
      if (b.word !== p.word) {
        b.classList.add("pop");
        miss(g, p);
        return;
      }
      g.step = null;
      hit(g, p);
      $("i", b).append(mark(true));
      bs.forEach(x => x !== b && x.classList.add("pop"));
      g.after(1100, g.nextWord);
    }
  });
}
