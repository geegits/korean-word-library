/* ---------- Snack stall ---------- */
// The other styles' characters queue up, and each asks for a picture. The student serves the plate with its word.
const PATIENCE = 15, // seconds the first customer waits
  HURRY = 0.95; // each one after that waits a little less
function stallGame(g) {
  g.lives = 3;
  const roof = el("div", { class: "roof" }),
    line = el("div", { class: "queue" }),
    keeper = artwork(friendPicture(), "customer keeper"),
    bar = el("i"),
    wait = el("div", { class: "patience" }, bar),
    order = el("div", { class: "order-bubble" }),
    plates = el("div", { class: "plates" }),
    names = shuffle(Object.keys(THEMES).filter(id => id !== theme));
  let W,
    H,
    counter,
    tall,
    queue = [], // whoever is at the counter, then those behind
    came = 0, // how many have joined the queue
    served = 0,
    left = 1; // how much of the customer's patience is left
  const join = () => {
    const c = artwork(friendPicture(names[came++ % names.length]), "customer");
    queue.push(c);
    line.append(c);
    c.style.left = W * 1.15 + "px"; // walks in from the right
  };
  const stand = () => {
    const wide = W > H,
      places = wide ? [0.5, 0.74, 0.9] : [0.53, 0.84, 1.2],
      put = (c, x, h) =>
        Object.assign(c.style, { left: x * W - h * 0.45 + "px", top: counter - h * 0.9 + "px", width: h * 0.9 + "px", height: h + "px" });
    queue.forEach((c, i) => put(c, places[i], tall * [1, wide ? 0.8 : 0.66, 0.72][i]));
    put(keeper, wide ? 0.15 : 0.19, tall * (wide ? 0.92 : 0.74));
  };
  g.layout = () => {
    const arena = roof.parentNode;
    if (!arena) return;
    W = arena.clientWidth;
    H = arena.clientHeight;
    const wide = W > H,
      eaves = H * (wide ? 0.13 : 0.075),
      n = wide ? 12 : 7,
      each = W / n,
      post = wide ? 24 : 16;
    counter = H * (wide ? 0.64 : 0.56);
    tall = H * (wide ? 0.46 : 0.28);
    const poles = [6, W - post - 6].map(x => `<rect x="${x}" y="${eaves / 2}" width="${post}" height="${counter}" fill="#c98a4f"/>`),
      stripes = Array.from(
        { length: n },
        (_, i) =>
          `<path d="M${i * each} 3h${each}V${eaves}a${each / 2} ${each * 0.36} 0 0 1 ${-each} 0z" fill="${i % 2 ? "#fff" : "#ff5a6e"}"/>`,
      );
    roof.innerHTML = `<svg width="${W}" height="${H}">${poles.join("")}${stripes.join("")}</svg>`;
    const s = wide ? H * 0.24 : Math.min(H * 0.17, 120),
      x = wide ? W * 0.5 - tall * 0.36 - s : W * 0.53 - s / 2,
      y = wide ? counter - tall * 0.95 : counter - tall * 0.94 - s - 16;
    order.classList.toggle("above", !wide);
    Object.assign(order.style, { left: x + "px", top: y + "px", width: s + "px", height: s + "px" });
    const long = wide ? Math.min(150, tall * 0.7) : 96;
    Object.assign(wait.style, { width: long + "px", left: (wide ? W * 0.5 - long / 2 : x + s + 12) + "px", top: (wide ? counter - tall * 0.9 - 28 : y + s * 0.36) + "px" });
    plates.style.top = counter + "px";
    stand();
    for (const b of plates.children) fitWord($("b", b), b.word, b.clientWidth * 0.6, b.clientHeight * 0.5, 60);
  };
  const patient = part => {
    left = part;
    bar.style.width = Math.max(0, left) * 100 + "%";
    wait.classList.toggle("low", left < 0.35);
  };
  run(g, p => {
    let open = false; // whether the customer is waiting for an answer
    if (!roof.parentNode) {
      const arena = arcade(g, p, el("div", { hidden: true }));
      arena.classList.add("open", "stall");
      arena.append(line, keeper, roof, order, wait, plates);
      W = arena.clientWidth;
      join();
      join();
    }
    join();
    order.replaceChildren(pic(p));
    plates.replaceChildren(
      ...pickWords(g, p, 4).map(w => {
        const b = el("button", { class: "plate", onclick: () => serve(b, w) }, gamePicture("plate"), el("b", { lang: "ko" }));
        return Object.assign(b, { word: w });
      }),
    );
    patient(1);
    void line.offsetWidth; // so that the newest customer is seen walking in
    g.layout();
    line.parentNode.classList.add("coming");
    g.after(500, () => {
      line.parentNode.classList.remove("coming");
      open = true;
    });
    const seconds = PATIENCE * Math.max(0.6, HURRY ** served);
    g.step = dt => {
      if (!open) return;
      patient(left - (dt / seconds) * pace(g));
      if (left > 0) return;
      shake(queue[0]);
      if (!miss(g, p)) patient(1);
    };
    function serve(b, word) {
      if (g.paused || !open || !g.step || b.disabled) return;
      if (word !== p.word) {
        b.disabled = true;
        b.append(mark(false));
        shake(queue[0]);
        miss(g, p);
        sayAfter(g, word, false);
        return;
      }
      open = false;
      const from = b.getBoundingClientRect(),
        to = queue[0].getBoundingClientRect(),
        x = to.left + to.width / 2 - from.left - from.width / 2,
        y = to.top + to.height * 0.7 - from.top - from.height / 2;
      b.classList.add("served");
      b.animate([{ transform: "none" }, { transform: `translate(${x}px,${y}px) scale(0.5)` }], { duration: 350, easing: "ease-out", fill: "forwards" });
      order.append(mark(true));
      hit(g, p);
      sayAfter(g, p.word, true);
      served++;
      const [fed] = queue;
      replay(fed, "cheer");
      g.after(1250, () => {
        fed.style.top = counter + tall * 0.3 + "px"; // hops down behind the counter
        b.style.visibility = "hidden";
      });
      g.after(1650, () => {
        fed.remove();
        queue.shift();
        g.nextWord();
      });
    }
  });
}
