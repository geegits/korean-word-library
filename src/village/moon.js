/* ---------- Chuseok moon in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const moonVillage = (() => {
  const { ACROSS, WHITE, CREAM, DARK, around, curve, pointedRoof, tiledRoof, onBall, limbs } = villageParts,
    WOOD = 0xe58b30, GOLD = 0xffd529, RED = 0xff3536, BLUE = 0x2169ef, STONE = 0xbcb9bf;

  function hill() {
    const s = new Solid();
    s.tube(3.47, 3.47, 0.22, 0xfff60a, [0, 3.48, -2.77], [1.48, 0, 0], 0.11, 48);
    s.wheel([[0, 0], [4.7, 0], [4.55, 0.28], [3.75, 0.73], [2.5, 0.98], [0, 1]], 0x91e61b, [0, 0, 0], [1, 1, 0.76], undefined, 0.09, 32);
    for (const k of [-1, 1]) {
      for (let i = 0; i < 3; i++) s.ball(0.59, 0x30bb31, [k * (3.22 + i * 0.48), 0.66 - i * 0.05, -0.7 + i * 0.41]);
      s.box(0.4, 0.54, 0.89, STONE, [k * 1.03, 0.94, 2.43]);
    }
    for (let i = 0; i < 3; i++) {
      const y = 1.12 - i * 0.22, z = 2.38 + i * 0.35;
      s.box(1.72, 0.35, 0.42, CREAM, [0, y, z], undefined, 0.055);
      s.box(1.7, 0.09, 0.06, DARK, [0, y + 0.11, z + 0.22], undefined, 0);
    }
    s.tube(2.56, 2.56, 0.38, WOOD, [0, 1.12, 0.18], undefined, 0.08, 6);
    s.tube(2.37, 2.37, 0.06, 0xffc468, [0, 1.34, 0.18], undefined, 0, 6);
    for (const z of [0.55, 1.15, 1.75]) s.box(2.18, 0.05, 0.04, 0xd68f44, [0, 1.39, z], undefined, 0);
    around(6, (a, i) => {
      const x = 2.23 * Math.cos(a), z = 0.18 + 2.23 * Math.sin(a), b = a + Math.PI / 6,
        rail = (d, h) => [1.93 * Math.cos(b) - d * Math.sin(b), h, 0.18 + 1.93 * Math.sin(b) + d * Math.cos(b)];
      s.tube(0.18, 0.18, 2.66, WOOD, [x, 2.55, z], undefined, 0.07, 10);
      s.box(2.38, 0.31, 0.36, WOOD, rail(0, 3.78), [0, Math.PI / 2 - b, 0], 0.06);
      if (i === 1) return;
      s.pipe([rail(-1.14, 2), rail(1.14, 2)], 0.12, WOOD, 0.06);
      for (const d of [-0.55, 0, 0.55]) s.tube(0.075, 0.075, 0.7, WOOD, rail(d, 1.63), undefined, 0.04, 6);
    });
    pointedRoof(s, 3.98, { z: 0.18, r: 2.97, high: 1.5, lift: 0.34, knob: STONE });
    return s;
  }

  // A cheongsachorong hangs from the inner end of each crossbar.
  function post(s, x, z, k, scale, garden = false) {
    const at = (d, h) => [x + d * k * scale, h * scale, z], h = garden ? 4 : 5.2,
      r = 0.21 * scale, end = at(1.31, h - 1.9);
    s.tube(r, r, h * scale, WOOD, at(0, h / 2), undefined, 0.075, 10);
    s.tube(r, r, 2.16 * scale, WOOD, at(0.73, h - 0.22), ACROSS, 0.07, 10);
    s.ball(r, WOOD, at(0, h), undefined, undefined, 0.06);
    for (const d of [-0.35, 1.81]) s.ball(r, WOOD, at(d, h - 0.22), undefined, undefined, 0.06);
    s.pipe([at(0, h - 1.05), at(0.82, h - 0.22)], r * 0.59, DARK, 0.05);
    s.tube(r / 3, r / 3, scale * 0.79, DARK, at(1.31, h - 0.61), undefined, 0.04, 6);
    s.tube(r, r, r, GOLD, at(1.31, h - 0.94), undefined, 0.05, 8);
    for (const side of [-1, 1]) {
      const size = [scale, scale, scale];
      const cap = [[0.64, 0], [0.64, 0.71], [0.54, 0.9], [0, 0.95]];
      s.wheel(cap, side > 0 ? RED : BLUE, end, size, side > 0 ? undefined : [Math.PI, 0, 0], 0.075, 18);
      for (const a of [-0.52, 0.52]) {
        const rib = cap.slice(0, 3).map(([r, y]) => at(1.31 + r * Math.sin(a), h - 1.9 + y * side));
        rib.forEach((p, i) => p[2] += scale * cap[i][0] * Math.cos(a));
        s.pipe(rib, 0.026 * scale, INK, 0, 5);
      }
    }
    if (garden) {
      for (const d of [-0.38, 0, 0.38]) s.ball(0.29, 0xa8dc24, at(d, d ? 0.3 : 0.46));
    } else s.wheel([[0, 0], [0.77, 0], [0.75, 0.3], [0.56, 0.56], [0, 0.6]], STONE, at(0, 0), [scale, scale, scale], undefined, 0.08, 12);
  }
  function lanternPath() {
    const s = new Solid();
    s.tube(3.64, 3.72, 0.15, 0x907451, [0, 0.075, 0], undefined, 0.09, 32, [1, 1, 0.91]);
    for (let j = -3; j <= 3; j++) {
      const width = z => Math.sqrt(1 - (z / 3.34) ** 2) * 3.58, n = 4 - Math.floor(Math.abs(j) / 2) - Math.abs(j % 2);
      for (let i = 0; i < n; i++) {
        const corner = (u, v) => {
          const z = j * 0.94 + v * 0.429;
          return [width(z) * ((2 * i + u + 1) / n - 1) - u * 0.05, z];
        };
        s.slab([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], 0.23, (i + j) % 2 ? 0xffe7b5 : 0xf6d79c, 0.1, 0x997650);
      }
    }
    for (const k of [-1, 1]) {
      post(s, k * 3.69, 2.04, -k, 1);
      post(s, k * 1.83, -2.75, -k, 0.78);
    }
    return s;
  }
  function lantern() {
    const s = new Solid(0.065);
    post(s, -0.62, 0, 1, 0.93, true);
    return s;
  }

  function kitchen() {
    const s = new Solid(), x = -1.29;
    s.box(9.2, 0.32, 4.8, STONE, [0, 0.16, 0]);
    s.box(5.76, 3.96, 0.18, CREAM, [x, 2.3, -0.57]);
    for (let i = -5; i <= 5; i++) s.box(0.09, 2.9, 0.12, DARK, [x + i * 0.49, 2.7, -0.41], undefined, 0);
    for (const y of [2.05, 3.12]) s.box(5.6, 0.11, 0.12, DARK, [x, y, -0.37], undefined, 0);
    for (const a of [x - 2.84, x + 2.84]) s.box(0.35, 4.03, 0.4, WOOD, [a, 2.35, 0.59]);
    s.box(5.82, 0.94, 2.43, DARK, [x, 0.81, 0.88]).box(6.25, 0.26, 2.8, WOOD, [x, 1.34, 0.94]);
    s.box(6.2, 0.32, 0.36, WOOD, [x, 4.22, 0.58]);
    tiledRoof(s, 4.49, { x, wide: 3.34, deep: 1.65, z: -0.85, high: 1.58, rows: 6 });
    s.wheel([[0.52, 0], [0.82, 0.28], [0.94, 0.72], [0, 0.72]], WOOD, [x, 1.47, 0.44]);
    s.tube(0.93, 0.93, 0.08, DARK, [x, 2.21, 0.44], undefined, 0.04);
    s.ball(0.8, 0xfffbeb, [x, 2.15, 0.44], [1, 0.66, 0.9], undefined, 0.05, 0);
    s.tube(0.13, 0.13, 1.18, GOLD, [x - 0.58, 2.74, 0.44], [0, 0, 0.55], 0.05, 8);
    [WHITE, 0xa0ef26, 0xff9fc7].forEach((c, i) => {
      const a = x + (i - 1) * 1.82;
      s.tube(0.86, 0.74, 0.14, GOLD, [a, 1.55, 1.73], undefined, 0.06, 16, [1, 1, 0.73]);
      s.tube(0.76, 0.76, 0.04, DARK, [a, 1.636, 1.73], undefined, 0, 16, [1, 1, 0.68]);
      for (const d of [-1, 0, 1])
        s.wheel([[0.93, 0], [1, 0.26], [0.72, 0.78], [0, 1]], c, [a + d * 0.34, 1.65, d ? 1.91 : 1.52],
          [0.36, d ? 0.37 : 0.5, 0.27], undefined, 0.044, 10);
    });
    // Iron pot and hearth
    const p = 3.24;
    s.tube(1, 1.09, 1.47, 0x98949b, [p, 1.05, 1], undefined, 0.08, 16);
    s.ball(1, INK, [p, 0.54, 1.9], [0.68, 1.1, 0.23], undefined, 0, -0.18);
    for (const [d, h, c] of [[-0.24, 0.67, 0xff510d], [0.23, 0.71, 0xff510d], [0, 1, 0xff510d], [0, 0.56, GOLD]])
      s.wheel([[0.14, 0], [0.27, 0.3], [0, 1]], c, [p + d, 0.4, c === GOLD ? 2.21 : 2.09], [1, h, 0.54], undefined, 0, 9);
    s.wheel([[0.88, 0], [1, 0.48], [1.15, 0.55], [1.15, 0.65], [0.94, 0.69], [0.72, 1.04], [0, 1.21]], 0x44444a, [p, 1.7, 1]);
    s.tube(1.21, 1.21, 0.11, 0x72727e, [p, 2.3, 1], undefined, 0.045);
    s.tube(0.27, 0.18, 0.32, 0x696970, [p, 3.01, 1]);
    return s;
  }

  function ring() {
    const s = new Solid(), sand = 0xffd995;
    s.tube(4.28, 4.3, 0.36, sand, [0, 0.18, 0.15], undefined, 0.08, 40, [1, 1, 0.77]);
    around(16, a => {
      const x = 4.18 * Math.sin(a), z = 0.15 + 3.18 * Math.cos(a),
        b = Math.atan2(4.18 * Math.cos(a), -3.18 * Math.sin(a)), turn = [0, b - Math.PI / 2, -Math.PI / 2],
        l = Math.hypot(4.18 * Math.cos(a), 3.18 * Math.sin(a)) * 0.2;
      s.wheel([[0, -1], [0.33, -0.94], [0.43, -0.57], [0.43, 0.57], [0.33, 0.94], [0, 1]], 0xffcb76,
        [x, 0.43, z], [1, l, 1], turn, 0.065, 10);
      s.tube(0.44, 0.44, 0.26, 0xf5b431, [x + l * Math.sin(b), 0.43, z + l * Math.cos(b)], turn, 0.045, 10);
    });
    for (const k of [-1, 1]) {
      const c = k < 0 ? RED : BLUE, x = k * 2.04, z = -2.16;
      for (const d of [-1.78, 1.78]) s.tube(0.12, 0.15, 2.44, WOOD, [x + d, 1.22, z], undefined, 0.06, 8);
      s.box(3.72, 0.19, 0.18, DARK, [x, 2.45, z], undefined, 0.035);
      around(14, (a, i) => {
        const point = (u, j) => {
          const t = a + u * Math.PI / 7, r = [0, 1, 1.96, 1.96][j];
          return [[x + r * Math.cos(t), [3.73, 2.93, 2.51, 2.39 - 0.24 * Math.sin(u * Math.PI)][j], z + r * 0.65 * Math.sin(t)],
            [Math.cos(t), j === 3 ? 0 : 1, Math.sin(t)]];
        };
        s.grid(4, 3, (m, j) => point(m / 4, j), i % 2 ? CREAM : c, { line: 0.066 });
        s.pipe(curve(4, u => point(u, 3)[0]), 0.065, INK, 0, 4);
      });
      s.ball(0.23, GOLD, [x, 3.75, z], undefined, undefined, 0.065);
      // Satba with two loose ends
      const centre = k * 1.12;
      s.wheel([[0.63, 0], [0.85, 0], [0.85, 0.31], [0.59, 0.31], [0.59, 0]], c, [centre, 0.38, 0.14], [1, 1, 0.81], undefined, 0.06, 20);
      for (const d of [0.28, 1.19])
        s.box(0.47, d < 1 ? 0.18 : 0.1, 1.52, c, [centre + k * (0.4 + 0.67 * Math.sin(d)), 0.45, 0.64 + 0.67 * Math.cos(d)], [0, k * d, 0], 0.06);
      s.box(0.52, 0.38, 0.42, c, [centre + k * 0.43, 0.57, 0.64], [0, k * 0.58, 0], 0.055);
    }
    return s;
  }

  function silverGrass() {
    const s = new Solid(0.048);
    for (const k of [-1, 0, 1]) {
      const x = k * 0.68, y = 1.87 - k * 0.29, z = -0.1 + 0.15 * k;
      const stem = smoothLine([[k * 0.18, 0, 0], [x * 0.74 - 0.09, 1, z], [x, y, z]], 6);
      s.grid(6, 6, (i, j) => {
        const a = i * Math.PI / 3, out = [Math.cos(a), 0, Math.sin(a)];
        return [stem[j].map((v, m) => v + 0.063 * out[m]), out];
      }, 0xc79045);
      s.wheel([[0, 0], [0.26, 0.32], [0.2, 0.49], [0.3, 0.55], [0.19, 0.73], [0.245, 0.78], [0.16, 1], [0, 1.2]],
        0xffeaff, [x, y - 0.1, z], undefined, [0, 0, -0.58 - k * 0.21], 0.05, 8);
    }
    for (const k of [-1, 1]) for (let i = 0; i < 3; i++) {
      const leaf = t => [k * (0.13 * i + (0.29 + i * 0.41) * t ** 1.5), t * (1.58 - i * 0.48 * t), 0.21 + 0.15 * Math.sin(t * 3 + i)];
      s.grid(5, 4, (a, j) => {
        const b = a * Math.PI * 0.4, t = j / 4, out = [Math.cos(b), -k * t * Math.cos(b), Math.sin(b)];
        return [leaf(t).map((v, m) => v + out[m] * 0.15 * (1 - t ** 3)), out];
      }, i % 2 ? 0x85cf1a : 0xa4e135);
    }
    return s;
  }

  function star() {
    const s = new Solid(0.078);
    const rim = curve(10, t => {
      const r = Math.round(t * 10) % 2 ? 0.72 : 1.43;
      return [r * Math.sin(t * 2 * Math.PI), r * Math.cos(t * 2 * Math.PI)];
    });
    const rounded = [];
    around(10, (_, i) => {
      const d = i % 2 ? 0.05 : 0.22, p = rim[i],
        start = partWay(p, rim[(i + 9) % 10], d), end = partWay(p, rim[i + 1], d);
      rounded.push(...curve(4, t => partWay(partWay(start, p, t), partWay(p, end, t), t)));
    });
    for (const k of [-1, 1]) s.grid(50, 3, (i, j) => {
      const [x, y] = rounded[i % 50], r = [0, 0.89, 1, 1][j];
      return [[x * r, 1.04 + y * r, k * [0.36, 0.29, 0.17, 0][j]], [x * r, y * r, k * [1, 1, 0.5, 0][j]]];
    }, 0xffdf0c);
    return s;
  }

  function rabbit() {
    const pink = 0xff56a6, yellow = 0xffef12, blush = 0xffa6d5,
      body = new Solid(0.05), head = new Solid(0.052), R = [0.9, 0.74, 0.72], on = onBall(head, R);
    body.tube(0.44, 0.71, 0.88, pink, [0, 1.18, 0]).ball(0.28, WHITE, [0, 0.86, -0.66]);
    head.ball(1, WHITE, [0, 0, 0], R);
    for (const k of [-1, 1]) {
      body.box(0.14, 0.4, 0.08, WHITE, [k * 0.125, 1.43, 0.51], [-0.3, 0, k * 0.64], 0.023);
      body.box(0.15, 0.46, 0.07, yellow, [k * 0.102, 1, 0.71], [-0.3, 0, k * 0.14], 0.028);
      const lean = [0, 0, -k * 0.31];
      head.ball(1, WHITE, [k * 0.46, 0.925, -0.08], [0.31, 0.65, 0.22], lean);
      head.ball(1, blush, [k * 0.46, 0.925, 0.086], [0.17, 0.46, 0.082], lean, 0);
      on(k * 0.36, 0.43, [0.075, 0.112, 0.045], INK);
      on(k * 0.65, 0.14, [0.172, 0.15, 0.045], blush);
      for (const i of [-1, 0, 1]) head.pipe([[k * 0.62, 0.14 + i * 0.075, 0.56], [k * 0.962, 0.14 + i * 0.16, 0.43]], 0.023, INK, 0);
      head.pipe([[0, 0.167, 0.745], [k * 0.095, 0.111, 0.75], [k * 0.175, 0.125, 0.73], [k * 0.22, 0.17, 0.71]], 0.022, INK, 0);
    }
    body.ball(0.15, yellow, [0.26, 1.24, 0.59], [1.47, 0.66, 0.57], [0, 0.38, 0.06], 0.033);
    body.box(0.16, 0.15, 0.15, yellow, [0, 1.25, 0.683], undefined, 0.03);
    on(0, 0.31, [0.084, 0.055, 0.048], 0xff80ae, 0, 0.022);
    on(0, -0.02, [0.145, 0.18, 0.062], 0xff619a, 0, 0.029);
    on(0, -0.12, [0.105, 0.085, 0.093], 0xffaccb);
    return {
      body: { solid: body, at: [0, 0, 0] },
      head: { solid: head, at: [0, 2.25, 0] },
      ...limbs({ leg: WHITE, foot: WHITE, sleeve: yellow, hand: WHITE, shoulders: 0.59, neck: 1.39, long: 0.79 }),
    };
  }

  return {
    places: [hill, lanternPath, kitchen, ring],
    tops: [7.35, 5.8, 7.3, 4.4],
    plants: [
      { make: silverGrass, room: 0.78, size: 0.75 },
      { make: lantern, room: 0.78, tall: true },
      { make: star, room: 0.8 },
    ],
    friend: rabbit,
    size: 1.12,
    grass: 0x8f93ff, bank: 0x686bd1, earth: 0x99655e,
    path: 0xfff0b8, verge: 0xe4bf82,
    sea: [0.263, 0.272, 0.56], foam: [0x6064ac, 0x8085ce],
  };
})();
