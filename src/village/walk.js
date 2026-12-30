/* ---------- a map to walk around, in 3D ---------- */
// Some styles have a village instead of a drawn map. The student's character walks to one of the four places, and the games there open.
// They can drag anywhere, use the arrow keys, or tap a place or the ground. Tapping a place again while on the way opens it at once,
// and so does choosing it with a keyboard or a screen reader, or when the device is set to reduce motion.
// If a device can't draw it, or is too slow, it gets the drawn map, which every style still has. The village fills the box called .map, and
// only the labels are HTML. Nothing is drawn while everything's still, or behind a window.
const VILLAGES = { moon: moonVillage, hanok: hanokVillage, palace: palaceVillage, river: riverVillage, night: nightVillage, jeju: jejuVillage, admiral: admiralVillage, sejong: sejongVillage, puppy: puppyVillage, cat: catVillage, jungle: jungleVillage, soccer: soccerVillage };
let noVillages = false; // once one hasn't worked, until the site is opened again
let hasWalked = false; // so the hint is shown only until then
let losses = 0; // how many times the device has taken the drawing away
let leaveVillage = () => {}; // takes down the map that's open, if any. stopGame calls it whenever the page changes.
const hasVillage = (id = theme) => Object.hasOwn(VILLAGES, id) && !noVillages;

// The village for one style, made once and kept, as students come back to the map after every game. It's made in small steps, so that
// nothing freezes, and before the map opens if there's time. ready: whether it's all there.
let village = null;
function readyVillage(id = theme) {
  if (village?.id === id && !village.stage?.lost) return village.made;
  if (village?.stage && !village.stage.lost) village.close();
  const v = (village = { id, ready: false, stage: null }),
    { places, plants, friend } = VILLAGES[id],
    step = async () => {
      await new Promise(next => setTimeout(next));
      if (v.stage.lost) throw new Error("The device took the drawing away");
    };
  try {
    v.stage = openStage(() => v.lost?.());
  } catch {} // the same as a device that can't show 3D, so the drawn map shows instead
  if (!v.stage) return (v.made = Promise.reject(new Error("WebGL doesn't work here")));
  const keep = solid => v.stage.keep(solid.pack());
  v.close = () => {
    v.stage.lost = true;
    v.stage.canvas.remove();
    v.stage.quit();
  };
  v.made = (async () => {
    v.places = [];
    for (const make of places) {
      v.places.push(keep(make()));
      await step();
    }
    v.plants = [];
    for (const { make } of plants) {
      v.plants.push(keep(make()));
      await step();
    }
    const kept = new Map(),
      piece = ({ solid, at }) => ({ thing: kept.get(solid) || kept.set(solid, keep(solid)).get(solid), at }),
      { body, head, legs, arms, wave = 2 } = friend();
    v.friend = { body: piece(body), head: piece(head), legs: legs.map(piece), arms: arms.map(piece), wave };
    if (!v.stage.isFine()) throw new Error("There isn't enough memory");
    v.ready = true;
  })();
  return v.made;
}

// Where everything goes, as [x, z], for a map that's taller than it is wide, or not. land: half its width and length, and its middle.
const villagePlan = tall =>
  tall
    ? { places: [[-5.4, -19], [5.4, -8], [-5.4, 3], [5.4, 14]], land: [12, 26, 0.5], front: 5.9, start: [1.2, -1], plants: 20, treesTo: 17 }
    : { places: [[-8.8, -11], [9.2, -11], [-12.2, 5.6], [11.6, 5.6]], land: [19.5, 18, 0.2], front: 6.4, start: [2, 1.4], plants: 24, treesTo: 4 };
// The land is a rectangle with very round corners. This is how far out a place is: 1 is the edge.
const outOnLand = ([across, along, middle], x, z) => (Math.abs(x / across) ** 3.4 + Math.abs((z - middle) / along) ** 3.4) ** (1 / 3.4);

// Lays out the village: the land with its path, where the plants grow, and what a character can't walk through.
function layVillage(tall) {
  const look = VILLAGES[village.id],
    plan = villagePlan(tall),
    { land, front } = plan,
    doors = plan.places.map(([x, z]) => [x, 0, z + 4.1]),
    r = plan.places.map(([x, z]) => [x, 0, z + front]),
    line = tall
      ? [r[0], [0.2, 0, -14], [0, 0, -5], [r[1][0] - 0.6, 0, r[1][2]], [2, 0, -2], [-0.2, 0, 6], r[2], [-1, 0, 9.5], [0, 0, 16.5], r[3]]
      : [r[0], [0, 0, -4.9], [r[1][0] - 0.6, 0, r[1][2]], [5.5, 0, -2.6], [0.5, 0, -0.4], [-3.6, 0, 3.6], [-6, 0, 9.6], r[2], [0, 0, 12.6], r[3]],
    road = smoothLine(line, 160),
    shore = (k, waves = 0) =>
      Array.from({ length: 96 }, (_, i) => {
        const a = (i / 96) * Math.PI * 2,
          [c, s] = [Math.cos(a), Math.sin(a)],
          far = k / (Math.abs(c) ** 3.4 + Math.abs(s) ** 3.4) ** (1 / 3.4) + waves * Math.sin(a * 9);
        return [c * land[0] * far, s * land[1] * far + land[2]];
      });
  const ground = new Solid(0).slab(shore(1), 0, look.grass);
  for (const [half, y, color] of [[1.42, 0.03, look.verge], [1.2, 0.06, look.path]]) {
    ground.path(road, half, y, color);
    doors.forEach((d, i) => ground.path([r[i], partWay(r[i], d, 0.5), d], half, y + 0.005, color));
  }
  doors.forEach(([x, , z], i) => ground.disc(1.08, 0.08, [0xc72a78, 0x1757b8, 0x1c7a38, 0xb85200][i], [x, z], 0.78));
  const around = new Solid(0.12)
    .slab(shore(1.16, 0.012), -1.75, look.foam[0])
    .slab(shore(1.1, 0.012), -1.7, look.foam[1])
    .slab(shore(1), 0, null, 0.55, look.bank, 0.1)
    .slab(shore(0.998), -0.5, null, 1.5, look.earth, 0.1);

  const blocks = plan.places.map(([x, z]) => ({ x, z: z + 0.1, w: 4.2, d: 2.75 })),
    plants = [];
  // Always the same scatter for the same shape, so nothing jumps about.
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    near = (p, x, z, far) => Math.hypot(p[0] - x, p[2] - z) < far;
  for (let tries = 0; tries < 900 && plants.length < plan.plants; tries++) {
    const x = (random() * 2 - 1) * land[0],
      z = (random() * 2 - 1) * land[1] + land[2],
      kind = plants.length % look.plants.length,
      { room, tall: high, size: usual = 1 } = look.plants[kind];
    if (outOnLand(land, x, z) > 0.9 || road.some(p => near(p, x, z, 2.9)) || doors.some(p => near(p, x, z, 3.4))) continue;
    if (blocks.some(b => (b.r ? Math.hypot(b.x - x, b.z - z) < 3.3 : Math.abs(b.x - x) < b.w + 1.4 && Math.abs(b.z - z) < b.d + 1.3))) continue;
    // Nothing that would hide a place or the path behind it.
    if (high && (z > plan.treesTo || road.some(([a, , b]) => Math.abs(a - x) < 3 && z > b && z < b + 7))) continue;
    if (high && plan.places.some(([a, b]) => Math.abs(a - x) < 5.5 && z > b && z < b + 9)) continue;
    const size = (0.85 + random() * 0.3) * usual;
    plants.push({ thing: village.plants[kind], at: placed([x, 0, z], [0, random() - 0.5, 0], size) });
    blocks.push({ x, z, r: room * size });
  }
  // Nobody can walk where a building would hide them, but the path stays open. If that reaches the edge of the land, there's no way out at the back.
  plan.places.forEach((_, i) => {
    const b = blocks[i],
      back = b.z - b.d;
    let hidden = Math.max(0, look.tops[i] - 1.8) / Math.tan(tall ? 0.78 : 0.68);
    const isInTheWay = ([x, , z]) => Math.abs(x - b.x) < b.w + WALKER + 0.2 && z < back && z > back - hidden - WALKER - 0.2;
    while (hidden > 0 && [...road, ...doors].some(isInTheWay)) hidden -= 0.2;
    hidden = Math.max(0, hidden);
    b.d += hidden / 2;
    b.z -= hidden / 2;
    b.closed = outOnLand(land, b.x, b.z - b.d - WALKER) > 0.9;
  });
  return { ...plan, doors, road, blocks, plants, ground: village.stage.keep(ground.pack()), around: village.stage.keep(around.pack()) };
}

const TOO_SLOW = { blur: 42, stop: 80 }; // how many milliseconds between drawings before it's less sharp, and before it gives up
const WALKER = 0.55; // how wide the character is, from its middle

// Fills the map. places: the button for each place. started: the place the student last played at, or -1. arrive: opens a place's games.
// failed: shows the drawn map instead.
function walkMap(map, places, started, arrive, failed) {
  map.classList.add("walk", "loading");
  const { tops, friend: _, size: friendSize, sea } = VILLAGES[theme],
    stick = el("div", { class: "stick" }, el("i")),
    hint = el("p", { class: "walk-hint" }, isPhoneOrTablet() ? "Drag or tap to walk." : "Click, drag or use the arrow keys to walk."),
    left = new AbortController(), // stops listening when the map has gone
    keys = new Set(),
    isPaused = () => !!document.querySelector("dialog[open]"); // nothing moves behind a window
  let w = 0,
    h = 0,
    tall,
    v, // the village
    town, // how it's laid out here
    pos = [0, 0, 0],
    facing = 0,
    target = null, // the points still to walk through, with place: the one it ends at
    drag = null,
    armed = true, // whether walking into a doorway opens it. Not for the one the character's standing in.
    strides = 0,
    going = 0, // 0 is standing and 1 is walking, and in between while it changes
    stuck = 0,
    waving = 4, // seconds left
    aim = null, // what the camera looks at
    pops = [0, 0, 0, 0],
    raf = 0,
    before = 0,
    sharp = 2, // the most dots to draw for each pixel. Slow devices get fewer.
    watch = { time: 0, frames: 0, slow: 0 };
  map.append(stick);
  if (!hasWalked) map.append(hint);

  /* walking */
  const walked = () => {
    hasWalked = true;
    waving = 0;
    hint.classList.add("gone");
  };
  const isBlocked = (x, z, room) =>
    town.blocks.some(b => (b.r ? Math.hypot(x - b.x, z - b.z) < b.r + room : Math.abs(x - b.x) < b.w + room && Math.abs(z - b.z) < b.d + room));
  const apart = (a, b) => Math.hypot(a[0] - b[0], a[2] - b[2]);
  const isClear = (a, b) => {
    const n = Math.ceil(apart(a, b) / 0.4);
    for (let i = 1; i < n; i++) {
      const [x, , z] = partWay(a, b, i / n);
      if (isBlocked(x, z, WALKER + 0.05)) return false;
    }
    return true;
  };
  // The way to the path from anywhere on the land, around whatever's between: small steps in every direction, until one gets there.
  function wayOut() {
    const step = 0.7,
      came = new Map([["0,0", null]]),
      next = [[0, 0]],
      spot = ([i, j]) => [pos[0] + i * step, 0, pos[2] + j * step];
    for (const at of next) {
      const here = spot(at);
      if (town.road.some(q => apart(q, here) < 0.9 && isClear(here, q))) {
        const way = [];
        for (let k = at; came.get(k + ""); k = came.get(k + "")) way.unshift(spot(k));
        return way;
      }
      for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const to = [at[0] + i, at[1] + j],
          [x, , z] = spot(to);
        if (came.has(to + "") || isBlocked(x, z, WALKER + 0.01) || outOnLand(town.land, x, z) > 0.98) continue;
        came.set(to + "", at);
        next.push(to);
      }
    }
    return [];
  }
  // Straight there if nothing's in the way, or else along the path, cutting every corner it can. It runs if it's far, so that it never takes long.
  function route(to) {
    let list = [to];
    if (!isClear(pos, to)) {
      const nearest = p => town.road.reduce((best, q, i) => (apart(q, p) < apart(town.road[best], p) ? i : best), 0),
        toRoad = wayOut(),
        [a, b] = [nearest(toRoad.at(-1) || pos), nearest(to)],
        way = a < b ? town.road.slice(a, b + 1) : town.road.slice(b, a + 1).reverse();
      way.unshift(...toRoad);
      way.push(to);
      list = [];
      for (let from = pos, i = 0; i < way.length; ) {
        let j = way.length - 1;
        while (j > i && !isClear(from, way[j])) j--;
        list.push((from = way[j]));
        i = j + 1;
      }
    }
    list.speed = Math.max(11, list.reduce(([far, from], p) => [far + apart(from, p), p], [0, pos])[0] / 2.2);
    stuck = 0;
    return list;
  }
  function enter(i) {
    target = null;
    armed = false;
    keys.clear();
    letGo();
    arrive(i);
  }
  function goTo(i, now) {
    if (!town) return arrive(i);
    walked();
    const door = town.doors[i];
    if (now || calm() || target?.place === i || apart(pos, door) < 1.2) {
      pos = [...door];
      facing = 0;
      enter(i);
    } else {
      armed = true;
      target = route(door);
      target.place = i;
    }
    wake();
  }
  places.forEach((b, i) => b.addEventListener("click", e => goTo(i, !e.detail)));

  function step(dt) {
    let x = 0,
      z = 0;
    for (const k of keys) {
      x += WAYS[k][0];
      z += WAYS[k][1];
    }
    if (drag?.on) [x, z] = drag.to;
    if (target) {
      while (target.length > 1 && apart(target[0], pos) < 0.6 && (apart(target[0], pos) < 0.15 || isClear(pos, target[1]))) target.shift();
      [x, , z] = minus(target[0], pos);
      // A step never goes past the point it's for, and the last one ends exactly there. If something's in the way after all, a place
      // that was tapped still opens.
      const { place, speed } = target,
        caught = stuck > 0.4;
      if (caught || (target.length === 1 && Math.hypot(x, z) < Math.max(0.2, speed * dt))) {
        if (!caught || place !== undefined) pos = [...target.at(-1)];
        target = null;
        x = z = 0;
        if (place !== undefined) return enter(place);
      }
    }
    const far = Math.hypot(x, z),
      walks = far > (target ? 0 : 0.12),
      speed = target ? target.speed : 11 * (drag?.on ? Math.min(1, far * 1.15) : 1);
    let to = 0; // it turns to face the student when it stops
    if (walks) {
      const was = pos;
      const long = target ? Math.min(far, speed * dt) : speed * dt;
      pos = [pos[0] + (x / far) * long, 0, pos[2] + (z / far) * long];
      keepClear();
      if (target && apart(was, pos) < speed * dt * 0.2) stuck += dt;
      to = Math.atan2(x, z);
    }
    const turn = Math.atan2(Math.sin(to - facing), Math.cos(to - facing));
    facing += turn * (calm() ? 1 : Math.min(1, dt * (walks ? 14 : 6)));
    going += ((walks ? 1 : 0) - going) * Math.min(1, dt * 12);
    strides += dt * Math.min(15, speed * 1.2);
    waving = Math.max(0, waving - dt);
    let busy = walks || going > 0.01 || Math.abs(turn) > 0.01 || (waving > 0 && !calm());
    if (pop(Math.min(1, dt * 9))) busy = true;
    if (!armed && town.doors.every(d => apart(d, pos) > 1.9)) armed = true;
    const here = armed && !target && walks ? town.doors.findIndex(d => apart(d, pos) < 0.95) : -1;
    if (here >= 0) enter(here);
    return busy;
  }
  // The place that's close by gets a little bigger. share: how much of the way there. Says whether there's more to come.
  function pop(share) {
    town.doors.forEach((d, i) => {
      const near = apart(d, pos) < 4.6;
      places[i].classList.toggle("near", near);
      pops[i] += ((near && !calm() ? 1 : 0) - pops[i]) * share;
    });
    return pops.some(p => p > 0.01 && p < 0.99);
  }
  // Out of anything solid, and off the edge of the land.
  function keepClear() {
    let [x, , z] = pos;
    for (const b of town.blocks) {
      const [dx, dz] = [x - b.x, z - b.z];
      if (b.r) {
        const far = Math.hypot(dx, dz) || 1,
          least = b.r + WALKER;
        if (far < least) [x, z] = [b.x + (dx / far) * least, b.z + (dz / far) * least];
      } else {
        const [ox, oz] = [b.w + WALKER - Math.abs(dx), b.d + WALKER - Math.abs(dz)];
        if (ox > 0 && oz > 0) ox < oz || (b.closed && dz < 0) ? (x += Math.sign(dx) * ox) : (z += Math.sign(dz) * oz);
      }
    }
    const out = outOnLand(town.land, x, z) / 0.95;
    if (out > 1) [x, z] = [x / out, (z - town.land[2]) / out + town.land[2]];
    pos = [x, 0, z];
  }

  /* the camera */
  let stand = null; // worked out again when the map changes size
  let camera, eye, pitch, lens; // lens: half of how much it sees up and down. A wide map is seen from further away, so that nothing leans.
  // follow: how much of the way to where it should be, so that it glides there. Says whether it's still moving.
  // How far back the camera is, and how far down the map it can look, so that every place stays in sight.
  function standBack() {
    const shape = w / h,
      [s, c] = [Math.sin(pitch), Math.cos(pitch)],
      label = Math.max(...places.map(b => b.size?.height || 0)),
      [top, bottom] = [1 - (2 * (label + 6)) / h, 1 - 12 / h];
    // From here, a point is on the screen while the camera looks at a z between these two.
    const latest = ([, y, z], far) => (top * lens * (far - (y - 1.5) * s - z * c) - (y - 1.5) * c + z * s) / (s - top * lens * c),
      earliest = ([, y, z], far) => (-bottom * lens * (far - (y - 1.5) * s - z * c) - (y - 1.5) * c + z * s) / (s + bottom * lens * c);
    const roofs = town.places.map(([x, z], i) => [x, tops[i], z]),
      steps = town.doors.map(([x, , z]) => [x, 0, z + 1]);
    let far = Math.max((tall ? 22.5 : 41) / (2 * lens * shape), (tall ? 26 : 22) / (2 * lens)),
      from,
      to;
    for (let n = 0; n < 40; n++, far *= 1.02) {
      from = Math.max(...steps.map(p => earliest(p, far)));
      to = Math.min(...roofs.map(p => latest(p, far)));
      const wide = roofs.every(([x, y, z]) => Math.abs(x) + 4.6 < lens * shape * (far - (y - 1.5) * s - (z - from) * c));
      if (from <= to && wide) break;
    }
    return { far, from, to, latest, earliest };
  }
  function look(follow) {
    const shape = w / h;
    pitch = tall ? 0.78 : 0.68;
    lens = Math.min(0.27, 0.34 / shape);
    stand ||= standBack();
    const { far } = stand,
      seen = 2 * far * lens,
      // The more of the land that's already on the screen, the less the camera has to follow.
      share = Math.max(0.25, Math.min(tall ? 0.95 : 0.5, 1 - (seen - 14) / 40)),
      middle = town.land[2],
      within = (z, from, to) => Math.max(Math.min(z, to), from),
      places = within(middle + (pos[2] - middle) * share + (tall ? 1.5 : 0), stand.from, stand.to),
      // How far to each side a point can be from the middle of the screen.
      side = ([, y, z], a) => lens * shape * (far - (y - 1.5) * Math.sin(pitch) - (z - a) * Math.cos(pitch)),
      // The character matters most, if it's walking near the edge of the land.
      down = within(places, stand.earliest([0, 0, pos[2] + 0.8], far), stand.latest([0, 3.2, pos[2]], far)),
      rooms = town.places.map(([x, z], i) => [x, side([x, tops[i], z], down) - 4.4]),
      across = within(pos[0] * (tall ? 0.12 : 0.3), Math.max(...rooms.map(([x, r]) => x - r)), Math.min(...rooms.map(([x, r]) => x + r))),
      own = side(pos, down) - 1.2,
      to = [within(across, pos[0] - own, pos[0] + own), 1.5, down];
    aim = aim && !calm() ? partWay(aim, to, Math.min(1, follow)) : to;
    const [s, c] = [Math.sin(pitch), Math.cos(pitch)];
    eye = [aim[0], aim[1] + s * far, aim[2] + c * far];
    const near = Math.max(4, far - 45),
      end = far + 110,
      f = 1 / lens,
      flat = [f / shape, 0, 0, 0, 0, f, 0, 0, 0, 0, (end + near) / (near - end), -1, 0, 0, (2 * end * near) / (near - end), 0],
      place = [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, -eye[0], eye[2] * s - eye[1] * c, -eye[1] * s - eye[2] * c, 1];
    camera = combined(flat, place);
    return apart(aim, to) > 0.02;
  }
  // Where a point in the village is on the map.
  function onMap([x, y, z]) {
    const [a, b, , d] = [0, 1, 2, 3].map(i => camera[i] * x + camera[i + 4] * y + camera[i + 8] * z + camera[i + 12]);
    return [((a / d + 1) / 2) * w, ((1 - b / d) / 2) * h];
  }
  function draw() {
    const { stage, friend } = v,
      moves = !calm(),
      swing = moves ? Math.sin(strides) * going : 0,
      // Without legs, it rocks from side to side, and keeps its arms still.
      [stride, rock] = friend.legs.length ? [swing, 0] : [0, swing * 0.16],
      root = placed([pos[0], 0.06 + (moves ? Math.abs(Math.sin(strides)) * 0.14 * going : 0), pos[2]], [0, facing, rock], friendSize),
      wave = moves ? Math.min(1, waving, (4 - waving) * 3) * (1 - going) : 0,
      piece = ({ thing, at }, turn) => ({ thing, at: combined(root, placed(at, turn)) });
    // Only what's on the screen, or whose shadow could be.
    const isNear = ({ at }, wide) => {
      const [x, y] = onMap([at[12], 1, at[14]]),
        room = (wide * h) / (2 * lens * Math.hypot(eye[1], eye[2] - at[14]));
      return x > -room && x < w + room && y > -room && y < h + room;
    };
    stage.draw(camera, sea, { thing: town.ground }, [{ thing: town.around }], [
      ...town.places.map(([x, z], i) => ({ thing: v.places[i], at: placed([x, 0, z], undefined, 1 + pops[i] * 0.05) })).filter(t => isNear(t, 11)),
      ...town.plants.filter(t => isNear(t, 6)),
      piece(friend.body),
      piece(friend.head, [0, 0, swing * 0.05]),
      ...friend.legs.map((leg, i) => piece(leg, [swing * (i ? 0.85 : -0.85), 0, 0])),
      piece(friend.arms[0], [stride * 0.8, 0, 0]),
      piece(friend.arms[1], [-stride * 0.8, 0, wave * (friend.wave + Math.sin(waving * 9) * 0.25)]),
    ]);
    const labels = places.map((b, i) => {
      const [across, down] = onMap([town.places[i][0], tops[i], town.places[i][1]]);
      return { ...b.size, x: across - b.size.width / 2, y: down - b.size.height };
    });
    const keepOn = l => {
      l.x = Math.max(6, Math.min(w - l.width - 6, l.x));
      l.y = Math.max(6, Math.min(h - l.height - 6, l.y));
    };
    labels.forEach(keepOn);
    // Two labels on top of each other, as on a wide phone, move apart the shorter way.
    for (let again = 0; again < 6; again++)
      labels.forEach((a, i) => {
        for (const b of labels.slice(i + 1)) {
          const across = (a.width + b.width) / 2 + 4 - Math.abs(a.x + a.width / 2 - b.x - b.width / 2),
            down = (a.height + b.height) / 2 + 4 - Math.abs(a.y + a.height / 2 - b.y - b.height / 2);
          if (across <= 0 || down <= 0) continue;
          const [k, size, much] = across < down ? ["x", "width", across] : ["y", "height", down],
            way = a[k] + a[size] / 2 < b[k] + b[size] / 2 ? 0.5 : -0.5;
          a[k] -= much * way;
          b[k] += much * way;
          keepOn(a);
          keepOn(b);
        }
      });
    places.forEach((b, i) => (b.style.transform = `translate(${Math.round(labels[i].x)}px, ${Math.round(labels[i].y)}px)`));
  }

  /* when to draw */
  const isShowing = () => map.isConnected && w > 0 && !!town && !v.stage.lost;
  function wake() {
    if (raf || !isShowing()) return;
    before = watch.time = watch.frames = 0;
    raf = requestAnimationFrame(frame);
  }
  function rest() {
    cancelAnimationFrame(raf);
    raf = 0;
    target = null;
    keys.clear();
    letGo();
  }
  function frame(now) {
    raf = 0;
    if (!isShowing()) return;
    if (isPaused()) {
      // A window has opened, so everything goes straight to where it was heading, and stays there.
      rest();
      going = waving = facing = 0;
      pop(1);
      look(1);
      return draw();
    }
    const dt = before ? Math.min(0.05, Math.max(0.001, (now - before) / 1000)) : 1 / 60;
    if (before && going > 0.5 && tooSlow(now - before)) return giveUp();
    before = now;
    const busy = step(dt),
      follows = look(dt * 4);
    draw();
    if (busy || follows || isPaused()) raf = requestAnimationFrame(frame);
  }
  // Looks at how long the drawing takes while the character walks, a second at a time. Two slow seconds make the picture less sharp, twice
  // at most. Says so if it's still far too slow after that. A device that's saving power draws every 33 ms, which is fine.
  function tooSlow(ms) {
    watch.time += ms;
    watch.frames++;
    if (watch.time < 1000) return false;
    const each = watch.time / watch.frames;
    watch = { time: 0, frames: 0, slow: each > TOO_SLOW.blur ? watch.slow + 1 : 0 };
    if (watch.slow < 2) return false;
    watch.slow = 0;
    if (sharp <= 1) return each > TOO_SLOW.stop;
    sharp = sharp > 1.5 ? 1.5 : 1;
    fit();
    return false;
  }
  // Makes the drawing the size of the map, and draws it at once, so that it's never blank.
  function fit() {
    const dots = Math.min(devicePixelRatio || 1, sharp, Math.sqrt(2e6 / (w * h)));
    v.stage.resize(Math.round(w * dots), Math.round(h * dots));
    map.style.setProperty("--part", Math.min(w, h) / 100 + "px"); // for the size of the labels
    map.classList.toggle("little", w <= 500 || h <= 400);
    for (const b of places) b.size = { width: b.offsetWidth, height: b.offsetHeight };
    if (tall !== w < h) {
      const again = tall !== undefined;
      tall = w < h;
      if (town) [town.ground, town.around].forEach(v.stage.free);
      town = layVillage(tall);
      // Turning the device moves everything, so the character goes back to where it began.
      target = null;
      pos = started >= 0 ? [...town.doors[started]] : [town.start[0], 0, town.start[1]];
      armed = started < 0;
      if (again) facing = 0;
    }
    aim = stand = null;
    look(1);
    draw();
  }
  const watcher = new ResizeObserver(() => {
    if (!map.isConnected) return leave();
    [w, h] = [map.clientWidth, map.clientHeight];
    if (!w || !h || v.stage.lost) return;
    const isNew = tall !== w < h; // it has just been laid out, for the first time or because the device was turned
    fit();
    if (isNew && !v.stage.isFine()) return giveUp();
    map.classList.remove("loading");
    wake();
  });
  // The village itself is kept for next time, but not how it's laid out here, or the memory for the picture.
  function leave() {
    if (left.signal.aborted) return;
    left.abort();
    if (leaveVillage === leave) leaveVillage = () => {};
    watcher.disconnect();
    cancelAnimationFrame(raf);
    if (!v) return;
    v.lost = null;
    if (!v.stage.lost) {
      if (town) [town.ground, town.around].forEach(v.stage.free);
      v.stage.resize(1, 1);
      v.stage.canvas.remove();
    }
    town = null;
  }
  // Uses the drawn map from now on, and gives back all the memory.
  function giveUp() {
    leave();
    if (village.stage && !village.stage.lost) village.close();
    failed();
  }
  leaveVillage();
  leaveVillage = leave;

  /* dragging, tapping and the keyboard */
  const on = (from, types, does) => types.split(" ").forEach(type => from.addEventListener(type, does, { signal: left.signal }));
  function letGo() {
    drag = null;
    stick.classList.remove("on");
  }
  // What was tapped: a place, or somewhere on the ground.
  function tapped(x, y) {
    const { left: from, top } = v.stage.canvas.getBoundingClientRect(),
      a = (((x - from) / w) * 2 - 1) * lens * (w / h),
      b = (1 - ((y - top) / h) * 2) * lens,
      [s, c] = [Math.sin(pitch), Math.cos(pitch)],
      ray = [a, b * c - s, -b * s - c];
    // How far along the ray it goes into the box around a place, or Infinity if it misses.
    const into = ([px, pz], place) => {
      const sides = [[px, 4.3], [tops[place] / 2, tops[place] / 2], [pz, 3]].map(([mid, half], i) => [-1, 1].map(k => (mid + k * half - eye[i]) / ray[i]).sort((p, q) => p - q)),
        enters = Math.max(...sides.map(t => t[0]));
      return enters < Math.min(...sides.map(t => t[1])) ? enters : Infinity;
    };
    const hits = town.places.map(into),
      first = Math.min(...hits);
    if (first < Infinity) return goTo(hits.indexOf(first));
    const k = -eye[1] / ray[1],
      to = [eye[0] + ray[0] * k, 0, eye[2] + ray[2] * k];
    if (ray[1] >= 0 || outOnLand(town.land, to[0], to[2]) > 0.95) return;
    walked();
    if (calm()) {
      pos = to;
      keepClear();
    } else target = route(to);
    wake();
  }
  on(map, "pointerdown", e => {
    if (!town || drag || !e.isPrimary || e.button) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false, to: [0, 0], ground: e.target === v.stage.canvas };
  });
  on(map, "pointermove", e => {
    if (drag?.id !== e.pointerId) return;
    if (e.pointerType === "mouse" && !e.buttons) return letGo(); // the button was let go outside the window
    let [x, y] = [e.clientX - drag.x, e.clientY - drag.y];
    const far = Math.hypot(x, y);
    if (!drag.on) {
      if (far < 12) return;
      drag.on = true;
      target = null;
      map.setPointerCapture(e.pointerId); // so that dragging from a label doesn't press it
      const box = map.getBoundingClientRect();
      stick.style.transform = `translate(${drag.x - box.left - map.clientLeft}px, ${drag.y - box.top - map.clientTop}px)`;
      stick.classList.add("on");
      walked();
    }
    if (far > 48) [x, y] = [(x * 48) / far, (y * 48) / far];
    drag.to = [x / 48, y / 48];
    stick.firstChild.style.transform = `translate(${x}px, ${y}px)`;
    wake();
  });
  on(window, "pointerup pointercancel lostpointercapture", e => {
    if (drag?.id !== e.pointerId) return;
    if (e.type === "lostpointercapture" && e.target !== map) return; // a finger belongs to whatever it touched until the map takes it over
    const { on: dragged, ground, x, y } = drag;
    letGo();
    const box = map.getBoundingClientRect(),
      isInside = e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom;
    if (!dragged && ground && isInside && e.type === "pointerup") tapped(x, y);
  });
  const WAYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  on(window, "keydown", e => {
    if (!WAYS[e.key] || e.metaKey || e.ctrlKey || e.altKey || !isShowing() || isPaused()) return;
    e.preventDefault(); // or the page would scroll
    keys.add(e.key);
    target = null;
    walked();
    wake();
  });
  on(window, "keyup", e => keys.delete(e.key));
  on(window, "blur", () => {
    keys.clear();
    letGo();
  });
  // Coming back from another app, the picture may have gone. The time away isn't the device being slow.
  on(window, "pageshow pagehide visibilitychange", e => {
    if (document.hidden || e.type === "pagehide") rest();
    else if (isShowing()) {
      draw();
      wake();
    }
  });

  function begin() {
    v = village;
    v.lost = lost;
    map.prepend(v.stage.canvas);
    watcher.observe(map);
  }
  // It's made again if the device takes it away, but not over and over.
  const lost = () => (++losses < 3 ? failed(true) : giveUp());
  if (village?.ready && village.id === theme && !village.stage.lost) begin();
  else
    readyVillage().then(
      () => left.signal.aborted || begin(),
      () => left.signal.aborted || (village.stage?.lost ? lost() : giveUp()),
    );
}
