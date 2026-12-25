/* ---------- Fishing pond ---------- */
// The student hears a word, and drops the hook when the fish with its picture swims underneath. The word isn't shown until
// the fish is caught. The hook takes the first fish it touches, and a drop that touches none costs nothing.
const FISH_TIME = 9, // seconds a fish takes to swim across
  HOOK_SPEED = { down: 1.4, up: 1.6 }, // in arena heights a second
  // How near the middle of a fish the hook must be, as a part of its size. Nearly the whole fish counts from side to side,
  // because the fish near the bottom swim on while the hook drops.
  TOUCH = { x: 0.42, y: 0.3 },
  DART = 7; // how much faster it leaves after a wrong answer
function fishingGame(g) {
  g.lives = 3;
  const clue = el("button", { class: "clue-word hear", onclick: () => !g.paused && !caught && say() }),
    water = el("div", { class: "water" }),
    dock = el("div", { class: "dock" }),
    hero = artwork(friendPicture(), "angler"),
    count = el("b", {}, "0"),
    bucket = el("div", { class: "bucket-of-fish" }, gamePicture("bucket"), count),
    line = svgEl("", "fishing-line"),
    float = gamePicture("float", "float"),
    school = el("div", { class: "school" }),
    lower = el("button", { class: "btn main lower", onclick: e => e.detail || drop() }, "🪝 Drop the hook");
  // As soon as it's pressed, not when the finger lifts, because the fish keep moving.
  lower.onpointerdown = e => e.button || drop();
  let W, H, top, size, loop, tip, rod;
  let word = "",
    fish = [],
    caught = null, // the fish on the hook
    done = false, // whether this word's fish has been caught
    state = "rest", // what the hook is doing: "rest", "down" or "up"
    deep = 0, // how far down it is
    hook = null; // where it is while it's lifting a fish
  // The button also turns the sound back on, as the game can't be played without it.
  const say = () => {
    if (muted) {
      g.sound.click();
      ask();
    }
    speak(word);
    replay(hero, "talk");
  };
  const ask = () => clue.replaceChildren(el("em", {}, muted ? "🔊 Turn on the sound" : "🔊 Listen again"));
  const build = () => {
    const arena = arcade(g, null, clue);
    arena.classList.add("open");
    arena.append(water, dock, bucket, hero, school, line, float, lower);
  };
  const waves = () => {
    const under = 120, // it carries on behind the buttons
      wave = (y, colour) =>
        `<path d="M-60 ${y}${"q15-9 30 0t30 0".repeat(Math.ceil(W / 60) + 1)}V${H + under}H-60z" fill="${colour}"/>`,
      deep = part => top + (H - top) * part;
    water.innerHTML = `<svg width="${W}" height="${H + under}">${wave(top, "#111")}${wave(top + 5, "#63cdf5")}${wave(deep(0.36), "#45b6ea")}${wave(deep(0.7), "#2f9cd6")}</svg>`;
    const tall = Math.min(110, (H - top) * 0.34);
    water.append(
      ...[0.03, 0.31, 0.58, 0.9].map((x, i) => {
        const w = gamePicture("weed", "weed");
        Object.assign(w.style, { left: x * W + "px", top: H - tall * (i % 2 ? 0.75 : 0.95) + "px", height: tall + "px" });
        return w;
      }),
    );
  };
  g.layout = () => {
    const arena = school.parentNode;
    if (caught || (W === arena.clientWidth && H === arena.clientHeight)) return;
    const before = loop;
    W = arena.clientWidth;
    H = arena.clientHeight;
    const wide = W > H;
    top = H * (wide ? 0.33 : 0.27);
    const surface = top + Math.min(40, H * 0.06); // the fish swim below the waiting hook
    // As many rows as makes the fish biggest, or one more if they hardly shrink, as that shows more of them at once.
    // There must also be gaps to drop the hook through, unless there's only one row.
    size = 0;
    let rows = 1;
    for (const n of [1, 2, 3]) {
      const each = Math.ceil(fish.length / n),
        s = Math.min((H - surface) / n / 1.02, W / ((n > 1 ? 1.9 : 1.15) * each - 1), W * 0.42, 185);
      if (s >= size * 0.84) [size, rows] = [s, n];
    }
    loop = W + size;
    fish.forEach((f, i) => {
      const row = i % rows,
        inRow = Math.ceil((fish.length - row) / rows);
      f.y = surface + ((H - surface) * (row + 0.5)) / rows;
      f.way = row % 2 ? -1 : 1;
      f.speed = [1, 0.88, 1.25][row];
      f.x = before ? (f.x / before) * loop : (((i / rows) | 0) + 0.45 + row * 0.2) * (loop / inRow);
      f.x %= loop;
      f.e.style.width = size + "px";
      f.e.classList.toggle("left", f.way < 0);
    });
    waves();
    const plank = wide ? W * 0.27 : W * 0.42,
      tall = Math.min(top * 0.9, 220),
      pail = Math.min(wide ? 84 : 56, top * 0.45);
    Object.assign(dock.style, { top: top - 14 + "px", width: plank + "px" });
    Object.assign(hero.style, { left: plank - tall * 0.92 + "px", top: top - 10 - tall + "px", height: tall + "px", width: tall * 0.9 + "px" });
    Object.assign(bucket.style, { left: Math.max(4, plank - tall * 0.95 - pail) + "px", top: top - 12 - pail + "px", width: pail + "px" });
    count.style.fontSize = pail * 0.36 + "px";
    rod = { x: plank - tall * 0.16, y: top - tall * 0.42 };
    tip = { x: wide ? W * 0.42 : W * 0.7, y: Math.max(6, top - tall * 0.95) };
    draw();
  };
  const place = (f, x, y, scale = 1) =>
    (f.e.style.transform = `translate(${x - size / 2}px,${y - size / 2}px) scale(${scale})`);
  const middle = f => (f.way > 0 ? f.x - size / 2 : W + size / 2 - f.x);
  const waiting = () => top + Math.min(30, H * 0.05);
  const draw = () => {
    const bob = Math.sin(performance.now() / 500) * 2,
      h = hook || { x: tip.x, y: waiting() + deep },
      stick = `M${rod.x} ${rod.y}Q${(rod.x + tip.x) / 2} ${tip.y} ${tip.x} ${tip.y}`;
    line.innerHTML =
      `<svg width="${W}" height="${H}"><path class="rod" d="${stick}"/><path class="rod in" d="${stick}"/><path class="string" d="M${tip.x} ${tip.y}L${h.x} ${h.y}"/>` +
      (state === "rest" && !hook ? `<path class="aim-line" d="M${h.x} ${h.y + 34}V${H}"/>` : "") +
      ["", "in"].map(c => `<path class="hook ${c}" d="M${h.x} ${h.y}v14a8 8 0 0 1-16 0v-3"/>`).join("") +
      "</svg>";
    float.style.transform = `translate(${tip.x - 13}px,${top - 24 + bob}px)`;
    float.hidden = !!hook;
    lower.classList.toggle("busy", done || state !== "rest");
    for (const f of fish) if (f !== caught) place(f, middle(f), f.y + Math.sin(f.x / 45) * size * 0.03);
  };
  const drop = () => {
    if (g.paused || !g.step || done || state !== "rest") return;
    state = "down";
    snd.unwind();
  };
  g.key = k => {
    if (k !== " " && k !== "ArrowDown" && k !== "Enter") return false;
    drop();
    return true;
  };
  const sink = dt => {
    if (state === "down") {
      const from = waiting() + deep;
      deep += dt * H * HOOK_SPEED.down;
      const to = waiting() + deep,
        near = size * TOUCH.y,
        [touched] = fish
          .filter(f => !f.away && Math.abs(middle(f) - tip.x) < size * TOUCH.x && to >= f.y - near && from <= f.y + near)
          .sort((a, b) => a.y - b.y);
      if (touched) {
        deep = touched.y - near - waiting();
        state = "up";
        touch(touched);
      } else if (to > H) state = "up";
    } else if (state === "up") {
      deep = Math.max(0, deep - dt * H * HOOK_SPEED.up);
      if (!deep) state = "rest";
    }
  };
  const swim = dt => {
    for (const f of [...fish]) {
      if (f === caught) continue;
      f.x += ((dt * loop) / FISH_TIME) * pace(g) * f.speed * (f.away ? DART : 1);
      if (f.x < loop) continue;
      f.x -= loop;
      if (!f.away) continue;
      f.e.remove();
      fish = fish.filter(x => x !== f);
    }
    if (caught) reel(dt);
    else sink(dt);
    if (g.step) draw();
  };
  // Lifts the fish out of the water, and swings it into the bucket.
  const reel = dt => {
    const f = caught,
      part = (from, to) => Math.max(0, Math.min(1, (f.t - from) / (to - from))),
      between = (a, b, k) => a + (b - a) * k,
      { offsetLeft, offsetTop, offsetWidth } = bucket,
      home = { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetWidth * 0.3 },
      grip = size * TOUCH.y; // from the hook to the middle of the fish
    f.t += dt;
    const up = part(0.05, 0.6),
      over = part(0.6, 1.05);
    let x = between(f.from.x, tip.x, part(0, 0.2)),
      y = between(f.from.y, tip.y + size * 0.5, up),
      scale = 1 - up * 0.25;
    if (over) {
      x = between(x, home.x, over);
      y = between(y, home.y, over) - Math.sin(over * Math.PI) * 30;
      scale = between(scale, 0.15, over);
    }
    hook = over ? { x: tip.x, y: waiting() } : { x: tip.x, y: y - grip * scale };
    place(f, x, y, scale);
    if (over < 1) return;
    f.e.remove();
    fish = fish.filter(o => o !== f);
    caught = hook = null;
    deep = 0;
    state = "rest";
    count.textContent = g.score;
    replay(bucket, "plop");
    snd.splash();
    g.layout();
  };
  function touch(f) {
    const { p } = f;
    const right = f.pair.word === p.word;
    f.e.append(mark(right));
    if (!right) {
      f.away = true;
      shake(f.e.firstChild);
      if (!miss(g, p)) g.after(800, () => done || muted || say());
      return;
    }
    done = true;
    caught = Object.assign(f, { t: 0, from: { x: middle(f), y: f.y } });
    f.e.classList.add("caught");
    hit(g, p);
    clue.replaceChildren(el("b", { lang: "ko" }, p.word));
    showClue(clue, p);
    fitClue(clue);
    sayAfter(g, p.word, true);
    replay(hero, "cheer");
    g.after(2300, g.nextWord);
  }
  run(g, p => {
    if (!school.parentNode) build();
    word = p.word;
    done = false;
    W = loop = caught = hook = null;
    deep = 0;
    state = "rest";
    clue.classList.remove("good");
    ask();
    const colours = shuffle([1, 2, 3, 4, 5, 6]);
    fish = pickPairs(g, p, 6).map((pair, i) => {
      const e = el("div", { class: "fish" }, gamePicture("fish-" + colours[i]), pic(pair));
      return { e, pair, p };
    });
    school.replaceChildren(...fish.map(f => f.e));
    g.layout();
    g.step = swim;
    if (!muted) g.after(400, () => done || say());
  });
}
