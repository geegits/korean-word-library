function cardSheet(title, rows, link) {
  return pagesOf(rows, 5).map(list => () => {
    const x = newPage("", "", null, false);
    list.forEach((r, i) => {
      const y = 8 + i * 50;
      x.box(15, y, 180, 50, "#999", 0.3, [2, 2]);
      x.line(105, y, 105, y + 50, "#ccc", 0.3, [1, 1.5]);
      x.pic(r, 38, y + 3, 44);
      x.mid(r.word, 150, y + 25, 20, { weight: 600, width: 78 });
    });
    x.put(title, 15, 264.5, 5, { weight: 700, width: 155 });
    x.put("✂ Cut along the outer lines. Fold down the middle for flash cards,", 15, 271, 4.6, { color: "#333", width: 158 });
    x.put("or cut down the middle for matching pairs.", 15, 277, 4.6, { color: "#333" });
    x.qr(link, 197, 261);
    return x;
  });
}
