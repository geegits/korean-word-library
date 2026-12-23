/* ---------- Match up ---------- */
function matchRound(g) {
  const pairs = g.rounds[g.round],
    n = pairs.length;
  let sel = null,
    locked = false;
  const tray = el("div", { class: "tray" }),
    board = el("div", { class: "board" });
  roundText(g);
  g.submit.hidden = false;
  g.submit.disabled = true;
  g.clock = true;
  setScore(g);
  const cells = shuffle(pairs).map(p => {
    const slot = el("div", { class: "slot" }),
      c = el("div", { class: "cell" }, slot, pic(p));
    return Object.assign(c, { spot: slot, pair: p });
  });
  const books = shuffle([...pairs, ...roundExtras(g)]).map((p, i) => {
    const b = el("button", { class: "book" }, el("b", {}, p.word));
    b.style.backgroundImage = bookBg(COLORS[i % 8]);
    b.word = p.word;
    return b;
  });
  board.append(...cells);
  tray.append(...books);
  g.stage.className = "match zoom";
  g.stage.replaceChildren(tray, board);
  g.layout = () => {
    const W = innerWidth,
      H = g.stage.clientHeight - 16,
      tall = W < H;
    // Try each arrangement of word and picture columns, and keep the one with the biggest words.
    let bw = 0,
      tc,
      bc,
      tr,
      br;
    for (const [t, c] of tall
      ? [
          [2, 1],
          [4, 2],
          [2, 2],
        ]
      : [
          [4, 2],
          [2, 2],
          [2, 1],
        ]) {
      const a = Math.ceil(books.length / Math.min(books.length, t)),
        b = Math.ceil(n / c),
        w = Math.min((H / (a * 1.08 + b * 1.12)) * 2.6, (W - 24) / (c === 1 ? 2.1 : 4.3), 300);
      if (w > bw + 2) {
        bw = w;
        tc = Math.min(books.length, t);
        bc = c;
        tr = a;
        br = b;
      }
    }
    const bh = bw / 2.5;
    const rh = Math.min((H - tr * bh * 1.08) / br, bh * 1.9);
    for (const [k, v] of Object.entries({
      "--tc": tc,
      "--bc": bc,
      "--bw": bw + "px",
      "--bh": bh + "px",
      "--rh": rh + "px",
    }))
      g.stage.style.setProperty(k, v);
    tray.style.minHeight = tr * bh * 1.08 + "px";
    tray.style.minWidth = tc * bw * 1.06 + "px";
    books.forEach(b => (b.firstChild.style.fontSize = textSize(b.word, bw * 0.74, bh * 0.5) + "px"));
  };
  g.layout();
  const select = b => {
    sel?.classList.remove("sel");
    sel = b;
    b?.classList.add("sel");
  };
  function moveTo(book, cell) {
    const before = books.map(b => b.getBoundingClientRect()),
      from = book.parentNode;
    book.style.transform = "";
    book.classList.remove("drag");
    if (cell) {
      const old = cell.spot.firstChild;
      if (old && old !== book) from.append(old);
      cell.spot.append(book);
    } else if (from !== tray) tray.append(book);
    books.forEach((b, i) => {
      const r = b.getBoundingClientRect(),
        x = before[i].x - r.x,
        y = before[i].y - r.y;
      if (x || y)
        b.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: "none" }], {
          duration: 180,
          easing: "ease-out",
        });
    });
    select(null);
    snd.drop();
    g.submit.disabled = cells.some(c => !c.spot.firstChild);
  }
  const cellAt = (x, y) =>
    document
      .elementsFromPoint(x, y)
      .map(e => e.closest(".cell"))
      .find(Boolean);
  function tap(b) {
    if (locked || g.paused) return;
    if (sel && sel !== b && b.parentNode !== tray) return moveTo(sel, b.closest(".cell"));
    if (sel === b) return select(null);
    select(b);
    speak(b.word);
  }
  books.forEach(b => {
    let s = null,
      over = null;
    b.addEventListener("pointerdown", e => {
      if (locked || g.paused || e.button || s) return;
      s = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
      b.setPointerCapture(e.pointerId);
    });
    b.addEventListener("pointermove", e => {
      if (!s || e.pointerId !== s.id) return;
      const dx = e.clientX - s.x,
        dy = e.clientY - s.y;
      if (!s.moved && Math.hypot(dx, dy) > 7) {
        s.moved = true;
        select(null);
        b.classList.add("drag");
        speak(b.word);
      }
      if (s.moved) {
        b.style.transform = `translate(${dx}px,${dy}px) scale(1.05)`;
        const c = cellAt(e.clientX, e.clientY);
        if (c !== over) {
          over?.classList.remove("over");
          c?.classList.add("over");
          over = c;
        }
      }
    });
    const end = e => {
      if (!s || e.pointerId !== s.id) return;
      const m = s.moved;
      s = null;
      over?.classList.remove("over");
      over = null;
      if (m) moveTo(b, e.type === "pointerup" ? cellAt(e.clientX, e.clientY) : null);
      else if (e.type === "pointerup") tap(b);
    };
    b.addEventListener("pointerup", end);
    b.addEventListener("pointercancel", end);
    b.addEventListener("click", e => {
      e.stopPropagation();
      if (e.detail === 0) tap(b);
    });
  });
  cells.forEach(c =>
    c.addEventListener("click", e => {
      if (sel && !locked && !e.target.closest(".book")) moveTo(sel, c);
    }),
  );
  g.submit.onclick = () => {
    if (locked || g.paused) return;
    locked = true;
    select(null);
    g.submit.hidden = true;
    g.clock = false;
    cells.forEach((c, i) =>
      g.after(250 + i * 380, () => {
        const b = c.spot.firstChild,
          ok = b.word === c.pair.word;
        if (ok) {
          g.score++;
          snd.ok();
        } else {
          g.missed.add(c.pair.id);
          snd.no();
        }
        b.append(mark(ok));
        setScore(g);
      }),
    );
    const done = 250 + n * 380 + 900;
    g.after(done, () =>
      books.forEach((b, i) =>
        b.animate(
          [
            { transform: "none" },
            { transform: `translate(${i % 2 ? 60 : -60}px,${innerHeight}px) rotate(${i % 2 ? 25 : -25}deg)` },
          ],
          { duration: 700, delay: i * 50, easing: "ease-in", fill: "forwards" },
        ),
      ),
    );
    g.after(done + 1200, () => nextRound(g, matchRound));
  };
}
