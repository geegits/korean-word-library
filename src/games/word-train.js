/* ---------- Word train ---------- */
// The student hears two words or more, then taps their pictures in the same order. Each one gets on the next carriage of a KTX, and
// the train leaves once it's full. Every word in the set has one ride.
const RIDES = [2, 2, 3, 3, 4], // how many carriages the first trains have. The rest have as many as the last one here
  RAIL = { front: 1.2, car: 0.92, join: 0.03 }; // widths of the drawings, and how much they overlap, as parts of the train's height
// How many words go on each train, shortest first. None has only one.
function trainSizes(n) {
  const sizes = [];
  while (n) {
    let size = Math.min(RIDES[Math.min(sizes.length, RIDES.length - 1)], n);
    if (n - size === 1) size += size < RIDES.at(-1) ? 1 : -1;
    sizes.push(size);
    n -= size;
  }
  return sizes.sort((a, b) => a - b);
}
// How long to wait for a word to be said, in thousandths of a second. The longest recordings are a little shorter than this.
const sayingTime = word => 900 + 190 * syllables(word).length;
function trainGame(g) {
  const country = el("div", { class: "country" }, gamePicture("countryside"), el("div", { class: "rails" })),
    clue = el("button", { class: "clue-word hear", onclick: () => !g.paused && !leaving && !(playing && !muted) && say() }),
    train = el("div", { class: "train" }),
    choices = el("div", { class: "riders" }),
    arena = el("div", { class: "arena open" }, train, choices),
    driver = artwork(friendPicture(), "driver"),
    sizes = trainSizes(g.all.length);
  let trip = 0,
    riders = [], // the words for this train, in order
    cars = [],
    cards = [],
    aboard = 0, // how many are on the train
    locked = true, // until all the words have been heard once
    leaving = false,
    playing = null; // the newest time the words were said, as only that one goes on
  const ask = (text, lang = null) => clue.replaceChildren(el("em", { lang }, text));
  const quietly = () => {
    playing = null;
    cars.forEach(c => c.classList.remove("saying"));
  };
  // Says all the words, lighting up a carriage for each. The button also turns the sound back on, as the game can't be played without it.
  const say = () => {
    if (muted) g.sound.click();
    quietly();
    const mine = (playing = {});
    ask(locked ? "잘 들어 보세요!" : "🔊 Listen again", locked ? "ko" : null);
    let at = 0;
    riders.forEach((p, i) => {
      g.after(at, () => {
        if (playing !== mine) return;
        cars.forEach((c, j) => c.classList.toggle("saying", i === j));
        speak(p.word);
        replay(driver, "talk");
      });
      at += sayingTime(p.word);
    });
    g.after(at, () => {
      if (playing !== mine) return;
      quietly();
      locked = false;
      choices.classList.remove("wait");
      ask("🔊 Listen again");
    });
  };
  const ride = (from, to, time, easing) => train.animate([{ transform: from }, { transform: to }], { duration: time, easing, fill: "both" });
  g.freeze = still =>
    train.getAnimations().forEach(a => {
      if (a.playState !== "finished") still ? a.pause() : a.play();
    });
  const arrive = () => {
    const done = sizes.slice(0, trip).reduce((a, b) => a + b, 0),
      size = sizes[trip++];
    g.left = g.all.slice(done);
    riders = g.left.slice(0, size);
    aboard = 0;
    locked = true;
    leaving = false;
    g.msg.textContent = `Train ${trip} of ${sizes.length}`;
    cars = riders.map((_, i) => el("div", { class: "carriage" }, gamePicture("train-car"), el("div", { class: "seat" }, el("b", {}, String(i + 1)))));
    train.replaceChildren(el("div", { class: "front" }, gamePicture("train-front"), el("div", { class: "cab" }, driver)), ...cars);
    const taken = new Set(riders.map(p => p.word)),
      others = unique([...g.all, ...shuffle(g.distractors.filter(ready)).slice(0, 2)]).filter(p => !taken.has(p.word));
    cards = shuffle([...riders, ...shuffle(others).slice(0, (size > 3 ? 8 : 6) - size)]).map((p, i) => {
      const c = el("button", { class: "rider", "aria-label": `Picture ${i + 1}`, onclick: () => tap(c) }, pic(p));
      c.word = p.word;
      return c;
    });
    choices.classList.add("wait");
    choices.replaceChildren(...cards);
    g.layout();
    ride("translateX(100vw)", "none", 1100, "cubic-bezier(.2,.7,.3,1)");
    ask(muted ? "🔊 Turn on the sound" : "잘 들어 보세요!", muted ? null : "ko");
    if (!muted) g.after(1300, () => playing || say());
  };
  function tap(card) {
    if (locked || g.paused || leaving || card.classList.contains("aboard")) return;
    const p = riders[aboard];
    quietly();
    hush();
    if (card.word !== p.word) {
      miss(g, p);
      shake(card);
      const mine = (playing = {});
      g.after(800, () => playing === mine && !muted && say());
      return;
    }
    const seat = $(".seat", cars[aboard++]),
      picture = pic(p),
      from = card.getBoundingClientRect();
    seat.replaceChildren(picture);
    seat.classList.add("taken");
    card.classList.add("aboard");
    const to = picture.getBoundingClientRect(),
      dx = from.left + from.width / 2 - to.left - to.width / 2,
      dy = from.top + from.height / 2 - to.top - to.height / 2,
      big = from.height / to.height;
    picture.animate(
      [
        { transform: `translate(${dx}px,${dy}px) scale(${big})` },
        { transform: `translate(${dx * 0.4}px,${dy * 0.4 - to.height * 0.7}px) scale(${1 + (big - 1) * 0.4})`, offset: 0.6 },
        { transform: "none" },
      ],
      { duration: 420, easing: "ease-out" },
    );
    hit(g, p);
    if (aboard === riders.length) depart();
  }
  // Everyone's aboard. Each word is shown on its carriage and said once more, then the train goes.
  function depart() {
    leaving = true;
    choices.classList.add("wait");
    ask("출발!", "ko");
    let at = 750;
    riders.forEach((p, i) => {
      g.after(at, () => {
        const name = el("div", { class: "rider-name", lang: "ko" }, el("b"));
        cars[i].append(name);
        fitWord($("b", name), p.word, name.clientWidth * 0.86, name.clientHeight * 0.8, 40);
        speak(p.word);
      });
      at += sayingTime(p.word);
    });
    g.after(at, () => {
      snd.takeoff();
      ride("none", "translateX(-100vw)", 1300, "cubic-bezier(.6,0,.9,.6)");
    });
    g.after(at + 1350, () => (trip < sizes.length ? arrive() : finish(g)));
  }
  // The train and the pictures below it are as big as fit, and sit in the middle of the space together.
  g.layout = () => {
    const W = arena.clientWidth,
      H = arena.clientHeight,
      gap = Math.min(14, W * 0.025),
      long = RAIL.front + riders.length * (RAIL.car - RAIL.join);
    if (!W || !cars.length) return;
    let tall = Math.min((W - 20) / long, H * (H < 300 ? 0.32 : 0.4), 230);
    const name = Math.max(30, tall * 0.27), // the space above the train for the words
      room = H - tall - name - 34,
      fit = across => {
        const down = Math.ceil(cards.length / across);
        return { across, size: Math.min((W - 24 - gap * (across - 1)) / across, (room - gap * (down - 1)) / down, 200), down };
      },
      best = [2, 3, 4, 6, 8].map(fit).reduce((a, b) => (b.size > a.size + 1 ? b : a)),
      cardsTall = best.size * best.down + gap * (best.down - 1),
      top = Math.max(0, (room - cardsTall) / 2),
      line = top + name + tall;
    arena.style.setProperty("--tall", tall + "px");
    arena.style.setProperty("--name", name + "px");
    train.style.top = top + name + "px";
    Object.assign(choices.style, {
      top: line + 22 + "px",
      width: best.size * best.across + gap * (best.across - 1) + 1 + "px",
      gap: gap + "px",
    });
    choices.style.setProperty("--size", best.size + "px");
    country.style.setProperty("--line", arena.offsetTop + line + "px");
  };
  g.stage.className = "arcade word-train";
  g.stage.replaceChildren(country, clue, arena);
  g.clock = true;
  setScore(g);
  arrive();
}
