function traceSheet(title, rows) {
  return pagesOf(rows, 5).map(list => () => {
    const x = newPage(title);
    list.forEach((row, i) => {
      const { word } = row,
        top = 29 + i * 51,
        S = 34;
      x.pic(row, 14, top, S);
      x.put(word, 14 + S / 2, top + 43, 6.5, { align: "center", weight: 600, width: S });
      // One square per syllable, with half a square between words. Long phrases use smaller squares.
      const units = [...word].map(ch => (/\s/.test(ch) ? 0.5 : 1)),
        len = units.reduce((a, b) => a + b, 0),
        room = 142,
        cell = Math.min(20.5, room / len);
      const reps = Math.max(1, Math.floor((room / cell + 0.5 + 1e-6) / (len + 0.5)));
      [0, 1].forEach(line => {
        let cx = 54;
        const cy = top + line * (cell + 2.5);
        for (let n = 0; n < reps; n++) {
          [...word].forEach((ch, j) => {
            if (units[j] === 1) {
              x.box(cx, cy, cell, cell);
              x.line(cx + cell / 2, cy, cx + cell / 2, cy + cell, "#cfcfcf", 0.2, [1, 1]);
              x.line(cx, cy + cell / 2, cx + cell, cy + cell / 2, "#cfcfcf", 0.2, [1, 1]);
              if (!line) x.mid(ch, cx + cell / 2, cy + cell / 2, cell * 0.8, { color: "#c4c4c4" });
            }
            cx += units[j] * cell;
          });
          cx += cell / 2;
        }
      });
    });
    return x;
  });
}
