/* ---------- Jungle adventure in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const jungleVillage = (() => {
  const { LYING, ACROSS, STONE, WHITE, YELLOW, curve, around, limbs, onBall } = villageParts,
    BARK = 0xc36a23, PLANK = 0xf59c37, ROPE = 0xffda53, LIME = 0x91df08, WATER = 0x08ddf6, SPRAY = 0xb6fbff;
  const round = [[0, -1], [0.74, -0.75], [1, 0], [0.74, 0.75], [0, 1]],
    block = [[0, 0], [0.84, 0], [1, 0.21], [0.94, 0.79], [0.68, 0.97], [0, 1]];
  function rock(s, at, size, c = STONE, turn = 0) {
    s.wheel(block, c, at, size, [0, turn, 0], 0.085, 10);
  }
  function treehouse() {
    const s = new Solid();
    s.wheel([[1.9, 0], [1.32, 0.55], [1, 1.5], [1.2, 3.2], [1.6, 4.7]], BARK);
    around(7, a => s.wheel(round, BARK, [1.46 * Math.sin(a), 0.31, 1.25 * Math.cos(a)], [0.53, 0.41, 1.48], [0.21, a, 0], 0.07, 9));
    for (const k of [-1, 1]) {
      s.pipe([[0, 2, 0], [k * 2.9, 3.8, -0.6], [k * 3.6, 5, -1]], 0.42, BARK);
      s.pipe([[k, 3, 0], [k * 1.9, 5.6, -1]], 0.37, BARK);
      for (const [x, y, z, r] of [[3.4, 3.6, -1.4, 1.28], [3.6, 4.9, -1, 1.2], [2.5, 5.7, -1.3, 1.38], [1, 6, -1.6, 1.55]])
        s.wheel(round, y < 4 ? 0x39b91d : 0x87ef0b, [k * x, y, z], [r, r * 0.88, r], undefined, 0.1, 12);
    }
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.43;
      s.ball(0.77, 0x94fa0c, [3.91 * Math.sin(a), 4.43 + 1.97 * Math.cos(a), -0.39], [1.14, 1, 1]);
    }
    s.tube(2.52, 2.45, 0.34, BARK, [0, 2.23, 0.48], undefined, 0.09, 20, [1, 1, 0.8]);
    s.box(3.45, 2.05, 1.97, PLANK, [0, 3.42, 0.55]);
    for (const x of [-1.62, -0.3, 1.62]) s.box(0.14, 2, 0.17, BARK, [x, 3.44, 1.59], undefined, 0.04);
    for (const [x, y, r] of [[-0.95, 3.48, 0.35], [0.67, 3.47, 0.48]]) {
      const h = x < 0 ? 0.47 : 1.07;
      for (const [extra, z, c] of [[0.07, 1.68, INK], [0, 1.72, 0x693313]]) {
        s.grid(12, 1, (i, j) => {
          const a = i * Math.PI / 12;
          return [[x + (r + extra) * Math.cos(a), y + (j ? (r + extra) * Math.sin(a) : -h - extra), z], [0, 0, 1]];
        }, c, { line: 0 });
      }
    }
    s.wheel([[0, 0], [2.23, 0], [2.2, 0.21], [1.4, 0.93], [0.55, 1.41], [0, 1.48]], YELLOW, [0, 4.39, 0.49], [1, 1, 0.73]);
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.34;
      s.wheel(round, YELLOW, [2.04 * Math.sin(a), 4.46, 0.49 + 1.5 * Math.cos(a)], [0.4, 0.23, 0.33], undefined, 0.05, 8);
    }
    for (const [a, b, n] of [[-1.62, 0.04, 5], [0.55, 1.62, 3]]) {
      const rail = curve(n, t => [2.39 * Math.sin(a + t * (b - a)), 3, 0.48 + 1.87 * Math.cos(a + t * (b - a))]);
      s.pipe(rail, 0.1, PLANK, 0.055);
      for (const [x, , z] of rail) s.tube(0.09, 0.09, 0.81, PLANK, [x, 2.71, z], undefined, 0.05, 7);
    }
    for (const x of [0.21, 1.14]) {
      s.tube(0.08, 0.08, 2.47, ROPE, [x, 1.2, 2.97], [-0.36, 0, 0], 0.055, 8);
      s.ball(0.109, ROPE, [x, 2.37, 2.5], undefined, undefined, 0.047);
    }
    for (let i = 0; i < 5; i++) s.tube(0.103, 0.103, 1.18, PLANK, [0.68, 0.27 + i * 0.46, 3.36 - i * 0.174], ACROSS, 0.05, 8);
    return s;
  }
  function river() {
    const s = new Solid(), banks = smoothLine([[1.25, 1.25, -3.8], [0.34, 2.88, -3.52], [-0.17, 3.55, -2.92],
      [-0.58, 3.68, -1.87], [-1.44, 2.48, -0.95], [-2.3, 1.73, -0.1],
      [-4.15, 1.44, 1.3], [-4.37, 0.64, 2.5], [-3.5, 0.86, 3.44], [-1.61, -1.61, 3.78]], 42);
    for (const i of [0, 1]) {
      const y = 0.05 + i * 0.05;
      s.grid(1, 42, (k, j) => [[banks[j][k] + (2 * k - 1) * (1 - i) * 0.11, y, banks[j][2] * (1.03 - i * 0.03)], [0, 1, 0]], i ? WATER : INK, { line: 0 });
    }
    for (const [x, z] of [[1.55, -1.92], [-2, 2.12]]) {
      for (const k of [-1, 1]) s.pipe(curve(9, t => [x + k * 1.55 * Math.cos(t - 0.45), 0.14, z + k * 0.84 * Math.sin(t - 0.45)]), 0.04, SPRAY, 0);
      const turn = [0, 0.38, 0], at = [x, 0.1, z], size = [1.52, 1, 0.8];
      s.wheel([[0, 0], [0.72, 0], [1, 0.56], [0.8, 0.54], [0.67, 0.15], [0, 0.15]], 0xc87122, at, size, turn, 0.07, 20);
      s.wheel([[0.95, 0.45], [1.03, 0.56], [1, 0.65], [0.81, 0.65], [0.78, 0.53]], PLANK, at, size, turn, 0.05, 20);
      s.tube(0.72, 0.72, 0.05, 0x884010, [x, 0.34, z], turn, 0, 20, size);
      for (const d of [-0.44, 0.44]) s.box(0.31, 0.1, 1.18, PLANK, [x + d * 0.93, 0.55, z - d * 0.37], turn, 0.05);
    }
    for (let i = 0; i < 4; i++) rock(s, [-1.84 + i * 1.09, 0, -0.34 + 0.13 * i], [0.52, 0.51, 0.48], 0xccc3bc, i);
    for (let i = 0; i < 5; i++) s.box(0.49, 0.24, 2.25, PLANK, [1.49 + i * 0.57, 0.63, 1.61], undefined, 0.055);
    for (const x of [1.29, 4]) for (const z of [0.48, 2.74]) {
      s.tube(0.21, 0.24, 1.46, BARK, [x, 0.73, z], undefined, 0.07, 10);
      s.tube(0.185, 0.185, 0.07, ROPE, [x, 1.48, z], undefined, 0, 10);
    }
    for (const [x, z] of [[-1.6, -1.77], [3.81, -1.27]]) {
      rock(s, [x, 0, z], [0.58, 0.26, 0.46], 0x7cae20);
      for (const k of [-2, -1, 0, 1, 2]) s.tube(0, 0.19, 1.6, 0x57bf22, [x + k * 0.22, 0.7, z], [0, 0, -k * 0.34], 0.04, 6);
      for (const k of [-1, 1]) {
        const h = 1.9 + k * 0.24;
        s.tube(0.05, 0.06, h, 0x599e19, [x + k * 0.22, h / 2, z], undefined, 0.03, 6);
        s.wheel(round, 0x9d5126, [x + k * 0.22, h, z], [0.14, 0.46, 0.14], undefined, 0.05, 8);
      }
    }
    return s;
  }
  function cave() {
    const s = new Solid();
    // The tunnel recedes into shadow behind the torchlight.
    const arch = (a, r, z) => [r * Math.cos(a), 0.08 + 1.65 * r * Math.sin(a), z];
    for (const [r, inner, z, back, c] of [[2.85, 2.24, 0, 1.3, 0x88401a], [2.24, 1.38, 1.3, 1.15, 0xeb8618], [1.38, 0, 1.15, 1.15, 0x50230d]])
      s.grid(14, 1, (i, j) => [arch(i * Math.PI / 14, j ? inner : r, j ? back : z), [0, 0, 1]], c, { line: 0 });
    curl(s, curve(20, t => arch(Math.PI * t, 1.38, 1.17)), 0.063, INK, 0);
    for (const k of [-1, 1]) s.wheel(round, 0xbdb3af, [k * 1.73, 3.64, 0.76], [1.17, 0.74, 0.97], [0, 0, -k * 0.7], 0.08, 14);
    s.tube(2.52, 2.52, 0.14, 0xffbc43, [0, 0.07, 0.75], undefined, 0.07, 24, [1, 1, 0.65]);
    for (const k of [-1, 1]) {
      rock(s, [k * 3.42, 0, -0.42], [1.24, 2.87, 1.65]);
      rock(s, [k * 2.78, 1.65, -0.75], [1.23, 2.58, 1.49], 0xa49998);
      rock(s, [k * 1.65, 3.18, -0.69], [1.44, 2.22, 1.71], 0xb7aeab);
      rock(s, [k * 3, 0, 1.17], [1.12, 1.72, 1.04], 0xcec2bb);
      rock(s, [k * 3, 1.61, 1.08], [0.94, 1.75, 0.93], 0xc7bab3);
      rock(s, [k * 4.02, 0, 1.99], [0.71, 0.73, 0.65]);
      rock(s, [k * 1.83, 0, 1.55], [0.5, 0.47, 0.5]);
      s.tube(0.145, 0.1, 1.35, BARK, [k * 1.65, 1.71, 1.57], [0.55, 0, k * 0.14], 0.06, 9);
      s.tube(0.31, 0.23, 0.23, 0x66321d, [k * 1.56, 2.26, 1.91], undefined, 0.065, 10);
      s.wheel([[0.19, 0], [0.42, 0.3], [0.39, 0.61], [0.17, 0.99], [0, 1.49]], 0xff7905, [k * 1.56, 2.36, 1.91], undefined, [0, 0, k * 0.13]);
      s.wheel([[0, 0], [0.25, 0.25], [0.21, 0.54], [0, 0.95]], 0xffed20, [k * 1.59, 2.51, 2.21], undefined, [0, 0, -k * 0.14], 0);
    }
    rock(s, [0, 3.64, -0.55], [1.48, 2.2, 2.04], 0xc7bab6);
    return s;
  }
  // Keep each ring facing the same way through tight curls.
  function curl(s, points, r, colour, line) {
    const n = points.length - 1;
    s.grid(9, n, (i, j) => {
      const [dx, dy] = minus(points[Math.min(n, j + 1)], points[Math.max(0, j - 1)]),
        a = i * Math.PI * 2 / 9, u = Math.cos(a) / Math.hypot(dx, dy), out = [-dy * u, dx * u, Math.sin(a)];
      return [points[j].map((v, k) => v + r * out[k]), out];
    }, colour, { line });
  }
  function vine(s, x, y, z, scale) {
    const points = curve(12, t => [x + scale * 0.12 * Math.sin(t * 7), y - scale * t * t * 3.4, z + scale * 1.62 * Math.sin(t * 1.58)]);
    curl(s, points, scale * 0.1, LIME, scale * 0.055);
    for (let i = 5; i <= 12; i += 1) {
      const [a, b, c] = points[i], k = i % 2 ? 1 : -1;
      s.wheel([[0, -0.45], [0.19, -0.1], [0.17, 0.16], [0, 0.44]], i % 3 ? LIME : 0x52c81e,
        [a + k * 0.29 * scale, b - 0.21 * scale, c], [scale, scale, scale * 0.53], [-0.24, 0, k * 0.94], scale * 0.05, 7);
    }
  }
  function waterfall() {
    const s = new Solid();
    s.tube(3.69, 3.74, 0.17, WATER, [0, 0.085, 1.09], undefined, 0.09, 36, [1, 1, 0.74]);
    for (const k of [-1, 1]) {
      rock(s, [k * 2.05, 0, -1.38], [1.34, 4.8, 1.27]);
      rock(s, [k * 3.25, 0, -0.74], [1.19, 3.76, 1.32], 0x978f92);
      rock(s, [k * 3.94, 0, 0.44], [0.92, 2.33, 1.28]);
      rock(s, [k * 3.68, 0, 1.76], [0.97, 1.27, 1], 0xc6bcb8);
      s.pipe([[k * 1.23, 5.04, -1], [k * 2.06, 4.86, -0.67], [k * 2.8, 4, 0], [k * 3.31, 3.86, 0.1]], 0.1, LIME, 0.046);
      vine(s, k * 2.06, 4.86, -0.67, 0.93);
      vine(s, k * 3.31, 3.86, 0.1, 0.7);
      for (const r of [2.32, 2.85])
        s.pipe(curve(9, t => [k * r * Math.cos(t - 0.5), 0.22, 1.34 + 2.45 * Math.sin(t - 0.5)]), 0.038, SPRAY, 0, 5);
    }
    const fall = [[-2.39, 4.52], [-2.22, 4.87], [-1.36, 4.92], [-0.87, 4.76], [-0.58, 4.3], [-0.38, 2.4], [-0.1, 0.69], [0.31, 0.18]];
    for (let i = 0; i < 7; i++) {
      const at = j => [(i - 3) * 0.36, fall[j][1], fall[j][0]];
      s.grid(10, 7, (u, j) => {
        const a = u * Math.PI / 5, b = [0, 0.95, 1.6, 2.27, 2.94, 3.04, 2.86, 2.5][j];
        const out = [Math.cos(a), Math.sin(a) * Math.sin(b), -Math.sin(a) * Math.cos(b)];
        return [at(j).map((v, k) => v + 0.28 * out[k]), out];
      }, i % 2 ? 0x00c9fb : WATER, { line: i === 0 || i === 6 ? 0.075 : 0 });
      if (i % 2 === 0) s.pipe([3, 4, 5, 6].map(j => at(j).map((v, k) => v + [0, 0.11, 0.25][k])), 0.046, 0x77faff, 0);
    }
    for (let i = -4; i <= 4; i++) s.wheel(round, 0xe1fdff, [i * 0.45, 0.45, 0.33], [0.49, i % 2 ? 0.62 : 0.4, 0.48], undefined, 0.046, 10);
    for (let i = -2; i <= 2; i++) {
      const x = i * 0.56 - 0.25;
      s.tube(0.28, 0.28, 1.95, BARK, [x, 0.4, 2.24], LYING, 0.05, 10);
      s.tube(0.215, 0.215, 0.06, PLANK, [x, 0.4, 3.23], LYING, 0, 10);
      s.tube(0.084, 0.084, 0.06, BARK, [x, 0.4, 3.28], LYING, 0, 8);
    }
    for (const z of [1.65, 2.81]) s.tube(0.08, 0.08, 2.84, ROPE, [-0.25, 0.7, z], ACROSS, 0.046, 8);
    return s;
  }
  function monstera() {
    const s = new Solid(0.05);
    for (const [lean, z, h, colour] of [[-0.14, -0.38, 2.38, LIME], [0.95, 0, 1.85, 0x39bc22], [-0.97, 0.26, 1.93, 0x42b721], [0.44, 0.54, 1.47, 0x55ce1e]]) {
      const rim = smoothLine([[0, 0], [0.29, 0.54], [0.44, 0.61], [0.45, 0.27], [0.53, 0.64], [0.69, 0.59],
        [0.68, 0.31], [0.77, 0.54], [0.93, 0.34], [1, 0]], 24),
        at = (t, w) => [w * Math.cos(lean) - t * h * Math.sin(lean), w * Math.sin(lean) + h * t, z + 0.36 * t * t - 0.34 * Math.abs(w)];
      for (const k of [-1, 1]) {
        s.grid(1, 24, (i, j) => [at(i ? rim[j][0] : j / 24, k * (i ? rim[j][1] : 0)), [k * 0.3, 0.3, 1]], colour, { line: 0 });
        s.grid(1, 24, (i, j) => {
          const [t, w] = rim[j], p = at(t, k * w), edge = l => at(rim[l][0], k * rim[l][1]),
            [dx, dy] = unit(minus(edge(Math.min(24, j + 1)), edge(Math.max(0, j - 1)))), d = (2 * i - 1) * 0.047;
          return [[p[0] - dy * d, p[1] + dx * d, p[2] + 0.038], [0, 0, 1]];
        }, INK, { line: 0 });
      }
      s.pipe(curve(5, t => at(t * 0.89, 0)), 0.029, INK, 0, 5);
    }
    return s;
  }
  function boulder() {
    const s = new Solid();
    rock(s, [0, 0, 0], [1.39, 1.48, 0.92], 0xbab9bb);
    vine(s, 0.48, 1.56, 0.53, 0.37);
    for (let i = -2; i <= 2; i++) {
      const blade = [[0, -0.28], [0.11, -0.22], [0.145, 0.06], [0, 0.49]];
      s.wheel(blade, 0x61c80d, [-0.67 + i * 0.16, 0.25, 0.88], undefined, [0, 0, -i * 0.45], 0.034, 8);
    }
    return s;
  }
  function tree() {
    const s = new Solid();
    s.wheel([[0, 0], [0.67, 0], [0.79, 0.11], [0.52, 0.29], [0.39, 1.31], [0.54, 2.32]], BARK);
    for (const k of [-1, 1]) {
      s.pipe([[0, 1.08, 0], [k * 0.64, 1.85, 0.52], [k * 1.36, 2.47, 0.47]], 0.21, BARK);
      s.wheel(round, 0x39c72c, [k * 1.06, 2.77, -0.23], [1.08, 1, 1], undefined, 0.09, 14);
    }
    for (const k of [-1, 1]) s.wheel(round, 0x42ce32, [k * 0.72, 3.21, 0.39], [0.85, 0.87, 0.87], undefined, 0.08, 12);
    s.ball(1.35, 0x42ce32, [0, 3.14, -0.16]);
    return s;
  }
  function monkey() {
    const fur = 0xba590a, cream = 0xffd49a, red = 0xff1429, khaki = 0xad973d, straw = 0xffcf79;
    const body = new Solid(0.05), head = new Solid(0.05);
    body.ball(1, fur, [0, 1.09, 0], [0.54, 0.72, 0.46]);
    body.ball(1, cream, [0, 1.06, 0.23], [0.4, 0.52, 0.3], undefined, 0);
    const tail = smoothLine([[0, 0.72, -0.31], [-0.68, 0.58, -0.66], [-1.62, 0.83, -0.68], [-1.81, 1.37, -0.66],
      [-1.5, 1.65, -0.64], [-1.23, 1.44, -0.63], [-1.4, 1.26, -0.62]], 22);
    curl(body, tail, 0.123, fur, 0.045);
    body.ball(0.124, fur, tail[22], undefined, undefined, 0.039);
    body.pipe([[0.37, 1.53, -0.25], [0.37, 1.62, 0.22], [0.14, 1.32, 0.51], [-0.45, 0.9, 0.57]], 0.08, khaki, 0.03);
    body.box(0.59, 0.5, 0.29, khaki, [-0.54, 0.75, 0.58], [0, 0, -0.21], 0.043);
    body.box(0.59, 0.24, 0.11, 0xc3ae50, [-0.53, 0.88, 0.73], [0, 0, -0.21], 0.028);
    body.box(0.15, 0.14, 0.07, YELLOW, [-0.55, 0.78, 0.82], [0, 0, -0.21], 0.02);
    body.pipe([[0.37, 1.53, -0.25], [0.04, 1.26, -0.45], [-0.4, 0.89, -0.33], [-0.55, 0.79, 0.51]], 0.072, khaki, 0.025);
    body.wheel(round, red, [0, 1.61, 0], [0.57, 0.19, 0.54]);
    body.pipe([[-0.31, 1.61, 0.12], [-0.84, 1.55, -0.06], [-1.18, 1.35, 0.06]], 0.127, red, 0.035);
    head.ball(1, fur, [0, 0, 0], [0.87, 0.81, 0.78]);
    for (const k of [-1, 1]) {
      head.ball(1, cream, [k * 0.88, -0.01, 0.07], [0.31, 0.35, 0.19]);
      head.ball(1, 0xf6aa69, [k * 0.92, 0, 0.21], [0.17, 0.2, 0.07], undefined, 0);
      const cheek = [k * 0.26, 0.14, 0.54], R = [0.414, 0.47, 0.32];
      head.ball(1, cream, cheek, R, undefined, 0);
      const on = onBall(head, R, cheek);
      on(k * 0.04, 0.26, [0.082, 0.09, 0.05], INK);
      on(k * 0.04 - 0.04, 0.32, [0.024, 0.024, 0.045], WHITE);
    }
    head.ball(1, cream, [0, -0.13, 0.59], [0.66, 0.46, 0.37], undefined, 0);
    head.ball(0.088, INK, [0, 0.105, 0.931], [1, 0.66, 0.69], undefined, 0);
    for (const [width, top, depth, z, c] of [[0.31, 0.02, 0.32, 0.994, INK], [0.166, -0.196, 0.038, 1.026, 0xff607d]]) {
      head.grid(14, 4, (i, j) => {
        const u = i / 7 - 1, y = top - depth * Math.sqrt(1 - u * u) * j / 4
          - (c === INK ? 0.07 : -0.061) * (1 - u * u) * (1 - j / 4);
        return [[u * width, y, z - y * y * 0.68 - u * u * 0.04], [0, 0, 1]];
      }, c, { line: 0 });
    }
    const tilt = [-0.36, 0, 0.07];
    head.tube(1.16, 1.17, 0.094, straw, [0, 0.62, -0.06], tilt, 0.043, 24, [1, 1, 0.88]);
    head.wheel([[0.84, 0], [0.79, 0.3], [0.61, 0.54], [0.33, 0.66], [0, 0.69]], straw, [0, 0.62, -0.06], [1, 1, 0.94], tilt);
    head.tube(0.83, 0.86, 0.16, 0x97522a, [-0.01, 0.76, -0.11], tilt, 0.025, 20, [1, 1, 0.94]);
    const joints = limbs({ leg: fur, foot: cream, sleeve: fur, hand: cream, neck: 1.4, line: 0.047 });
    // A straighter arm keeps the waving hand clear of the ear.
    const arm = joints.arms[1];
    arm.at = [0.49, 1.44, 0.14];
    arm.solid = new Solid(0.044).tube(0.16, 0.19, 0.81, fur, [0.02, -0.34, 0], [0, 0, 0.05], undefined, 10);
    arm.solid.ball(0.21, cream, [0.04, -0.81, 0.04]).ball(0.1, cream, [-0.09, -0.74, 0.14], undefined, undefined, 0.025);
    return {
      body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.39, 0] },
      ...joints,
    };
  }
  return {
    places: [treehouse, river, cave, waterfall],
    tops: [7.8, 3, 6.25, 5.6],
    plants: [{ make: monstera, room: 0.93 }, { make: boulder, room: 1 }, { make: tree, room: 0.9, tall: true }],
    friend: monkey, size: 1.12,
    grass: 0xb4ea55, bank: 0x7cc535, earth: 0xc98644, path: 0xedc98a, verge: 0xce9f5d,
    sea: [0.04, 0.8, 0.76], foam: [0x57e8da, 0xa0fff0],
  };
})();
