/* ---------- Picture ninja ---------- */
const AIR = 3.6, // seconds a picture spends in the air
  LAUNCH_GAP = 1, // seconds between pictures
  MOST_WRONG_UP = 5, // the right picture always comes after this many others
  CUT = 0.12; // seconds of slicing sound before the chime
function ninjaGame(g) {
  g.lives = HEARTS;
  // p is missing when every picture that belongs has to be sliced.
  const show = p => {
    const clue = p ? clueWord(p) : clueText(g),
      arena = arcade(g, p, clue),
      blade = el("canvas", { class: "blade" }),
      pool = p ? pickPairs(g, p, 6) : [],
      lanes = innerWidth < innerHeight ? 3 : 5;
    const { now, move, halt } = glider(g),
      air = (AIR * 1000) / pace(g); // how long each one is up, in thousandths of a second
    let W,
      H,
      size,
      cards = [],
      trail = [],
      drawn = false, // whether the blade's canvas has anything on it
      swipe = null,
      wait = 0.6,
      since = 0,
      done = false;
    arena.append(blade);
    g.layout = () => {
      W = arena.clientWidth;
      H = arena.clientHeight;
      size = Math.min((W / lanes) * 0.92, H * 0.46, 210);
      blade.width = W * devicePixelRatio;
      blade.height = H * devicePixelRatio;
      fitClue(clue);
      cards.forEach(c => {
        fit(c);
        send(c);
      });
    };
    const fit = c => (c.e.style.width = c.e.style.height = size + "px");
    // Up and down again, like a ball. t goes from 0 to 1 over the whole throw.
    const part = c => (now() - c.thrown) / air;
    const spot = (c, t = part(c)) => ({
      x: (W / lanes) * (c.lane + 0.5 + c.drift * (t - 0.5)),
      y: H + size / 2 - 4 * (H * (1 - c.peak) - size * 0.05) * t * (1 - t),
      a: c.spin * (t - 0.5),
    });
    const send = c =>
      move(
        c.e,
        Array.from({ length: 61 }, (_, i) => {
          const { x, y, a } = spot(c, i / 60);
          return { transform: at(x, y, a) };
        }),
        c.thrown,
        { duration: air, fill: "forwards" },
      );
    const remove = c => {
      halt(c.e);
      c.e.remove();
    };
    const at = (x, y, a) => `translate(${x - size / 2}px,${y - size / 2}px) rotate(${a}rad)`;
    const throwOne = () => {
      const free = shuffle([...Array(lanes).keys()]).filter(i => !cards.some(c => c.lane === i));
      if (!free.length || cards.length > 3) return;
      const pair = p
        ? nextPicture()
        : nextWord(
            g,
            cards.map(c => c.pair.word),
          );
      if (!pair) return;
      const e = pic(pair);
      e.classList.add("flier");
      const c = { e, pair, lane: free[0], thrown: now(), peak: Math.random() * 0.2, drift: Math.random() * 0.5 - 0.25 };
      c.spin = Math.random() * 1.2 - 0.6;
      cards.push(c);
      arena.append(e);
      fit(c);
      send(c);
    };
    function nextPicture() {
      const up = cards.some(c => c.pair === p);
      // Every picture is equally likely, but the right one never takes too long.
      const others = pool.filter(q => q !== p && !cards.some(c => c.pair === q)),
        lucky = since >= MOST_WRONG_UP || !others.length || Math.random() < 1 / pool.length,
        pair = !up && lucky ? p : shuffle(others)[0];
      if (pair === p) since = 0;
      else if (pair && !up) since++;
      return pair;
    }
    g.step = dt => {
      g.freeze(false);
      cards = cards.filter(c => {
        const up = part(c) < 1;
        if (!up) remove(c);
        return up;
      });
      trail.forEach(q => (q.age += dt));
      trail = trail.filter(q => q.age < 0.16);
      drawBlade();
      if (done || (wait -= dt) > 0) return;
      wait = LAUNCH_GAP / pace(g);
      throwOne();
    };
    // The blade is thickest at the finger and fades to a point behind it.
    function drawBlade() {
      if (!trail.length && !drawn) return;
      drawn = trail.length > 0;
      const c = blade.getContext("2d");
      c.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      c.clearRect(0, 0, W, H);
      c.lineCap = "round";
      for (const [colour, wide] of [
        ["#111", 18],
        ["#fff", 10],
      ]) {
        c.strokeStyle = colour;
        for (let i = 1; i < trail.length; i++) {
          if (trail[i].first) continue;
          c.lineWidth = (wide * i) / trail.length;
          c.beginPath();
          c.moveTo(trail[i - 1].x, trail[i - 1].y);
          c.lineTo(trail[i].x, trail[i].y);
          c.stroke();
        }
      }
    }
    const point = e => {
      const r = arena.getBoundingClientRect();
      return { x: e.clientX - r.x, y: e.clientY - r.y, age: 0 };
    };
    arena.onpointerdown = e => {
      if (g.paused || done || swipe || e.button) return;
      arena.setPointerCapture(e.pointerId);
      const q = point(e);
      swipe = { id: e.pointerId, last: q, far: 0 };
      trail.push({ ...q, first: true });
    };
    arena.onpointermove = e => {
      if (swipe?.id !== e.pointerId || g.paused || done || !g.step) return;
      const a = swipe.last,
        b = point(e);
      swipe.far += Math.hypot(b.x - a.x, b.y - a.y);
      swipe.last = b;
      trail.push(b);
      // Resting a finger isn't slicing: it has to move, and pass near the middle of the picture.
      const c = swipe.far > 24 && cards.find(c => {
        const mid = spot(c);
        return mid.y < H && awayFrom(mid, a, b) < size * 0.4;
      });
      if (c) slice(c, b.x - a.x, b.y - a.y);
    };
    arena.onpointerup = arena.onpointercancel = e => {
      if (swipe?.id === e.pointerId) swipe = null;
    };
    // How far the middle of a picture is from the line between two points.
    function awayFrom(c, a, b) {
      const dx = b.x - a.x,
        dy = b.y - a.y,
        k = Math.max(0, Math.min(1, ((c.x - a.x) * dx + (c.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      return Math.hypot(a.x + dx * k - c.x, a.y + dy * k - c.y);
    }
    function slice(c, dx, dy) {
      const right = foundBy(g, p, c.pair.word);
      if (p || !right) swipe = null; // a swipe ends at a wrong picture, so it can't cost more than one heart
      cards = cards.filter(x => x !== c);
      const { x, y } = spot(c);
      halve(c, Math.atan2(dy, dx));
      const m = mark(right);
      m.style.cssText = `left:${x - size * 0.3}px;top:${y - size * 0.3}px;width:${size * 0.6}px;height:${size * 0.6}px`;
      arena.append(m);
      g.after(800, () => m.remove());
      snd.slice();
      sayAfter(g, c.pair.word, right, right ? 300 : 550);
      if (!right) {
        if (miss(g, p, CUT)) {
          trail = [];
          drawBlade();
        }
        return;
      }
      if (!p) {
        if (!foundOne(g, right, CUT)) return;
        done = true;
        return cards.forEach(x => x.e.classList.add("gone"));
      }
      done = true;
      hit(g, p, CUT);
      cards.forEach(x => x.e.classList.add("gone"));
      showClue(clue, p);
      g.after(1900, g.nextWord);
    }
    // Swaps a picture for two copies, each showing the part on one side of the cut, and lets them fall.
    function halve(c, angle) {
      const from = spot(c),
        local = angle - from.a,
        corner = (along, side) =>
          `${size / 2 + (Math.cos(local) * along - Math.sin(local) * side) * size * 2}px ` +
          `${size / 2 + (Math.sin(local) * along + Math.cos(local) * side) * size * 2}px`;
      for (const side of [1, -1]) {
        const half = c.e.cloneNode(true),
          x = from.x - Math.sin(angle) * side * size * 0.3,
          y = from.y + Math.cos(angle) * side * size * 0.3;
        half.style.clipPath = `polygon(${corner(-1, 0)},${corner(1, 0)},${corner(1, side)},${corner(-1, side)})`;
        arena.append(half);
        half.animate(
          [
            { transform: at(from.x, from.y, from.a), easing: "ease-out" },
            { transform: at(x, y, from.a + side * 0.15), offset: 0.35, easing: "ease-in" },
            { transform: at(x + (x - from.x), H + size, from.a + side * 0.8) },
          ],
          { duration: 1100, fill: "forwards" },
        ).onfinish = () => half.remove();
      }
      remove(c);
    }
    g.layout();
  };
  g.asksAll ? findAll(g, show) : run(g, show);
}
