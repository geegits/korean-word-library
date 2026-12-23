/* ---------- Whack-a-mole ---------- */
const MOST_WRONG = 8;
function moleGame(g) {
  g.lives = 3;
  // p is missing when every mole whose word belongs has to be whacked.
  const show = p => {
    const clue = p ? pic(p) : clueText(g),
      arena = arcade(g, p, clue),
      words = p ? pickWords(g, p, 6) : [],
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
    g.layout = () => {
      if (!p) fitClue(clue);
      moles.forEach(m => {
        if (m.word)
          $("b", m).style.fontSize = textSize(m.word, m.clientWidth * 0.78, Math.min(38, m.clientHeight * 0.24)) + "px";
      });
    };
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
        free = moles.filter(m => !m.life && !m.rest);
      if (!free.length || up.length > 3) return;
      const shown = up.map(m => m.word),
        w = p ? nextMole(shown) : nextWord(g, shown)?.word;
      if (!w) return;
      const m = shuffle(free)[0];
      m.word = w;
      $("b", m).textContent = w;
      m.className = "mole up";
      m.life = 3.4 / pace(g);
      g.layout();
    };
    function nextMole(shown) {
      const right = shown.includes(p.word);
      // Every word is equally likely, but the right one always comes after MOST_WRONG others.
      const others = words.filter(w => w !== p.word && !shown.includes(w)),
        lucky = since >= MOST_WRONG || !others.length || Math.random() < 1 / words.length,
        w = !right && lucky ? p.word : shuffle(others)[0];
      if (w === p.word) since = 0;
      else if (w && !right) since++;
      return w;
    }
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
      const right = foundBy(g, p, m.word);
      sayAfter(g, m.word, right);
      if (!right) {
        m.classList.add("no");
        m.life = 0.6;
        miss(g, p, EFFECT);
        return;
      }
      m.classList.add("ok");
      if (!p) {
        m.life = 0.9;
        if (!foundOne(g, right, EFFECT)) return;
        g.step = null;
        return moles.forEach(x => x !== m && down(x));
      }
      g.step = null;
      hit(g, p, EFFECT);
      moles.forEach(x => x !== m && down(x));
      g.after(1800, g.nextWord);
    }
    g.layout();
  };
  asksAll(g.set, g.mode) ? findAll(g, show) : run(g, show);
}
