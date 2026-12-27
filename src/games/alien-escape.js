/* ---------- Alien escape ---------- */
// The student's character and the alien never stop running through a space station. Walls with three airlocks rush towards them,
// each with a picture. Tapping one sends the character straight to it. The wrong one, or none, is a crash, and brings the alien
// right up behind. A second crash before getting through is when it catches them, which costs a heart.
// Distances across are in arena widths, and heights in arena heights.
const WALL_TIME = 5.5, // seconds to choose, from when all of a wall's pictures can be seen
  READING = 0.35, // more seconds for each syllable after the third in the word
  DASH = 1.8, // how fast it goes past once a door is tapped, in arena widths a second
  LEAP = 0.12, // how far forward the character jumps then
  WALL = { start: 1.02, hit: 0.34, gone: -0.55 }, // places for its left edge
  RUNNER = 0.3, // where the student's character runs
  BEHIND = { near: 0.15, far: 0.25 }, // how far behind it the alien is
  LOW_ARENA = 280, // pixels. In an arena less high than this, the doors are in a triangle, so that the pictures are bigger
  CORRIDOR = 2.4, // the width of the corridor's picture, which repeats, in arena heights
  STREAKS = 8; // lines that rush past
function alienGame(g) {
  g.lives = HEARTS;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches,
    // Enough copies of the corridor to fill the widest arena, one after another.
    corridor = [0, 1, 2, 3].map(() => gamePicture("station", "corridor")),
    world = el("div", { class: "world" }, ...corridor),
    runner = (src, cls) => el("div", { class: "runner " + cls }, artwork(src)),
    hero = runner(friendPicture(), "hero"),
    alien = runner(drawing("games/alien"), "alien"),
    shade = [0, 1].map(() => el("div", { class: "shade" })),
    danger = el("div", { class: "danger" }),
    note = el("div", { class: "note", role: "status" }),
    streaks = Array.from({ length: calm ? 0 : STREAKS }, () => ({
      e: el("div", { class: "streak" }),
      x: Math.random() * 1.3,
      y: Math.random(),
      fast: 0.9 + Math.random() * 0.8,
    }));
  let W, H, body, inView; // inView: where a wall's left edge is when all of it can be seen
  let p, // the word to find
    wall = null, // the wall that's coming, or being run through
    rocket = null, // it's waiting after the last word
    clue, // the card with the word
    later = null, // the next wall, made early so that its pictures don't hold up the running
    row = 1, // the door picked with the arrow keys
    at = { x: RUNNER, y: 0.5 }, // the student's character
    chased = 0.5, // the alien's height
    gap = 1, // 1 when the alien is far behind, 0 when it catches up
    follow = 1, // what the gap is changing to
    back = null, // where the wall is being pushed back to, after a crash
    moved = 0, // how far the corridor has gone, in copies of its picture
    time = 0, // since the start, only counting while the game runs
    shaking = 0,
    beat = 0; // seconds to the next heartbeat
  const doorY = i => (wall.e.classList.contains("triangle") ? [0.26, 0.5, 0.74][i] : (i + 0.5) / wall.doors.length);
  const say = text => {
    note.textContent = text;
    replay(note, "pop-up");
  };
  const placeDoors = () => {
    if (!wall || !W) return;
    wall.e.classList.toggle("triangle", H < LOW_ARENA && wall.doors.length === 3);
    inView = 1 - wall.e.offsetWidth / W;
  };
  const makeWall = p => {
    const doors = pickPairs(g, p, 3).map((pair, i) => {
      // As soon as it's pressed, because the doors move. onclick is for screen readers.
      const press = { onpointerdown: e => e.button || choose(i), onclick: () => choose(i) },
        d = el("button", { class: "door", "aria-label": `Door ${i + 1}`, ...press }, pic(pair));
      d.word = pair.word;
      return d;
    });
    return {
      e: el("div", { class: "doors" }, ...doors),
      doors,
      x: WALL.start,
      time: WALL_TIME + READING * Math.max(0, syllables(p.word.replace(/\s/g, "")).length - 3),
      picked: null, // the door it's running to
      deep: 0, // how far into the wall that door is
      open: false,
    };
  };
  const addWall = () => {
    wall = later || makeWall(p);
    later = null;
    row = Math.min(1, wall.doors.length - 1);
    world.append(wall.e);
    placeDoors();
  };
  const light = i => wall.doors.forEach((d, k) => d.classList.toggle("now", k === i));
  const choose = i => {
    if (g.paused || !g.step || !wall || wall.picked !== null || back !== null || wall.doors[i].disabled) return;
    const d = wall.doors[i];
    wall.picked = row = i;
    wall.deep = d.offsetLeft / W;
    light(i);
    snd.swoosh();
    if (d.word !== p.word) return; // it crashes when it gets there
    wall.open = true;
    d.classList.add("open");
    speak(d.word);
    hit(g, p);
    showClue(clue, p);
    fitClue(clue);
    follow = 1;
    const next = g.left[1];
    if (next) pictureReady((later = makeWall(next)).e);
    say(next ? "✨ Through!" : "🚀 Run to the rocket!");
  };
  g.key = k => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[k];
    if (!wall || (!step && k !== "ArrowRight")) return false;
    if (wall.picked !== null) return true;
    if (step) light((row = Math.max(0, Math.min(wall.doors.length - 1, row + step))));
    else choose(row);
    return true;
  };
  const shakeAll = n => (shaking = calm ? 0 : n);
  // It ran into the wrong door, or the wall.
  const crash = () => {
    const d = wall.doors[wall.picked];
    if (d) {
      speak(d.word);
      d.classList.add("shut");
      d.disabled = true;
      g.missed.add(p.id);
    }
    light(-1);
    wall.picked = null;
    snd.crash();
    shakeAll(1);
    back = inView;
    if (follow < 1) return caught();
    follow = 0.1;
    say(d ? "💥 Wrong door!" : "💥 Pick a door!");
  };
  const caught = () => {
    back = WALL.start;
    gap = 0;
    follow = 1;
    say("👽 Got you!");
    replay(hero.firstChild, "dizzy");
    if (loseHeart(g)) draw(); // crash() notes a wrong door, and being too slow isn't a wrong word
  };
  const chase = dt => {
    time += dt;
    const dash = wall?.picked != null;
    let floorSpeed = rocket ? 0.5 : dash ? DASH : 0.55;
    if (back !== null) {
      wall.x += (back + 0.02 - wall.x) * Math.min(1, dt * 7);
      floorSpeed = -0.25;
      if (wall.x >= back) back = null;
    } else if (wall) {
      // It rushes in until its pictures can be seen, then starts slowly and gets faster and faster.
      const way = inView - WALL.hit,
        done = Math.min(1, (inView - wall.x) / way),
        speed = done < 0 ? 0.08 - done * way * 3 : ((way / wall.time) * (0.6 + done)) * pace(g);
      wall.x -= dt * (dash ? DASH : speed);
      if (!wall.open && (dash ? wall.x + wall.deep <= at.x + 0.05 : wall.x <= WALL.hit)) crash();
      else if (wall.x < WALL.gone) through();
    }
    if (rocket) {
      rocket.x = Math.max(0.72, rocket.x - dt * 0.6);
      if (rocket.x === 0.72) {
        floorSpeed = 0;
        at.x = Math.min(rocket.x, at.x + dt * 0.6);
        if (at.x === rocket.x) {
          say("🚀 You escaped!");
          g.step = null;
          g.after(900, g.nextWord);
        }
      }
    }
    if (!g.step && g.lives < 1) return;
    moved = (moved + 1 + (dt * W * floorSpeed * pace(g)) / (H * CORRIDOR)) % 1;
    const picked = wall?.picked ?? null;
    at.y += ((picked === null ? 0.5 : doorY(picked)) - at.y) * Math.min(1, dt * (picked === null ? 9 : 24));
    if (!rocket) at.x += (RUNNER + (picked === null ? 0 : LEAP) - at.x) * Math.min(1, dt * 9);
    gap += (follow - gap) * Math.min(1, dt * 4);
    // It weaves about as it runs, and lunges now and then.
    chased += (at.y + Math.sin(time * 3.1) * 0.16 * Math.max(0.2, gap) - chased) * Math.min(1, dt * 5);
    for (const s of streaks) {
      s.x -= dt * s.fast * (floorSpeed + 0.3);
      if (s.x < -0.2) Object.assign(s, { x: 1.1, y: Math.random() });
    }
    shaking = Math.max(0, shaking - dt * 3);
    if ((beat -= dt) <= 0) {
      snd.heart(1 - gap);
      beat = 1.05 - 0.6 * (1 - gap);
    }
    draw();
  };
  // The wall has gone past, so the next word can start.
  const through = () => {
    wall.e.remove();
    wall = null;
    if (g.left.length > 1) return g.nextWord();
    rocket = { e: el("div", { class: "exit" }, gamePicture("rocket")), x: 1.3 };
    world.append(rocket.e);
  };
  const draw = () => {
    const lunge = Math.max(0, Math.sin(time * 1.7) + Math.sin(time * 2.9) - 1.1) * 0.08 * gap,
      behind = at.x - BEHIND.near - (BEHIND.far - BEHIND.near) * gap + lunge,
      put = (e, shade, x, y, hop, turn) => {
        e.style.transform = `translate(${x * W - body / 2}px,${(y - hop) * H - body / 2}px) rotate(${turn}deg)`;
        shade.style.transform = `translate(${x * W - body * 0.35}px,${y * H + body * 0.4}px)`;
      };
    put(hero, shade[0], at.x, at.y, Math.abs(Math.sin(time * 11)) * 0.03, Math.sin(time * 18) * 6);
    put(alien, shade[1], behind, chased, Math.abs(Math.sin(time * 9)) * 0.06, Math.sin(time * 11) * 8);
    corridor.forEach((e, i) => (e.style.transform = `translateX(${(i - moved) * H * CORRIDOR}px)`));
    if (wall) wall.e.style.transform = `translateX(${wall.x * W}px)`;
    if (rocket) rocket.e.style.transform = `translateX(${(rocket.x - 0.25) * W}px)`;
    for (const s of streaks) s.e.style.transform = `translate(${s.x * W}px,${s.y * H}px)`;
    danger.style.opacity = Math.max(0, 0.75 - gap) * (calm ? 0.8 : 0.8 + 0.4 * Math.sin(time * 9));
    const by = () => (Math.random() - 0.5) * 16 * shaking;
    world.style.transform = shaking ? `translate(${by()}px,${by()}px)` : "";
  };
  g.layout = () => {
    const arena = world.parentNode;
    if (!arena) return;
    fitClue(clue);
    if (W === arena.clientWidth && H === arena.clientHeight) return;
    W = arena.clientWidth;
    H = arena.clientHeight;
    body = Math.min(H * 0.3, W * 0.2);
    for (const e of [hero, alien]) e.style.width = e.style.height = body + "px";
    for (const e of shade) Object.assign(e.style, { width: body * 0.7 + "px", height: body * 0.18 + "px" });
    corridor.forEach((e, i) => {
      e.style.width = H * CORRIDOR + 1 + "px"; // the extra pixel stops gaps between them
      e.hidden = (i - 1) * H * CORRIDOR > W;
    });
    placeDoors();
    draw();
  };
  run(g, q => {
    const first = !world.parentNode;
    p = q;
    const card = clueWord(p);
    // The running carries on from word to word, so only the word and the wall change.
    if (first) {
      const arena = arcade(g, p, (clue = card));
      arena.classList.add("station");
      world.append(...streaks.map(s => s.e));
      arena.append(world, ...shade, alien, hero, danger, note);
      g.stage.classList.add("escape");
      addWall();
      g.layout();
      allReady(g.stage).then(() => (g.step = chase));
    } else {
      clue.replaceWith(card);
      clue = card;
      fitClue(clue);
      addWall();
      g.step = chase;
    }
  });
}
