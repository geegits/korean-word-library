/* ---------- Alien escape ---------- */
// The maze is a row of rooms, each as wide as the screen, with word doors on the right. The alien closes in from the left.
const ALIEN_TIME = 12, // seconds the alien takes to catch someone who waits
  WRONG_DOOR = 0.3, // how much of that a wrong door costs
  HEAD_START = 0.6, // how much a right door wins back
  HOME = 0.39, // where the student's character waits, in room widths
  FAR = 0.285, // how far behind the alien starts, just inside the room, and where it catches up
  NEAR = 0.12;
function alienGame(g) {
  g.lives = 3;
  const world = el("div", { class: "world" }),
    hero = el("img", { class: "runner", src: friendPicture(), alt: "", draggable: false }),
    alien = el("img", { class: "runner alien", src: ALIEN_PICTURE, alt: "", draggable: false }),
    note = el("div", { class: "note", role: "status" });
  let W, H, body;
  let rooms = [], // the room on screen, and the next one while running into it
    room = null, // the room the character is in
    count = 0,
    at = { x: HOME, y: 0.5 }, // the character's place, in rooms from the start and room heights
    chased = 0.5, // the alien's height
    gap = 1, // 1 when the alien is far behind, 0 when it catches up
    row = 0, // the door picked with the arrow keys
    move = null; // the run in progress. Doors can only be picked between runs.
  const doorY = i => (i + 0.5) / room.doors.length;
  const addRoom = p => {
    const words = p ? shuffle(pickWords(g, p, Math.min(3, g.words.length))) : [];
    const doors = words.map((word, i) => {
      const d = el("button", { class: "door", onclick: () => choose(i) }, el("b", { lang: "ko" }, word));
      d.word = word;
      return d;
    });
    const r = { n: count++, p, doors, e: el("div", { class: "maze-room" }) };
    r.e.append(p ? el("div", { class: "doors" }, ...doors) : el("div", { class: "exit" }, "🚀"));
    world.append(r.e);
    place(r);
    return r;
  };
  const place = r => {
    Object.assign(r.e.style, { left: r.n * W + "px", width: W + "px" });
    r.doors.forEach(d => {
      d.firstChild.style.fontSize = textSize(d.word, d.clientWidth * 0.8, d.clientHeight * 0.5) + "px";
    });
  };
  const size = () => {
    const arena = world.parentNode;
    W = arena.clientWidth;
    H = arena.clientHeight;
    body = Math.min(H * 0.36, W * 0.2);
    hero.style.width = hero.style.height = alien.style.width = alien.style.height = body + "px";
    for (const r of rooms) place(r);
    draw();
  };
  const draw = () => {
    // The translate property, unlike transform, lets the CSS animations turn the characters on the spot.
    const view = move?.view ?? room.n,
      put = (e, x, y) => (e.style.translate = `${(x - view) * W - body / 2}px ${y * H - body / 2}px`);
    world.style.transform = `translateX(${-view * W}px)`;
    put(hero, at.x, at.y);
    put(alien, at.x - NEAR - (FAR - NEAR) * gap, chased);
  };
  const say = text => {
    note.textContent = text;
    replay(note, "pop-up");
  };
  // Runs the character through a list of places, then calls then().
  const go = (places, then) => {
    const [to, ...rest] = places;
    move = { from: { ...at }, to, t: 0, view: move?.view ?? room.n, start: move?.view ?? room.n };
    move.then = () => (rest.length ? go(rest, then) : then());
  };
  const point = i => {
    row = i;
    room.doors.forEach((d, k) => d.classList.toggle("now", k === i));
  };
  const choose = i => {
    const d = room.doors[i];
    if (g.paused || move || !g.lives || d.disabled) return;
    point(i);
    const y = doorY(i),
      front = { x: room.n + 0.45, y, time: 0.35 };
    go([front], () => {
      speak(d.word);
      if (d.word === room.p.word) open(d, y);
      else bump(d);
    });
  };
  const open = (d, y) => {
    d.classList.add("open");
    hit(g, room.p);
    gap = Math.min(1, gap + HEAD_START);
    const next = addRoom(g.left[1]),
      last = !next.p;
    rooms.push(next);
    say(last ? "🚀 You escaped!" : "✨ This way!");
    const inside = { x: next.n + (last ? 0.62 : HOME), y: 0.5, time: 0.7, view: next.n };
    go([{ x: room.n + 1, y, time: 0.6 }, inside], () => {
      move = null;
      room.e.remove();
      rooms = [next];
      room = next;
      if (last) {
        g.step = null;
        draw();
        g.after(900, g.nextWord);
      } else g.nextWord();
    });
  };
  const bump = d => {
    d.classList.add("shut");
    d.disabled = true;
    g.missed.add(room.p.id);
    snd.no();
    shake(d);
    gap -= WRONG_DOOR;
    say("🧱 Dead end! Try again.");
    go([{ x: room.n + HOME, y: 0.5, time: 0.45 }], () => (move = null));
  };
  const caught = () => {
    move = null;
    gap = 0;
    draw();
    replay(hero, "dizzy");
    say("👽 Got you!");
    if (miss(g, room.p)) return;
    gap = 1;
    go([{ x: room.n + HOME, y: 0.5, time: 0.6 }], () => (move = null));
  };
  const chase = dt => {
    if (move) {
      const { from, to } = move;
      move.t = Math.min(1, move.t + dt / to.time);
      at = { x: from.x + (to.x - from.x) * move.t, y: from.y + (to.y - from.y) * move.t };
      if (to.view != null) move.view = move.start + (to.view - move.start) * move.t;
      if (move.t === 1) move.then();
    } else gap -= (dt / ALIEN_TIME) * pace(g);
    if (!g.step) return;
    chased += (at.y - chased) * Math.min(1, dt * 4);
    if (!move && gap <= 0) return caught();
    alien.classList.toggle("close", gap < 0.35);
    draw();
  };
  g.key = k => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[k];
    if (step) point(Math.max(0, Math.min(room.doors.length - 1, row + step)));
    else if (k === "ArrowRight") choose(row);
    else return false;
    return true;
  };
  run(g, p => {
    // The maze carries on from word to word, so only the clue changes.
    if (room) g.stage.firstChild.replaceWith(pic(p));
    else {
      const arena = arcade(g, p);
      arena.classList.add("maze-run");
      arena.append(world, alien, hero, note);
      g.stage.classList.add("escape");
      W = arena.clientWidth;
      H = arena.clientHeight;
      rooms = [(room = addRoom(p))];
      g.layout = size;
      size();
    }
    point(Math.min(1, room.doors.length - 1));
    g.step = chase;
  });
}
