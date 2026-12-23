/* ---------- Whack-a-mole ---------- */
function moleGame(g) {
  g.lives = 3;
  run(g, p => {
    const arena = arcade(g, p),
      words = pickWords(g, p, 6),
      tall = innerWidth < innerHeight;
    let wait = 0.4,
      since = 0,
      tapped;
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
    // Swings a toy hammer from the right, so that its head lands on the mole as it squashes.
    function whack(m) {
      const mole = m.firstChild,
        hole = m.parentNode,
        tall = Math.min(mole.offsetHeight, (mole.offsetWidth * mole.naturalHeight) / (mole.naturalWidth || 1)),
        top = hole.offsetTop + m.offsetTop + mole.offsetTop + mole.offsetHeight - tall,
        size = Math.min(hole.offsetHeight * 0.75, hole.offsetWidth * 0.55),
        hammer = gamePicture("hammer", "hammer");
      hammer.style.height = size + "px";
      hammer.style.left = hole.offsetLeft + hole.offsetWidth / 2 + size * 0.75 + "px";
      hammer.style.top = top + tall * 0.44 - size / 2 + "px"; // the picture is about as wide as it is tall
      hammer.onanimationend = () => hammer.remove();
      arena.append(hammer);
      m.classList.add("bonked");
      snd.squeak();
    }
    function tap(m) {
      if (g.paused || !g.step || !(m.life > 0) || m.classList.contains("bonked")) return;
      whack(m);
      // One sound at a time: the squeak, then right or wrong, then the word.
      const word = m.word,
        right = word === p.word;
      tapped = m;
      g.after(right ? 650 : 750, () => tapped === m && speak(word));
      if (!right) {
        m.classList.add("no");
        m.life = 0.6;
        miss(g, p, 0.33);
        return;
      }
      m.classList.add("ok");
      g.step = null;
      hit(g, p, 0.33);
      moles.forEach(x => x !== m && down(x));
      g.after(1800, g.nextWord);
    }
  });
}
