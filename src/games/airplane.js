/* ---------- Airplane ---------- */
function planeGame(g) {
  g.lives = HEARTS;
  let py = 0.5,
    target = 0.5;
  snd.takeoff();
  run(g, p => {
    const arena = arcade(g, p),
      plane = gamePicture("plane", "plane"),
      words = pickWords(g, p, 4),
      n = words.length;
    let W,
      H,
      lane,
      cw,
      pw,
      clouds = [];
    const wave = () => {
      clouds.forEach(c => c.e.remove());
      const order = shuffle(words.map((_, i) => i));
      clouds = shuffle(words).map((w, i) => {
        const e = el("div", { class: "cloud" }, el("b", {}, w));
        arena.append(e);
        return { e, word: w, lane: i, x: 1.02 + order[i] * 0.34 };
      });
      size();
    };
    const size = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      lane = H / n;
      cw = Math.min(W * 0.4, 230);
      pw = Math.min(W * 0.24, 170);
      plane.style.width = pw + "px";
      clouds.forEach(c => {
        c.e.style.width = cw + "px";
        c.e.style.height = Math.min(lane * 0.74, 96) + "px";
        c.e.firstChild.style.fontSize = textSize(c.word, cw * 0.76, Math.min(lane * 0.4, 44)) + "px";
      });
    };
    g.layout = size;
    arena.append(plane);
    wave();
    const aim = e => {
      const r = arena.getBoundingClientRect();
      target = Math.max(0.06, Math.min(0.94, (e.clientY - r.y) / r.height));
    };
    arena.onpointerdown = e => {
      arena.setPointerCapture(e.pointerId);
      aim(e);
    };
    arena.onpointermove = aim;
    g.key = k => {
      if (k !== "ArrowUp" && k !== "ArrowDown") return false;
      target = Math.max(0.06, Math.min(0.94, target + (k === "ArrowUp" ? -0.5 : 0.5) / n));
      return true;
    };
    g.step = dt => {
      py += Math.max(-1.3 * dt, Math.min(1.3 * dt, target - py));
      const px = W * 0.05;
      plane.style.transform = `translate(${px}px,${py * H - plane.offsetHeight / 2}px) rotate(${Math.max(-14, Math.min(14, (target - py) * 90))}deg)`;
      for (const c of clouds) {
        if (c.gone) continue;
        c.x -= dt * pace(g) * 0.15;
        const h = c.e.offsetHeight,
          cy = (c.lane + 0.5) * lane;
        c.e.style.transform = `translate(${c.x * W}px,${cy - h / 2}px)`;
        if (c.x * W + cw < 0) {
          c.gone = true;
          continue;
        }
        if (c.x * W > px + pw * 0.9 || c.x * W + cw < px + pw * 0.2 || Math.abs(cy - py * H) > lane * 0.4) continue;
        c.gone = true;
        const right = c.word === p.word;
        sayAfter(g, c.word, right);
        if (right) {
          snd.swoosh();
          c.e.classList.add("ok");
          g.step = null;
          hit(g, p, EFFECT);
          g.after(1800, g.nextWord);
          return;
        }
        snd.puff();
        c.e.classList.add("no");
        g.after(350, () => c.e.remove());
        if (miss(g, p, EFFECT)) return;
      }
      if (clouds.every(c => c.gone)) wave(); // the right word got past, so they all come round again
    };
    g.step(0);
  });
}
