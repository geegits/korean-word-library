/* ---------- Puppy picnic in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const puppyVillage = (() => {
  const { LYING, ACROSS, WOOD, DARK, CREAM, WHITE, curve, around, flower, onBall, limbs } = villageParts,
    RED = 0xff3028, BLUE = 0x008eef, GREEN = 0x44cb34, GOLD = 0xffdf12, HONEY = 0xffc361, TAN = 0xf79736, PINK = 0xff94c2;
  const sides = [-1, 1], PI = Math.PI;
  // Rounded shapes with fewer rings for small details and clumps of leaves.
  function oval(s, at, size, colour, line = 0.06, turn, n = 9) {
    s.wheel([[0, -1], [0.59, -0.81], [0.95, -0.31], [0.95, 0.31], [0.59, 0.81], [0, 1]], colour, at, size, turn, line, n);
  }
  function arc(s, [x, y, z], radius, width, start, end, colour, steps) {
    s.grid(10, steps, (i, j) => {
      const a = start + (end - start) * j / steps, b = i * PI / 5, r = radius + width * Math.cos(b);
      return [[x + r * Math.cos(a), y + r * Math.sin(a), z + width * Math.sin(b)],
        [Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b)]];
    }, colour, { line: 0.055 });
  }
  function leafy(s, x, z, k) {
    const at = (a, b, c) => [x + a * k, b * k, z + c * k], bark = 0xcb742c;
    s.wheel([[0.9, 0], [0.49, 0.45], [0.37, 1.7], [0.48, 2.7], [0.25, 3.5]], bark, at(0, 0, 0), [k, k, k], undefined, 0.09, 12);
    for (const d of sides) {
      s.pipe([at(0, 1.65, 0), at(d * 0.64, 2.32, 0.25), at(d * 1.47, 2.68, 0.18)], 0.22 * k, bark);
      oval(s, at(d * 0.65, 0.23, 0.12), [0.55 * k, 0.2 * k, 0.39 * k], bark, 0.08, [0, 0, -d * 0.22]);
    }
    for (const [a, b, c, r] of [[0, 3.65, -0.4, 1.55], [-1.46, 3, 0, 1], [1.46, 3, 0, 1], [-0.88, 3.8, 0.4, 1.12],
      [0.88, 3.8, 0.4, 1.12], [0, 4.05, 0.65, 1.05], [-1.47, 3.71, -0.41, 0.82], [1.47, 3.71, -0.41, 0.82],
      [-0.53, 4.29, -0.36, 0.86], [0.53, 4.29, -0.36, 0.86]])
      oval(s, at(a, b, c), [r * k, r * k * 0.8, r * k], GREEN, 0.1, undefined, 10);
    return s;
  }
  function picnic() {
    const s = leafy(new Solid(), -2, -1.2, 1.16);
    s.box(6.9, 0.13, 4.8, RED, [0.95, 0.065, 0.65]);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++)
      if ((i + j) % 2) s.box(0.74, 0.05, 0.77, WHITE, [-2.09 + i * 0.76, 0.145, -1.32 + j * 0.79], undefined, 0);
    const basket = [0.32, 0.8, -0.15];
    s.tube(1.2, 0.93, 1.28, TAN, basket, undefined, 0.08, 16, [1, 1, 0.77]);
    for (const y of [0.55, 0.94, 1.35]) {
      const r = 0.96 + y * 0.21;
      s.tube(r, r, 0.1, y > 1 ? HONEY : WOOD, [0.32, y, -0.15], undefined, 0.04, 16, [1, 1, 0.77]);
    }
    around(14, a => s.pipe([0.24, 1.33].map(y =>
      [0.32 + Math.cos(a) * (0.92 + y * 0.21), y, -0.15 + Math.sin(a) * (0.71 + y * 0.16)]), 0.04, DARK, 0));
    arc(s, [0.32, 1.38, -0.15], 1.06, 0.15, 0, PI, TAN, 16);
    s.box(1.15, 0.1, 1.42, RED, [0.45, 1.49, 0.01], undefined, 0.05);
    for (const x of [0.12, 0.76]) s.box(0.29, 0.06, 1.4, WHITE, [x, 1.56, 0.01], undefined, 0);
    for (const z of [-0.42, 0.19, 0.63]) s.box(1.14, 0.05, 0.19, WHITE, [0.45, 1.62, z], undefined, 0);
    // Picture cards propped up on the rug.
    const tilt = [-0.83, 0, 0], card = (x, h, d = 0.16) => [x + 0.18, 0.75 + 0.675 * h + 0.74 * d, 2.46 - 0.74 * h + 0.675 * d];
    for (const x of [-0.5, 1.38, 3.26]) {
      s.box(1.69, 1.66, 0.13, INK, card(x, 0, 0), tilt, 0.04);
      s.box(1.6, 1.58, 0.06, 0xfffae6, card(x, 0, 0.08), tilt, 0);
      s.box(0.18, 1.05, 0.14, HONEY, [x + 0.18, 0.68, 1.79], [0.46, 0, 0], 0.035);
    }
    for (const d of sides) {
      oval(s, card(-0.5 + d * 0.18, -0.12), [0.38, 0.49, 0.12], RED, 0.05, tilt);
      oval(s, card(-0.5 + d * 0.16, 0.52), [0.21, 0.15, 0.09], GREEN, 0.035, tilt);
      oval(s, card(1.38 + d * 0.23, -0.48), [0.29, 0.14, 0.09], GREEN, 0.03, tilt);
      s.tube(0.19, 0.19, 0.12, INK, card(3.26 + d * 0.41, -0.34, 0.29), [0.74, 0, 0], 0, 10);
      s.box(0.29, 0.26, 0.06, 0x92efff, card(3.26 + d * 0.2, 0.21, 0.29), tilt, 0);
    }
    s.box(0.1, 0.76, 0.1, GREEN, card(1.38, -0.33), tilt, 0);
    flower(s, card(1.38, 0.29), GOLD, 0.48, TAN, 6, tilt);
    s.box(1.35, 0.39, 0.16, BLUE, card(3.26, -0.13), tilt, 0.05).box(0.94, 0.47, 0.15, BLUE, card(3.26, 0.19), tilt, 0.05);
    return s;
  }

  function toys() {
    const s = new Solid(), milk = 0xfff7d9;
    s.box(8, 4.6, 3.1, milk, [0, 2.3, -0.65]).box(6.25, 4.3, 0.16, WOOD, [-0.65, 2.25, 0.98]);
    for (const x of [-3.84, 2.53]) s.box(0.32, 4.6, 3.24, milk, [x, 2.3, 0]);
    for (const y of [0.16, 2.06]) s.box(6.12, 0.3, 1.42, TAN, [-0.65, y, 1.7]);
    s.box(1.38, 4.52, 0.92, milk, [3.31, 2.26, 1.32]).box(1.06, 2, 0.14, 0x42caff, [3.32, 2.42, 1.82]);
    s.box(0.09, 2, 0.08, INK, [3.32, 2.42, 1.94], undefined, 0).box(1.1, 0.1, 0.08, INK, [3.32, 2.42, 1.95], undefined, 0);
    s.box(7.91, 0.49, 3.65, milk, [0, 4.78, -0.3]);
    for (const x of [-3.79, 3.79]) s.box(0.3, 1.12, 0.32, milk, [x, 5.46, -2]);
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 1.22, c = i % 2 ? milk : RED;
      s.box(1.22, 0.22, 4.2, c, [x, 5.54, -0.36], [0.31, 0, 0], 0.07);
      s.tube(0.61, 0.61, 0.29, c, [x, 4.83, 1.68], LYING, 0.07);
    }
    for (let i = 0; i < 3; i++) {
      const x = -2.63 + 1.98 * i, c = [milk, GOLD, PINK][i];
      s.box(1.2, 0.45, 0.4, c, [x, 0.85, 2.29], undefined, 0.06);
      for (const d of sides) for (const k of sides) oval(s, [x + d * 0.59, 0.85 + k * 0.23, 2.29], [0.28, 0.31, 0.26], c);
    }
    const soccer = [-2.63, 3.02, 1.94], tennis = [-0.65, 3.02, 1.94], beach = [1.33, 3.02, 1.94];
    s.ball(0.81, WHITE, soccer).ball(0.81, GOLD, tennis).ball(0.81, WHITE, beach);
    const patch = (x, y, z) => {
      const b = Math.atan2(z, y), a = -Math.asin(x);
      s.tube(0.29, 0.29, 0.115, INK, [soccer[0] + x * 0.76, 3.02 + y * 0.76, 1.94 + z * 0.76], [b, 0, a], 0, 5);
    };
    patch(0, 0.54, 0.842);
    around(5, a => patch(Math.sin(a) * 0.9, 0.24 + Math.cos(a) * 0.756, 0.37 - Math.cos(a) * 0.486));
    for (const d of sides) s.pipe(curve(14, t => {
      const a = PI * t - 0.95, x = d * (0.32 + 0.34 * Math.sin(a - 0.6) ** 2), r = Math.sqrt(0.67 - x * x);
      return [x - 0.65, 3.02 + r * Math.sin(a), 1.94 + r * Math.cos(a)];
    }), 0.05, WHITE, 0);
    [GOLD, RED, BLUE, WHITE, RED, BLUE].forEach((c, k) => {
      s.grid(4, 9, (i, j) => {
        const a = (k + i / 4) * PI / 3, b = j * PI / 9, r = Math.sin(b), out = [r * Math.cos(a), Math.cos(b), r * Math.sin(a)];
        return [out.map(v => v * 0.85), out];
      }, c, { at: beach, turn: [0.63, 0, 0], line: 0 });
    });
    s.ball(0.2, WHITE, [1.33, 3.71, 2.45], undefined, undefined, 0.04);
    return s;
  }

  function workshop() {
    const s = new Solid(), pine = 0xffce72;
    s.tube(4.55, 4.6, 0.15, 0xffc564, [0, 0.075, 0], undefined, 0.09, 32, [1, 1, 0.67]);
    for (let i = 0; i < 4; i++) s.box(5.1, 0.8, 3.6, TAN, [0, 0.56 + 0.83 * i, -0.68], undefined, 0.05);
    for (const d of sides) {
      s.box(0.4, 3.52, 0.44, pine, [2.42 * d, 1.91, 1.17]);
      s.box(5.9, 0.33, 0.34, pine, [0, 3.62, -0.68 + d * 2.04]);
      for (const x of [-2.65, -1.32, 0, 2.65]) s.box(0.28, 0.29, 2.85, pine, [x, 4.51, -0.68 + d * 1.04], [d * 0.69, 0, 0]);
      for (let j = 0; j < 3; j++) {
        const y = 5.32 - j * 0.62, z = -0.68 + d * (0.5 + j * 0.75);
        s.box(2.94, 0.2, 0.97, DARK, [1.45, y, z], [d * 0.69, 0, 0], 0.065);
        s.box(2.91, 0.28, 0.89, TAN, [1.45, y, z], [d * 0.69, 0, 0], 0);
        for (const x of [0.23, 2.65]) s.tube(0.085, 0.085, 0.08, DARK, [x, y + 0.15, z + d * 0.12], [d * 0.69, 0, 0], 0, 7);
      }
    }
    s.box(5.82, 0.32, 0.34, pine, [0, 5.43, -0.68]);
    // End grain on the timber frame.
    for (const x of [-2.72, 2.72]) for (const y of [3.62, 5.43]) {
      const z = y < 4 ? 1.56 : -0.48;
      s.tube(0.16, 0.16, 0.09, HONEY, [x, y, z], LYING, 0.04, 12);
      s.tube(0.07, 0.07, 0.08, WOOD, [x, y, z + 0.06], LYING, 0, 10);
    }
    for (const x of [-2.65, -1.32]) for (const z of [1.39, -0.68])
      s.tube(0.095, 0.095, 0.19, WOOD, [x, z > 0 ? 3.82 : 5.58, z], undefined, 0.025, 8);
    // One continuous arch, with a dark border round each band.
    for (const [r, z, c] of [[1.53, 1.43, INK], [1.44, 1.48, pine], [1.12, 1.53, INK], [1.03, 1.58, DARK]]) {
      s.tube(r, r, 0.32, c, [0, 1.59, z], LYING, 0, 24).box(2 * r, 1.5, 0.52, c, [0, 0.9, z - 0.14], undefined, 0);
    }
    s.box(1.98, 0.07, 0.08, 0x643219, [0, 1.16, 1.73], undefined, 0);
    s.box(1.95, 0.91, 1.12, RED, [-3.19, 0.61, 1.29]).box(1.68, 0.09, 0.88, DARK, [-3.19, 1.09, 1.29], undefined, 0);
    s.box(0.35, 0.38, 0.12, 0xb3b4bb, [-3.19, 0.87, 1.89], undefined, 0.05);
    s.box(0.26, 1.43, 0.25, HONEY, [-3.45, 1.61, 1.32], [0, 0, 0.32]).box(1.03, 0.46, 0.51, 0x999ca3, [-3.66, 2.27, 1.32], [0, 0, 0.32]);
    s.box(0.27, 0.58, 0.58, 0xc1c4ca, [-4.05, 2.14, 1.32], [0, 0, 0.32], 0.055);
    s.tube(0.12, 0.15, 1.24, GOLD, [-2.79, 1.61, 1.37], [0, 0, -0.32], 0.05, 8);
    for (const [x, y] of [[2.41, 0.69], [3.57, 0.69], [3, 1.78]]) {
      s.box(1.06, 1.06, 1.08, INK, [x, y, 1.68], undefined, 0.045);
      s.box(0.94, 1.04, 0.94, pine, [x, y + 0.06, 1.68], undefined, 0).box(0.94, 0.94, 0.1, HONEY, [x, y, 2.22], undefined, 0);
    }
    for (const d of sides) {
      const x = -1 + d * 0.47, z = 2.35 - d * 0.33;
      s.box(2.51, 0.26, 0.58, WOOD, [x, 0.29, z], [0, -0.11, 0], 0.06);
      s.box(2.42, 0.08, 0.52, pine, [x, 0.43, z], [0, -0.11, 0], 0);
      for (const k of sides) s.tube(0.076, 0.076, 0.08, DARK, [x + k, 0.47, z + k * 0.11], undefined, 0, 8);
    }
    return s;
  }

  function park() {
    const s = new Solid(0.075);
    s.tube(4.73, 4.8, 0.16, 0xffd47b, [0, 0.08, 0], undefined, 0.1, 40, [1, 1, 0.73]);
    for (const [x, z, h] of [[-2.47, -1.52, 3.1], [-1.53, 0.73, 1.46], [-2.29, 2.19, 1.23]]) {
      for (const d of sides) {
        const a = x + d * 1.29;
        s.tube(0.39, 0.44, 0.17, GOLD, [a, 0.24, z], undefined, 0.06, 12).tube(0.14, 0.14, h, BLUE, [a, 0.26 + h / 2, z], undefined, 0.06, 10);
        s.ball(0.14, BLUE, [a, h + 0.26, z], undefined, undefined, 0.055);
      }
      if (h < 2) for (let i = -2; i <= 2; i++) s.tube(0.14, 0.14, 0.49, i % 2 ? RED : WHITE, [x + i * 0.49, h - 0.2, z], ACROSS, 0.045, 10);
    }
    around(8, (a, i) => arc(s, [-2.47, 1.96, -1.52], 1.02, 0.25, a, a + PI / 4, i % 2 ? RED : WHITE, 5));
    // Open tunnel angled across the sand, lined in dark blue.
    const axis = [PI / 2, 0, 1.06], along = t => [0.44 + Math.sin(1.06) * t, 1.17, -1.06 - Math.cos(1.06) * t];
    s.wheel([[0.72, 1.66], [0.72, -1.66]], 0x1157a4, along(1.26), undefined, axis, 0, 24);
    [BLUE, GOLD, RED, BLUE].forEach((c, i) => {
      s.wheel([[0.73, -0.43], [1.03, -0.43], [1.03, 0.43], [0.73, 0.43]], c, along(i * 0.84), undefined, axis, 0.075, 24);
    });
    for (const d of sides) for (let i = 0; i < 5; i++) {
      const t = d * (0.16 + i * 0.32), y = 2.58 - i * 0.52, turn = [d * 1.094, -0.287, d * 0.5];
      const x = 2.51 - t * 0.54, z = 1.02 + t * 0.842;
      s.box(1.95, 0.19, 0.62, INK, [x, y, z], turn, 0.055);
      s.box(1.81, 0.29, 0.55, i < 3 ? GOLD : RED, [x, y, z], turn, 0);
    }
    return s;
  }

  function roundTree() { return leafy(new Solid(), 0, 0, 1); }
  function bloom(s, x, y, z, r, colour) {
    around(5, a => oval(s, [x + 0.54 * r * Math.sin(a), y + 0.45 * r * Math.cos(a), z - 0.29 * r * Math.cos(a)],
      [0.46 * r, 0.46 * r, 0.25 * r], colour, 0.058, [-0.55, 0, 0], 8));
    oval(s, [x, y + 0.13 * r, z + 0.21 * r], [0.32 * r, 0.32 * r, 0.18 * r], GOLD, 0.045, [-0.55, 0, 0]);
  }
  function shrub() {
    const s = new Solid();
    for (const d of [-1, 0, 1]) oval(s, [d * 0.78, d ? 0.54 : 0.87, 0], [0.89, d ? 0.69 : 1.01, 0.92], GREEN, 0.085, undefined, 14);
    bloom(s, 0, 1.22, 0.88, 0.63, RED);
    return s;
  }
  function daisies() {
    const s = new Solid();
    for (const d of sides) {
      s.pipe([[0, 0, 0], [d * 0.4, 1.42, 0], [d * 0.72, 1.86, 0]], 0.13, GREEN, 0.065);
      oval(s, [d * 0.46, 0.37, 0.17], [0.23, 0.68, 0.22], GREEN, 0.065, [0, 0, -d * 0.87], 7);
      bloom(s, d * 0.79, 1.91, 0.09, 0.78, d < 0 ? RED : WHITE);
    }
    return s;
  }

  function puppy() {
    const fur = 0xff982b, pink = 0xff99a4, body = new Solid(0.05), head = new Solid(0.052), R = [0.98, 0.85, 0.82];
    body.ball(1, fur, [0, 1, 0], [0.56, 0.75, 0.49]);
    oval(body, [0, 0.96, 0.32], [0.4, 0.61, 0.24], CREAM, 0);
    body.tube(0.57, 0.54, 0.24, RED, [0, 1.53, 0]);
    for (const d of sides) oval(body, [-0.69, 1.49 + d * 0.1, 0.16], [0.36, 0.13, 0.13], RED, 0.035, [0, 0, -d * 0.5]);
    body.ball(0.23, RED, [0, 1.28, 0.64], undefined, undefined, 0.035);
    flower(body, [0, 1.44, 0.8], 0x26952a, 0.15, 0x26952a);
    const tail = [-0.64, 1.05, -0.77];
    body.pipe([[0, 0.69, -0.25], [-0.34, 0.71, -0.77]], 0.21, fur, 0.04, 8);
    arc(body, tail, 0.43, 0.22, -0.6, -3.5, fur, 14);
    arc(body, tail, 0.43, 0.22, -3.5, -6.1, CREAM, 14);
    body.ball(0.22, CREAM, [-0.22, 1.13, -0.77]);
    head.ball(1, fur, [0, 0, 0], R);
    const on = onBall(head, R);
    for (const d of sides) {
      const turn = [-0.26, 0, -d * 0.23];
      head.wheel([[0.41, 0], [0.33, 0.4], [0.14, 0.78], [0, 0.87]], fur, [d * 0.55, 0.38, 0], [1, 1, 0.59], turn, 0.05, 12);
      head.tube(0.035, 0.22, 0.38, pink, [d * 0.68, 0.86, 0.056], [-0.55, 0, -d * 0.23], 0.027, 8, [1, 1, 0.48]);
      on(d * 0.47, 0.47, [0.088, 0.1, 0.06], INK);
      on(d * 0.54, 0.8, [0.12, 0.078, 0.055], CREAM, d * 0.21);
      on(d * 0.55, -0.09, [0.46, 0.37, 0.16], CREAM);
      oval(head, [d * 0.2, 0.135, 0.79], [0.32, 0.24, 0.19], CREAM, 0);
    }
    head.ball(0.16, INK, [0, 0.27, 0.96], [1.13, 0.76, 0.74], undefined, 0);
    oval(head, [0, -0.04, 0.91], [0.32, 0.24, 0.1], 0x6f2527, 0.035, [-0.48, 0, 0]);
    oval(head, [0, -0.14, 1.04], [0.17, 0.16, 0.09], pink, 0.03, [-0.5, 0, 0]);
    for (const d of sides) head.pipe(curve(10, t => [d * 0.4 * t, 0.17 - 0.12 * Math.sin(t * PI), 0.98 - 0.07 * t ** 3]), 0.023, INK, 0);
    const paws = limbs({ leg: fur, foot: CREAM, sleeve: fur, hand: CREAM, shoulders: 0.55, long: 0.95, neck: 1.35 });
    paws.arms.forEach(({ solid }, i) => {
      const x = sides[i] * 0.428;
      solid.ball(0.09, DARK, [x, -0.91, 0.2], [1, 0.83, 0.48], undefined, 0);
      for (const d of [-1, 0, 1]) solid.ball(0.04, DARK, [x + d * 0.087, -1.06 + Math.abs(d) * 0.03, 0.175], undefined, undefined, 0);
    });
    return {
      body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.42, 0] },
      ...paws,
    };
  }
  return {
    places: [picnic, toys, workshop, park],
    tops: [6.2, 6.7, 6.1, 3.9],
    plants: [{ make: roundTree, room: 0.95, tall: true }, { make: shrub, room: 1 }, { make: daisies, room: 0.8, size: 0.85 }],
    friend: puppy, size: 1.12,
    grass: 0xb5ee51, bank: 0x86c638, earth: 0xd39450, path: 0xf7d99a, verge: 0xd7ad64,
    sea: [0.4, 0.81, 1], foam: [0xa3e5ff, 0xd9f6ff],
  };
})();
