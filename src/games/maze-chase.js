/* ---------- Maze chase ---------- */
// Corridors run along every even row and every third column. Some are then walled off, never cutting a part of the maze off.
function makeMaze(C, R) {
  const open = Array.from({ length: R }, (_, r) => Array.from({ length: C }, (_, c) => r % 2 === 0 || c % 3 === 0));
  const room = (r, c) =>
    (r === 0 || r === R - 1) && (c < 3 ? 1 : c > C - 4 ? 2 : 0) && 1 + (r ? 2 : 0) + (c < 3 ? 0 : 1);
  const mid = [Math.floor(R / 4) * 2, Math.floor(C / 6) * 3];
  const whole = () => {
    const seen = new Set([mid + ""]),
      todo = [mid];
    let all = 0;
    while (todo.length) {
      const [r, c] = todo.pop();
      for (const [a, b] of DIRS) {
        const y = r + a,
          x = c + b,
          k = [y, x] + "";
        if (open[y]?.[x] && !room(y, x) && !seen.has(k)) {
          seen.add(k);
          todo.push([y, x]);
        }
      }
    }
    open.forEach((row, r) => row.forEach((o, c) => (all += o && !room(r, c))));
    return seen.size === all;
  };
  const walls = [];
  for (let r = 0; r < R; r += 2)
    for (let c = 0; c < C - 1; c += 3)
      if ((r && r < R - 1) || (c && c < C - 4))
        walls.push([
          [r, c + 1],
          [r, c + 2],
        ]);
  for (let r = 1; r < R; r += 2)
    for (let c = 0; c < C; c += 3) if (!((c === 0 || c === C - 1) && (r === 1 || r === R - 2))) walls.push([[r, c]]);
  let blocked = 0;
  for (const w of shuffle(walls)) {
    if (blocked >= 9) break;
    w.forEach(([r, c]) => (open[r][c] = false));
    if (whole()) blocked++;
    else w.forEach(([r, c]) => (open[r][c] = true));
  }
  return { open, room, mid };
}
const DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
];
function mazeGame(g) {
  g.lives = HEARTS;
  run(g, p => {
    const arena = arcade(g, p),
      tall = innerWidth < innerHeight,
      C = tall ? 10 : 13,
      R = tall ? 13 : 9,
      { open, room, mid } = makeMaze(C, R);
    let bg = `<rect width="${C}" height="${R}" rx=".3" fill="#1b1030" opacity=".93"/>`;
    open.forEach((row, r) =>
      row.forEach((o, c) => {
        if (!o)
          bg += `<rect x="${c + 0.06}" y="${r + 0.06}" width=".88" height=".88" rx=".2" style="fill:var(--accent,#6a4a9c)"/>`;
      }),
    );
    const box = el("div", { class: "maze" }, svgEl(`<svg viewBox="0 0 ${C} ${R}">${bg}</svg>`).firstChild),
      words = pickWords(g, p, 4);
    const rooms = shuffle([1, 2, 3, 4])
      .slice(0, words.length)
      .map((id, i) => {
        const e = el("div", { class: "room" }, el("b", {}, words[i]));
        box.append(e);
        return { id, word: words[i], e };
      });
    const walker = (picture, r, c) => {
      const e = el("div", { class: "who" }, picture);
      box.append(e);
      return { e, r, c, d: null, last: null, t: 0 };
    };
    const me = walker(artwork(friendPicture()), ...mid),
      spots = shuffle([
        [2, 3],
        [R - 3, 3],
        [2, C - 4],
        [R - 3, C - 4],
      ]);
    const ghosts = spots
      .slice(0, { slow: 1, medium: 2, fast: 3 }[g.set.speed] || 1)
      .map(s => Object.assign(walker(gamePicture("ghost"), ...s), { home: s }));
    let want = null,
      safe = 1.5,
      s = 40,
      stopped = false;
    arena.append(box);
    const can = (w, d, ghost) => d && open[w.r + d[0]]?.[w.c + d[1]] && !(ghost && room(w.r + d[0], w.c + d[1]));
    const place = w => {
      const y = w.r + (w.d ? w.d[0] * w.t : 0),
        x = w.c + (w.d ? w.d[1] * w.t : 0);
      w.x = x;
      w.y = y;
      w.e.style.transform = `translate(${x * s}px,${y * s}px)`;
    };
    const move = (w, dist, choose) => {
      if (!w.d) {
        w.t = 0;
        w.d = choose(w);
        if (!w.d) return;
      }
      w.last = w.d;
      w.t += dist;
      if (w.t >= 1) {
        w.r += w.d[0];
        w.c += w.d[1];
        w.t -= 1;
        w.d = choose(w);
        if (!w.d) w.t = 0;
        return true;
      }
    };
    const mine = w => (can(w, want) ? want : can(w, w.last) ? w.last : null);
    const theirs = w => {
      const ds = DIRS.filter(d => can(w, d, true)),
        on = ds.filter(d => !w.last || d[0] !== -w.last[0] || d[1] !== -w.last[1]),
        list = on.length ? on : ds;
      return Math.random() < 0.4
        ? list.sort(
            (a, b) =>
              Math.hypot(w.r + a[0] - me.r, w.c + a[1] - me.c) - Math.hypot(w.r + b[0] - me.r, w.c + b[1] - me.c),
          )[0]
        : shuffle(list)[0];
    };
    const back = () => {
      Object.assign(me, { r: mid[0], c: mid[1], d: null, last: null, t: 0 });
      want = null;
      safe = 1.5;
      ghosts.forEach(h => Object.assign(h, { r: h.home[0], c: h.home[1], d: null, last: null, t: 0 }));
    };
    g.layout = () => {
      s = Math.min((arena.clientWidth - 12) / C, arena.clientHeight / R);
      Object.assign(box.style, {
        width: C * s + "px",
        height: R * s + "px",
        left: (arena.clientWidth - C * s) / 2 + "px",
        top: (arena.clientHeight - R * s) / 2 + "px",
      });
      rooms.forEach(q => {
        Object.assign(q.e.style, {
          width: s * 2.9 + "px",
          height: s * 0.92 + "px",
          left: (q.id % 2 ? 0.05 : C - 2.95) * s + "px",
          top: (q.id < 3 ? 0.04 : R - 0.96) * s + "px",
        });
        q.e.firstChild.style.fontSize = textSize(q.word, s * 2.6, s * 0.66) + "px";
      });
      [me, ...ghosts].forEach(w => {
        w.e.style.width = w.e.style.height = s + "px";
        place(w);
      });
    };
    g.layout();
    const steer = d => {
      if (stopped) return;
      want = d;
      if (me.d && d[0] === -me.d[0] && d[1] === -me.d[1]) {
        me.r += me.d[0];
        me.c += me.d[1];
        me.d = d;
        me.t = 1 - me.t;
      } // turn straight back
    };
    const toward = (x, y) => steer(Math.abs(x) > Math.abs(y) ? [0, Math.sign(x)] : [Math.sign(y) || 1, 0]);
    let from = null,
      moved = false;
    arena.onpointerdown = e => {
      from = [e.clientX, e.clientY];
      moved = false;
      arena.setPointerCapture(e.pointerId);
    };
    arena.onpointermove = e => {
      if (!from) return;
      const x = e.clientX - from[0],
        y = e.clientY - from[1];
      if (Math.hypot(x, y) > 18) {
        toward(x, y);
        moved = true;
        from = [e.clientX, e.clientY];
      }
    };
    arena.onpointercancel = () => (from = null);
    arena.onpointerup = e => {
      if (from && !moved) {
        const b = box.getBoundingClientRect();
        toward(e.clientX - b.x - (me.x + 0.5) * s, e.clientY - b.y - (me.y + 0.5) * s);
      }
      from = null;
    };
    g.key = k => {
      const d = { ArrowUp: DIRS[0], ArrowDown: DIRS[1], ArrowLeft: DIRS[2], ArrowRight: DIRS[3] }[k];
      if (d) steer(d);
      return !!d;
    };
    g.step = dt => {
      const at = move(me, dt * 4.2, mine);
      place(me);
      safe = Math.max(0, safe - dt);
      me.e.style.opacity = safe ? 0.65 : 1;
      if (at) {
        const q = rooms.find(q => q.id === room(me.r, me.c) && !q.shut);
        if (q) {
          speak(q.word);
          if (q.word === p.word) {
            stopped = true;
            g.step = null;
            q.e.classList.add("ok");
            hit(g, p);
            g.after(1100, g.nextWord);
            return;
          }
          q.shut = true;
          q.e.classList.add("no");
          if (miss(g, p)) return;
          back();
        }
      }
      for (const h of ghosts) {
        if (safe < 1) move(h, dt * 2 * pace(g), theirs);
        place(h);
        // Being caught costs a heart, but it isn't a word to practise.
        if (!safe && Math.hypot(h.x - me.x, h.y - me.y) < 0.6) {
          shake(box);
          g.msg.textContent = "Caught! Try again.";
          if (loseHeart(g)) return;
          back();
          break;
        }
      }
    };
  });
}
addEventListener("keydown", e => {
  if (G && !G.paused && G.key?.(e.key)) e.preventDefault();
});
addEventListener("keyup", () => G?.keyUp?.());
