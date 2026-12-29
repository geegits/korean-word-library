/* ---------- Seoul at night in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const nightVillage = (() => {
  const { LYING, ACROSS, WHITE, WOOD, curve, around, onBall, limbs } = villageParts,
    pink = 0xff65ae, blue = 0x36c4ff, violet = 0x993aff, lilac = 0xe5b2ff, grape = 0x8452bf, plum = 0x49346c,
    gold = 0xffdc26, glow = 0xfffc86, orange = 0xff7308, cream = 0xfffcf2, sides = [-1, 1];

  function awning(s, x, y, z, n, w, d, c) {
    s.box(n * w, 0.19, d, c, [x, y + d * 0.16, z - d * 0.47], [0.32, 0, 0]);
    s.box(n * w, 0.34, 0.37, c, [x, y - 0.04, z], undefined, 0);
    for (let i = 0; i < n; i++) {
      const a = x + (i - (n - 1) / 2) * w;
      s.tube(w / 2, w / 2, 0.17, c, [a, y - 0.19, z], LYING, 0.06, 16, [1, 1, n === 5 ? 0.32 : 0.49]);
    }
  }
  function lights(s, x, y, z, n, gap) {
    for (let i = 0; i < n; i++) {
      const a = x + (i - (n - 1) / 2) * gap;
      s.box(0.1, 0.75, 0.1, INK, [a, y - 0.35, z], undefined, 0);
      s.ball(0.26, glow, [a, y - 0.8, z], undefined, undefined, 0.055);
      s.ball(0.13, WHITE, [a, y - 0.69, z + 0.2], undefined, undefined, 0);
    }
  }
  function cafe() {
    const s = new Solid(), books = [pink, blue, gold, 0xff8671, 0x8b7aff, 0x56ecdb];
    s.box(8.5, 0.22, 5.4, grape, [0, 0.11, 0]).box(6.6, 5.8, 2.9, 0xffc7df, [-0.5, 3.1, -1]);
    s.box(7.1, 0.4, 3.38, 0x7564dc, [-0.5, 6.12, -1]);
    s.box(7.04, 0.19, 0.19, 0x9485f7, [-0.5, 6.01, 0.74], undefined, 0.05);
    for (const y of [0.38, 3.45]) s.box(6.05, 2.39, 0.14, gold, [-0.5, y + 1.18, 0.53]);
    for (const [x, y, n] of [[-3.39, 0.68, 9], [-3.39, 1.57, 8], [1.44, 0.68, 3], [1.44, 1.57, 3],
      [-3.39, 3.57, 9], [-3.39, 4.48, 5], [-0.33, 3.57, 8], [0.65, 4.48, 5]]) {
      s.box(n * 0.31, 0.12, 0.38, WOOD, [x + n * 0.155, y, 0.76], undefined, 0.045);
      for (let i = 0; i < n; i++) {
        const h = 0.52 + (i * 2 + n) % 5 * 0.05;
        s.box(0.27, h, 0.27, books[(i + n + Math.round(y)) % 6], [x + 0.16 + 0.31 * i, y + h / 2 + 0.06, 0.75], undefined, 0.025);
      }
    }
    for (const x of [0.01, 0.94]) {
      s.box(0.88, 2.42, 0.17, 0xffea33, [x, 1.45, 0.75], undefined, 0.06);
      s.box(0.19, 0.68, 0.07, glow, [x, 1.79, 0.88], [0, 0, -0.58], 0);
    }
    s.box(0.12, 2.5, 0.18, plum, [-0.48, 4.67, 0.67]);
    lights(s, -0.5, 6, 0.8, 2, 1.62);
    awning(s, -0.5, 3.05, 1.35, 8, 0.84, 1.1, violet);
    // Hanging cup sign
    s.box(1.86, 0.17, 0.2, grape, [3.48, 5.3, 0.33]);
    for (const x of [3.4, 4.1]) s.box(0.09, 0.65, 0.1, INK, [x, 4.97, 0.33], undefined, 0);
    s.tube(1, 1, 0.23, gold, [3.75, 3.83, 0.38], LYING, 0.09, 24);
    s.tube(0.2, 0.2, 0.1, cream, [4.16, 3.69, 0.59], LYING, 0.05, 10);
    s.wheel([[0, -0.33], [0.28, -0.29], [0.41, -0.1], [0.45, 0.22], [0, 0.22]], cream, [3.69, 3.66, 0.69], [1, 1, 0.55], undefined, 0.055);
    for (const x of [3.45, 3.68, 3.91]) s.pipe([[x, 4, 0.59], [x + 0.06, 4.18, 0.59], [x, 4.36, 0.59]], 0.045, 0x9f482b, 0);
    s.tube(0.1, 0.13, 0.93, WOOD, [-1.48, 0.68, 2]).tube(0.64, 0.64, 0.14, 0xffce74, [-1.48, 1.17, 2]);
    for (const k of sides) {
      const x = -1.48 + k * 1.1;
      s.tube(0.45, 0.45, 0.15, pink, [x, 0.77, 2.17], undefined, 0.065);
      s.ball(0.44, pink, [x + k * 0.25, 1.14, 1.9], [1, 1.22, 0.36], [0, -k * 0.65, 0], 0.065);
      for (const j of sides) s.box(0.13, 0.53, 0.39, WOOD, [x + j * 0.26, 0.48, 2.17], [0, 0, j * 0.2], 0.05);
      s.tube(0.52, 0.37, 0.77, 0xffa770, [k * 3.66, 0.6, 1.52]);
      for (const i of [-1, 0, 1]) s.ball(0.43, 0x12b76a, [k * 3.66 + i * 0.33, i ? 1.26 : 1.62, 1.52]);
    }
    return s;
  }

  function market() {
    const s = new Solid();
    s.box(8.9, 0.26, 4.45, grape, [0, 0.13, 0]);
    for (const k of sides) {
      const x = k * 2.11, c = k < 0 ? pink : blue;
      s.box(4, 4.86, 0.22, 0xffda74, [x, 2.68, -1.37]);
      for (const j of sides) s.box(0.19, 4.44, 1.6, 0xee8659, [x + j * 1.95, 2.47, -0.65]);
      awning(s, x, 4.5, 0.51, 4, 1.04, 2.6, c);
      lights(s, x, 4.35, 0.47, 4, 1);
      s.box(4.13, 0.98, 2.55, c, [x, 0.77, 0.84]);
      for (const j of [-1, 0, 1]) s.box(0.055, 0.65, 0.06, k < 0 ? 0xcc397b : 0x218bd5, [x + j, 0.61, 2.13], undefined, 0);
      for (const j of sides) {
        const a = x + j, colour = j < 0 ? pink : blue;
        if (k < 0) {
          s.box(1.55, 0.1, 0.13, WOOD, [a, 2.85, 0.16], undefined, 0.05);
          s.box(0.09, 0.12, 1.6, WOOD, [a, 2.85, -0.56], undefined, 0);
          for (const b of [a - 0.31, a + 0.31]) {
            s.box(0.43, 0.94, 0.22, colour, [b, 2.31, 0.23], undefined, 0.05);
            s.ball(0.26, colour, [b - 0.13, 1.87, 0.29], [1.42, 0.9, 0.64], [0, 0, 0.48], 0.05);
            for (const y of [2.21, 2.55]) s.box(0.44, 0.16, 0.07, WHITE, [b, y, 0.35], undefined, 0);
          }
          for (let i = 0; i < 2; i++) s.box(1.14, 0.19, 0.87, i ? colour : cream, [a, 1.39 + i * 0.25, 1.47], undefined, 0.055);
        for (const h of sides) s.box(0.32, 0.15, 0.49, colour, [a + 0.64 * h, 1.62, 1.33], [0, -h * 0.42, 0], 0.04);
          s.tube(0.19, 0.19, 0.06, cream, [a, 1.76, 1.18], undefined, 0, 10);
        } else {
          const hat = j < 0 ? gold : 0xc970ff;
          s.tube(0.53, 0.86, 0.29, hat, [a, 1.45, 0.18]).tube(0.44, 0.56, 0.66, hat, [a, 1.9, 0.18]);
          s.tube(0.55, 0.59, 0.17, cream, [a, 1.72, 0.18], undefined, 0.035);
          for (const b of [a - 0.4, a + 0.4])
            s.pipe(curve(12, t => [b + 0.29 * Math.sin(t * 6.28), 1.39, 1.56 + 0.4 * Math.cos(t * 6.28)]), 0.1, j < 0 ? pink : gold, 0.04);
        }
      }
    }
    return s;
  }

  function riceCakes(s, y, z) {
    s.tube(1, 1, 0.08, 0xda300d, [0, y, z], undefined, 0, 20);
    around(5, a => s.tube(0.15, 0.15, 0.53, 0xff9b15, [0.64 * Math.sin(a), y + 0.09, z + 0.64 * Math.cos(a)], [0, a, 1.57], 0.028, 8));
    for (const k of [-1, 0, 1]) s.ball(0.114, 0x40b52a, [k * 0.17, y + 0.14, z + k * k * 0.17], undefined, undefined, 0.025);
  }
  function tent() {
    const s = new Solid();
    s.box(7.45, 5.25, 0.23, 0xffca50, [0, 2.63, -1.68]);
    for (const k of sides) {
      s.box(0.41, 4.52, 3.52, orange, [k * 3.95, 2.31, -0.14], [0, 0, k * 0.13]);
      s.box(0.18, 4.4, 0.18, WOOD, [k * 3.55, 2.2, 0.35]);
      s.box(0.13, 4.7, 0.15, 0xba400f, [k * 2.1, 2.35, -1.55], undefined, 0);
    }
    awning(s, 0, 4.56, 0.66, 5, 1.64, 3.12, orange);
    for (const k of sides) s.pipe([[k * 2.12, 5.57, -2.18], [k * 2.8, 4.76, 0.49]], 0.038, 0xba400f, 0);
    lights(s, 0, 4.29, 0.64, 4, 1.85);
    s.box(7.57, 1.35, 2.32, orange, [0, 0.68, 0.99]).box(7.68, 0.18, 2.43, 0xffb45f, [0, 1.42, 0.99]);
    for (const k of sides) {
      const x = k * 1.54;
      for (const j of sides) s.box(0.19, 0.98, 0.35, 0x695968, [x + j * 0.42, 0.5, 2.97], [0, 0, j * 0.22], 0.065);
      s.tube(0.76, 0.76, 0.25, pink, [x, 1.05, 2.97]);
      s.box(0.065, 1.1, 0.06, 0xd75000, [k * 3.36, 0.55, 2.17], undefined, 0);
      s.box(1.96, 0.26, 1.38, k < 0 ? 0xaaaac0 : cream, [k * 2.45, 1.61, 1.23], undefined, 0.065);
      s.box(0.47, 0.15, 0.24, INK, [k * 1.19, 1.91, 1.03]);
    }
    s.tube(1.12, 0.87, 0.47, 0x484355, [0, 1.76, 1.03], undefined, 0.09, 20);
    riceCakes(s, 2, 1.03);
    for (const i of [-1, 0, 1]) {
      const x = -2.45 + i * 0.58;
      s.tube(0.06, 0.06, 1.48, WOOD, [x, 2.41, 1.1], undefined, 0.035, 6);
      for (let j = 0; j < 3; j++) s.tube(0.27, 0.26, 0.34, 0xffcf55, [x, 1.88 + j * 0.31, 1.1], [0, 0, j % 2 ? 0.31 : -0.31], 0.035, 11);
      for (const [r, c, z] of [[0.32, INK, 1.19], [0.25, WHITE, 1.61], [0.17, 0x369547, 1.68], [0.115, 0xffaa16, 1.72]])
        s.tube(r, r, r === 0.32 ? 0.84 : 0.1, c, [2.45 + i * 0.63, 2.1 + (z - 1.19) * 0.35, z], [1.22, 0, 0], 0, 14);
    }
    for (const x of [-0.46, 0, 0.46])
      s.pipe(curve(8, t => [x + 0.08 * Math.sin(6.28 * t), 2.52 + 0.65 * t, 0.79]), 0.056, cream, 0, 6);
    return s;
  }
  function stage() {
    const s = new Solid(), deck = [1, 1, 0.65];
    s.tube(4.5, 4.5, 0.8, grape, [0, 0.4, 0], undefined, 0.09, 36, deck);
    s.tube(4.44, 4.44, 0.1, lilac, [0, 0.83, 0], undefined, 0, 36, deck);
    s.box(3.1, 0.32, 0.81, 0xb081df, [0, 0.16, 3.13]).box(2.69, 0.31, 0.56, 0xd6a0ff, [0, 0.475, 3.03]);
    s.box(5.26, 3.12, 0.37, plum, [0, 2.43, -1.44]).box(5.04, 2.91, 0.16, pink, [0, 2.48, -1.2], undefined, 0);
    s.box(4.69, 2.55, 0.12, 0xff97e6, [0, 2.48, -1.06], undefined, 0);
    const arch = (a, r) => [r * Math.sin(a), 2.42 + (r - 0.57) * Math.cos(a), -1.3];
    for (const k of sides) s.box(0.57, 1.61, 0.32, grape, [3.55 * k, 1.66, -1.23]);
    for (const r of [3.42, 3.92]) s.pipe(curve(18, t => arch((t - 0.5) * Math.PI, r)), 0.11, grape, 0.065, 8);
    for (let i = -5; i <= 5; i++) s.pipe([arch(i * 0.3, 3.42), arch(i * 0.3, 3.92)], 0.08, lilac, 0.045);
    for (let i = -2; i <= 2; i++) {
      const [x, y] = arch(i * 0.58, 3.68), c = [gold, i < 0 ? 0x66faff : pink, 0x66faff][Math.abs(i)];
      s.tube(0.39, 0.43, 1.08, grape, [x, y, -0.87], LYING, 0.07, 12).tube(0.32, 0.32, 0.15, c, [x, y, -0.28], LYING, 0.05, 12);
    }
    for (const k of sides) {
      for (const a of [0.46, 0.68, 0.9, 1.12, 1.34]) s.ball(0.18, glow, [k * 4.49 * Math.sin(a), 0.42, 2.93 * Math.cos(a)], undefined, undefined, 0);
      const x = k * 3.34;
      s.box(1.36, 2.53, 1.47, plum, [x, 2.12, 0.19]).box(1.18, 2.36, 0.13, grape, [x, 2.12, 0.98], undefined, 0);
      for (const [y, r] of [[1.61, 0.48], [2.69, 0.37]])
        s.tube(r, r, 0.15, lilac, [x, y, 1.1], LYING, 0.055).tube(r * 0.71, r * 0.71, 0.1, plum, [x, y, 1.21], LYING, 0);
      s.tube(0.38, 0.43, 0.13, plum, [k, 0.96, 1.55]).tube(0.08, 0.08, 1.64, grape, [k, 1.82, 1.55], undefined, 0.055, 8);
      s.tube(0.17, 0.11, 0.68, grape, [k, 2.64, 1.55], [0, 0, k * 0.94], 0.055, 10);
      s.ball(0.26, 0xffdef6, [k * 0.7, 2.86, 1.55], undefined, undefined, 0.065);
    }
    return s;
  }

  function lamp() {
    const s = new Solid(0.07), grey = 0x9499a3;
    s.tube(0.46, 0.54, 0.29, grey, [-0.58, 0.145, 0]);
    s.tube(0.14, 0.14, 3.37, 0xc6cbd1, [-0.58, 1.93, 0], undefined, 0.07, 10);
    s.grid(10, 8, (i, j) => {
      const a = j * Math.PI / 16, b = i * Math.PI / 5, r = 0.4 + 0.14 * Math.cos(b);
      return [[-0.18 - r * Math.cos(a), 3.6 + r * Math.sin(a), 0.14 * Math.sin(b)], [-Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]];
    }, 0xc6cbd1);
    s.tube(0.14, 0.14, 1.0, 0xc6cbd1, [0.31, 4, 0], ACROSS, 0.07, 10);
    s.ball(0.16, 0xc6cbd1, [0.84, 4, 0], undefined, undefined, 0.04).tube(0.14, 0.14, 0.26, 0xc6cbd1, [0.84, 3.87, 0], undefined, 0.06, 10);
    s.ball(0.7, 0xfffa38, [0.84, 3.17, 0], [1, 0.7, 1]);
    return s.wheel([[0.81, 0], [0.78, 0.23], [0.53, 0.47], [0, 0.53]], grey, [0.84, 3.41, 0]);
  }
  function stick(s = new Solid(0.05), x = 0, y = 0, z = 0, r = 1, a = 0) {
    const at = h => [x - r * h * Math.sin(a), y + r * h * Math.cos(a), z], turn = [0, 0, a], line = r * 0.05;
    s.tube(0.22 * r, 0.14 * r, 0.94 * r, cream, at(0.47), turn, line, 10).tube(0.32 * r, 0.3 * r, 0.17 * r, pink, at(0.96), turn, line, 12);
    s.ball(0.57 * r, 0xbfeaff, at(1.48), undefined, undefined, line);
    s.ball(0.075 * r, pink, [x - 0.64 * r * Math.sin(a), y + 0.64 * r * Math.cos(a), z + 0.19 * r], undefined, undefined, 0.025 * r);
    // The heart faces the child at the top of the wave.
    const b = a ? -2.2 : 0, heart = (i, j) => {
      const t = i * Math.PI / 12, u = Math.sin(t)**3, v = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
      const h = j * v * 0.84 - (j ? 0.11 : 0);
      return [[j * u * Math.cos(b) - h * Math.sin(b), j * u * Math.sin(b) + h * Math.cos(b), -j * (v * 0.55 + 0.17)], [0, 0, 1]];
    };
    for (const [k, c, d] of [[0.38, INK, 0.59], [0.31, pink, 0.65]]) {
      const p = at(1.48), offset = r * d * 0.55;
      s.grid(24, 1, heart, c, { at: [p[0] - Math.sin(b) * offset, p[1] + Math.cos(b) * offset, z + r * d * 0.84], size: [k * r, k * r, k * r], line: 0 });
    }
    return s;
  }
  function bowl() {
    const s = new Solid(0.06);
    s.wheel([[0, 0], [0.62, 0], [0.89, 0.24], [1.11, 0.88], [1, 0.9]], 0xf53542, [0, 0, 0], undefined, undefined, 0.06, 24);
    s.tube(1.19, 1.17, 0.12, cream, [0, 0.92, 0], undefined, 0.04, 24);
    s.pipe(curve(40, t => [1.03 * Math.sin(t * 6.28), 0.56 + 0.055 * Math.sin(t * 50.24), 1.03 * Math.cos(t * 6.28)]), 0.07, WHITE, 0, 5);
    riceCakes(s, 0.97, 0);
    s.tube(0.045, 0.045, 1.61, 0xffce72, [0.56, 1.58, -0.26], [0, 0, -0.55], 0.03, 6);
    return s.tube(0.18, 0.18, 0.75, 0xff9b15, [0.61, 1.65, -0.26], [0, 0, 1.02], 0.05, 10);
  }

  function cat() {
    const grey = 0xbebebe, stripe = 0x414046, jacket = 0x9232fa, shorts = 0x286ae0, body = new Solid(0.05), head = new Solid(0.05);
    const { legs, arms } = limbs({ leg: shorts, foot: cream, sleeve: jacket, hand: cream, neck: 1.54, shoulders: 0.51, long: 0.81 });
    body.tube(0.53, 0.48, 0.39, shorts, [0, 0.66, 0]).tube(0.44, 0.63, 0.91, jacket, [0, 1.22, 0]);
    body.tube(0.62, 0.65, 0.12, WHITE, [0, 0.81, 0], undefined, 0.025).box(0.3, 0.9, 0.09, cream, [0, 1.22, 0.56], [-0.2, 0, 0], 0.025);
    const tail = smoothLine([[-0.1, 0.73, -0.4], [-0.64, 0.8, -0.83], [-1.11, 1.15, -0.74], [-1.17, 1.59, -0.52]], 15);
    body.pipe(tail, 0.18, grey, 0.05, 8).ball(0.18, grey, tail[15]);
    body.box(0.18, 0.069, 0.06, gold, [0.39, 1.06, 0.46], [-0.13, 0.61, -0.55], 0.017);
    for (const i of [3, 7, 11]) body.pipe(tail.slice(i, i + 2), 0.19, stripe, 0, 8);
    const R = [0.94, 0.81, 0.79], on = onBall(head, R);
    head.ball(1, grey, [0, 0, 0], R).ball(1, cream, [0, -0.17, 0.49], [0.72, 0.54, 0.39], undefined, 0);
    head.pipe(curve(18, t => [1.05 * Math.cos(t * 2.82 + 0.16), 1.01 * Math.sin(t * 2.82 + 0.16), -0.11]), 0.113, pink, 0.045, 10);
    for (const k of sides) {
      arms[k < 0 ? 0 : 1].solid.tube(0.23, 0.23, 0.09, WHITE, [k * 0.289, -0.645, 0], [0, 0, k * 0.45], 0.017, 10);
      head.wheel([[0.36, 0], [0.29, 0.26], [0.1, 0.56], [0, 0.59]], grey, [k * 0.54, 0.42, 0.15], [1, 1, 0.61], [0, 0, -k * 0.31], 0.045, 10);
      head.tube(0.03, 0.18, 0.32, 0xffa6cd, [k * 0.66, 0.73, 0.29], [0, 0, -k * 0.31], 0, 8, [1, 1, 0.5]);
      head.tube(0.41, 0.41, 0.32, pink, [k, 0, 0], ACROSS, 0.05, 16).ball(0.28, 0xffa5d8, [k * 1.16, 0, 0], [0.4, 1, 1], undefined, 0.03);
      on(k * 0.39, 0.43, [0.095, 0.13, 0.066], INK);
      for (const b of [0.18, -0.12]) on(k * 0.91, b, [0.22, 0.055, 0.055], stripe, k * 0.08);
      for (const b of [0.18, 0.54]) on(Math.PI + k * 0.22, b, [0.25, 0.064, 0.056], stripe);
    }
    for (const a of [-0.44, 0, 0.44]) on(a, 1.02, [0.066, 0.25, 0.06], stripe);
    head.ball(0.112, INK, [0, 0.179, 0.843], [1.27, 0.76, 0.7], undefined, 0);
    head.ball(0.19, INK, [0, -0.09, 0.869], [1.1, 1.3, 0.45], undefined, 0);
    head.ball(0.16, 0xff7099, [0, -0.113, 0.914], [1, 1.08, 0.35], undefined, 0);
    for (const k of sides) head.pipe(curve(6, t => [k * t * 0.29, 0.111 - 0.077 * Math.sin(t * 3.14), 0.948 - t * 0.136]), 0.029, INK, 0);
    arms[1].at[2] = 0.27;
    stick(arms[1].solid, 0.39, -0.61, 0.14, 0.45, -3.26);
    return { body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.32, 0] }, legs, arms };
  }
  return {
    places: [cafe, market, tent, stage], tops: [6.75, 5.8, 6.1, 6.4],
    plants: [{ make: lamp, room: 0.86, tall: true }, { make: stick, room: 0.55 }, { make: bowl, room: 1.08 }],
    friend: cat, size: 1.12, grass: 0xa393ff, bank: 0x7664cd, earth: 0x594782,
    path: 0xfff0b8, verge: 0xe3bc88, sea: [0.085, 0.095, 0.32], foam: [0x2f387e, 0x48539b],
  };
})();
