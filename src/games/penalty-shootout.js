/* ---------- Penalty shootout ---------- */
// The student reads a word, and kicks at its picture in the goal. The goalkeeper only saves a ball kicked at a wrong one.
const KICK = 0.45; // seconds the ball is in the air
function shootoutGame(g) {
  g.lives = HEARTS;
  const goal = el("div", { class: "goal" }),
    aims = el("div", { class: "aims" }),
    hero = artwork(friendPicture(), "kicker"),
    // Not one of the characters that are balls or a car.
    saver = artwork(
      friendPicture(shuffle(Object.keys(THEMES).filter(id => ![theme, "soccer", "basketball", "race"].includes(id)))[0]),
      "saver",
    ),
    ball = gamePicture("football", "football");
  let clue,
    W,
    H,
    spot, // where the ball is kicked from
    size,
    reach, // how far the goalkeeper wanders
    stand,
    time = 0,
    kick = null, // the ball's flight: where to, whether it's right, and how far along
    dive = null; // where the goalkeeper jumps
  const put = (e, x, y, more = "") => (e.style.transform = `translate(${x}px,${y}px) ${more}`);
  g.layout = () => {
    const arena = goal.parentNode;
    if (!arena) return;
    W = arena.clientWidth;
    H = arena.clientHeight;
    const wide = W > H,
      low = H < 300,
      gw = Math.min(W * (wide ? 0.76 : 0.95), 940),
      gh = H * (low ? 0.74 : wide ? 0.58 : H < 480 ? 0.56 : 0.47),
      x0 = (W - gw) / 2,
      y0 = low ? 10 : wide ? 16 : H * 0.05,
      floor = y0 + gh,
      under = 120, // the grass carries on behind the buttons
      stripe = (H + under - floor) / 5,
      net = [],
      frame = `M${x0} ${floor}V${y0}h${gw}V${floor}`;
    for (let x = x0 + 22; x < x0 + gw; x += 26) net.push(`M${x} ${y0}V${floor}`);
    for (let y = y0 + 22; y < floor; y += 26) net.push(`M${x0} ${y}h${gw}`);
    goal.innerHTML =
      `<svg width="${W}" height="${H + under}"><path d="M-9 ${floor - H * 0.05}H${W + 9}V${H + under + 9}H-9z" fill="#58bb52" stroke="#111" stroke-width="5"/>` +
      [0, 2, 4].map(i => `<path d="M0 ${floor + i * stripe}H${W}v${stripe}H0z" fill="#6bcb62"/>`).join("") +
      `<path d="M${x0 - W * 0.05} ${floor}H${x0 + gw + W * 0.05}" stroke="#fff" stroke-width="7"/><path d="M${x0} ${y0}h${gw}V${floor}h${-gw}z" fill="#fff5"/><path class="net" d="${net.join("")}" stroke="#fff" stroke-width="2"/>` +
      `<path d="${frame}" class="posts"/><path d="${frame}" class="posts in"/></svg>`;
    const tall = gh * (wide ? 0.66 : 0.52),
      gap = low ? 6 : 12,
      // One in each corner, or all in a row with space for the goalkeeper in the middle if the goal is short.
      s = low ? Math.min(gh - 28, (gw - 28 - tall * 0.9 - gap * 5) / 4) : Math.min((gh - 16 - gap * 3) / 2, gw * (wide ? 0.34 : 0.27), wide ? 200 : 165);
    size = Math.min(wide ? 92 : 80, H * 0.2);
    spot = { x: W / 2, y: low ? H - size * 0.35 : H * 0.88 - size * 0.1 };
    reach = gw * (wide && !low ? 0.07 : 0.04);
    stand = { x: W / 2, y: floor + 4, tall };
    [...aims.children].forEach((b, i) => {
      const right = i % 2,
        edge = 14 + gap + s / 2 + (low && i > 1 ? s + gap : 0);
      b.at = { x: right ? x0 + gw - edge : x0 + edge, y: low ? (y0 + 12 + floor) / 2 : i > 1 ? floor - gap - s / 2 : y0 + 12 + gap + s / 2 };
      Object.assign(b.style, { left: b.at.x - s / 2 + "px", top: b.at.y - s / 2 + "px", width: s + "px", height: s + "px" });
    });
    Object.assign(saver.style, { width: tall * 0.9 + "px", height: tall + "px" });
    const h = H * (wide ? 0.38 : 0.26);
    Object.assign(hero.style, { width: h * 0.9 + "px", height: h + "px", left: Math.max(4, W / 2 - size * 0.7 - h * 0.92) + "px", top: spot.y + size / 2 - h + "px" });
    hero.hidden = low;
    fitClue(clue);
    ball.style.width = size + "px";
    draw();
  };
  const draw = () => {
    const wander = Math.sin(time * 1.5) * reach,
      t = kick ? kick.t : 0,
      { tall } = stand,
      j = dive ? Math.min(1, t * 1.15) : 0,
      x = stand.x + wander * (1 - j) + (dive ? (dive.x - stand.x) * j : 0),
      // Its middle goes to where the ball is going, but its feet never go below the ground.
      y = stand.y - (dive ? Math.max(0, stand.y - tall * 0.5 - dive.y) * j : 0);
    put(saver, x - tall * 0.45, y - tall, `rotate(${dive ? Math.sign(dive.x - stand.x) * 28 * j : 0}deg)`);
    let b = spot,
      scale = 1;
    if (kick) {
      const k = Math.min(1, t),
        { x, y } = kick.to;
      b = { x: spot.x + (x - spot.x) * k, y: spot.y + (y - spot.y) * k - Math.sin(k * Math.PI) * H * 0.06 };
      scale = 1 - 0.4 * k;
      // A saved ball drops back down to the grass.
      if (t > 1 && !kick.right) b.y += Math.min(1, t - 1) ** 2 * (stand.y - y);
    }
    put(ball, b.x - size / 2, b.y - size / 2, `scale(${scale}) rotate(${t * 540 * (kick && kick.to.x < spot.x ? -1 : 1)}deg)`);
  };
  run(g, p => {
    clue = clueWord(p);
    if (goal.parentNode) g.stage.firstChild.replaceWith(clue);
    else {
      const arena = arcade(g, p, clue);
      arena.classList.add("open");
      arena.append(goal, saver, aims, hero, ball);
    }
    kick = dive = null;
    aims.replaceChildren(
      ...pickPairs(g, p, 4).map(q => {
        const b = el("button", { class: "aim", onclick: () => shoot(b, q.word) }, pic(q));
        return Object.assign(b, { word: q.word });
      }),
    );
    g.layout();
    g.step = dt => {
      time += dt * pace(g);
      if (kick) {
        const before = kick.t;
        kick.t += dt / KICK;
        if (before < 1 && kick.t >= 1) land();
      }
      draw();
    };
    function shoot(b, word) {
      if (g.paused || kick || !g.step || b.disabled) return;
      const right = word === p.word,
        far = b.at.x < W / 2 ? 1 : -1;
      kick = { to: b.at, right, t: 0, b, word };
      dive = right ? { x: W / 2 + far * reach * 1.6, y: stand.y - stand.tall * 0.5 } : b.at;
      saver.classList.toggle("front", !right);
      snd.kick();
      replay(hero, "kicking");
    }
    function land() {
      const { b, right, word } = kick;
      b.append(mark(right));
      if (right) {
        b.classList.add("scored");
        hit(g, p);
        showClue(clue, p);
        sayAfter(g, word, true);
        replay(goal, "ripple");
        g.after(500, () => replay(hero, "cheer"));
        g.after(1800, g.nextWord);
        return;
      }
      b.disabled = true;
      sayAfter(g, word, false);
      if (miss(g, p)) return;
      g.after(1000, () => {
        kick = dive = null;
        saver.classList.remove("front");
      });
    }
  });
}
