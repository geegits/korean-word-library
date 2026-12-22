function cardSheet(title, rows) {
  return pagesOf(rows, 5).map(list => () => {
    const x = newPage("", "", false);
    list.forEach((r, i) => {
      const y = 12 + i * 54;
      x.box(15, y, 180, 54, "#999", 0.3, [2, 2]);
      x.line(105, y, 105, y + 54, "#ccc", 0.3, [1, 1.5]);
      x.pic(r, 38, y + 5, 44);
      x.mid(r.word, 150, y + 27, 20, { weight: 600, width: 78 });
    });
    x.put(
      "✂ Cut along the outer lines. Fold down the middle for flash cards, or cut down the middle for matching pairs.",
      105,
      289,
      3.4,
      { align: "center", color: "#777" },
    );
    return x;
  });
}
