// Each picture has empty squares for its word, which is in the box at the top.
function writeSheet(title, rows, link) {
  return pagesOf(rows, 10).map(list => () => {
    const x = newPage(title, "Find each picture's word in the box. Then write it in the squares.", link);
    // Up to five words go on each line of the box, or fewer if they are long.
    x.font = `600 6.5px ${KR}`;
    const widest = Math.max(...list.map(r => x.measureText(r.word).width)),
      lines = Math.ceil(list.length / Math.min(5, Math.max(2, Math.floor(182 / (widest + 6))))),
      across = Math.ceil(list.length / lines),
      box = lines * 10 + 5;
    x.box(14, 33, 182, box);
    mixed(list).forEach((r, i) =>
      x.mid(r.word, 14 + (182 / across) * ((i % across) + 0.5), 35.5 + 10 * (((i / across) | 0) + 0.5), 6.5, {
        weight: 600,
        width: 182 / across - 4,
      }),
    );
    const top = 39 + box,
      words = list.map(r => squaresOf(r.word)),
      reaches = words.some(w => w.length > 5.5), // as far across as the QR code
      h = Math.min(31, ((reaches ? 262 : 280) - top) / list.length),
      S = h - 4,
      cell = Math.min(20, h - 6, 138 / Math.max(...words.map(w => w.length)));
    list.forEach((r, i) => {
      const y = top + i * h;
      x.pic(r, 18, y, S);
      for (const { at } of words[i].squares) x.square(58 + at * cell, y + (S - cell) / 2, cell);
    });
    return x;
  });
}
