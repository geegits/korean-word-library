/* ---------- Fishing pond ---------- */
// The student hears a word, and catches the fish with its picture. The word isn't shown until the fish is caught.
// Holding anywhere on the screen drops the hook, and letting go brings it back up. It takes the first fish it touches, on the way
// down, waiting at the bottom or on the way up, and only one each time. A drop that touches none costs nothing.
// The same fish swim on from word to word, and only the caught one is replaced. Each keeps its place in its row even while
// it's out of sight, so that fish never swim on top of each other.
const FISH_TIME = 9, // seconds a fish takes to swim across
  SET_OFF = 0.6, // seconds they take to reach full speed at the start
  HOOK_SPEED = { down: 0.6, up: 1.6 }, // in arena heights a second
  // How near the middle of a fish the hook must be, as a part of its size.
  TOUCH = { x: 0.42, y: 0.3 },
  FEW = 4, // how many fish there are on an upright phone, so that they're big, with gaps to drop the hook through
  FISH_SPEEDS = [1, 0.88], // of each row
  HOOK = { w: 32, h: 36, x: 24, y: 6 }, // the size of its drawing, and where the line joins it
  STRING = 100, // how long the line is before it's stretched
  DART = 7; // how much faster a fish leaves after a wrong answer. It comes back when its place next comes round
function fishingGame(g) {
  g.lives = 3;
  const clue = el("button", { class: "clue-word hear", onclick: () => !g.paused && !caught && say() }),
    water = el("div", { class: "water" }),
    dock = el("div", { class: "dock" }),
    hero = artwork(friendPicture(), "angler"),
    count = el("b", {}, "0"),
    bucket = el("div", { class: "bucket-of-fish" }, gamePicture("bucket"), count),
    // The rod is only drawn again when the screen changes size. The line and hook are pieces of their own, which are moved.
    // Drawing them all again for every frame made the fish jerky on iPhones and iPads.
    rodArt = el("div", { class: "fishing-line" }),
    aim = el("div", { class: "fishing-line" }), // shows where the hook will go
    string = el("div", { class: "fishing-string" }),
    hookArt = el("div", { class: "fishing-line hook" }),
    float = gamePicture("float", "float"),
    school = el("div", { class: "school" });
  hookArt.innerHTML = `<svg width="${HOOK.w}" height="${HOOK.h}">${["", "in"].map(c => `<path class="${c}" d="M${HOOK.x} ${HOOK.y}v14a8 8 0 0 1-16 0v-3"/>`).join("")}</svg>`;
  let W, H, top, size, loop, tip, rod;
  let floor = 0; // how far down the hook can go
  let word = "",
    fish = [],
    going = 0, // how much of their full speed the fish have reached
    caught = null, // the fish on the hook
    done = false, // whether this word's fish has been caught
    state = "rest", // what the hook is doing: "rest", "down" or "up"
    deep = 0, // how far down it is
    spent = false, // whether it has touched a fish on this drop, as it only takes one
    held = false, // whether a finger, the mouse or a key is still down
    finger = null, // which finger that is
    hook = null; // how far down the screen it is while it's lifting a fish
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
    arena.append(water, dock, bucket, hero, school, rodArt, aim, string, hookArt, float);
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
  // This word and the next one, which are both kept in the pond.
  const soon = () => g.left.slice(0, 2).map(p => p.word);
  g.layout = () => {
    const arena = school.parentNode;
    if (caught || (W === arena.clientWidth && H === arena.clientHeight)) return;
    const before = loop;
    W = arena.clientWidth;
    H = arena.clientHeight;
    const wide = W > H;
    if (!wide && W < 520 && fish.length > FEW) {
      const extra = fish.filter(f => !soon().includes(f.pair.word)).slice(FEW - fish.length);
      extra.forEach(f => f.e.remove());
      fish = fish.filter(f => !extra.includes(f));
    }
    top = H * (wide ? 0.33 : 0.27);
    const surface = top + Math.min(40, H * 0.06); // the fish swim below the waiting hook
    // As many rows as makes the fish biggest, or one more if they hardly shrink, as that shows more of them at once.
    // There are never more than two, and gaps in them to drop the hook through, or the lower fish would be too hard to reach.
    size = 0;
    let n = 1;
    for (const some of [1, 2]) {
      const each = Math.ceil(fish.length / some),
        s = Math.min((H - surface) / some / 1.02, W / ((some > 1 ? 1.9 : 1.15) * each - 1), W * 0.42, 185);
      if (s >= size * 0.84) [size, n] = [s, some];
    }
    loop = W + size;
    const gap = (H - surface) / n;
    floor = surface + gap * (n - 0.5);
    // A hook that's on its way down starts again, as the rows have moved.
    if (state === "down") state = "rest";
    if (state === "rest") deep = 0;
    // Fish that change rows, as when a phone is turned, are spread out again. Otherwise some would be on top of others.
    const same = before && fish.every((f, i) => f.of === n && f.row === i % n);
    fish.forEach((f, i) => {
      const r = i % n,
        inRow = Math.ceil((fish.length - r) / n);
      Object.assign(f, { row: r, of: n, y: surface + gap * (r + 0.5), way: r % 2 ? -1 : 1, speed: FISH_SPEEDS[r] });
      f.x = same ? (f.x / before) * loop : (((i / n) | 0) + 0.45 + r * 0.2) * (loop / inRow);
      f.x %= loop;
      if (f.away) f.ahead = loop; // out of sight at the new size too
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
    const stick = `M${rod.x} ${rod.y}Q${(rod.x + tip.x) / 2} ${tip.y} ${tip.x} ${tip.y}`,
      from = waiting() + 34;
    rodArt.innerHTML = `<svg width="${tip.x + 10}" height="${top}"><path class="rod" d="${stick}"/><path class="rod in" d="${stick}"/></svg>`;
    aim.innerHTML = `<svg width="10" height="${H - from}"><path class="aim-line" d="M5 0V${H - from}"/></svg>`;
    aim.style.transform = `translate(${tip.x - 5}px,${from}px)`;
    draw();
  };
  const place = (f, x, y, scale = 1) =>
    (f.e.style.transform = `translate(${x - size / 2}px,${y - size / 2}px) scale(${scale})`);
  const middle = f => {
    const x = f.x + f.ahead;
    return f.way > 0 ? x - size / 2 : W + size / 2 - x;
  };
  const waiting = () => top + Math.min(30, H * 0.05);
  const draw = () => {
    const bob = Math.sin(performance.now() / 500) * 2,
      y = hook ?? waiting() + deep;
    hookArt.style.transform = `translate(${tip.x - HOOK.x}px,${y - HOOK.y}px)`;
    string.style.transform = `translate(${tip.x - 1.25}px,${tip.y}px) scaleY(${(y - tip.y) / STRING})`;
    aim.hidden = state !== "rest" || hook !== null;
    float.style.transform = `translate(${tip.x - 13}px,${top - 24 + bob}px)`;
    float.hidden = hook !== null;
    for (const f of fish) if (f !== caught) place(f, middle(f), f.y + Math.sin(f.x / 45) * size * 0.03);
  };
  const drop = () => {
    if (g.paused || !g.step || done || state !== "rest") return false;
    state = "down";
    spent = false;
    held = true;
    finger = null;
    snd.unwind();
    return true;
  };
  // Anywhere on the screen but the buttons. It starts as soon as it's pressed, because the fish keep moving.
  game.onpointerdown = e => {
    if (G !== g || e.button || e.target.closest("button, .veil") || !drop()) return;
    finger = e.pointerId;
    try {
      game.setPointerCapture(finger); // so that letting go outside the window counts
    } catch {} // it has let go already
  };
  game.onpointerup = game.onpointercancel = game.onlostpointercapture = e => {
    if (e.pointerId === finger) held = false;
  };
  g.key = k => {
    if (k !== " " && k !== "ArrowDown" && k !== "Enter") return false;
    drop();
    return true;
  };
  g.keyUp = () => {
    if (finger === null) held = false;
  };
  const sink = dt => {
    if (state === "rest") return;
    const from = deep;
    if (state === "down") deep = Math.min(floor - waiting(), deep + dt * H * HOOK_SPEED.down);
    else deep = Math.max(0, deep - dt * H * HOOK_SPEED.up);
    // Everywhere it has been since the last frame counts, so it can't skip a fish.
    const high = waiting() + Math.min(from, deep) - size * TOUCH.y,
      low = waiting() + Math.max(from, deep) + size * TOUCH.y,
      [touched] = fish
        .filter(f => !spent && !f.away && Math.abs(middle(f) - tip.x) < size * TOUCH.x && f.y >= high && f.y <= low)
        .sort((a, b) => (state === "down" ? a.y - b.y : b.y - a.y));
    if (touched) {
      spent = true;
      state = "up";
      touch(touched);
    } else if (state === "down" && !held) state = "up";
    else if (state === "up" && !deep) state = "rest";
  };
  const swim = dt => {
    going = Math.min(1, going + dt / SET_OFF);
    for (const f of fish) {
      const step = ((dt * loop) / FISH_TIME) * pace(g) * f.speed * going;
      f.x += step;
      if (f.away && f.ahead < loop) f.ahead += step * (DART - 1);
      if (f.x < loop) continue;
      f.x -= loop;
      if (!f.away) continue;
      f.away = false;
      f.ahead = 0;
      $(".mark", f.e)?.remove();
    }
    if (caught) reel(dt);
    else sink(dt);
    if (g.step) draw();
  };
  // Waits until the screen has kept up for a few frames in a row.
  const steady = () =>
    new Promise(done => {
      let last = performance.now(),
        good = 0;
      const look = () => {
        const now = performance.now();
        good = now - last < 40 ? good + 1 : 0;
        last = now;
        if (good < 6) requestAnimationFrame(look);
        else done();
      };
      requestAnimationFrame(look);
    });
  const pictureReady = e => Promise.allSettled([...e.querySelectorAll("img")].map(im => im.decode()));
  // Puts a new fish in the caught one's place. It swims in from the side when that place next comes round.
  // It's usually the word after next, so that a new fish isn't a clue to the answer.
  const replace = f => {
    const inPond = fish.filter(o => o !== f).map(o => o.pair.word),
      fresh = q => !inPond.includes(q.word),
      others = shuffle([...unique(g.all), ...g.distractors.filter(ready)]).filter(q => fresh(q) && q.word !== word);
    f.pair = g.left.slice(1, 3).find(fresh) || others[0] || f.pair;
    f.away = true;
    f.ahead = loop;
    f.e.classList.remove("caught");
    // Its picture is made ready first, so that it doesn't hold up the other fish.
    const picture = pic(f.pair),
      swap = () => f.e.replaceChildren(f.e.firstChild, picture);
    pictureReady(picture).then(swap);
  };
  // Lifts the fish out of the water, and swings it into the bucket.
  const reel = dt => {
    const f = caught,
      part = (from, to) => Math.max(0, Math.min(1, (f.t - from) / (to - from))),
      between = (a, b, k) => a + (b - a) * k,
      { offsetLeft, offsetTop, offsetWidth } = bucket,
      home = { x: offsetLeft + offsetWidth / 2, y: offsetTop + offsetWidth * 0.3 },
      grip = between(f.from.grip, size * TOUCH.y, part(0, 0.2)); // from the hook to the middle of the fish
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
    hook = over ? waiting() : y - grip * scale;
    place(f, x, y, scale);
    if (over < 1) return;
    replace(f);
    caught = hook = null;
    deep = 0;
    state = "rest";
    count.textContent = g.score;
    replay(bucket, "plop");
    snd.splash();
    g.layout();
  };
  function touch(f) {
    const [p] = g.left,
      right = f.pair.word === p.word;
    f.e.append(mark(right));
    if (!right) {
      f.away = true;
      shake(f.e.firstChild);
      if (!miss(g, p)) g.after(800, () => done || muted || say());
      return;
    }
    done = true;
    caught = Object.assign(f, { t: 0, from: { x: middle(f), y: f.y, grip: f.y - waiting() - deep } });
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
    word = p.word;
    done = false;
    clue.classList.remove("good");
    ask();
    const first = !school.parentNode;
    if (first) {
      build();
      const colours = shuffle([1, 2, 3, 4, 5, 6]),
        pairs = pickPairs(g, p, 6),
        next = g.left[1];
      if (next && !pairs.some(q => q.word === next.word)) pairs[pairs.findIndex(q => q !== p)] = next;
      fish = pairs.map((pair, i) => ({
        e: el("div", { class: "fish" }, gamePicture("fish-" + colours[i]), pic(pair)),
        pair,
        away: false, // whether it's leaving, or out of sight
        ahead: 0, // how far it has darted ahead of its place
      }));
      school.append(...fish.map(f => f.e));
      g.layout();
    }
    const begin = () => {
      g.step = swim;
      if (!muted) g.after(400, () => done || say());
    };
    // The fish wait until every picture is ready and the sound has woken up, or they would jerk as they set off.
    if (first) Promise.race([pictureReady(school.parentNode).then(steady), new Promise(r => setTimeout(r, 1000))]).then(begin);
    else begin();
  });
}
