function matchSheet(title, rows) {
  // Each page is filled before the next one starts.
  return pagesOf(rows, 10).map(list => () => {
    const x = newPage(title, "Draw a line from each word to its picture."),
      h = Math.min(43, 256 / list.length),
      S = Math.min(30, h - 4);
    let pics,
      tries = 0;
    do pics = shuffle(list);
    while (pics.some((p, i) => p === list[i]) && tries++ < 50);
    const dot = (cx, cy) => {
      x.beginPath();
      x.arc(cx, cy, 1.3, 0, 7);
      x.fillStyle = "#222";
      x.fill();
    };
    list.forEach((r, i) => {
      const y = 34 + h * (i + 0.5);
      x.mid(r.word, 46, y, 11, { weight: 600, width: 62 });
      dot(83, y);
      dot(142, y);
      x.pic(pics[i], 150, y - S / 2, S);
    });
    return x;
  });
}
