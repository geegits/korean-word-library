/* ---------- Toy shop ---------- */
// The other styles' characters queue up, and each asks for a word. The student chooses the toy box with its picture.
const PATIENCE = 12, // seconds the first customer waits
  HURRY = 0.95, // each one after that waits a little less
  // How the customer feels as their patience runs out, and how much of it is left when each feeling starts.
  MOODS = [
    ["😊", 1],
    ["😐", 0.75],
    ["😟", 0.45],
    ["😢", 0.2],
  ],
  ROOF = ["#ff5a6e", "#ffd23f", "#4fb3ff", "#6bcb62"];
function toyShopGame(g) {
  g.lives = HEARTS;
  const roof = el("div", { class: "roof" }),
    board = el("div", { class: "shop-sign", lang: "ko" }, "장난감 가게"), // "toy shop"
    line = el("div", { class: "queue" }),
    keeper = artwork(friendPicture(), "customer keeper"),
    bar = el("i"),
    wait = el("div", { class: "patience" }, el("div", {}, bar)),
    face = el("div", { class: "mood" }),
    order = el("div", { class: "order-bubble" }),
    toys = el("div", { class: "toys" }),
    names = shuffle(Object.keys(THEMES).filter(id => id !== theme));
  let W,
    H,
    counter,
    tall,
    queue = [], // whoever is at the counter, then those behind
    came = 0, // how many have joined the queue
    served = 0, // or left without being served
    left = 1; // how much of the customer's patience is left
  const join = () => {
    const id = names[came++ % names.length],
      c = artwork(friendPicture(id), "customer");
    c.sad = artwork(sadPicture(id)); // loaded now, so that it's ready if nobody serves them in time
    queue.push(c);
    line.append(c);
    c.style.left = W * 1.15 + "px"; // walks in from the right
  };
  const stand = () => {
    const wide = W > H,
      places = wide ? [0.6, 0.81, 0.94] : [0.53, 0.84, 1.2],
      put = (c, x, h) =>
        Object.assign(c.style, { left: x * W - h * 0.45 + "px", top: counter - h * 0.9 + "px", width: h * 0.9 + "px", height: h + "px" });
    queue.forEach((c, i) => put(c, places[i], tall * [1, wide ? 0.8 : 0.66, 0.72][i]));
    put(keeper, wide ? 0.11 : 0.19, tall * (wide ? 0.92 : 0.74));
    const size = tall * 0.36; // the face is beside the customer's head
    Object.assign(face.style, {
      left: places[0] * W + tall * 0.25 + "px",
      top: counter - tall * 0.86 + "px",
      width: size + "px",
      height: size + "px",
      fontSize: size * 0.68 + "px",
    });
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
    counter = H * (wide ? 0.6 : 0.54);
    tall = H * (wide ? 0.43 : H < 500 ? 0.19 : 0.25);
    const poles = [6, W - post - 6].map(x => `<rect x="${x}" y="${eaves / 2}" width="${post}" height="${counter}" fill="#c98a4f"/>`),
      stripes = Array.from(
        { length: n },
        (_, i) =>
          `<path d="M${i * each} 3h${each}V${eaves}a${each / 2} ${each * 0.36} 0 0 1 ${-each} 0z" fill="${ROOF[i % 4]}"/>`,
      );
    roof.innerHTML = `<svg width="${W}" height="${H}">${poles.join("")}${stripes.join("")}</svg>`;
    Object.assign(board.style, { height: eaves * 0.8 + "px", top: eaves * 0.12 + "px", fontSize: eaves * 0.42 + "px" });
    // Upright, the word fills the space between the roof and the customer, with the bar on top. Sideways, it's between the
    // shopkeeper and the customer, with the bar underneath.
    const under = eaves + each * 0.36 + 10,
      h = wide ? H * 0.24 : Math.min(counter - tall * 0.94 - 18 - under - 30, W * 0.3),
      w = wide ? W * 0.49 - tall * 0.8 : Math.min(W * 0.8, 560),
      x = wide ? W * 0.6 - tall * 0.38 - w : W * 0.53 - w / 2,
      y = wide ? counter - tall * 0.92 : counter - tall * 0.94 - h - 18;
    order.classList.toggle("above", !wide);
    Object.assign(order.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" });
    fitWord($("b", order), order.word, w * 0.84, (h - 10) * 0.8, 90);
    Object.assign(wait.style, { width: w + "px", left: x + "px", top: (wide ? y + h + 7 : y - 28) + "px" });
    toys.classList.toggle("low", H < 300);
    toys.style.top = counter + "px";
    stand();
  };
  // Hides the word, the bar and the face. It happens a little before the next word, which would show as they fade.
  const hush = () => line.parentNode.classList.add("coming");
  const feel = mood => {
    if (queue[0].dataset.mood === `${mood}`) return;
    queue[0].dataset.mood = mood;
    face.textContent = MOODS[mood][0];
    replay(face, "bounce");
  };
  const patient = part => {
    left = part;
    // Slides out of view, not made narrower, so that it needn't be drawn again for every frame.
    bar.style.transform = `translateX(${(Math.max(0, left) - 1) * 100}%)`;
    const mood = MOODS.findLastIndex(([, from]) => left <= from);
    wait.dataset.mood = mood;
    feel(mood);
  };
  run(g, p => {
    let open = false; // whether the customer is waiting for an answer
    if (!roof.parentNode) {
      const arena = arcade(g, p, el("div", { hidden: true }));
      arena.classList.add("open", "coming");
      arena.append(line, keeper, roof, board, order, wait, face, toys);
      W = arena.clientWidth;
      join();
      join();
    }
    join();
    order.word = p.word;
    order.replaceChildren(el("div", { class: "says", lang: "ko" }, el("b")));
    toys.replaceChildren(
      ...pickPairs(g, p, 4).map(q => {
        const b = el("button", { class: "toy", onclick: () => serve(b, q.word) }, el("div", { class: "toy-box" }, pic(q)));
        return Object.assign(b, { word: q.word });
      }),
    );
    patient(1);
    face.style.visibility = "";
    void line.offsetWidth; // so that the newest customer is seen walking in
    g.layout();
    g.after(500, () => {
      line.parentNode.classList.remove("coming");
      open = true;
    });
    const seconds = PATIENCE * Math.max(0.6, HURRY ** served);
    g.step = dt => {
      if (!open) return;
      patient(left - (dt / seconds) * pace(g));
      if (left > 0) return;
      giveUp();
    };
    // Nobody served this customer in time. The right box is shown, and the next customer asks for the next word.
    function giveUp() {
      open = false;
      const [sad] = queue;
      sad.classList.add("still");
      sad.src = sad.sad.src;
      [...toys.children].find(b => b.word === p.word).append(mark(true));
      sayAfter(g, p.word, false);
      if (miss(g, p)) return;
      g.after(1300, () => {
        face.style.visibility = "hidden";
        sad.classList.add("leaving");
        sad.style.left = -tall * 1.2 + "px"; // walks away slowly
      });
      g.after(2400, hush);
      g.after(2700, () => next(sad));
    }
    function next(gone) {
      gone.remove();
      queue.shift();
      served++;
      g.nextWord();
    }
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
      const [fed] = queue;
      feel(0);
      replay(fed, "cheer");
      g.after(1250, () => {
        fed.style.top = counter + tall * 0.3 + "px"; // hops down behind the counter
        b.style.visibility = "hidden";
        hush();
      });
      g.after(1650, () => next(fed));
    }
  });
}
