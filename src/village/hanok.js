/* ---------- the Hanok village in 3D ---------- */
// The same four places, plants and tiger as the drawings in art/, made of the shapes in solids.js. Each place faces the student, is about
// 8 wide and 5 deep, with its middle at 0, and stands on the ground at a height of 0. walk.js puts them on the map.
const hanokVillage = (() => {
  const WOOD = 0xb87443,
    DARK = 0x8a5230,
    CREAM = 0xfff0cf,
    STONE = 0xb3a9a6,
    FLOOR = 0xe5b677,
    WHITE = 0xffffff,
    RED = 0xe4483f,
    BLUE = 0x2f62c9,
    YELLOW = 0xffd633,
    GREEN = 0x2f9a4c;
  const LYING = [Math.PI / 2, 0, 0], // a tube along z
    ACROSS = [0, 0, Math.PI / 2]; // and along x
  const JAR = [[0, 0], [0.62, 0], [0.95, 0.45], [1.02, 0.85], [0.86, 1.3], [0.6, 1.55]]; // an onggi, on a wheel
  const around = (n, does) => {
    for (let i = 0; i < n; i++) does((i / n) * Math.PI * 2, i);
  };
  // What a house stands on, with a row of round stones at the front.
  function stones(s, w, d) {
    s.box(w - 0.3, 0.55, d - 0.3, STONE, [0, 0.28, 0]);
    const n = Math.round(w / 1.25);
    for (let i = 0; i < n; i++) s.ball(0.68, i % 2 ? STONE : 0x9d9492, [-w / 2 + (w * (i + 0.5)) / n, 0.3, d / 2 - 0.35], [1, 0.62, 0.8]);
  }

  function school() {
    const s = new Solid();
    stones(s, 8.4, 5.6);
    s.box(2.3, 0.4, 1, 0xcfc4bd, [0, 0.2, 3.1]);
    s.box(6.8, 0.12, 4.2, FLOOR, [0, 0.62, 0]).box(6.8, 3, 0.2, CREAM, [0, 2.1, -2]);
    for (const x of [-3.4, 3.4]) {
      s.box(0.2, 3, 4, CREAM, [x, 2.1, 0]);
      for (const z of [-2, 2]) s.box(0.42, 3.2, 0.42, WOOD, [x, 2.1, z]);
    }
    s.box(7.4, 0.4, 0.42, WOOD, [0, 3.6, 2]);
    // Paper doors, open at the sides.
    for (const x of [-2.62, 2.62]) {
      s.box(1.3, 2.8, 0.16, 0xfffaf0, [x, 2.05, 2.22]);
      for (let i = -2; i <= 2; i++) s.box(0.09, 2.8, 0.1, WOOD, [x + i * 0.29, 2.05, 2.34], undefined, 0);
      for (let i = -3; i <= 3; i++) s.box(1.3, 0.09, 0.1, WOOD, [x, 2.05 + i * 0.42, 2.34], undefined, 0);
    }
    // Low desks, each with an open book.
    for (const x of [-1, 1])
      for (const z of [0.9, -0.7]) {
        s.box(1.4, 0.14, 0.8, WOOD, [x, 1.25, z], undefined, 0.06);
        for (const k of [-1, 1]) {
          s.box(0.14, 0.6, 0.6, DARK, [x + k * 0.5, 0.95, z], undefined, 0.05);
          s.box(0.42, 0.06, 0.55, WHITE, [x + k * 0.21, 1.38, z], [0, 0, k * -0.16], 0.04);
        }
      }
    // A thatched roof, with a smaller piece on top and a ragged edge.
    s.wheel([[4.5, -0.15], [4.55, 0.25], [3.6, 1.25], [2.2, 2.1], [1.5, 2.42], [0, 2.5]], 0xf0bd4c, [0, 3.75, 0], [1.04, 1, 0.8], undefined, undefined, 28);
    s.wheel([[2.3, 0], [2.2, 0.3], [1.5, 0.66], [0, 0.75]], 0xf7cb62, [0, 5.75, 0], [1.04, 1, 0.8], undefined, undefined, 24);
    around(26, (a, i) => s.ball(0.42, i % 2 ? 0xf0bd4c : 0xe3a93a, [Math.sin(a) * 4.62, 3.72, Math.cos(a) * 3.55], [1, 0.75, 1], undefined, 0.06));
    return s;
  }

  function market() {
    const s = new Solid(),
      stripe = 0xe8574f;
    s.box(8, 1.2, 2.6, DARK, [0, 0.7, 0.6]).box(8.6, 0.35, 3.2, WOOD, [0, 1.45, 0.6]).box(8, 2.6, 0.14, CREAM, [0, 3, -1.5]);
    for (const x of [-3.9, 3.9]) s.box(0.4, 5.2, 0.4, WOOD, [x, 2.6, -1.4]).box(0.36, 3.2, 0.36, WOOD, [x, 3, 1.9]);
    s.tube(0.2, 0.2, 8.8, WOOD, [0, 5.75, -1.4], ACROSS);
    for (const x of [-4.4, 4.4]) s.ball(0.36, WOOD, [x, 5.75, -1.4]);
    for (let i = 0; i < 8; i++) {
      const x = -3.85 + i * 1.1,
        c = i % 2 ? 0xfff3dc : stripe;
      s.box(1.1, 0.16, 3.5, c, [x, 5.15, 0.1], [0.36, 0, 0], 0.07);
      s.tube(0.55, 0.55, 0.16, c, [x, 4.45, 1.77], LYING, 0.07).box(1.1, 0.4, 0.17, c, [x, 4.6, 1.77], undefined, 0);
    }
    // Six in each basket: five around, and one on top. top adds a stalk or leaves.
    const basket = (x, colors, top) => {
      s.tube(1.22, 0.85, 0.55, 0xe3b065, [x, 1.95, 0.9]);
      colors.forEach((c, i) => {
        const a = (i / 5) * Math.PI * 2 + 0.3,
          at = i > 4 ? [x, 2.95, 0.9] : [x + Math.cos(a) * 0.62, 2.42, 0.9 + Math.sin(a) * 0.6];
        s.ball(0.42, c, at, undefined, undefined, 0.06);
        top?.(at);
      });
    };
    basket(-2.7, Array(6).fill(0xe03a36), ([x, y, z]) => s.tube(0.03, 0.03, 0.28, 0x5c3a1e, [x, y + 0.5, z], undefined, 0.03, 5));
    basket(0, Array(6).fill(0xf58a26), ([x, y, z]) => s.tube(0.17, 0.2, 0.08, 0x3e9b3f, [x, y + 0.44, z], undefined, 0.04, 5));
    basket(2.7, [0xf6a8cf, WHITE, 0x63b365, 0xf6a8cf, WHITE, 0x63b365]);
    return s;
  }

  // A tiled roof: it curves down from the ridge, and its corners lift.
  function tiledRoof(s, y) {
    // u: from side to side, -1 to 1. v: from the ridge, 0, to the edge, 1.
    const at = (u, v, side, up = 0) => [
      u * (3.7 + 0.9 * v),
      y + 2.1 * (1 - v) ** 1.5 + 0.45 * Math.abs(u) ** 3 * (0.4 + v) + up,
      side * v * (side > 0 ? 2.75 : 3),
    ];
    const none = { line: 0 },
      TILE = 0x5d6076,
      ROUND = 0x73778f;
    for (const side of [1, -1]) {
      s.grid(14, 7, (i, j) => [at(i / 7 - 1, j / 7, side), [0, 0.8, side * 0.6]], TILE, none);
      for (let i = 0; i <= 8; i++) {
        const u = -1 + i / 4;
        s.pipe(Array.from({ length: 9 }, (_, k) => at(u, k / 8, side, 0.06)), 0.15, ROUND, 0.05);
        s.tube(0.3, 0.3, 0.24, 0xd6d3d8, at(u, 1, side, -0.02), LYING, 0.07);
      }
      s.pipe(Array.from({ length: 9 }, (_, k) => at(-1 + k / 4, 1, side, -0.16)), 0.17, 0x4b4e62, 0.07);
    }
    // Its two ends, from the front edge to the back one.
    for (const u of [-1, 1]) s.grid(1, 7, (i, j) => [at(u, j / 7, i ? 1 : -1), [u, 0, 0]], TILE, none);
    s.pipe(Array.from({ length: 9 }, (_, k) => at((-1 + k / 4) * 1.04, 0, 1, 0.16)), 0.3, TILE);
    for (const u of [-1.05, 1.05]) s.ball(0.44, ROUND, at(u, 0, 1, 0.28));
  }

  function kiteWorkshop() {
    const s = new Solid();
    stones(s, 8.2, 5.2);
    s.box(6.8, 3.1, 0.2, CREAM, [0, 2.1, -1.2]).box(6.6, 0.12, 3.6, FLOOR, [0, 0.6, 0.2]);
    for (const x of [-3.3, 3.3]) s.box(0.42, 3.3, 0.42, WOOD, [x, 2.2, 1.7]).box(0.2, 3.1, 2.8, CREAM, [x, 2.1, 0.1]);
    s.box(7.4, 0.42, 0.42, WOOD, [0, 3.7, 1.7]);
    // Shield kites, each with a round hole.
    const kites = [
      [RED, BLUE],
      [YELLOW, BLUE, RED],
      [GREEN, YELLOW, BLUE, RED],
    ];
    kites.forEach((colors, k) => {
      const x = (k - 1) * 2,
        y = 2.35;
      s.box(1.7, 2, 0.1, 0xfffdf6, [x, y, 1.95], [0, 0, (k - 1) * -0.05], 0.07).box(0.2, 0.42, 0.24, WOOD, [x, 3.42, 1.98], undefined, 0.05);
      colors.forEach((c, i) => {
        const slice = (across, down) => {
          const a = Math.PI + ((i + across / 5) / colors.length) * Math.PI;
          return [[x + Math.cos(a) * 0.78 * down, y + Math.sin(a) * 0.86 * down, 2.03], [0, 0, 1]];
        };
        s.grid(5, 1, slice, c, { line: 0 });
      });
      s.tube(0.25, 0.25, 0.06, WHITE, [x, y, 2.06], LYING, 0.05);
    });
    // Bamboo, and thread to fly them with.
    for (let i = 0; i < 3; i++) s.tube(0.16, 0.16, 2.3, 0xe0b45c, [-3.55 + i * 0.34, 1.7, 2.35], [-0.12, 0, 0.14 - i * 0.12], 0.06, 8);
    for (const [x, r, h] of [[3.1, 0.5, 1.1], [2, 0.36, 0.8]]) {
      s.tube(r * 0.85, r * 0.85, h, WHITE, [x, 0.65 + h / 2, 2.5], undefined, 0.06);
      for (const y of [0.66, 0.65 + h]) s.tube(r * 1.15, r * 1.15, 0.13, WOOD, [x, y, 2.5], undefined, 0.06);
    }
    tiledRoof(s, 4.25);
    return s;
  }

  function gamesYard() {
    const s = new Solid();
    s.tube(4.3, 4.4, 0.16, 0xf5d592, [0, 0.08, 0.2], undefined, undefined, 36, [1, 1, 0.68]);
    // A seesaw on a log.
    const tilt = 0.24,
      on = d => [0.7 + Math.cos(tilt) * d, 1.42 + Math.sin(tilt) * d, 0];
    s.tube(0.6, 0.6, 1.3, DARK, [0.7, 0.72, 0], LYING).tube(0.42, 0.42, 1.34, 0xe0aa6a, [0.7, 0.72, 0], LYING, 0);
    s.box(4.4, 0.26, 1.15, 0xd18d50, on(0), [0, 0, tilt]);
    for (const k of [-1, 1]) s.box(0.55, 0.28, 1.17, BLUE, on(k * 2.45), [0, 0, tilt]).box(0.6, 0.28, 1.17, RED, on(k * 3), [0, 0, tilt]);
    // Arrows to throw, in a jar.
    s.wheel(JAR, 0x9a5a34, [-2.9, 0.15, -0.5]).tube(0.78, 0.7, 0.24, WOOD, [-2.9, 1.75, -0.5]);
    for (const [lean, c] of [[-0.3, RED], [0, BLUE], [0.3, RED]]) {
      const along = d => [-2.9 - Math.sin(lean) * d, 1.3 + Math.cos(lean) * d, -0.5],
        [x, y, z] = along(2.4);
      s.tube(0.09, 0.09, 2.4, FLOOR, along(1.1), [0, 0, lean], 0.06, 6);
      for (const k of [-1, 1]) s.box(0.26, 0.8, 0.14, c, [x + k * 0.15, y + 0.1, z], [0, 0, lean - k * 0.42], 0.06);
    }
    // A jegi to kick.
    s.tube(0.34, 0.3, 0.3, YELLOW, [-1, 0.32, 1.9]);
    around(8, a => s.box(0.17, 0.95, 0.05, WHITE, [-1 + Math.cos(a) * 0.3, 0.9, 1.9 + Math.sin(a) * 0.3], [Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4], 0.045));
    return s;
  }

  function tree() {
    const s = new Solid().tube(0.34, 0.55, 2, 0xb06a35, [0, 1, 0]);
    for (const [x, y, z, r] of [[0, 3.3, 0, 1.5], [-1.1, 2.7, 0.2, 1.05], [1.1, 2.7, 0.2, 1.05], [0, 2.6, 0.9, 1], [0, 2.8, -0.8, 1]])
      s.ball(r, 0x57c04a, [x, y, z], [1, 0.9, 1]);
    return s;
  }
  function azalea() {
    const s = new Solid(0.07),
      flowers = [[-0.9, 0.95, 0.4], [-0.3, 1.2, 0.35], [0.4, 1.15, 0.4], [0.95, 0.9, 0.45], [0, 0.65, 0.75], [-0.6, 0.4, 0.78], [0.65, 0.4, 0.82], [0.1, 1.4, -0.3]];
    for (const [x, z, r] of [[-0.6, 0, 0.75], [0.6, 0.1, 0.75], [0, -0.3, 0.9]]) s.ball(r, 0x4fae40, [x, 0.5, z], [1, 0.85, 1]);
    for (const [x, y, z] of flowers) {
      // Flat, with five petals, as there are a lot of them.
      const petal = (i, j) => {
        const a = (i / 20) * Math.PI * 2,
          r = j * (0.2 + 0.12 * Math.abs(Math.sin(a * 2.5)));
        return [[Math.cos(a) * r, Math.sin(a) * r, (1 - j) * 0.06], [0, 0.6, 0.8]];
      };
      s.grid(20, 1, petal, 0xf373b2, { at: [x, y, z + 0.1], turn: [-0.5, 0, 0], line: 0 });
      s.ball(0.09, 0xc92e72, [x, y + 0.02, z + 0.16], undefined, undefined, 0);
    }
    return s;
  }
  function onggi() {
    const s = new Solid();
    for (const [x, z, k] of [[0.2, -0.5, 1.15], [-0.95, 0.45, 0.8], [0.95, 0.6, 0.62]]) {
      s.wheel(JAR, 0x7a4a35, [x, 0, z], [k, k, k]).tube(0.72 * k, 0.78 * k, 0.22 * k, 0xb87350, [x, 1.62 * k, z]);
      s.tube(1.035 * k, 1.035 * k, 0.09 * k, 0xb87350, [x, 0.92 * k, z], undefined, 0);
    }
    return s;
  }

  // The tiger, in pieces that move by themselves. at: the joint each one turns around. Its face is towards z.
  function tiger() {
    const ORANGE = 0xf7992c,
      CREAMY = 0xfff2da,
      PINK = 0xf07ab8,
      HOT = 0xe83c86,
      TROUSERS = 0x4c7de0,
      THIN = 0.055;
    const body = new Solid(THIN);
    body.tube(0.42, 0.68, 0.95, PINK, [0, 1.12, 0]).tube(0.5, 0.42, 0.35, TROUSERS, [0, 0.62, 0]);
    // The collar of the hanbok, and its ribbon: one loop and two tails.
    for (const k of [-1, 1]) body.box(0.12, 0.5, 0.06, WHITE, [k * 0.12, 1.42, 0.45], [-0.25, 0, k * 0.5], 0.02);
    body.ball(0.12, HOT, [0.12, 1.2, 0.6]).ball(0.17, HOT, [0.34, 1.24, 0.56], [1.2, 0.7, 0.5]);
    body.box(0.13, 0.62, 0.05, HOT, [0.02, 0.88, 0.66], [-0.25, 0, -0.15], 0.035).box(0.13, 0.54, 0.05, HOT, [0.22, 0.92, 0.64], [-0.25, 0, 0.12], 0.035);
    const tail = smoothLine([[0, 0.75, -0.5], [0.1, 0.8, -1], [0.25, 1.3, -1.3], [0.25, 1.85, -1.15]], 20);
    body.pipe(tail, 0.15, ORANGE, THIN, 8).ball(0.21, CREAMY, tail[20]);
    for (const i of [7, 11, 15]) body.pipe(tail.slice(i, i + 2), 0.168, INK, 0, 8);

    const head = new Solid(THIN),
      R = [0.86, 0.74, 0.74];
    head.ball(1, ORANGE, [0, 0, 0], R);
    // Puts something flat on the head. a: how far round to the side. b: how far up.
    const on = (a, b, size, c, spin = 0) => {
      const out = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)];
      head.ball(1, c, out.map((v, i) => v * R[i]), size, [-b, a, spin], 0);
    };
    head.ball(0.5, CREAMY, [0, -0.26, 0.42], [1.2, 0.72, 0.78], undefined, 0);
    for (const k of [-1, 1]) {
      on(k * 0.42, 0.1, [0.085, 0.115, 0.05], INK);
      on(k * 0.42 + 0.02, 0.15, [0.03, 0.035, 0.07], WHITE);
      on(k * 1.25, 0.12, [0.05, 0.22, 0.05], INK, k * 1.25);
      on(k * 1.25, -0.22, [0.05, 0.2, 0.05], INK, k * 1.45);
      on(k * 0.28, 0.85, [0.05, 0.16, 0.05], INK, k * 0.5);
      head.ball(0.27, ORANGE, [k * 0.58, 0.66, -0.02], [1, 1.08, 0.55], [0, 0, -k * 0.35]);
      head.ball(0.16, PINK, [k * 0.59, 0.66, 0.11], [1, 1.1, 0.4], [0, 0, -k * 0.35], 0);
    }
    head.ball(0.12, INK, [0, -0.09, 0.82], [1.25, 0.8, 0.7], undefined, 0).ball(0.15, 0xc2305c, [0, -0.38, 0.755], [1.1, 0.95, 0.4], undefined, 0.025);
    head.ball(0.1, 0xff8fb0, [0, -0.44, 0.79], [1, 0.7, 0.4], undefined, 0);
    on(0, 0.95, [0.055, 0.22, 0.05], INK);
    // The stripes on the back of the head go across, as slanted ones looked like an angry face.
    for (const [b, w] of [[0.75, 0.2], [0.35, 0.3], [-0.05, 0.22]]) on(Math.PI, b, [w, 0.05, 0.05], INK);

    const leg = new Solid(THIN).tube(0.25, 0.29, 0.42, TROUSERS, [0, -0.14, 0]).ball(0.27, CREAMY, [0, -0.45, 0.09], [0.95, 0.62, 1.25]);
    const arm = k => new Solid(THIN).tube(0.16, 0.23, 0.58, PINK, [k * 0.12, -0.24, 0], [0, 0, k * 0.45]).ball(0.2, CREAMY, [k * 0.27, -0.58, 0.02]);
    return {
      body: { solid: body, at: [0, 0, 0] },
      head: { solid: head, at: [0, 2.2, 0] },
      legs: [-1, 1].map(k => ({ solid: leg, at: [k * 0.28, 0.62, 0] })),
      arms: [-1, 1].map(k => ({ solid: arm(k), at: [k * 0.42, 1.45, 0] })),
    };
  }

  return {
    places: [school, market, kiteWorkshop, gamesYard],
    tops: [7, 6, 7.2, 4.9], // how high each one's label is
    // room: how close anything can get to the middle of it. tall: it could hide the path.
    plants: [
      { make: tree, room: 0.9, tall: true },
      { make: azalea, room: 0.9 },
      { make: onggi, room: 1.1 },
    ],
    friend: tiger,
    size: 1.12, // of the character
    grass: 0xb5ee51,
    bank: 0x86c838, // the edge of the grass
    earth: 0xd49a5c,
    path: 0xf7e2b4,
    verge: 0xc9a86a, // the edge of the path
    sea: [0.557, 0.863, 0.949],
    foam: [0xb9ecf8, 0xdff7fb],
  };
})();
