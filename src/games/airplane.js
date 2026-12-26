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
      n = words.length,
      { now, move, halt } = glider(g),
      speed = (pace(g) * 0.15) / 1000; // arena widths in a thousandth of a second
    let W,
      H,
      lane,
      ch,
      cw,
      pw,
      clouds = [];
    const remove = c => {
      halt(c.e);
      c.e.remove();
    };
    // Where the left edge of a cloud is, from 0 to 1. It was at c.x when it was last sent off.
    const across = c => c.x - speed * (now() - c.sent),
      middle = c => (c.lane + 0.5) * lane;
    const send = c => {
      const x = across(c),
        end = Math.min(x, -cw / W) - 0.02,
        spot = x => ({ transform: `translate(${x * W}px,${middle(c) - ch / 2}px)` });
      Object.assign(c, { x, sent: now() });
      move(c.e, [spot(x), spot(end)], c.sent, { duration: (x - end) / speed, fill: "forwards" });
    };
    const wave = () => {
      clouds.forEach(remove);
      const order = shuffle(words.map((_, i) => i));
      clouds = shuffle(words).map((w, i) => {
        const e = el("div", { class: "cloud" }, el("b", {}, w));
        arena.append(e);
        return { e, word: w, lane: i, x: 1.02 + order[i] * 0.34, sent: now() };
      });
      size();
    };
    const size = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      lane = H / n;
      ch = Math.min(lane * 0.74, 96);
      cw = Math.min(W * 0.4, 230);
      pw = Math.min(W * 0.24, 170);
      plane.style.width = pw + "px";
      clouds.forEach(c => {
        c.e.style.width = cw + "px";
        c.e.style.height = ch + "px";
        c.e.firstChild.style.fontSize = textSize(c.word, cw * 0.76, Math.min(lane * 0.4, 44)) + "px";
        send(c);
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
    const steer = dt => {
      py += Math.max(-1.3 * dt, Math.min(1.3 * dt, target - py));
      plane.style.transform = `translate(${W * 0.05}px,${py * H}px) rotate(${Math.max(-14, Math.min(14, (target - py) * 90))}deg)`;
    };
    g.step = dt => {
      g.freeze(false);
      steer(dt);
      const px = W * 0.05;
      for (const c of clouds) {
        if (c.gone) continue;
        const left = across(c) * W;
        if (left + cw < 0) {
          c.gone = true;
          continue;
        }
        if (left > px + pw * 0.9 || left + cw < px + pw * 0.2 || Math.abs(middle(c) - py * H) > lane * 0.4) continue;
        c.gone = true;
        const right = c.word === p.word;
        sayAfter(g, c.word, right);
        if (right) {
          snd.swoosh();
          c.e.classList.add("ok");
          g.step = null;
          g.freeze(true);
          hit(g, p, EFFECT);
          g.after(1800, g.nextWord);
          return;
        }
        snd.puff();
        c.e.classList.add("no");
        g.after(350, () => remove(c));
        if (miss(g, p, EFFECT)) return;
      }
      if (clouds.every(c => c.gone)) wave(); // the right word got past, so they all come round again
    };
    steer(0);
  });
}
