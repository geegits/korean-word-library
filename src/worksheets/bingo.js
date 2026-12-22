function bingoSheet(title, rows) {
  const n = rows.length >= 8 ? 3 : 2,
    cards = [],
    seen = new Set();
  let tries = 0;
  while (cards.length < 24 && tries++ < 5000) {
    const c = shuffle(rows).slice(0, n === 3 ? 8 : 4),
      id = c.map(r => rows.indexOf(r)).join();
    if (seen.has(id) && tries < 4000) continue;
    seen.add(id);
    if (n === 3) c.splice(4, 0, null);
    cards.push(c);
  }
  const pages = pagesOf(cards, 4).map(list => () => {
    const x = newPage("", "", false),
      S = 84,
      cell = S / n;
    x.line(105, 6, 105, 291, "#bbb", 0.3, [2, 2]);
    x.line(6, 148.5, 204, 148.5, "#bbb", 0.3, [2, 2]);
    list.forEach((c, i) => {
      const left = 11 + (i % 2) * 104,
        top = 32 + ((i / 2) | 0) * 141;
      x.put("빙고 Bingo", left, top - 13, 8, { weight: 700 });
      x.put(title, left, top - 5, 4.5, { color: "#555", width: S });
      c.forEach((r, k) => {
        const a = left + (k % n) * cell,
          b = top + ((k / n) | 0) * cell;
        x.box(a, b, cell, cell, "#333", 0.5);
        if (!r) return x.mid("★", a + cell / 2, b + cell / 2, cell * 0.5, { color: "#e0ac4e" });
        const s = cell * 0.62;
        x.pic(r, a + (cell - s) / 2, b + cell * 0.05, s);
        x.put(r.word, a + cell / 2, b + cell * 0.9, cell * 0.17, { align: "center", weight: 600, width: cell * 0.9 });
      });
    });
    return x;
  });
  const callers = pagesOf(shuffle(rows), 36).map(list => () => {
    const x = newPage(title + " bingo: caller's list", "Read the words out in this order and tick them off.", false);
    list.forEach((r, i) => {
      const a = 14 + ((i / 18) | 0) * 93,
        b = 36 + (i % 18) * 14;
      x.box(a, b + 1, 6, 6, "#555");
      x.pic(r, a + 10, b - 1, 11);
      x.put(r.word, a + 25, b + 7, 6.5, { weight: 600, width: 64 });
    });
    return x;
  });
  return [...callers, ...pages];
}
