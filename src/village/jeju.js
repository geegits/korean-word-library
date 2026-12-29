/* ---------- Jeju Island in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const jejuVillage = (() => {
  const { ACROSS, WOOD, DARK, WHITE, CREAM, around, curve, flower, onBall } = villageParts,
    ROCK = 0x59585b, ASH = 0x757274, LEAF = 0x68c526, ORANGE = 0xffa407, GOLD = 0xffcc67, BARK = 0x65341e;
  const both = [-1, 1];
  // Small rounded shapes, with fewer faces for the fruit and stones.
  function oval(s, at, size, color, line = 0.065, turn, n = 8) {
    s.wheel([[0, -1], [0.79, -0.69], [1, 0], [0.79, 0.69], [0, 1]], color, at, size, turn, line, n);
  }
  function wall(s, z, gap = false) {
    for (let j = 0; j < 2; j++) for (let i = -3; i <= 3; i++) {
      if (gap && Math.abs(i) < 2) continue;
      const x = i * 1.21 + (j ? 0.24 : -0.24);
      oval(s, [x, 0.37 + j * 0.63, z + 0.04 * i * i], [0.78, 0.41, 0.48], (i + j) % 2 ? ROCK : ASH, 0.075, [0, 0, i * 0.04]);
    }
  }
  function smile(s, x, y, z, r) {
    for (const tongue of [false, true]) s.grid(12, 1, (i, j) => {
      const u = (i / 6 - 1) * (tongue ? 0.72 : 1), v = Math.sqrt(1 - u * u);
      const h = j ? (tongue ? -0.39 - 0.5 * u * u : -0.12 * v) : -0.87 * v;
      return [[u * r, h * r, tongue ? 0.035 : 0], [0, 0, 1]];
    }, tongue ? 0xff8198 : INK, { at: [x, y, z], turn: [-0.51, 0, 0], line: 0 });
  }
  function house() {
    const s = new Solid(), straw = 0xffcf63, rope = 0x8a5627;
    s.tube(3.2, 3.32, 3.1, 0x373538, [0, 1.55, -1], undefined, undefined, 20, [1, 1, 0.54]);
    for (let j = 0; j < 5; j++) for (let i = -4; i <= 4; i++) {
      const a = i * 0.36 + (j % 2) * 0.15;
      oval(s, [3.15 * Math.sin(a), j * 0.62 + 0.32, 1.62 * Math.cos(a) - 1], [0.69, 0.39, 0.32], (i + j) % 2 ? ROCK : ASH, 0, [0, a, 0], 6);
    }
    s.box(1.52, 2.38, 0.32, DARK, [0, 1.19, 0.96]);
    for (let i = -1; i <= 1; i++) s.box(0.39, 2.19, 0.09, WOOD, [i * 0.43, 1.12, 1.15], undefined, 0.025);
    s.ball(0.1, GOLD, [0.42, 1.2, 1.24], undefined, undefined, 0.03);
    for (const k of both) {
      const x = k * 2.03;
      s.box(1.34, 1.24, 0.54, DARK, [x, 1.8, 0.53]);
      s.box(1.08, 0.98, 0.07, 0xa6efff, [x, 1.8, 0.86], undefined, 0.035);
      s.box(1.1, 0.08, 0.08, INK, [x, 1.8, 0.94], undefined, 0).box(0.08, 1, 0.1, INK, [x, 1.8, 0.97], undefined, 0);
    }
    const roof = (a, t) => [3.91 * Math.sin(t) * Math.sin(a), 3 + 1.96 * Math.cos(t), -1 + 2.38 * Math.sin(t) * Math.cos(a)];
    s.ball(1, straw, [0, 3, -1], [3.86, 1.92, 2.34], undefined, 0.09, 0);
    around(16, a => {
      oval(s, roof(a, 1.55), [0.81, 0.27, 0.37], straw, 0.055, [0, a, 0]);
      s.pipe(curve(6, t => roof(a, t * 1.62)), 0.066, rope, 0, 4);
    });
    for (const t of [0.62, 1.13]) s.pipe(curve(32, u => roof(u * 6.283, t)), 0.065, rope, 0, 4);
    around(16, a => oval(s, roof(a, 1.13), [0.11, 0.11, 0.11], CREAM, 0, undefined, 5));
    wall(s, 1.81, true);
    for (const k of both) {
      s.wheel([[0.48, 0], [0.38, 1.54], [0.29, 1.72], [0, 1.78]], ASH, [k * 1.55, 0, 2.29], undefined, undefined, 0.085, 10);
      for (let j = 0; j < 3; j++) s.ball(0.08, ROCK, [k * 1.55, 0.4 + j * 0.48, 2.72 - j * 0.03], undefined, undefined, 0);
    }
    for (const y of [0.38, 0.86, 1.34]) s.tube(0.115, 0.115, 2.74, 0xe9a549, [0, y, 2.35], ACROSS, 0.06, 8);
    return s;
  }

  function farm() {
    const s = new Solid();
    wall(s, 0.34);
    function fruit(x, y, z, r) {
      oval(s, [x, y, z], [r, r * 0.93, r], ORANGE, 0.065, undefined, 10);
      oval(s, [x + r * 0.24, y + r * 0.91, z], [r * 0.57, 0.09, 0.16], 0x238831, 0.025, [0, 0, 0.36], 5);
    }
    for (const i of [-1, 0, 1]) {
      const x = i * 2.98, y = i ? 3.13 : 3.9, z = i ? -0.72 : -1.62;
      s.tube(0.27, 0.43, y, DARK, [x, y / 2, z], undefined, 0.08, 8);
      for (const k of both) s.tube(0.14, 0.21, 1.3, DARK, [x + k * 0.42, y - 1.32, z], [0, 0, -k * 0.86], 0.05, 6);
      oval(s, [x, y + 0.35, z], [1.46, 1.53, 1.21], LEAF, 0.09, undefined, 12);
      for (const k of both) oval(s, [x + k * 0.92, y, z], [0.91, 1.03, 0.94], LEAF, 0.08);
      for (const [u, v, w] of [[0, 1.51, 0.88], [-0.96, 0.76, 1.13], [0.96, 0.7, 1.14], [0, 0.12, 1.4]]) fruit(x + u, y + v, z + w, 0.46);
    }
    for (const k of both) {
      const x = k * 1.46, z = 1.94 + k * 0.15;
      s.box(2.44, 0.78, 1.36, DARK, [x, 0.41, z]);
      for (const h of [0.25, 0.73]) {
        s.box(2.58, 0.44, 1.5, GOLD, [x, h, z], undefined, 0.045);
        for (const d of both) s.tube(0.07, 0.07, 0.09, DARK, [x + d * 1.08, h, z + 0.76], villageParts.LYING, 0, 6);
      }
      for (const d of both) for (let i = -1; i <= 1; i++) fruit(x + i * 0.77, 1.13, z + d * 0.33, 0.39);
      fruit(x, 1.65, z, 0.42);
    }
    return s;
  }

  function beach() {
    const s = new Solid(), net = 0x087447, rubber = 0x39383b;
    s.tube(4.62, 4.64, 0.18, 0x10d6ea, [0, 0.09, -1.38], undefined, 0.08, 28, [1, 1, 0.55]);
    for (const x of [-3, -0.8, 1.8, 3.3]) s.path(curve(6, t => [x + t * 0.75, 0, -3.18 + x * x * 0.084 + 0.07 * Math.sin(t * 10)]), 0.045, 0.22, WHITE);
    s.tube(4.53, 4.63, 0.44, ROCK, [0, 0.22, 0.58], undefined, 0.08, 24, [1, 1, 0.59]);
    for (const k of both) for (const z of [-1.5, 0.4, 1.52])
      oval(s, [k * (z < 0 ? 3.46 : 3.96), 0.34, z], [0.69, 0.4, 0.69], z ? ROCK : ASH);
    for (const [x, z] of [[-3.34, 2], [-1.09, 2.7], [2.16, 2.31], [3.54, 1.6]]) {
      s.disc(0.12, 0.48, rubber, [x, z]);
      s.disc(0.075, 0.48, rubber, [x + 0.23, z - 0.11]);
    }
    // The float and the crossed cords of the catch bag.
    s.ball(1.13, 0xff8818, [-2.46, 1.55, -0.35]);
    for (const a of [-0.84, 0.84]) s.pipe(curve(20, t => {
      const b = t * 6.283, r = 1.15 * Math.sin(b);
      return [-2.46 + r * Math.cos(a), 1.55 + r * Math.sin(a), -0.35 + 1.15 * Math.cos(b)];
    }), 0.065, CREAM, 0.03, 5);
    oval(s, [-2.28, 0.76, 1.62], [1.06, 0.42, 1.07], net);
    for (const k of both) for (let i = -2; i <= 2; i++)
      s.pipe([[-2.46, 1.56, 0.79], [-2.28 + i * 0.43, 1.41, 1.62], [-2.28 + k * 0.66 + i * 0.16, 0.75, 2.37 - k * i * 0.18]], 0.052, net, 0.018, 5);
    // Fan shells in the basket and bag.
    function shell(x, y, z, r, c) {
      for (let i = -2; i <= 2; i++)
        oval(s, [x + i * r * 0.29, y - i * i * r * 0.06, z], [r * 0.35, r, r * 0.52], c, 0.027, [-0.52, 0, -i * 0.34], 6);
    }
    s.tube(1.22, 0.93, 1.14, GOLD, [2.81, 1.01, 0.37]);
    for (let i = 0; i < 3; i++) s.tube(1.1 + i * 0.1, 1.08 + i * 0.1, 0.12, WOOD, [2.81, 0.84 + i * 0.39, 0.37], undefined, 0.03);
    shell(2.88, 2.03, 0, 0.63, 0xff9b70);
    shell(2.22, 1.89, 0.9, 0.53, CREAM);
    shell(3.34, 1.89, 0.93, 0.51, 0xffbc86);
    shell(-2.76, 1.16, 1.99, 0.43, CREAM);
    shell(-1.96, 1.21, 1.92, 0.44, 0xffad82);
    for (const k of both) s.pipe(curve(8, t => [-3.24 + t * 1.92, 1.36 - 0.49 * Math.sin(t * Math.PI) + k * (t - 0.5) * 0.4,
      1.85 + 0.81 * Math.sin(t * Math.PI)]), 0.061, 0x20ab54, 0.023, 5);
    // Diving mask and fins.
    oval(s, [0.21, 0.91, -0.74], [1.27, 0.52, 0.64], rubber);
    for (const k of both) {
      const x = 0.21 + k * 0.51;
      for (const [r, d, c] of [[0.67, 0, rubber], [0.55, 0.09, CREAM], [0.46, 0.19, 0x40d8f0]])
        s.tube(r, r, 0.23, c, [x, 1.48 + d * 0.56, -0.45 + d * 0.83], [0.98, 0, 0], 0.045, 12);
      s.box(0.11, 0.63, 0.09, WHITE, [x - 0.1, 1.69, -0.18], [-0.59, 0, -0.48], 0);
      const u = 0.35 + 0.56 * k;
      s.slab([[u - 0.28, 0.55], [u + 0.28, 0.55], [u + 0.55, 2.61], [u, 2.76], [u - 0.55, 2.61]], 0.65, rubber, 0.21, INK, 0.05);
      oval(s, [u, 0.74, 0.97], [0.38, 0.29, 0.59], rubber);
      oval(s, [u, 0.98, 0.87], [0.21, 0.09, 0.3], INK, 0);
      for (const d of both) s.pipe([[u + d * 0.14, 0.68, 1.3], [u + d * 0.31, 0.68, 2.54]], 0.045, ASH, 0);
    }
    return s;
  }

  function blooms(s, x, z, r) {
    for (const i of [-1, 0, 1]) {
      const h = (i ? 1.25 : 1.93) * r, u = x + i * 0.68 * r;
      s.pipe([[x + i * 0.39 * r, 0, z], [u, h, z]], 0.052 * r, 0x308c27, 0.028, 6);
      for (const k of both) oval(s, [x + (0.48 * i + 0.19 * k) * r, (0.47 + k * 0.1) * r, z], [0.13 * r, 0.39 * r, 0.09], LEAF, 0.028, [0, 0, -k * 0.68], 6);
      flower(s, [u, h, z + 0.06], INK, 0.54 * r, ORANGE, 4);
      flower(s, [u, h + 0.035, z + 0.12], 0xffe51a, 0.47 * r, ORANGE, 4);
    }
    return s;
  }
  function field() {
    const s = new Solid();
    wall(s, -2.16);
    for (const k of both) {
      const x = k * 1.97, z = -k * 0.63, coat = k < 0 ? 0xd8934d : 0xb96935;
      const part = (a, b, c, size, color = coat, spin = 0, line = 0.07) =>
        oval(s, [x + a, b, z + c], size, color, line, [0, 0, spin], 10);
      part(1.39, 1.52, -0.27, [0.39, 0.84, 0.34], BARK, 0.72);
      for (const d of both) for (const f of both) {
        const a = d * 0.67 + f * 0.23;
        s.tube(0.28, 0.23, 1.12, coat, [x + a, 0.8, z + f * 0.38], [0, 0, d * 0.21], 0.055, 8);
        s.tube(0.24, 0.26, 0.29, BARK, [x + a + d * 0.14, 0.15, z + f * 0.38], undefined, 0.05, 8);
      }
      part(0, 1.51, 0, [1.22, 0.84, 0.76]);
      part(-0.65, 2.05, 0.19, [0.62, 0.91, 0.58], coat, 0.4);
      for (let j = 0; j < 3; j++) part(-0.48 + j * 0.23, 2.87 - j * 0.34, 0, [0.41, 0.46, 0.44], BARK);
      part(-0.94, 2.81, 0.49, [0.91, 0.88, 0.79]);
      for (const d of both) {
        part(-0.94 + d * 0.54, 3.53, 0.44, [0.22, 0.44, 0.23], coat, -d * 0.4);
        part(-0.94 + d * 0.54, 3.59, 0.61, [0.1, 0.24, 0.09], 0xffc68b, -d * 0.4, 0);
        s.pipe(curve(6, t => [x - 1.1 + d * 0.34 + (t - 0.5) * 0.25, 3.04 + 0.12 * Math.sin(t * Math.PI),
          z + 1.16 + d * 0.085 + (t - 0.5) * 0.08]), 0.058, INK, 0, 5);
      }
      for (let j = -1; j <= 1; j++) part(-0.98 + j * 0.28, 3.56 - j * j * 0.08, 0.9, [0.29, 0.26, 0.28], BARK, 0, 0.04);
      part(-1.23, 2.61, 1.15, [0.64, 0.45, 0.42], 0xffdb9e);
      for (const d of both) part(-1.28 + d * 0.21, 2.85, 1.45, [0.055, 0.06, 0.06], BARK, 0, 0);
      smile(s, x - 1.28, 2.72, z + 1.59, 0.24);
      blooms(s, k * 3.69, 2.1, 0.85);
    }
    return s;
  }
  function hallabong() {
    const s = new Solid(0.06);
    s.ball(0.84, ORANGE, [0, 0.71, 0], [1, 0.85, 1]);
    oval(s, [0, 1.38, 0], [0.37, 0.28, 0.36], ORANGE, 0.04);
    for (const k of both) oval(s, [k * 0.37, 1.73, 0], [0.43, 0.13, 0.23], LEAF, 0.045, [0, 0, k * 0.35]);
    const mark = onBall(s, [0.84, 0.714, 0.84], [0, 0.71, 0]);
    mark(-0.85, 0.69, [0.065, 0.16, 0.04], CREAM, -0.25);
    for (let i = 0; i < 5; i++) mark(i * 0.27 - 0.35, 0.22 + (i % 2) * 0.23, [0.04, 0.04, 0.03], 0xef7400);
    return s;
  }
  function turban() {
    const s = new Solid(0.055), tilt = [1.14, 0.24, 0];
    s.wheel([[0, 0], [0.71, 0.17], [0.96, 0.61], [0.89, 1.09], [0.65, 1.29], [0.71, 1.36], [0.45, 1.64], [0.27, 1.61],
      [0.31, 1.75], [0, 2.01]], 0xa6633e, [0, 0.04, 0], undefined, [-0.31, 0, 0.28]);
    s.wheel([[0.93, 0.84], [0.962, 0.94], [0.927, 1.1], [0.81, 1.18]], 0xe7a66d, [0, 0.04, 0], undefined, [-0.31, 0, 0.28], 0);
    s.tube(0.69, 0.72, 0.36, CREAM, [0.19, 0.76, 0.59], tilt);
    s.tube(0.54, 0.54, 0.09, 0xe8ad63, [0.24, 0.86, 0.79], tilt, 0.035);
    s.grid(36, 1, (i, j) => {
      const a = i * 0.26, r = 0.012 * i + j * 0.14;
      return [[r * Math.cos(a), 0, r * Math.sin(a)], [0, 1, 0]];
    }, CREAM, { at: [0.27, 0.91, 0.89], turn: tilt, line: 0 });
    for (const a of [-1.28, -1, -0.72, -0.44]) {
      const p = turned(placed(undefined, [-0.31, 0, 0.28]), [0.93 * Math.sin(a), 0.65, 0.93 * Math.cos(a)]);
      s.ball(0.081, 0xedb177, [p[0], p[1] + 0.04, p[2]], undefined, undefined, 0);
    }
    return s;
  }

  function grandfather() {
    const grey = 0x938b84, pit = 0x58524d, body = new Solid(0.06), head = new Solid(0.055);
    body.wheel([[0, 0], [0.83, 0], [0.91, 0.12], [0.88, 0.81], [0.78, 1.42], [0.57, 1.78], [0, 1.8]], grey, undefined, [1, 1, 0.86]);
    const R = [0.85, 0.89, 0.75], on = onBall(head, R);
    head.ball(1, grey, [0, 0, 0], R);
    const tilt = [-0.51, 0, 0];
    head.ball(0.78, grey, [0, 0.59, -0.34], [1, 0.81, 1], tilt);
    head.wheel([[0, -0.14], [0.94, -0.14], [1.05, -0.04], [1.05, 0.08], [0.94, 0.21], [0, 0.21]], grey, [0, 0.57, -0.32], undefined, tilt);
    const dome = placed([0, 0.59, -0.34], tilt);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, b = 0.48 + (i % 5) * 0.2, r = 0.75 * Math.cos(b);
      const p = turned(dome, [r * Math.sin(a), 0.61 * Math.sin(b), r * Math.cos(a)]);
      head.ball(0.049, pit, p.map((v, j) => v + dome[12 + j]), undefined, undefined, 0);
    }
    for (let i = 0; i < 14; i++) {
      const a = i * 0.449, h = i % 2 ? 0.05 : -0.04, z = 1.04 * Math.cos(a);
      head.ball(i % 2 ? 0.043 : 0.059, pit, [1.04 * Math.sin(a), 0.57 + 0.873 * h + 0.488 * z, -0.32 - 0.488 * h + 0.873 * z], undefined, undefined, 0);
    }
    for (const k of both) {
      oval(head, [k * 0.83, -0.04, 0], [0.24, 0.45, 0.26], grey, 0.055, tilt, 10);
      oval(head, [k * 0.89, 0.05, 0.22], [0.065, 0.23, 0.06], pit, 0, tilt);
      on(k * 0.47, 0.47, [0.23, 0.24, 0.135], WHITE, 0, 0.042);
      onBall(head, [0.98, 1.02, 0.88])(k * 0.36, 0.46, [0.112, 0.126, 0.063], INK);
      head.pipe(curve(6, t => [k * (0.19 + t * 0.27), 0.66 + 0.043 * Math.sin(t * 3.14) - t * 0.04, 0.44 - t * 0.09]), 0.031, INK, 0);
      on(k * 0.82, 0.08, [0.036, 0.036, 0.04], pit);
      for (let i = 0; i < 5; i++) {
        const a = i * 0.64 + 0.21, y = 0.21 + (i % 3) * 0.14;
        body.ball(i % 2 ? 0.058 : 0.039, pit, [k * 0.89 * Math.sin(a), y, 0.77 * Math.cos(a)], undefined, undefined, 0);
      }
    }
    oval(head, [0, 0.29, 0.79], [0.216, 0.213, 0.22], grey, 0.047, tilt, 12);
    smile(head, 0, -0.08, 0.77, 0.27);
    const arms = both.map(k => {
      const s = new Solid(0.045), y = -0.33 - k * 0.09;
      oval(s, [0.11 * k, -0.22, 0.19], [0.23, 0.39, 0.29], grey, 0.045, [-0.72, 0, 0]);
      oval(s, [-0.17 * k, y, 0.52], [0.46, 0.24, 0.23], grey, 0.045, [0, k * 0.45, 0]);
      for (const d of both) s.pipe([[-0.53 * k, y + d * 0.07, 0.76], [-0.3 * k, y + d * 0.07, 0.78]], 0.019, INK, 0);
      return { solid: s, at: [k * 0.69, 1.36, 0.2] };
    });
    return { body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.34, 0] }, arms, legs: [], wave: 3.1 };
  }
  return {
    places: [house, farm, beach, field], tops: [5.4, 6.4, 3.1, 4.4],
    plants: [{ make: hallabong, room: 0.77 }, { make: () => blooms(new Solid(), 0, 0, 1), room: 0.7 }, { make: turban, room: 0.89 }],
    friend: grandfather, size: 1.12, grass: 0xb5ee51, bank: 0x83c936, earth: 0xc58a55, path: 0xe9e4dc, verge: 0xc3b8ab,
    sea: [0.05, 0.81, 0.88], foam: [0x69e8ef, 0xc3f9fa],
  };
})();
