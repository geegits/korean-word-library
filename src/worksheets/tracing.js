function traceSheet(title, rows, link) {
  return pagesOf(rows, 5).map(list => () => {
    const x = newPage(title, "", link);
    list.forEach((row, i) => {
      const { word } = row,
        top = 28 + i * 46.8,
        S = 32;
      x.pic(row, 14, top, S);
      x.put(word, 14 + S / 2, top + 39.5, 6, { align: "center", weight: 600, width: S + 4 });
      // Long phrases use smaller squares. Short ones are repeated, further apart than the words in a phrase.
      const { squares, length } = squaresOf(word),
        gap = /\s/.test(word) ? 1.5 : 0.5,
        room = 142,
        cell = Math.min(20.5, room / length),
        reps = Math.max(1, Math.floor((room / cell + gap + 1e-6) / (length + gap)));
      [0, 1].forEach(line => {
        const cy = top + line * (cell + 2.5);
        for (let n = 0; n < reps; n++)
          for (const { ch, at } of squares) {
            const cx = 54 + (n * (length + gap) + at) * cell;
            x.square(cx, cy, cell);
            if (!line) x.mid(ch, cx + cell / 2, cy + cell / 2, cell * 0.8, { color: "#c4c4c4" });
          }
      });
    });
    return x;
  });
}
