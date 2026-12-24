/* ---------- Word list ---------- */
// Every word with its picture, in the set's own order, to look through and listen to before playing.
function wordList(g) {
  const words = unique(wordsIn(g.set, g.mode));
  g.timeEl.style.visibility = "hidden";
  g.msg.textContent = "Tap a card to hear the word.";
  const cards = words.map(p => {
    const card = el(
      "button",
      {
        lang: "ko",
        onclick: () => {
          if (g.paused) return;
          cards.forEach(c => c.classList.toggle("heard", c === card));
          speak(p.word);
        },
      },
      pic(p),
      el("b", {}, p.word),
    );
    return card;
  });
  const grid = el("div", { class: "cards" }, ...cards),
    done = el("button", { class: "btn main", onclick: () => !g.paused && finish(g) }, "I've learned them");
  g.stage.className = "word-list";
  g.stage.replaceChildren(grid, done);
  // The biggest cards that all fit at once. On small screens they stop shrinking, and the page scrolls instead.
  g.layout = () => {
    const gap = 12,
      n = words.length,
      W = g.stage.clientWidth - 28,
      H = g.stage.clientHeight - done.offsetHeight - 28;
    let size = 0,
      columns = 1;
    for (let c = 1; c <= n; c++) {
      const rows = Math.ceil(n / c),
        s = Math.min((W + gap) / c - gap, ((H + gap) / rows - gap) / 1.3, 260);
      if (s > size) [size, columns] = [s, c];
    }
    if (size < 140) {
      columns = Math.max(2, Math.floor((W + gap) / (150 + gap)));
      size = Math.min(200, (W + gap) / columns - gap);
    }
    grid.style.gridTemplateColumns = `repeat(${columns}, ${size}px)`;
    grid.style.gridAutoRows = size * 1.3 + "px";
    grid.style.fontSize = Math.min(...words.map(p => textSize(p.word, size * 0.84, size * 0.24))) + "px";
  };
  g.layout();
}
