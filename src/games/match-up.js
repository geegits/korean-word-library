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
  const cells = shuffle(pairs).map((p, i) => {
    const slot = el("div", { class: "slot" }),
      c = el("div", { class: "cell", tabIndex: 0, role: "group", "aria-label": `Picture ${i + 1}. Press Enter to put a word here.` }, slot, pic(p));
    return Object.assign(c, { spot: slot, pair: p });
  });
  const books = shuffle([...pairs, ...roundExtras(g)]).map((p, i) => {
    const b = el("button", { class: "book", lang: "ko" }, el("b", {}, p.word));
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
    // On a screen held upright, there are always two columns of pictures. On a phone they fit if the gaps are small.
    const two = tall && n > 4;
    g.stage.classList.toggle("two", two);
    let bh = bw / 2.5,
      rh = Math.min((H - tr * bh * 1.08) / br, bh * 1.9);
    if (two) {
      const gap = W < 600 ? 6 : 14,
        between = W < 600 ? 14 : 36,
        half = (W - 16 - between) / 2;
      bc = 2;
      br = Math.ceil(n / 2);
      bw = Math.min(half * 0.62, 300);
      tc = 3;
      tr = Math.ceil(books.length / 3);
      bh = Math.min(bw / 1.9, Math.max(bw / 2.6, H / (tr * 1.08 + br * 1.7)));
      // With a lot of words, everything is made smaller to fit.
      const most = (H - 12) / (tr * 1.08 + br * 1.06);
      if (bh > most) {
        bh = most;
        bw = Math.min(bw, bh * 2.6);
      }
      const pw = Math.min(half - bw - gap, 190);
      rh = Math.min((H - tr * bh * 1.08 - 12) / br, pw * 1.6);
      g.stage.style.setProperty("--pw", pw + "px");
      g.stage.style.setProperty("--gap", gap + "px");
      g.stage.style.setProperty("--between", between + "px");
    }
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
    books.forEach(b => {
      const label = b.firstChild,
        words = b.word.split(" ");
      let size = textSize(b.word, bw * 0.74, bh * 0.5),
        lines = [b.word];
      // A long phrase goes on two lines when that makes the writing bigger.
      if (two)
        for (let i = 1; i < words.length; i++) {
          const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")],
            s = Math.min(...pair.map(x => textSize(x, bw * 0.8, bh * 0.34)));
          if (s > size * 1.1) {
            size = s;
            lines = pair;
          }
        }
      label.replaceChildren(...lines.map(x => el("span", {}, x)));
      label.style.fontSize = size + "px";
    });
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
    let over = null;
    const lit = c => {
      if (c === over) return;
      over?.classList.remove("over");
      c?.classList.add("over");
      over = c;
    };
    followDrag(b, {
      free: () => !locked && !g.paused,
      tap: () => tap(b),
      lift: () => {
        select(null);
        b.classList.add("drag");
        speak(b.word);
      },
      move: (dx, dy, x, y) => {
        b.style.transform = `translate(${dx}px,${dy}px) scale(1.05)`;
        lit(cellAt(x, y));
      },
      end: at => {
        lit(null);
        // Someone else tapped Submit while this was held, so it goes back.
        if (locked) {
          b.style.transform = "";
          return b.classList.remove("drag");
        }
        moveTo(b, at && cellAt(...at));
      },
    });
    b.addEventListener("click", e => e.stopPropagation());
  });
  cells.forEach(c => {
    c.addEventListener("click", e => {
      if (sel && !locked && !e.target.closest(".book")) moveTo(sel, c);
    });
    c.addEventListener("keydown", e => {
      if (e.target !== c || !["Enter", " "].includes(e.key)) return;
      e.preventDefault();
      if (!sel || locked || g.paused) return;
      moveTo(sel, c);
      (tray.querySelector(".book") || g.submit).focus();
    });
  });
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
