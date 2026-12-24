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
    done = el("button", { class: "btn main", onclick: () => !g.paused && finish(g) }, "I've learned them"),
    // Floats at the bottom while there are more words below, and scrolls on to them.
    more = el(
      "button",
      {
        class: "btn",
        onclick: () => g.stage.scrollBy({ top: g.stage.clientHeight * 0.7, behavior: "smooth" }),
      },
      "More words",
    ),
    hint = () => (more.hidden = grid.getBoundingClientRect().bottom < g.stage.getBoundingClientRect().bottom + 20);
  more.insertAdjacentHTML("beforeend", I.next);
  g.stage.className = "word-list";
  g.stage.replaceChildren(grid, el("div", { class: "more" }, more), done);
  g.stage.onscroll = hint;
  // The biggest cards that all fit at once. On small screens they stop shrinking, and the page scrolls instead.
  g.layout = () => {
    const gap = 12,
      n = words.length,
      W = g.stage.clientWidth - 28,
      H = g.stage.clientHeight - done.offsetHeight - 44; // the edges, the gaps around More words, and the button's shadow
    let size = 0,
      columns = 1,
      height = 0;
    for (let c = 1; c <= n; c++) {
      const rows = Math.ceil(n / c),
        s = Math.min((W + gap) / c - gap, ((H + gap) / rows - gap) / 1.3, 260);
      if (s > size) [size, columns] = [s, c];
    }
    if (size < 140) {
      columns = Math.max(2, Math.floor((W + gap) / (150 + gap)));
      size = Math.min(200, (W + gap) / columns - gap);
      // The bottom row is cut in half, so it's plain that there's more.
      const seen = g.stage.clientHeight - 8,
        whole = Math.max(1, Math.round(seen / (size * 1.3 + gap) - 0.5));
      height = Math.min(size * 1.5, (seen - whole * gap) / (whole + 0.5));
      // On a phone held sideways, that takes slightly smaller cards.
      if (height < size * 1.1) {
        size = height / 1.1;
        columns = Math.floor((W + gap) / (size + gap));
      }
    }
    grid.style.gridTemplateColumns = `repeat(${columns}, ${size}px)`;
    grid.style.gridAutoRows = (height || size * 1.3) + "px";
    grid.style.fontSize = Math.min(...words.map(p => textSize(p.word, size * 0.84, size * 0.24))) + "px";
    hint();
  };
  g.layout();
}
