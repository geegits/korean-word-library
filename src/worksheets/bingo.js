// Each card has six of the pictures, or four if there are few words, and wins when they are all covered. Every choice
// of pictures is used once before any is used again, so that few cards win together.
function bingoCards(rows) {
  const size = rows.length < 8 ? 4 : 6,
    cards = [];
  let choices = 1,
    used = new Set();
  for (let i = 0; i < size; i++) choices = (choices * (rows.length - i)) / (i + 1);
  while (cards.length < 24) {
    const card = shuffle(rows).slice(0, size),
      id = card
        .map(r => rows.indexOf(r))
        .sort()
        .join();
    if (used.has(id)) continue;
    used.add(id);
    cards.push(card);
    if (used.size >= choices) used = new Set();
  }
  return cards;
}
function bingoSheet(title, rows) {
  const cards = bingoCards(rows),
    size = cards[0].length;
  const pages = pagesOf(cards, 4).map(list => () => {
    const x = newPage("", "", null, false, false),
      S = 84,
      w = S / 2,
      h = Math.min(50, 207 / size);
    x.line(105, 6, 105, 291, "#bbb", 0.3, [2, 2]);
    x.line(6, 148.5, 204, 148.5, "#bbb", 0.3, [2, 2]);
    list.forEach((card, i) => {
      const left = 11 + (i % 2) * 104,
        top = 28 + ((i / 2) | 0) * 143;
      x.put("빙고 Bingo", left, top - 11, 8, { weight: 700 });
      x.put(title, left, top - 4, 4.5, { color: "#555", width: S });
      card.forEach((r, k) => {
        const a = left + (k % 2) * w,
          b = top + ((k / 2) | 0) * h,
          s = h - 11;
        x.box(a, b, w, h, "#333", 0.5);
        x.pic(r, a + (w - s) / 2, b + 2, s);
        x.put(r.word, a + w / 2, b + h - 3, 5.5, { align: "center", weight: 600, width: w - 4 });
      });
      x.put(`Cover all ${size} pictures to win!`, left + w, top + (h * size) / 2 + 5.5, 4, {
        align: "center",
        color: "#555",
      });
      x.credit("www.missleesgames.com", left + w, top + (h * size) / 2 + 7.5, 6.4, 3.2);
    });
    return x;
  });
  const callers = pagesOf(shuffle(rows), 36).map(list => () => {
    const x = newPage(
      title + " bingo: caller's list",
      `Read the words out in this order and tick them off. The first to cover all ${size} pictures wins.`,
      null,
      false,
    );
    list.forEach((r, i) => {
      const a = 14 + ((i / 18) | 0) * 93,
        b = 36 + (i % 18) * 13.5;
      x.box(a, b + 1, 6, 6, "#555");
      x.pic(r, a + 10, b - 1, 11);
      x.put(r.word, a + 25, b + 7, 6.5, { weight: 600, width: 64 });
    });
    return x;
  });
  return [...callers, ...pages];
}
