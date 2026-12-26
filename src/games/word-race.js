/* ---------- Word race ---------- */
const CAR =
  '<svg viewBox="0 0 60 116"><g class="flame"><path d="M12 98l6 34 7-14 5 28 5-28 7 14 6-34z" fill="#ff7a1c"/><path d="M20 98l5 20 5-8 5 8 5-20z" fill="#ffe14a"/></g><g fill="#1c1c22"><rect x="2" y="16" width="12" height="24" rx="4"/><rect x="46" y="16" width="12" height="24" rx="4"/><rect x="0" y="68" width="15" height="28" rx="5"/><rect x="45" y="68" width="15" height="28" rx="5"/></g><path d="M8 8h44v9H8z" fill="#fff"/><path d="M25 2h10l5 32 7 16v34l-5 14H18l-5-14V50l7-16z" style="fill:var(--accent)"/><path d="M27 4h6v92h-6z" fill="#fff" opacity=".85"/><ellipse cx="30" cy="58" rx="10" ry="14" fill="#1c1c22"/><circle cx="30" cy="60" r="7.5" fill="#ffd84a"/><path d="M8 92h44v10H8z" fill="#fff"/></svg>';
// Speeds are in road lengths a second. A boost or a slow-down multiplies the usual speed for a few seconds.
const CRUISE = 0.17,
  BOOST = { speed: 2.8, time: 1.3 },
  SLOW = { speed: 0.4, time: 1.8 };
function raceGame(g) {
  const lanes = Math.min(3, g.words.length + g.distractors.length),
    track = el("div", { class: "track" }),
    road = el("div", { class: "road" }, track),
    car = svgEl(CAR, "car"),
    note = el("div", { class: "note", role: "status" });
  for (let i = 1; i < lanes; i++) track.append(el("i", { style: `left:${(i / lanes) * 100}%` }));
  road.append(car, note);
  let lane = (lanes - 1) >> 1,
    x = lane,
    speed = 1,
    effect = null,
    left = 0,
    travelled = 0,
    rows = [], // rows of words, and the finish line, coming down the road
    H,
    lw,
    cw, // how wide the car is
    carTop,
    sign;
  const size = () => {
    const arena = road.parentNode;
    H = arena.clientHeight;
    const width = Math.min(arena.clientWidth, Math.max(H * 1.15, 480));
    cw = Math.min(width / lanes / 2, H * 0.17);
    lw = width / lanes;
    sign = Math.min(H * 0.17, 68);
    carTop = H * 0.94 - cw * 1.93;
    road.style.width = width + "px";
    car.style.width = cw + "px";
    rows.forEach(fit);
  };
  const fit = row =>
    row.signs.forEach((s, i) => {
      Object.assign(s.style, { width: lw - 10 + "px", height: sign + "px", left: i * lw + 5 + "px" });
      s.firstChild.style.fontSize = textSize(s.textContent, lw * 0.8, sign * 0.6) + "px";
    });
  const addRow = p => {
    const signs = shuffle(pickWords(g, p, lanes)).map(w => el("div", { class: "sign" }, el("b", {}, w)));
    const row = { e: el("div", { class: "signs" }, ...signs), signs, p, y: -0.2 };
    road.insertBefore(row.e, car);
    rows.push(row);
    fit(row);
  };
  const change = (to, text) => {
    effect = to;
    left = to.time;
    note.textContent = text;
    note.className = "note show";
    car.className = "car " + (to === BOOST ? "boost" : "slow");
  };
  const reach = row => {
    row.done = true;
    if (row.finish) return g.nextWord();
    const s = row.signs[Math.round(x)],
      { p } = row;
    speak(s.textContent);
    if (s.textContent === p.word) {
      s.classList.add("ok");
      hit(g, p);
      change(BOOST, "⚡ Speed boost!");
      if (g.left.length > 1) return g.after(900, g.nextWord);
      const line = { e: el("div", { class: "finish" }), signs: [], y: -0.15, finish: true };
      road.insertBefore(line.e, car);
      rows.push(line);
    } else {
      s.classList.add("no");
      miss(g, p);
      change(SLOW, "🐢 Slow… try again!");
      g.after(800, () => addRow(p));
    }
  };
  const drive = dt => {
    if (effect && (left -= dt) <= 0) {
      effect = null;
      note.className = "note";
      car.className = "car";
    }
    speed += ((effect?.speed || 1) - speed) * Math.min(1, dt * 7);
    const moved = dt * CRUISE * pace(g) * speed;
    x += Math.max(-7 * dt, Math.min(7 * dt, lane - x));
    travelled = (travelled + moved * H) % 80; // the road's pattern repeats every 80px
    track.style.transform = `translateY(${travelled}px)`;
    const ahead = (speed - 1) * H * 0.03;
    car.style.transform = `translate(${(x + 0.5) * lw - cw / 2}px,${carTop - ahead}px) rotate(${(lane - x) * 14}deg)`;
    for (const row of [...rows]) {
      row.y += moved;
      row.e.style.transform = `translateY(${row.y * H}px)`;
      if (!row.done && row.y * H + (row.finish ? 0 : sign / 2) > carTop - ahead) reach(row);
      if (row.y > 1) {
        row.e.remove();
        rows = rows.filter(r => r !== row);
      }
    }
  };
  const steer = to => (lane = Math.max(0, Math.min(lanes - 1, to)));
  g.key = k => {
    if (k !== "ArrowLeft" && k !== "ArrowRight") return false;
    steer(lane + (k === "ArrowLeft" ? -1 : 1));
    return true;
  };
  const aim = e => steer(Math.floor((e.clientX - road.getBoundingClientRect().x) / lw));
  run(g, p => {
    // The road carries on from word to word, so only the picture changes.
    if (road.isConnected) g.stage.firstChild.replaceWith(pic(p));
    else {
      const arena = arcade(g, p);
      arena.append(road);
      arena.onpointerdown = e => {
        arena.setPointerCapture(e.pointerId);
        aim(e);
      };
      arena.onpointermove = e => e.buttons && aim(e);
      g.layout = size;
      size();
    }
    addRow(p);
    g.step = drive;
    drive(0);
  });
}
