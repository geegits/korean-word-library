/* ---------- Whack-a-mole ---------- */
function moleGame(g) {
  g.lives = 3;
  run(g, p => {
    const arena = arcade(g, p),
      words = pickWords(g, p, 6),
      tall = innerWidth < innerHeight;
    let wait = 0.4,
      since = 0;
    arena.classList.add("holes");
    arena.style.setProperty("--hc", tall ? 2 : 3);
    const moles = Array.from({ length: 6 }, () => {
      const b = el("button", { class: "mole", tabIndex: -1, onclick: () => tap(b) }, gamePicture("mole"), el("b"));
      b.life = 0;
      arena.append(el("div", { class: "hole" }, b, gamePicture("mound", "mound")));
      return b;
    });
    g.layout = () =>
      moles.forEach(m => {
        if (m.word)
          $("b", m).style.fontSize = textSize(m.word, m.clientWidth * 0.78, Math.min(38, m.clientHeight * 0.24)) + "px";
      });
    const down = m => {
      m.classList.remove("up");
      m.life = 0;
      m.rest = 0.5;
    };
    g.step = dt => {
      moles.forEach(m => {
        m.rest = Math.max(0, (m.rest || 0) - dt);
        if (m.life && (m.life -= dt) <= 0) down(m);
      });
      if ((wait -= dt) > 0) return;
      wait = 1 / pace(g);
      const up = moles.filter(m => m.life > 0),
        free = moles.filter(m => !m.life && !m.rest),
        right = up.some(m => m.word === p.word);
      if (!free.length || up.length > 3) return;
      const others = words.filter(w => w !== p.word && !up.some(m => m.word === w)),
        w =
          !right && (since >= 1 || !others.length || Math.random() < 0.4)
            ? p.word
            : others.length
              ? shuffle(others)[0]
              : null;
      if (!w) return;
      since = w === p.word ? 0 : since + 1;
      const m = shuffle(free)[0];
      m.word = w;
      $("b", m).textContent = w;
      m.className = "mole up";
      m.life = 3.4 / pace(g);
      g.layout();
    };
    function tap(m) {
      if (g.paused || !g.step || !(m.life > 0)) return;
      speak(m.word);
      if (m.word !== p.word) {
        m.classList.add("no");
        m.life = 0.35;
        miss(g, p);
        return;
      }
      m.classList.add("ok");
      g.step = null;
      hit(g, p);
      moles.forEach(x => x !== m && down(x));
      g.after(1100, g.nextWord);
    }
  });
}
