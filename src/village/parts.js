/* ---------- parts that several villages share ---------- */
// Each one adds to a Solid, or makes one. Things stand on the ground at a height of 0, with their front towards z.
const villageParts = (() => {
  const LYING = [Math.PI / 2, 0, 0], // a tube along z
    ACROSS = [0, 0, Math.PI / 2]; // and along x
  const WOOD = 0xb87443,
    DARK = 0x8a5230,
    CREAM = 0xfff0cf,
    STONE = 0xb3a9a6,
    WHITE = 0xffffff;
  // does(angle, i), n times around a circle.
  const around = (n, does) => {
    for (let i = 0; i < n; i++) does((i / n) * Math.PI * 2, i);
  };
  // n + 1 points of a curve, from f(0) to f(1).
  const curve = (n, f) => Array.from({ length: n + 1 }, (_, k) => f(k / n));

  // A platform to build on, with a row of round stones at the front.
  function stones(s, w, d, color = STONE, other = 0x9d9492) {
    s.box(w - 0.3, 0.55, d - 0.3, color, [0, 0.28, 0]);
    const n = Math.round(w / 1.25);
    for (let i = 0; i < n; i++) s.ball(0.68, i % 2 ? color : other, [-w / 2 + (w * (i + 0.5)) / n, 0.3, d / 2 - 0.35], [1, 0.62, 0.8]);
  }

  // A tiled roof, with its lowest edge at y. It curves down from the ridge, and its corners lift. wide and deep are half its size at the
  // edge, and ridge is half the length of its top. rows: how many round rows of tiles down each side, less one.
  function tiledRoof(s, y, { x = 0, z = 0, wide = 4.6, deep = 2.85, ridge = wide * 0.8, high = 2.1, lift = 0.45, rows = 8, tile = 0x5d6076, round = 0x73778f, edge = 0x4b4e62, cap = 0xd6d3d8, top = tile } = {}) {
    // u: from side to side, -1 to 1. v: from the ridge, 0, to the edge, 1.
    const at = (u, v, side, up = 0) => [
      x + u * (ridge + (wide - ridge) * v),
      y + high * (1 - v) ** 1.5 + lift * Math.abs(u) ** 3 * (0.4 + v) + up,
      z + side * v * deep,
    ];
    const none = { line: 0 },
      end = Math.min(0.3, wide / 15);
    for (const side of [1, -1]) {
      s.grid(rows + 4, 6, (i, j) => [at((i * 2) / (rows + 4) - 1, j / 6, side), [0, 0.8, side * 0.6]], tile, none);
      for (let i = 0; i <= rows; i++) {
        const u = -1 + (i * 2) / rows;
        s.pipe(curve(6, v => at(u, v, side, 0.06)), end / 2, round, 0.05, 5);
        s.tube(end, end, 0.24, cap, at(u, 1, side, -0.02), LYING, 0.07, 10);
      }
      s.pipe(curve(rows, t => at(t * 2 - 1, 1, side, -0.16)), end * 0.57, edge, 0.07, 5);
    }
    for (const u of [-1, 1]) s.grid(1, 6, (i, j) => [at(u, j / 6, i ? 1 : -1), [u, 0, 0]], tile, none);
    s.pipe(curve(8, t => at((t * 2 - 1) * 1.04, 0, 1, 0.16)), end, top);
    for (const u of [-1.05, 1.05]) s.ball(end * 1.47, top === tile ? round : top, at(u, 0, 1, 0.28));
  }
  // A tiled roof that comes to a point, for a pavilion with this many sides.
  function pointedRoof(s, y, { x = 0, z = 0, r = 3.4, high = 2.4, lift = 0.5, sides = 6, tile = 0x5d6076, round = 0x73778f, edge = 0x4b4e62, ridge = round, knob = ridge } = {}) {
    const step = (Math.PI * 2) / sides;
    const at = (a, v, up = 0) => {
      const off = (((a % step) + step) % step) - step / 2, // from the middle of its side, whose corners are at the multiples of step
        far = (v * r * Math.cos(step / 2)) / Math.cos(off),
        corner = Math.abs(off / (step / 2)) ** 3;
      return [x + Math.cos(a) * far, y + high * (1 - v) ** 1.5 + lift * corner * v * v + up, z + Math.sin(a) * far];
    };
    const n = sides * 4;
    s.grid(n, 6, (i, j) => [at((i / n) * Math.PI * 2, j / 6), unit([Math.cos((i / n) * Math.PI * 2) * 0.6, 0.8, Math.sin((i / n) * Math.PI * 2) * 0.6])], tile, { line: 0 });
    around(sides, a => {
      for (const k of [0.33, 0.67]) s.pipe(curve(4, t => at(a + step * k, 0.25 + t * 0.75, 0.04)), 0.1, round, 0, 5);
      s.pipe(curve(6, t => at(a, t, 0.08)), 0.17, ridge, 0.06, 5);
      s.ball(0.24, ridge, at(a, 1, 0.1), undefined, undefined, 0.06);
    });
    s.pipe(curve(n, t => at(t * Math.PI * 2, 1, -0.08)), 0.15, edge, 0.06, 5);
    s.ball(0.38, knob, at(0, 0, 0.3));
  }

  // A flat flower with this many petals, which costs very little. turn: it faces z and a little up by itself.
  function flower(s, at, color, r = 0.32, middle = YELLOW, petals = 5, turn = [-0.5, 0, 0]) {
    const petal = (i, j) => {
      const a = (i / (petals * 4)) * Math.PI * 2,
        far = j * r * (0.62 + 0.38 * Math.abs(Math.sin((a * petals) / 2)));
      return [[Math.cos(a) * far, Math.sin(a) * far, (1 - j) * r * 0.2], [0, 0.6, 0.8]];
    };
    s.grid(petals * 4, 1, petal, color, { at, turn, line: 0 });
    s.ball(r * 0.28, middle, [at[0], at[1] + r * 0.06, at[2] + r * 0.18], undefined, undefined, 0);
  }
  const YELLOW = 0xffd633;
  // A round tree, about 5 high.
  function tree(leaves = 0x57c04a, trunk = 0xb06a35) {
    const s = new Solid().tube(0.34, 0.55, 2, trunk, [0, 1, 0], undefined, undefined, 10);
    for (const [x, y, z, r] of [[0, 3.3, 0, 1.5], [-1.1, 2.7, 0.2, 1.05], [1.1, 2.7, 0.2, 1.05], [0, 2.6, 0.9, 1], [0, 2.8, -0.8, 1]])
      s.ball(r, leaves, [x, y, z], [1, 0.9, 1]);
    return s;
  }
  // A low bush, about 1.4 high. s: add to this one instead of making one.
  function bush(leaves = 0x4fae40, s = new Solid(0.07), [x, z] = [0, 0], k = 1) {
    for (const [a, b, r] of [[-0.6, 0, 0.75], [0.6, 0.1, 0.75], [0, -0.3, 0.9]]) s.ball(r * k, leaves, [x + a * k, 0.5 * k, z + b * k], [1, 0.85, 1]);
    return s;
  }

  // Puts something flat on a ball that has been stretched by R, such as an eye on a face. a: how far round to the side, with 0 at the front.
  // b: how far up. spin: which way it leans.
  const onBall =
    (s, R, [x, y, z] = [0, 0, 0]) =>
    (a, b, size, color, spin = 0, line = 0) => {
      const out = [Math.sin(a) * Math.cos(b), Math.sin(b), Math.cos(a) * Math.cos(b)];
      s.ball(1, color, [x + out[0] * R[0], y + out[1] * R[1], z + out[2] * R[2]], size, [-b, a, spin], line);
    };
  // Two legs and two arms for a character. Each turns around its top, so its top is at 0. The arms hang a little way out from the body.
  // The right arm, which waves, is the second.
  function limbs({ leg, foot, sleeve, hand, line = 0.055, hips = 0.28, waist = 0.62, shoulders = 0.42, neck = 1.45, long = 0.58, soft = 1 }) {
    const legs = [-1, 1].map(k => ({
      at: [k * hips, waist, 0],
      solid: new Solid(line).tube(0.25 * soft, 0.29 * soft, 0.42, leg, [0, -0.14, 0], undefined, undefined, 10).ball(0.27, foot, [0, -0.45, 0.09], [0.95, 0.62, 1.25]),
    }));
    const arms = [-1, 1].map(k => ({
      at: [k * shoulders, neck, 0],
      solid: new Solid(line)
        .tube(0.16, 0.23, long, sleeve, [k * 0.12, -long * 0.42, 0], [0, 0, k * 0.45], undefined, 10)
        .ball(0.2, hand, [k * (0.02 + long * 0.43), -long, 0.02]),
    }));
    return { legs, arms };
  }
  return { LYING, ACROSS, WOOD, DARK, CREAM, STONE, WHITE, YELLOW, around, curve, stones, tiledRoof, pointedRoof, flower, tree, bush, onBall, limbs };
})();
