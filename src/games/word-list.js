/* ---------- Word list ---------- */
// Every word with its picture, in the set's own order, to look through and listen to before playing.
function wordList(g) {
  const words = unique(wordsIn(g.set, g.mode));
  g.timeEl.hidden = g.scoreEl.hidden = true;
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
      korean(p),
      meaning(p),
    );
    return card;
  });
  const grid = el("div", { class: "cards" }, ...cards),
    done = el("button", { class: "btn main", onclick: () => !g.paused && finish(g) }, "I've learned them"),
    // Floats at the bottom while there are more words below. It moves the first row that isn't all in view to the top.
    more = el(
      "button",
      {
        class: "btn",
        onclick: () => {
          const line = more.getBoundingClientRect().top,
            next = cards.find(c => c.getBoundingClientRect().bottom > line);
          next.scrollIntoView({ block: "start", behavior: "smooth" });
        },
      },
      "More words",
    ),
    // The space for the buttons along the bottom, which the end of the list stays above.
    below = () => parseFloat(getComputedStyle(done).marginBottom),
    hint = () => (more.hidden = grid.getBoundingClientRect().bottom < g.stage.clientHeight - below() + 28);
  more.insertAdjacentHTML("beforeend", I.next);
  g.stage.className = "word-list";
  // The label at the top goes in the list, so that it scrolls away instead of covering the cards.
  g.stage.replaceChildren(g.msg.parentElement, grid, el("div", { class: "more" }, more), done);
  g.stage.onscroll = hint;
  // The biggest cards that all fit at once. On small screens they stop shrinking, and scroll under the buttons instead.
  g.layout = () => {
    const gap = 12,
      n = words.length,
      W = g.stage.clientWidth - 28,
      seen = g.stage.clientHeight - parseFloat(getComputedStyle(g.stage).paddingTop),
      H = seen - below() - done.offsetHeight - 28; // the gaps around More words, and the button's shadow
    // With their sounds, the words need more space. A phrase goes on more lines, up to three, if it would be too small on fewer.
    // These are all in proportion to the width of a card.
    const spelt = showSounds ? cards.map(c => ({ b: $("b", c), ways: soundLines($("b", c).parts) })) : [],
      fits = way => Math.min(0.24, 0.88 / way.w),
      most = Math.min(...spelt.map(({ ways }) => fits(ways.find(way => fits(way) >= 0.17) || ways.reduce((a, b) => (fits(b) > fits(a) ? b : a))))),
      // Slightly smaller writing is better than another line.
      font = Math.min(most, ...spelt.map(({ ways }) => fits(ways.find(way => fits(way) >= most * 0.92)))),
      lines = Math.max(0, ...spelt.map(s => (s.way = s.ways.find(way => fits(way) >= font)).lines.length)),
      shape = showSounds ? Math.max(1.3, 0.6 + lines * font * SOUND_LINE + (showEnglish ? 0.15 : 0)) : 1.3;
    let size = 0,
      columns = 1,
      height = 0;
    for (let c = 1; c <= n; c++) {
      const rows = Math.ceil(n / c),
        s = Math.min((W + gap) / c - gap, ((H + gap) / rows - gap) / shape, 260);
      if (s > size) [size, columns] = [s, c];
    }
    const scrolls = size < 140;
    g.stage.classList.toggle("scrolls", scrolls);
    if (scrolls) {
      columns = Math.max(2, Math.floor((W + gap) / (150 + gap)));
      size = Math.min(200, (W + gap) / columns - gap);
      // More words goes in line with the other buttons if there's room, or just above them.
      more.hidden = false;
      const inLine = more.getBoundingClientRect().right + 12 < g.sound.parentElement.getBoundingClientRect().left;
      g.stage.classList.toggle("in-line", inLine);
      // The screen ends part of the way down a row, above its words, so it's plain that there's more. The whole rows end above
      // More words.
      const part = inLine ? 0.5 : 0.7,
        whole = Math.max(1, Math.round(seen / (size * shape + gap) - part)),
        clear = seen - more.offsetHeight - parseFloat(getComputedStyle(more.parentElement).bottom);
      height = Math.min(size * (shape + 0.2), (seen - whole * gap) / (whole + part), (clear + gap) / whole - gap);
      // On a phone held sideways, that takes slightly smaller cards.
      if (height < size * (showSounds ? shape - 0.1 : 1.1)) {
        size = height / (showSounds ? shape - 0.1 : 1.1);
        columns = Math.floor((W + gap) / (size + gap));
      }
    }
    grid.style.gridTemplateColumns = `repeat(${columns}, ${size}px)`;
    grid.style.gridAutoRows = (height || size * shape) + "px";
    grid.style.fontSize = (showSounds ? size * font : Math.min(...words.map(p => textSize(p.word, size * 0.84, size * 0.24)))) + "px";
    for (const c of cards) writeKorean($("b", c), spelt.find(s => s.b.parentElement === c)?.way);
    fitEnglish(g, size - 14, size * 0.114);
    hint();
  };
  g.layout();
}
