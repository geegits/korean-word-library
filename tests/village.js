// Walks around the 3D map in every way a student can, and checks that it ends up in the right place. test_screens.py runs the routes on
// an upright and a sideways iPad, and the other parts in a window of their own.
const problems = [];
const map = () => document.querySelector(".map");
const places = () => [...document.querySelectorAll(".map .place")];
const open = () => document.querySelector("dialog[open]");
const title = () => open()?.querySelector("h2")?.textContent || "";
const check = (what, right) => right || problems.push(what);
const frames = async n => {
  for (let i = 0; i < n; i++) await new Promise(done => requestAnimationFrame(done));
};
const close = async () => {
  open()?.close();
  await frames(3);
};
// detail is 1 for a tap, and 0 for a keyboard or a screen reader.
const press = (e, detail = 1) => e.dispatchEvent(new MouseEvent("click", { bubbles: true, detail }));
const key = (type, name) => dispatchEvent(new KeyboardEvent(type, { key: name, cancelable: true }));
const shows = async () => {
  await until(() => map() && !map().matches(".loading"));
  await frames(3);
};
const start = async (id = "hanok") => {
  chosen = id;
  menu(sets[0]);
  await shows();
};
// How many times it's drawn, and what was drawn last.
let drawings = 0,
  furthest = 0, // the longest step it takes between two drawings
  last;
const watch = () => {
  const { draw } = village.stage;
  drawings = furthest = 0;
  last = null;
  village.stage.draw = (...all) => {
    drawings++;
    const from = last && walker();
    last = all;
    if (from) furthest = Math.max(furthest, apart(from, walker()));
    draw(...all);
  };
};
// Where the character is: the first of its pieces comes after the places and the plants.
const walker = () => {
  const { at } = last[4].find(t => t.thing === village.friend.body.thing);
  return [at[12], at[14]];
};
// Every building is on the screen, from the top of its roof to its door, and not only its label.
const checkPlaces = when => {
  const [c] = last,
    { width, height } = document.querySelector(".stage").getBoundingClientRect();
  villagePlan(width < height).places.forEach(([x, z], i) => {
    for (const [px, py, pz] of [[x, VILLAGES[village.id].tops[i], z], [x - 3.5, 1, z], [x + 3.5, 1, z], [x, 0, z + 5]]) {
      const [across, down, , far] = [0, 1, 2, 3].map(n => c[n] * px + c[n + 4] * py + c[n + 8] * pz + c[n + 12]);
      if (Math.abs(across / far) > 1 || Math.abs(down / far) > 1) return problems.push(`${GROUPS[i]} is partly off the screen: ${when}`);
    }
  });
};
// Whether it stops drawing, once anything that was still moving has finished.
const rests = async () => {
  for (let i = 0; i < 40; i++) {
    drawings = 0;
    await frames(10);
    if (!drawings) return true;
  }
  return false;
};
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const point = (type, x, y, on = document.querySelector(".stage")) =>
  on.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, isPrimary: true, clientX: x, clientY: y }));
const middle = () => {
  const b = map().getBoundingClientRect();
  return [b.left + b.width / 2, b.top + b.height / 2];
};

// The labels stay on the map, and off each other. where: what was just walked to.
const checkLabels = where => {
  const box = map().getBoundingClientRect(),
    labels = places().map(b => b.getBoundingClientRect());
  for (const [k, a] of labels.entries()) {
    if (a.left < box.left || a.right > box.right || a.top < box.top || a.bottom > box.bottom) problems.push(`At ${where}, the label for ${GROUPS[k]} isn't on the map`);
    for (const b of labels.slice(k + 1))
      if (a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom) problems.push(`At ${where}, the label for ${GROUPS[k]} is on another one`);
  }
};

muted = true;
await until(() => document.querySelector(".friends button"));
Element.prototype.setPointerCapture = () => {}; // it takes only real fingers
if (DEVICE.part !== "slow") TOO_SLOW.stop = Infinity; // a busy Mac isn't a slow device

const PARTS = {
  // From every place to every other one.
  async routes() {
    sets[0].last = "quiz"; // which makes that place's label bigger
    await start();
    watch();
    race(3);
    for (const i of [0, 1, 2, 3, 0, 2, 1, 3, 2, 0, 3, 1, 0]) {
      press(places()[i]);
      check(`${GROUPS[i]} should be walked to, not opened at once`, !open());
      check(`Can't walk to ${GROUPS[i]}`, await soon(open));
      check(`${title()} opened, not ${GROUPS[i]}`, title() === GROUPS[i]);
      checkLabels(GROUPS[i]);
      checkPlaces(GROUPS[i]);
      check(`It jumps ${furthest.toFixed(1)} on the way to ${GROUPS[i]}`, furthest < 4);
      await close();
      check(`${GROUPS[i]} opens again by itself`, !open());
    }
  },
  // Every style has a village of its own. They're all laid out in the same way, so two places in each are enough.
  async styles() {
    race(3);
    for (const id of Object.keys(THEMES)) {
      await start(id);
      check(`${id} doesn't have a village`, hasVillage() && village.id === id && !!document.querySelector(".stage"));
      watch();
      for (const i of [3, 0]) {
        press(places()[i]);
        check(`Can't walk to ${GROUPS[i]} in ${id}`, (await soon(open)) && title() === GROUPS[i]);
        checkLabels(`${GROUPS[i]} in ${id}`);
        checkPlaces(`${GROUPS[i]} in ${id}`);
        await close();
      }
      // The whole village is drawn for every step, so its shapes can't have too many corners. A triangle has three.
      const things = [...new Set([...village.places, ...village.plants, ...[village.friend.body, village.friend.head, ...village.friend.legs, ...village.friend.arms].map(p => p.thing)])],
        triangles = things.reduce((sum, t) => sum + t.solid / 3, 0);
      check(`${id} has ${triangles} triangles, which is too many`, triangles <= 26000);
    }
  },
  async controls() {
    await start();
    watch();
    // A second tap, a keyboard and a screen reader don't wait for the walk.
    press(places()[3]);
    await frames(5);
    check("One tap opens a place at once", !open());
    press(places()[3]);
    check("A second tap doesn't open it at once", title() === GROUPS[3]);
    await close();
    press(places()[0], 0);
    check("A keyboard doesn't open a place at once", title() === GROUPS[0]);
    // Arrow keys do nothing behind a window, and neither does anything else.
    await frames(3);
    const before = walker();
    drawings = 0;
    key("keydown", "ArrowRight");
    await frames(8);
    check("Something moves behind a window", !drawings && apart(before, walker()) < 0.01);
    key("keyup", "ArrowRight");
    await close();
    key("keydown", "ArrowDown");
    await frames(15);
    check("An arrow key doesn't walk", walker()[1] > before[1] + 0.5);
    key("keyup", "ArrowDown");
    // Dragging walks for as long as the finger's there. Real ones are "lost" by what they touched, once the map takes them over.
    const [x, y] = middle(),
      from = walker();
    point("pointerdown", x, y);
    point("pointermove", x + 45, y);
    point("lostpointercapture", x + 45, y);
    await frames(20);
    check("A drag doesn't walk", walker()[0] > from[0] + 1);
    check("The circle under a finger doesn't show", document.querySelector(".stick").matches(".on"));
    point("pointerup", x + 45, y);
    check("The circle stays after a drag", !document.querySelector(".stick").matches(".on"));
    // Letting go outside the map isn't a tap.
    race(2);
    await still();
    const stood = walker(),
      { bottom } = map().getBoundingClientRect();
    point("pointerdown", x, bottom - 10);
    point("pointerup", x, bottom + 10, document.body);
    drawings = 0;
    await frames(10);
    check("Letting go outside the map walks", !drawings && apart(stood, walker()) < 0.01);
    // Once everything's still, nothing's drawn.
    check("It never stops drawing", await still());
    check("It's drawn off the edge of the land", await edges());
    // A tap on a building itself, from the place beside it.
    press(places()[0], 0);
    await frames(3);
    await close();
    const label = places()[1].getBoundingClientRect();
    point("pointerdown", label.left + label.width / 2, label.bottom + 40);
    point("pointerup", label.left + label.width / 2, label.bottom + 40);
    check("A tap on a building doesn't go there", (await soon(open)) && title() === GROUPS[1]);
  },
  // Into a game and back, to other styles, and round the other way.
  async changes() {
    await start();
    const { doors } = layVillage(map().clientWidth < map().clientHeight), // before it counts what's kept
      { stage } = village,
      { keep, free } = stage,
      held = new Set();
    stage.keep = (...all) => {
      const thing = keep(...all);
      held.add(thing);
      return thing;
    };
    stage.free = thing => (held.delete(thing), free(thing));
    for (let i = 0; i < 6; i++) {
      play(sets[0], "quiz");
      check("The map keeps its memory during a game", stage.canvas.width === 1 && !held.size);
      sets[0].last = "quiz"; // as if it had been started
      leaveGame(G);
      await shows();
      watch();
      dispatchEvent(new Event("pageshow"));
      const { group } = GAMES.quiz;
      check("The list isn't open again after a game", title() === group);
      await close();
      check("The place just played isn't the one a keyboard would choose", document.activeElement === places()[GROUPS.indexOf(group)]);
      check("The map is blank after a game", stage.canvas.width > 1 && stage.canvas.parentNode === map());
      const door = doors[GROUPS.indexOf(group)];
      check("The character isn't where the student last played", apart(walker(), [door[0], door[2]]) < 0.1);
    }
    // Another window in the middle of a walk stops it, and it can be started again.
    press(places()[0]);
    await frames(10);
    showVersion();
    await frames(3);
    await close();
    press(places()[0]);
    check("A place opens at once after a window has been closed", !open());
    check("Can't walk after a window has been closed", (await soon(open)) && title() === GROUPS[0]);
    await close();
    map().style.cssText = "flex: none; width: 380px; height: 520px";
    await until(() => stage.canvas.clientWidth < 400);
    await frames(3);
    press(places()[3]);
    check("Can't walk after the device is turned", (await soon(open)) && title() === GROUPS[3]);
    await close();
    // Only one style's village is kept at a time.
    await start("jeju");
    check("The village keeps memory in another style", !held.size && stage.lost);
    check("Another style should have its own village", document.querySelectorAll(".stage").length === 1 && village.id === "jeju");
    await start();
    check("The village doesn't come back", document.querySelectorAll(".stage").length === 1 && village.id === "hanok");
    // Straight on to something else, before the village has been made.
    levelsPage();
    village.close();
    chosen = "hanok";
    menu(sets[0]);
    check("It should take a moment to make", !village.ready);
    levelsPage();
    await village.made;
    await frames(3);
    check("The village shows up on another page", !document.querySelector(".stage"));
  },
  // A device that takes the drawing away gets a new one twice, then the drawn map.
  async lost() {
    await start();
    // The first time, it's lost while it's still being made.
    levelsPage();
    village.close();
    menu(sets[0]);
    check("It should take a moment to make", !village.ready);
    village.stage.canvas.getContext("webgl").getExtension("WEBGL_lose_context").loseContext();
    await shows();
    for (let i = 0; i < 2; i++) {
      const { stage } = village;
      check("The village isn't made again", stage.canvas.parentNode === map());
      stage.canvas.getContext("webgl").getExtension("WEBGL_lose_context").loseContext();
      await until(() => village.stage !== stage || noVillages);
      await shows();
    }
    check("The memory isn't given back", village.stage.lost);
    check("The drawn map doesn't take over", !document.querySelector(".stage") && document.querySelectorAll(".map .building").length === 4);
    press(places()[2]);
    check("The drawn map doesn't open a place", title() === GROUPS[2]);
  },
  // Nor does a device that's far too slow have to keep it.
  async slow() {
    await start();
    race(12);
    key("keydown", "ArrowDown");
    key("keydown", "ArrowRight");
    const turn = setInterval(() => {
      for (const k of ["ArrowRight", "ArrowLeft"]) key("keyup", k);
      key("keydown", (slowly = !slowly) ? "ArrowLeft" : "ArrowRight");
    }, 100);
    let slowly = false;
    check("A slow device keeps the 3D map", await soon(() => noVillages));
    clearInterval(turn);
    await shows();
    check("The drawn map doesn't take over", document.querySelectorAll(".map .building").length === 4);
  },
  // A device without WebGL never sees it.
  // Nobody can walk behind a building, where it would hide them, and there's a way to every place from beside one.
  async behind() {
    await start();
    watch();
    const old = changedAt;
    press(places()[0], 0);
    check("A quick extra tap can start a game", changedAt > old);
    await close();
    const go = async (name, there) => {
      key("keydown", name);
      await soon(there);
      key("keyup", name);
    };
    await go("ArrowRight", () => walker()[0] > -3.2);
    await go("ArrowUp", () => walker()[1] < -14.5);
    check("It can't walk beside the school", walker()[1] < -14);
    key("keydown", "ArrowLeft");
    await frames(80);
    key("keyup", "ArrowLeft");
    check(`It's behind the school, at ${walker()}`, walker()[0] > -4.8);
    furthest = 0;
    press(places()[3]);
    check("Can't walk from beside the school", (await soon(open)) && title() === GROUPS[3]);
    check(`It jumps ${furthest.toFixed(1)} from beside the school`, furthest < 2);
    await close();
    // A finger that stays in the middle after dragging has nothing to draw.
    const [x, y] = middle();
    point("pointerdown", x, y);
    point("pointermove", x + 45, y);
    await frames(5);
    point("pointermove", x, y);
    check("It's drawn all the time while a finger stays still", await rests());
    drawings = 0;
    point("pointermove", x + 45, y);
    await frames(10);
    check("It doesn't walk on when the finger moves again", drawings > 3);
    point("pointerup", x + 45, y);
  },
  async throws() {
    HTMLCanvasElement.prototype.getContext = () => {
      throw new Error("The device's own fault");
    };
    for (let again = 0; again < 2; again++) {
      await start();
      check("The drawn map doesn't take over from an error", await soon(() => document.querySelectorAll(".map .building").length === 4));
    }
  },
  async without() {
    HTMLCanvasElement.prototype.getContext = () => null;
    await start();
    await until(() => document.querySelector(".map .building"));
    await shows();
    check("The drawn map doesn't take over", document.querySelectorAll(".map .building").length === 4 && noVillages);
  },
};
// Whether it stops being drawn. It's still waving, and gliding to a stop, for a while.
async function still() {
  for (let i = 0; i < 60; i++) {
    drawings = 0;
    await frames(10);
    if (!drawings) return true;
  }
  return false;
}
// Holding an arrow key for a long time leaves the character on the land.
async function edges() {
  const { land } = layVillage(map().clientWidth < map().clientHeight);
  for (const k of ["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"]) {
    key("keydown", k);
    await frames(70);
    key("keyup", k);
    await close();
    if (outOnLand(land, ...walker()) > 1) return false;
  }
  return true;
}
await PARTS[DEVICE.part]();
return { problems };
