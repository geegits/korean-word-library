/* ---------- Word miner ---------- */
const SWING = 0.5, // how fast the claw swings, in radians a second
  // How far the claw's rope runs in a second, as a part of the arena's height.
  ROPE_SPEED = { down: 0.95, empty: 1.6, full: 0.7 };
const CLAW =
  '<svg viewBox="-24 -4 48 46"><g><path d="M0 2C-20 8-20 28-4 38"/><path d="M0 2C-20 8-20 28-4 38"/></g>' +
  '<g><path d="M0 2C20 8 20 28 4 38"/><path d="M0 2C20 8 20 28 4 38"/></g><circle r="6" cy="2"/></svg>';
// Stands in front of the student's character. The rope comes out of its underside.
const WINCH =
  '<svg viewBox="0 0 160 84"><g fill="#a9622c" stroke="#111" stroke-width="5" stroke-linejoin="round"><path d="M28 78 40 22h12l6 56zM132 78 120 22h-12l-6 56z"/></g>' +
  '<path d="M20 50V32M140 50V32" stroke="#111" stroke-width="13" stroke-linecap="round"/><path d="M20 50V32M140 50V32" stroke="#b9c0c9" stroke-width="5" stroke-linecap="round"/>' +
  '<g stroke="#111" stroke-width="5"><rect x="4" y="42" width="152" height="13" rx="6.5" fill="#b9c0c9"/><rect x="58" y="28" width="44" height="42" rx="7" fill="#f3dca4"/></g>' +
  '<path d="M68 31v36M76 31v36M84 31v36M92 31v36" stroke="#b98a45" stroke-width="3"/>' +
  '<g fill="#c97b3a" stroke="#111" stroke-width="5"><rect x="50" y="22" width="11" height="54" rx="5"/><rect x="99" y="22" width="11" height="54" rx="5"/></g></svg>';
function minerGame(g) {
  g.lives = HEARTS;
  run(g, p => {
    const clue = clueWord(p),
      arena = arcade(g, p, clue),
      hero = artwork(friendPicture(), "digger"),
      miner = el("div", { class: "miner" }, hero, svgEl(WINCH, "winch")),
      soil = el("div", { class: "soil" }),
      claw = svgEl(CLAW, "claw"),
      line = el("div", { class: "line" }),
      tip = el("div", { class: "tip" }, claw, el("i")),
      rope = el("div", { class: "rope" }, line, tip);
    let cards = pickPairs(g, p, innerWidth > innerHeight && innerHeight >= 500 ? 6 : 4).map(pair => {
      const e = pic(pair);
      e.classList.add("flier");
      return { e, pair, tilt: Math.random() * 0.2 - 0.1 };
    });
    let W, H, top, size, reach, short, widest, length;
    let state = "swing",
      angle = 0,
      way = Math.random() < 0.5 ? 1 : -1,
      held = null;
    arena.append(miner, soil, ...cards.map(c => c.e), rope);
    const fit = c => {
      c.e.style.width = c.e.style.height = size + "px";
      draw(c);
    };
    const draw = c => {
      c.e.style.transform = `translate(${c.x - size / 2}px,${c.y - size / 2}px) rotate(${c.tilt}rad)`;
    };
    // The point this far along the rope's line. The rope hangs from the winch, in the middle of the surface.
    const along = far => ({ x: W / 2 + Math.sin(angle) * far, y: top + Math.cos(angle) * far });
    const hang = () => {
      // Stretched, not made longer, so that it needn't be drawn again for every frame.
      line.style.transform = `scaleY(${length / 100})`;
      tip.style.transform = `translateY(${length}px)`;
      rope.style.transform = `translate(${W / 2 - 4}px,${top}px) rotate(${-angle}rad)`;
    };
    // Also when the screen is turned: the pictures are buried again, and the claw lets go of anything it holds.
    g.layout = () => {
      fitClue(clue);
      if (W === arena.clientWidth && H === arena.clientHeight) return;
      W = arena.clientWidth;
      H = arena.clientHeight;
      top = Math.max(44, Math.min(140, H * 0.25));
      size = Math.min(W / (W < H ? 3.4 : 6), (H - top) * (H < 300 ? 0.58 : 0.38), 165);
      miner.style.height = soil.style.top = top + "px";
      bury();
      const wide = Math.max(34, Math.min(62, size * 0.42));
      claw.style.width = wide + "px";
      reach = wide * 0.75;
      length = short = top * 0.12;
      $(".found", arena)?.remove();
      hang();
      if (state === "done") return cards.forEach(fit);
      widest = Math.min(1.4, Math.max(...cards.map(c => Math.abs(c.angle))) + 0.15);
      angle = Math.max(-widest, Math.min(widest, angle));
      state = "swing";
      held = null;
      rope.className = "rope";
      cards.forEach(fit);
      hang();
    };
    // Finds random places where no picture is even partly behind another, making them smaller if it must.
    function bury() {
      for (let tries = 1; !tryToBury(); tries++) if (tries % 40 === 0) size *= 0.94;
    }
    function tryToBury() {
      const done = [];
      for (const c of cards) {
        let ok = false;
        for (let i = 0; i < 40 && !ok; i++) {
          c.x = size * 0.56 + Math.random() * (W - size * 1.12);
          c.y = top + size * 0.62 + Math.random() * (H - top - size * 1.2);
          c.far = Math.hypot(c.x - W / 2, c.y - top);
          c.angle = Math.atan2(c.x - W / 2, c.y - top);
          c.half = Math.asin(Math.min(1, (size * 0.5) / c.far)); // the claw catches it within this angle of its middle
          ok =
            c.far > size * 0.95 &&
            Math.abs(c.angle) < 1.25 &&
            done.every(
              d =>
                Math.max(Math.abs(c.x - d.x), Math.abs(c.y - d.y)) > size * 1.12 &&
                Math.abs(c.angle - d.angle) > c.half + d.half,
            );
        }
        if (!ok) return false;
        done.push(c);
      }
      return true;
    }
    const drop = () => {
      if (g.paused || !g.step || state !== "swing") return;
      state = "down";
      rope.classList.add("busy");
      snd.unwind();
    };
    arena.onpointerdown = e => e.button || drop();
    g.key = k => {
      if (k !== " " && k !== "ArrowDown" && k !== "Enter") return false;
      drop();
      return true;
    };
    g.step = dt => {
      if (state === "swing") {
        // Slows down near each end, like a real swing.
        const room = Math.min(1, (widest - Math.abs(angle)) / 0.25);
        angle += way * dt * SWING * pace(g) * (0.3 + 0.7 * Math.max(0, room));
        if (Math.abs(angle) >= widest) {
          angle = Math.sign(angle) * widest;
          way = -Math.sign(angle);
        }
      } else if (state === "down") {
        length += dt * H * ROPE_SPEED.down;
        const at = along(length + reach);
        held = cards.find(c => Math.hypot(c.x - at.x, c.y - at.y) < size * 0.5);
        if (held || at.x < 0 || at.x > W || at.y > H) {
          state = "up";
          rope.classList.add("shut");
          if (held) snd.grab();
        }
      } else if (state === "up") {
        length = Math.max(short, length - dt * H * (held ? ROPE_SPEED.full : ROPE_SPEED.empty));
        if (held) {
          Object.assign(held, along(length + reach + size * 0.35));
          draw(held);
        }
        if (length === short) arrive();
      }
      hang();
    };
    function arrive() {
      const c = held;
      state = "swing";
      held = null;
      rope.className = "rope";
      if (!c) return;
      const right = c.pair.word === p.word;
      cards = cards.filter(x => x !== c);
      c.e.append(mark(right));
      c.e.classList.add("found");
      g.after(700, () => c.e.remove());
      sayAfter(g, c.pair.word, right);
      if (!right) {
        miss(g, p);
        return;
      }
      state = "done";
      rope.classList.add("busy");
      hit(g, p);
      showClue(clue, p);
      hero.classList.add("cheer");
      g.after(1900, g.nextWord);
    }
    g.layout();
  });
}
