const joined = w => w.replace(/\s/g, "");
const FILL = [
  ..."가나다라마바사아자차카타파하고노도로모보소오조초구누두루무부수우주기니디리미비시이지치게네데레세제개내대래매배새해여야요유여어거너더러머버서저",
];
function makeSearch(words) {
  const letters = words.map(w => [...joined(w)]),
    longest = Math.max(...letters.map(l => l.length)),
    count = letters.flat().length;
  let best = null;
  const fill = FILL.filter(ch => !words.some(w => joined(w) === ch));
  for (let size = Math.max(7, longest, Math.ceil(Math.sqrt(count * 2.2))); size <= 16; size++)
    for (let t = 0; t < 40; t++) {
      const grid = Array.from({ length: size }, () => Array(size).fill("")),
        spots = [];
      const ok = letters
        .map((l, i) => [l, i])
        .sort((a, b) => b[0].length - a[0].length)
        .every(([l, i]) => {
          for (let n = 0; n < 120; n++) {
            const down = Math.random() < 0.5 ? 1 : 0,
              r = (Math.random() * (size - (down ? l.length - 1 : 0))) | 0,
              c = (Math.random() * (size - (down ? 0 : l.length - 1))) | 0;
            if (
              l.every((ch, k) => {
                const q = grid[r + k * down][c + k * (1 - down)];
                return !q || q === ch;
              })
            ) {
              l.forEach((ch, k) => (grid[r + k * down][c + k * (1 - down)] = ch));
              spots[i] = { r, c, down, n: l.length };
              return true;
            }
          }
          return false;
        });
      if (!ok) continue;
      grid.forEach(row => row.forEach((ch, c) => (row[c] = ch || fill[(Math.random() * fill.length) | 0])));
      const lines = [...grid.map(r => r.join("")), ...grid.map((_, c) => grid.map(r => r[c]).join(""))].join("|");
      best = { grid, spots, size };
      // Each word should be there only once.
      if (words.every(w => w.length === 1 || lines.split(joined(w)).length === 2)) return best;
    }
  return best;
}
function searchSheet(title, rows) {
  const lists = chunks(
      rows.filter(r => [...joined(r.word)].length <= 16),
      10,
    ),
    puzzles = lists.map(l => makeSearch(l.map(r => r.word)));
  return lists.map((list, i) => () => {
    const { grid, size } = puzzles[i],
      x = newPage(title, "Find each word. Look across and down."),
      cell = Math.min(182 / size, 17),
      left = 105 - (cell * size) / 2,
      top = 34;
    grid.forEach((row, r) =>
      row.forEach((ch, c) => {
        x.box(left + c * cell, top + r * cell, cell, cell, "#bbb");
        x.mid(ch, left + (c + 0.5) * cell, top + (r + 0.5) * cell, cell * 0.6);
      }),
    );
    const y0 = top + size * cell + 7,
      h = Math.min(30, (285 - y0) / 2);
    list.forEach((r, k) => {
      const cx = 14 + (k % 5) * 36.4,
        cy = y0 + ((k / 5) | 0) * h;
      x.pic(r, cx + 18 - (h - 9) / 2, cy, h - 9);
      x.put(r.word, cx + 18, cy + h - 3, 5, { align: "center", weight: 600, width: 34 });
    });
    return x;
  });
}
