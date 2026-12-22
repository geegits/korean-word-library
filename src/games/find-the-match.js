/* ---------- Find the match ---------- */
const CROSSING = { slow: 16, medium: 10, fast: 6 }; // seconds a picture takes to cross the screen
function findStart(g) {
  g.lives = 3;
  findRound(g);
  ["3", "2", "1", "GO!"].forEach((t, i) =>
    g.after(i * 900 + 300, () => {
      g.msg.textContent = t;
      tone(i < 3 ? 440 : 880);
    }),
  );
  g.after(3900, () => {
    g.clock = true;
    g.next();
  });
}
function findRound(g) {
  const pairs = g.rounds[g.round],
    n = pairs.length;
  let queue = shuffle(pairs),
    cur = null,
    fly = null,
    pos = 0,
    moving = false;
  setScore(g);
  const portal = svgEl(
    '<svg viewBox="0 0 84 200" preserveAspectRatio="none"><ellipse cx="42" cy="100" rx="39" ry="96"/><ellipse cx="42" cy="100" rx="33" ry="82"/><path d="M42 18L70 142L12 64H72L14 142ZM42 182L14 58L72 136H12L70 58Z"/><ellipse cx="42" cy="100" rx="9" ry="22" fill="#c9bcff"/></svg>',
    "portal",
  );
  const tilesEl = el("div", { class: "tiles" });
  const tiles = shuffle(pairs).map((p, i) => {
    const t = el("button", { class: "tile", onclick: () => tap(t) }, p.word);
    t.style.setProperty("--c", COLORS[(i * 3 + 4) % 8]);
    t.word = p.word;
    return t;
  });
  tilesEl.append(...tiles);
  g.stage.className = "find wait zoom";
  g.stage.replaceChildren(portal, tilesEl);
  g.layout = () => {
    const c = innerWidth < innerHeight ? 2 : n <= 4 ? n : Math.ceil(n / 2);
    tilesEl.style.gridTemplateColumns = `repeat(${c},1fr)`;
    tilesEl.style.gridAutoRows = "1fr";
    const w = tiles.find(t => t.offsetWidth)?.offsetWidth || 200,
      h = tilesEl.clientHeight / Math.ceil(n / c);
    tiles.forEach(t => (t.style.fontSize = textSize(t.word, w * 0.7, Math.min(h * 0.4, 76)) + "px"));
  };
  g.layout();
  g.next = () => {
    cur = queue.shift();
    pos = 0;
    moving = true;
    fly = pic(cur);
    fly.classList.add("fly");
    place();
    g.stage.append(fly);
    g.stage.classList.remove("wait");
    g.msg.textContent = "Tap the matching word";
  };
  const place = () => {
    const w = fly.offsetWidth || 200,
      a = innerWidth * 0.04,
      b = innerWidth;
    fly.style.transform = `translateX(${a + (b - a) * pos}px) scale(${Math.min(1, 0.3 + pos * 9)})`;
    fly.style.left = 0;
    fly.style.opacity = Math.min(1, pos * 12, (((1 - pos) * b) / w) * 2 + 0.1);
  };
  g.step = dt => {
    if (!moving) return;
    pos += dt / (CROSSING[g.set.speed] || 16);
    place();
    if (pos >= 1) {
      moving = false;
      fly.remove();
      queue.push(cur);
      g.after(300, g.next);
    } // missed: it comes round again
  };
  function tap(t) {
    if (!moving || g.paused) return;
    speak(t.word);
    if (t.word !== cur.word) {
      g.msg.textContent = "Try again!";
      shake(t);
      g.left = [cur, ...queue, ...g.rounds.slice(g.round + 1).flat()];
      if (miss(g, cur)) {
        moving = false;
        g.stage.classList.add("wait");
      }
      return;
    }
    moving = false;
    g.score++;
    setScore(g);
    snd.ok();
    g.msg.textContent = "Correct!";
    t.classList.add("hit");
    t.append(mark(true));
    g.stage.classList.add("wait");
    const f = fly;
    g.after(1100, () => {
      f.remove();
      t.classList.remove("hit");
      t.classList.add("gone");
      if (queue.length) g.after(250, g.next);
      else if (++g.round < g.rounds.length) {
        findRound(g);
        g.msg.textContent = `Round ${g.round + 1}`;
        g.after(1300, () => g.next());
      } else finish(g);
    });
  }
}
