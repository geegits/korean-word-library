/* ---------- Tteok stacker ---------- */
// Each word is a row of rice cakes, one for each syllable. Finished rows make a tower, which sinks as it grows.
const CAKES = 5, // how many colours there are
  NEW = 350, // for this many milliseconds, a new rice cake ignores taps
  ROPES = 4, // how many rice cakes hang at once
  RIGHT = 2; // the most of them that this word still needs. The rest are wrong.
// How many of their three parts, such as ㅅ, ㅜ and ㅇ, two syllables share.
const alike = (a, b) => {
  const [x, y] = [a, b].map(s => s.charCodeAt(0) - 0xac00);
  return (((x / 588) | 0) === ((y / 588) | 0)) + (((x % 588) / 28 | 0) === ((y % 588) / 28 | 0)) + (x % 28 === y % 28);
};
const stackable = p => {
  const n = syllables(clean(p.word)).length;
  return ready(p) && n > 1 && n < 8;
};
function stackerGame(g) {
  g.lives = HEARTS;
  const rail = el("div", { class: "rail" }),
    hero = artwork(friendPicture(), "stack-friend"),
    plate = gamePicture("plate", "stack-plate"),
    tower = el("div", { class: "tower" }),
    scenery = el("div", { class: "table-top" }, gamePicture("table", "stack-table"), plate, tower);
  // A little space goes where the word has one, so that phrases read properly.
  const cellsOf = word =>
    chunksOf(word).flatMap((chunk, k) => syllables(chunk).map((s, i) => ({ s, gap: k > 0 && i === 0 })));
  const widest = Math.max(...g.all.map(p => cellsOf(p.word).reduce((n, c) => n + (c.gap ? 1.3 : 1), 0)));
  let W,
    H,
    base,
    cake,
    colour = 0,
    rows = [],
    hangs = [];
  const cakeOf = (s, c) => [gamePicture("cake-" + c), el("b", { lang: "ko" }, s)];
  g.layout = () => {
    const arena = tower.closest(".arena");
    if (!arena) return;
    W = arena.clientWidth;
    H = arena.clientHeight;
    const tall = Math.min(104, H * (H < 300 ? 0.23 : 0.16), W * 0.155, ((W * 0.92) / widest) * 0.715),
      ropes = Math.min(H * 0.1, 60),
      table = Math.min(W * 0.96, Math.max(560, (tall / 0.715) * widest * 1.3));
    cake = tall;
    base = H * (H < 300 ? 0.98 : 0.9);
    arena.style.setProperty("--cake", tall + "px");
    arena.style.setProperty("--ropes", ropes + "px");
    arena.style.setProperty("--table", table + "px");
    // The rows start in the middle of the table's top, which is drawn from slightly above.
    Object.assign(scenery.style, { top: base - table * 0.1 + "px" });
    const side = (W - table) / 2,
      h = Math.min(H * 0.42, side * 1.25);
    hero.hidden = h < 90;
    Object.assign(hero.style, { width: h * 0.9 + "px", height: h + "px", left: Math.max(8, side / 2 - h * 0.45) + "px" });
    sink();
  };
  // Keeps the row being made below the hanging rice cakes.
  const sink = () => {
    const room = base - 26 - parseFloat(getComputedStyle(scenery.parentNode).getPropertyValue("--ropes")) - cake * 1.45,
      fits = Math.max(1, Math.floor(room / cake));
    scenery.style.transform = `translateY(${Math.max(0, rows.length - fits) * cake}px)`;
  };
  const taught = [...new Set(sets.flatMap(s => s.pairs).flatMap(p => syllables(clean(p.word))))];
  // A syllable for an empty rope: one of the next that this word needs, or else a wrong one. shown: those on the other ropes.
  // One of the wrong ones looks like a syllable in this word. It comes from any set, so that it's always one worth reading.
  const syllableFor = (cells, at, shown) => {
    const word = cells.map(c => c.s),
      needed = word.slice(at, at + RIGHT).find(s => !shown.includes(s));
    if (needed) return needed;
    const free = list => shuffle([...new Set(list)].filter(s => !shown.includes(s) && !word.includes(s))),
      twin = s => word.some(w => alike(s, w) === 2),
      others = [...g.words, ...g.distractors.map(d => d.word)].flatMap(syllables);
    return [...(shown.some(s => !word.includes(s) && twin(s)) ? [] : free(taught.filter(twin))), ...free(others), ...free(taught)][0];
  };
  run(g, p => {
    if (tower.closest(".arena")) g.stage.firstChild.replaceWith(pic(p));
    else {
      const arena = arcade(g, p);
      arena.classList.add("open");
      arena.append(scenery, hero, rail);
    }
    const cells = cellsOf(p.word),
      slots = cells.map(c => el("div", { class: "cake empty" + (c.gap ? " gap" : "") })),
      row = el("div", { class: "cake-row" }, ...slots);
    let at = 0;
    rows.push(row);
    tower.prepend(row);
    g.layout();
    // Hangs a rice cake on a rope. It has a new colour, unless it's the same one coming back.
    const hang = (h, s, c = 1 + (colour++ % CAKES)) => {
      const b = el("button", { class: "cake", onclick: () => tap(h) }, ...cakeOf(s, c));
      Object.assign(h, { s, c, b });
      h.e.replaceChildren(b);
    };
    // This happens straight away, so the next one can be tapped while the last is still falling.
    // Only the rope that was used gets a new rice cake. The others stay where they are, so children can plan ahead.
    const offer = used => {
      slots[at].classList.add("now");
      for (const h of hangs) {
        if (h === used) {
          hang(h, syllableFor(cells, at, hangs.filter(x => x !== h).map(x => x.s)));
          h.b.classList.add("new");
          h.from = performance.now() + NEW; // so that tapping twice by accident doesn't choose the new one
        }
        else if (h.b.disabled) hang(h, h.s, h.c);
      }
    };
    const tap = h => {
      const { b, s, c } = h;
      if (g.paused || at === cells.length || !g.lives || b.disabled || performance.now() < h.from) return;
      if (s !== cells[at].s) {
        b.disabled = true;
        b.append(mark(false));
        b.classList.add("off");
        miss(g, p);
        return;
      }
      const slot = slots[at],
        from = b.getBoundingClientRect(),
        to = slot.getBoundingClientRect();
      slot.className = slot.className.replace("empty", "").replace("now", "");
      slot.replaceChildren(...cakeOf(s, c));
      slot.animate(
        [
          { transform: `translate(${from.left - to.left}px,${from.top - to.top}px)`, easing: "cubic-bezier(0.5,0,0.9,0.6)" },
          { transform: "none", offset: 0.75 },
          { transform: "scale(1.1,0.86)", offset: 0.87 },
          { transform: "none" },
        ],
        { duration: 460 },
      );
      g.after(340, () => snd.drop());
      if (++at < cells.length) return offer(h);
      rail.replaceChildren();
      g.after(460, () => {
        hit(g, p);
        row.classList.add("made");
        sayAfter(g, p.word, true, 250);
        replay(hero, "cheer");
        g.after(1700, g.nextWord);
      });
    };
    const first = [];
    for (let i = 0; i < ROPES; i++) first.push(syllableFor(cells, 0, first));
    hangs = shuffle(first).map((s, i) => {
      const h = { e: el("div", { class: "hang", style: `--at:${i};--late:${-i * 0.9}s` }) };
      hang(h, s);
      return h;
    });
    rail.replaceChildren(...hangs.map(h => h.e));
    slots[0].classList.add("now");
  });
}
