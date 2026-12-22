// Words cross where they share a syllable. The rest get a place of their own nearby.
function makeCross(words, W = 13, H = 12) {
  let best = null;
  for (let t = 0; t < 60; t++) {
    const grid = new Map(),
      spots = [],
      key = (r, c) => r * 100 + c;
    let crossings = 0,
      box = null;
    const order = shuffle(words.map((_, i) => i)).sort(
      (a, b) => [...joined(words[b])].length - [...joined(words[a])].length,
    );
    for (const i of order) {
      const l = [...joined(words[i])];
      let pick = null;
      for (const down of [0, 1])
        for (let r = 0; r <= H - (down ? l.length : 1); r++)
          for (let c = 0; c <= W - (down ? 1 : l.length); c++) {
            const dr = down,
              dc = 1 - down,
              has = (a, b) => grid.has(key(a, b));
            if ((r - dr >= 0 && c - dc >= 0 && has(r - dr, c - dc)) || has(r + dr * l.length, c + dc * l.length))
              continue;
            let cross = 0;
            const fits = l.every((ch, k) => {
              const a = r + dr * k,
                b = c + dc * k,
                q = grid.get(key(a, b));
              if (q) {
                cross++;
                return q.ch === ch && !q.dirs.includes(down);
              }
              return !((a - dc >= 0 && b - dr >= 0 && has(a - dc, b - dr)) || has(a + dc, b + dr));
            });
            if (!fits) continue;
            const e = [r, c, r + dr * (l.length - 1), c + dc * (l.length - 1)],
              nb = box
                ? [Math.min(box[0], e[0]), Math.min(box[1], e[1]), Math.max(box[2], e[2]), Math.max(box[3], e[3])]
                : e;
            const score =
              cross * 1000 -
              (nb[2] - nb[0] + 1) * (nb[3] - nb[1] + 1) -
              Math.abs(nb[2] - nb[0] - nb[3] + nb[1]) +
              Math.random();
            if (!pick || score > pick.score) pick = { r, c, down, l, i, score, cross, nb };
          }
      if (!pick) continue;
      pick.l.forEach((ch, k) => {
        const kk = key(pick.r + pick.down * k, pick.c + (1 - pick.down) * k),
          q = grid.get(kk);
        if (q) q.dirs.push(pick.down);
        else grid.set(kk, { ch, dirs: [pick.down] });
      });
      box = pick.nb;
      crossings += pick.cross;
      spots.push(pick);
    }
    const score =
      spots.length * 100 + crossings * 10 - (box ? ((box[2] - box[0] + 1) * (box[3] - box[1] + 1)) / 20 : 0);
    if (!best || score > best.score) best = { grid, spots, box, score };
  }
  const starts = [...new Set(best.spots.map(s => s.r * 100 + s.c))].sort((a, b) => a - b);
  best.spots.forEach(s => (s.no = starts.indexOf(s.r * 100 + s.c) + 1));
  best.spots.sort((a, b) => a.no - b.no || a.down - b.down);
  return best;
}
function crossSheet(title, rows) {
  const lists = chunks(
      rows.filter(r => [...joined(r.word)].length <= 12),
      10,
    ),
    puzzles = lists.map(l => makeCross(l.map(r => r.word)));
  return lists.map((list, i) => () => {
    const { grid, spots, box } = puzzles[i],
      cols = box[3] - box[1] + 1,
      lines = box[2] - box[0] + 1,
      x = newPage(title, "Write one syllable in each square. → across, ↓ down.");
    const cell = Math.min(182 / cols, 160 / lines, 20),
      left = 105 - (cell * cols) / 2,
      top = 35,
      at = (r, c) => [left + (c - box[1]) * cell, top + (r - box[0]) * cell];
    grid.forEach((_, k) => {
      const [a, b] = at((k / 100) | 0, k % 100);
      x.box(a, b, cell, cell, "#333", 0.4);
    });
    spots.forEach(s => {
      const [a, b] = at(s.r, s.c);
      x.put(String(s.no), a + 0.9, b + cell * 0.24, cell * 0.22, { weight: 700 });
    });
    const y0 = top + lines * cell + 9,
      h = Math.min(36, (285 - y0) / 2);
    spots.forEach((s, k) => {
      const cx = 14 + (k % 5) * 36.4,
        cy = y0 + ((k / 5) | 0) * h;
      x.put(`${s.no} ${s.down ? "↓" : "→"}`, cx, cy + 6, 5, { weight: 700 });
      x.pic(list[s.i], cx + 11, cy, Math.min(24, h - 4));
    });
    return x;
  });
}
