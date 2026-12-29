/* ---------- Admiral Yi Sun-sin in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const admiralVillage = (() => {
  const { LYING, WOOD, DARK, CREAM, WHITE, around, curve, tiledRoof, flower, limbs, onBall } = villageParts,
    RED = 0xe9312a, GOLD = 0xffc32b, GREEN = 0x239853, BLUE = 0x184d97, TILE = 0x565f76, OAK = 0xe89342, STONE = 0xc2c3cb,
    both = [-1, 1], flat = { line: 0 };

  function pavilion(s, x, floor, eave, w, front) {
    for (const k of both) {
      const a = x + k * w;
      for (const z of [front, -1.85]) {
        s.box(0.44, eave - floor, 0.44, RED, [a, (floor + eave) / 2, z]);
        s.box(0.63, 0.25, 0.63, STONE, [a, floor + 0.12, z]);
        s.box(0.67, 0.42, 0.65, GREEN, [a, eave - 0.36, z]);
      }
    }
    s.box(2 * w + 0.9, 0.51, 0.52, GREEN, [x, eave - 0.19, front]);
    for (const k of [-1, -0.4, 0.4, 1]) s.box(0.36, 0.49, 0.68, GOLD, [x + k * w, eave - 0.34, front], undefined, 0.055);
    tiledRoof(s, eave + 0.22, { x, wide: w + 1.04, deep: (front + 3.15) / 2, z: (front - 1.95) / 2, high: 1.18, rows: 7, tile: TILE });
  }

  function study() {
    const s = new Solid().box(7.8, 0.38, 5.5, 0xb74b31, [0, 0.19, 0.2]).box(7.6, 0.17, 5.4, 0xf5bf73, [0, 0.46, 0.2]);
    pavilion(s, 0, 0.55, 4.95, 3.42, 1.33);
    s.box(6.75, 4.38, 0.23, DARK, [0, 2.73, -0.5]);
    for (const k of both) {
      const x = k * 2.55;
      s.box(1.06, 2.86, 0.14, CREAM, [x, 2.1, -0.28]);
      for (const i of both) s.box(0.07, 2.84, 0.08, WOOD, [x + i * 0.18, 2.1, -0.14], undefined, 0);
      for (let i = 0; i < 6; i++) s.box(1.05, 0.07, 0.09, WOOD, [x, 1 + i * 0.42, -0.1], undefined, 0);
    }
    for (const x of [-1.9, 0, 1.9]) s.box(0.15, 3, 1.4, WOOD, [x, 2, 0.34], undefined, 0.045);
    for (const y of [0.88, 2.07]) {
      s.box(3.8, 0.13, 1.5, WOOD, [0, y, 0.38], undefined, 0.055);
      for (let i = 0; i < 5; i++) {
        const a = -0.95 + (i < 3 ? i - 1 : i - 3.5) * 0.5, b = y + (i < 3 ? 0.31 : 0.75);
        s.tube(0.235, 0.235, 1.06, CREAM, [a, b, 0.58], LYING, 0.04, 10).tube(0.096, 0.096, 0.08, DARK, [a, b, 1.13], LYING, 0, 7);
      }
      for (let i = 0; i < 3; i++) s.box(1.38 - 0.1 * i, 0.22, 1.1, CREAM, [0.94, y + 0.2 + i * 0.27, 0.69 - i * 0.14], undefined, 0.045);
    }
    s.box(4.95, 0.19, 1.54, WOOD, [0, 1.25, 2.16]);
    for (const k of both) {
      s.box(0.28, 0.7, 1, DARK, [k * 2, 0.89, 2.16]);
      s.box(0.93, 0.13, 1.18, 0xfff6da, [k * 0.46, 1.49, 2.17], [0, 0, 0.14 * k], 0.045);
      for (let i = 0; i < 3; i++) s.box(0.6, 0.02, 0.05, 0xbd9060, [k * 0.46, 1.59, 1.88 + 0.24 * i], [0, 0, 0.14 * k], 0);
    }
    s.tube(0.29, 0.24, 0.54, WHITE, [-1.66, 1.63, 2.19], undefined, 0.05, 10).tube(0.29, 0.28, 0.13, BLUE, [-1.66, 1.67, 2.19], undefined, 0, 10);
    for (const k of both) {
      s.box(0.09, 0.84, 0.1, GOLD, [-1.66 + k * 0.14, 2.05, 2.19], [0, 0, -k * 0.33], 0.035);
      s.tube(0, 0.14, 0.39, INK, [-1.66 + k * 0.32, 2.6, 2.19], [0, 0, -k * 0.33], 0, 7);
    }
    s.box(0.51, 0.12, 0.68, TILE, [1.34, 1.43, 2.25], undefined, 0.04);
    for (const y of [1.42, 1.88]) s.tube(0.31, 0.29, 0.1, GOLD, [2, y, 2.16], undefined, 0.05, 10);
    s.tube(0.08, 0.12, 0.5, GOLD, [2, 1.65, 2.16]).tube(0.18, 0.18, 0.58, CREAM, [2, 2.2, 2.16], undefined, 0.045);
    s.wheel([[0, 0], [0.18, 0.16], [0, 0.57]], 0xff721b, [2, 2.47, 2.16], undefined, undefined, 0.04, 8);
    return s;
  }

  function drum(s = new Solid(), x = 0, y = 0, z = 0, r = 1) {
    const turn = [1.36, 0, 0.78], axis = turned(placed(undefined, turn), [0, 1, 0]),
      at = d => [x + r * d * axis[0], y + r * (1.43 + d * axis[1]), z + r * d * axis[2]];
    for (const k of both) {
      s.box(0.3 * r, 0.77 * r, 0.86 * r, WOOD, [x + k * 0.64 * r, y + 0.39 * r, z], [0, 0, -k * 0.3], 0.07);
      s.tube(r, r, 0.15 * r, GOLD, at(k * 0.72), turn, 0.05);
    }
    s.box(1.4 * r, 0.21 * r, 0.9 * r, DARK, [x, y + 0.35 * r, z]);
    s.tube(0.96 * r, 0.96 * r, 1.4 * r, RED, at(0), turn).tube(0.9 * r, 0.9 * r, 0.09 * r, CREAM, at(0.82), turn, 0.04, 20);
    around(10, a => {
      const p = turned(placed(undefined, turn), [Math.cos(a) * 0.93 * r, 0, Math.sin(a) * 0.93 * r]);
      s.ball(0.084 * r, GOLD, at(0.84).map((v, i) => v + p[i]), undefined, undefined, 0.025);
    });
    flower(s, [x + 0.64 * r, y + 1.56 * r, z + 0.71 * r], GOLD, 0.32 * r, GREEN, 5, [-0.12, 0.79, 0]);
    return s;
  }

  function lookout() {
    const grey = 0x999fad, s = new Solid().box(8.16, 1.92, 3.43, TILE, [0, 0.96, -0.96]);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5 + j%2; i++) {
      const w = 6.02/(5 + j%2);
      s.box(w - 0.045, 0.6, 4.6 - j*0.1, (i + j)%3 ? grey : STONE, [(i - 2-j%2 * 0.5) * w-1.11, 0.32 + 0.64 * j, -0.42], undefined, 0.032);
    }
    s.box(6, 0.21, 4.56, STONE, [-1.13, 2, -0.42]).box(2.19, 0.21, 3.5, STONE, [3, 2, -0.95]);
    for (let i = 0; i < 5; i++) {
      const x = -3.65 + i * 1.25;
      s.box(0.85, 0.8, 0.52, STONE, [x, 2.46, 1.66], undefined, 0.06).box(0.29, 0.23, 0.07, INK, [x, 2.5, 1.95], undefined, 0);
    }
    s.box(6, 0.32, 0.46, STONE, [-1.13, 2.21, 1.65], undefined, 0.05);
    for (let i = 0; i < 7; i++) {
      const h = 0.3*(i + 1); s.box(1.86, h, 0.335, i%2 ? 0xc5c5ce : 0xe1e1e7, [2.89, h / 2, 3.46 - i*0.36], undefined, 0.04);
      s.box(1.84, 0.055, 0.06, TILE, [2.89, h - 0.04, 3.63 - i*0.36], undefined, 0);
    }
    for (const x of [1.89, 3.91]) s.box(0.23, 0.4, 3.34, grey, [x, 1.22, 2.37], [0.695, 0, 0], 0.055);
    pavilion(s, -0.99, 2.1, 5.12, 2.28, 0.67);
    for (const x of [-3.68, 1.66]) for (const y of [2.53, 2.96]) s.box(0.14, 0.15, 3.5, RED, [x, y, -0.6], undefined, 0.045);
    for (const x of [-3.68, 1.66]) for (const z of [-2.24, 1]) s.box(0.16, 1.12, 0.16, RED, [x, 2.66, z], undefined, 0.04);
    return drum(s, -0.99, 2.1, 0.52, 0.88);
  }

  // The planks rise at the ends. The yard boat is open so its ribs can be seen.
  function hull(s, yard) {
    const x = yard ? 0 : -0.54, y = yard ? 0.78 : 0.16, z = yard ? -0.74 : 0, w = yard ? 4.14 : 3.65,
      point = (u, h, k) => [x + u*(w - 0.69 + 0.43 * h), y + h*1.32 + 0.53 * u**4, z + k*(1.51 + 0.14 * h)*(1 - 0.47 * u**4)];
    for (const k of both) {
      for (const h of [0, 0.52, 1.04]) {
        s.grid(16, 1, (i, j) => [point(i / 8-1, h + j*0.52, k), [0, -0.2, k]], h===0 ? WOOD : OAK, flat);
        s.pipe(curve(16, t => point(t * 2-1, h, k)), 0.052, DARK, 0.034, 5);
        s.grid(1, 1, (i, j) => [point(k, h + j*0.52, i * 2-1), [k, 0, 0]], WOOD, flat);
      }
      s.pipe(curve(16, t => point(t * 2-1, 1.56, k)), 0.13, 0xffb64e, 0.065);
      s.pipe([point(k, 1.56, -1), point(k, 1.56, 1)], 0.13, OAK, 0.06);
    }
    s.grid(16, 1, (i, j) => [point(i / 8-1, 0.04, j * 2-1), [0, 1, 0]], DARK, flat);
    for (let i = -3; i <= 3; i++) {
      const u = i * 0.24;
      s.tube(0.141, 0.141, 0.22, INK, point(u, 1.28, 1.03), LYING, 0, 9);
      if (yard) s.pipe([point(u, 2.65, -0.93), point(u, 0.14, -0.86), point(u, 0.14, 0.86), point(u, 1.52, 0.88)], 0.145, 0xffb952, 0.065);
    }
  }

  function yard() {
    const s = new Solid(0.07); hull(s, true);
    for (const x of [-3, -1, 1, 3]) {
      s.box(0.28, 0.42, 3.75, DARK, [x, Math.abs(x) > 2 ? 1.01 : 0.81, -0.74]);
      for (const z of [-2.65, 1.05]) for (const k of both) s.box(0.25, 1.49, 0.41, WOOD, [x + k * 0.29, 0.69, z], [0, 0, k * 0.42]);
    }
    for (let j = 0; j < 2; j++) for (let i = 0; i < 3 - j; i++)
      s.box(2.32, 0.33, 0.39, i%2 ? OAK: 0xffc467, [-3.25, 0.18 + j * 0.33, 2.16 + i*0.54 + j*0.27], [0, -0.24, 0], 0.047);
    s.box(1.58, 0.13, 0.52, STONE, [-0.76, 0.11, 2.77], [0, 0.14, 0], 0.045);
    for (let i = 0; i < 7; i++) s.box(0.16, 0.09, 0.28, STONE, [-1.37 + i*0.22, 0.085, 3.1 - i*0.031], [0, 0.78, 0], 0.026);
    for (const k of both) s.box(0.18, 0.28, 0.75, OAK, [-0.76 + k*0.86, 0.16, 2.77 - k*0.12], [0, 0.14, 0], 0.055);
    s.tube(0.32, 0.32, 0.98, WOOD, [1.18, 0.34, 2.29], [0, -0.42, 1.57], 0.06, 10).box(0.2, 0.21, 1.39, OAK, [0.85, 0.2, 3], [0, -0.42, 0]);
    for (let i = 0; i < 3; i++) s.pipe(curve(18, t => [3.24 + .8 * Math.cos(t * 6.283), .11 + i*.22, 2.69 + .8 * Math.sin(t * 6.283)]), .11, 0xffdc80, .059);
    return s;
  }

  function turtle() {
    const s = new Solid(0.07).tube(4.83, 4.85, 0.15, 0x13bafb, [0, 0.075, 0], undefined, 0.07, 32, [1, 1, 0.78]);
    for (const x of [-3.45, 0, 3.45]) s.path(curve(10, t => [x - 0.68 + t*1.36, 0, (x ? 1.66: 3.37) + 0.08 * Math.sin(t * 10)]), 0.05, 0.19, WHITE);
    for (const x of [-3.94, 3.96, -1.87, 1.87]) {
      const z = Math.abs(x)>3 ? 1.08: 3.02;
      s.path(curve(9, t => [x - 0.53 + t, 0, z + 0.06 * Math.sin(t * 9)]), 0.05, 0.19, WHITE);
    }
    hull(s, false);
    for (let i = -2; i<=2; i++) {
      const x = i * 1.04 - 0.46;
      s.pipe([[x, 1.34, 1.51], [x - 0.75, 0.23, 2.77]], 0.102, 0xffc653, 0.055);
      s.box(0.38, 0.14, 0.8, 0xffc653, [x - 0.59, 0.45, 2.49], [0.52, -0.48, 0], 0.05);
    }
    // Wrap the plates round the deck.
    const deck = (u, v, d = 0) => [u*(1-0.002*v*v*u*u)-0.54, 2.23+(1.33+d)*Math.cos(v)*(1-0.036*u*u)+0.003*u**4, (1.66+d)*Math.sin(v)*(1-0.003*u**4)];
    s.grid(18, 14, (i, j) => [deck((i - 9) * 0.39, (j - 7) * 0.23), [0, 1, 0]], INK, flat);
    for (let j = -2; j<=2; j++) for (let i = -3; i<=3; i++) {
      const u = i * 1.08+(j%2 ? 0.54: 0), v = j * 0.59;
      if (u > 3.3) continue;
      s.grid(6, 1, (k, l) => {
        const a = k * Math.PI / 3;
        return [deck(u + 0.57 * l*Math.sin(a), v + 0.36 * l*Math.cos(a), 0.076), [0, Math.cos(v), Math.sin(v)]];
      }, (i + j)%2 ? TILE: 0x747f96, flat);
      if (!(i%2) && j>=0 && j < 2) s.tube(0, 0.17, 0.62, STONE, deck(u, v, 0.22), [v, 0, 0], 0.04, 7);
    }
    for (const x of [-1.89, 0.62]) {
      const h = x < 0 ? 6.94: 6.61;
      s.tube(0.11, 0.13, h - 2, WOOD, [x, h / 2+1, -0.51], undefined, 0.05, 8);
      const sail = (u, v) => [x + u, h - 0.5 - 1.78 * v, -0.44 + 0.38 * Math.sin(v * Math.PI)];
      s.grid(1, 8, (i, j) => [sail(i * 2-1, j / 8), [0, 0.2, 1]], 0xfff7cb, flat);
      for (const v of [0, 0.5, 1]) s.box(2.16, 0.105, 0.13, v===0.5 ? 0xe9bb6e: WOOD, sail(0, v), undefined, 0.044);
      for (const k of both) s.pipe(curve(8, t => sail(k, t)), 0.046, INK, 0);
    }
    s.pipe([[2.68, 2.23, 0], [2.91, 3.24, 0], [3.31, 3.54, 0]], 0.39, GOLD);
    s.ball(0.54, GOLD, [3.16, 3.63, 0]).ball(0.36, GOLD, [3.72, 3.67, 0], [1.36, 0.85, 0.98]);
    s.ball(0.27, GOLD, [3.65, 3.25, 0], [1.65, 0.54, 1]).ball(0.21, RED, [3.65, 3.38, 0.12], [1.64, 0.48, 1], undefined, 0);
    for (const k of both) {
      s.ball(0.17, WHITE, [3.32, 3.89, k * 0.4]).ball(0.102, INK, [3.39, 3.95, k * 0.52], undefined, undefined, 0);
      s.tube(0, 0.16, 0.65, GOLD, [2.91, 4.15, k * 0.22], [0, 0, 0.83], 0.045, 7);
    }
    s.ball(0.085, INK, [3.93, 3.85, 0.24], undefined, undefined, 0);
    s.pipe([[4, 3.46, 0], [4.36, 3.66, 0], [4.48, 3.92, 0]], 0.105, WHITE, 0.04);
    for (const [x, y, r] of [[4.44, 3.93, 0.23], [4.6, 4.2, 0.31], [4.32, 4.42, 0.23]]) s.ball(r, WHITE, [x, y, 0], undefined, undefined, 0.048);
    return s;
  }

  function kite() {
    const s = new Solid(0.055), paper = 0xfffdf4, black = 0x191e25;
    s.tube(0.09, 0.13, 1.18, WOOD, [0, 0.59, -0.13], undefined, 0.04, 8);
    s.grid(32, 1, (i, j) => {
      const a = i * Math.PI / 16, u = Math.sin(a), v = Math.cos(a), r = j ? 1 / Math.max(Math.abs(u), Math.abs(v)) : 0.39;
      return [[u * r*(j ? 1.1: 1), 2 + v*r*(j ? 1.44: 1), 0.05], [0, 0, 1]];
    }, paper, flat);
    s.grid(32, 1, (i, j) => {
      const r = j ? 0.51: 0.39, a = i * Math.PI / 16;
      return [[r * Math.sin(a), 2 + r*Math.cos(a), 0.15], [0, 0, 1]];
    }, INK, flat);
    for (const k of both) {
      s.box(0.13, 3, 0.17, black, [k * 1.11, 2, 0]).box(2.2, 0.1, 0.17, black, [0, 2 + k*1.46, 0]);
      for (const a of [0, 1]) s.grid(1, 1, (i, j) => [[k*(j * 0.48+(1 - j) * a*1.1), 3.44-(1 - j) * i*(a ? 2.4: 1.03), 0.1], [0, 0, 1]], black, flat);
    }
    s.tube(0.28, 0.28, 0.05, RED, [0, 3.06, 0.14], LYING, 0);
    for (let i = 0; i < 4; i++) s.box(0.06, 0.9, 0.04, DARK, [0, 2, 0.04], [0, 0, i * 0.785], 0);
    return s;
  }
  function pine() {
    const s = new Solid().pipe([[-0.83, 0.22, 0], [-0.6, 0.8, 0], [0.42, 1.7, 0], [0.46, 2.07, 0], [-0.14, 2.65, 0], [0.1, 3.42, 0]], 0.31, WOOD);
    s.tube(0.34, 0.61, 0.48, WOOD, [-0.79, 0.24, 0], undefined, 0.07, 9);
    for (const k of both) {
      const y = k < 0 ? 1.1: 1.65;
      s.pipe([[k * 0.28, y, 0], [k * 1.22, y + 0.16, 0], [k * 1.55, y + 0.78, 0]], 0.175, WOOD);
    }
    for (const [x, y, r] of [[0, 3.58, 1.27], [-1.48, 1.97, 0.93], [1.49, 2.56, 0.92]])
      for (const k of [-1, 0, 1]) s.wheel([[0, -0.27], [0.71, -0.13], [0.69, 0.23], [0.4, 0.49], [0, 0.56]], k ? 0x56bc22: 0x74cf26,
        [x + k*r * 0.54, y+(k ? 0: 0.21), k ? 0.04: 0], [r, 1, r], undefined, 0.075, 10);
    return s;
  }

  function admiral() {
    const skin = 0xffdbb5, iron = 0x353942, body = new Solid(0.045), head = new Solid(0.05), R = [0.8, 0.72, 0.74], on = onBall(head, R);
    const moving = limbs({leg: BLUE, foot: iron, sleeve: BLUE, hand: skin, shoulders: 0.67, neck: 1.39, long: 0.78});
    body.tube(0.5, 0.67, 0.94, RED, [0, 1.17, 0]).tube(0.63, 0.63, 0.15, BLUE, [0, 1.09, 0]).tube(0.67, 0.69, 0.09, GOLD, [0, 0.71, 0]);
    body.ball(0.12, BLUE, [0, 1.09, 0.64]);
    for (const k of both) {
      body.box(0.107, 0.47, 0.09, BLUE, [k * 0.1, 0.91, 0.64], [0, 0, k * 0.2], 0.025);
      for (const y of [0.86, 1.32]) for (const a of [0.42, 0.92]) {
        const r = y < 1 ? 0.64: 0.56;
        body.ball(0.053, GOLD, [k * r*Math.sin(a), y, r * Math.cos(a)], undefined, undefined, 0.015);
      }
      const arm = moving.arms[k > 0 ? 1: 0].solid;
      arm.ball(0.26, GOLD, [k * 0.033, -0.048, 0], [1, 0.79, 1.1], [0, 0, k * 0.38], 0.035);
      arm.ball(0.09, skin, [k * 0.23, -0.76, 0.13], undefined, undefined, 0.026);
      arm.tube(0.235, 0.24, 0.1, GOLD, [k * 0.275, -0.61, 0], [0, 0, k * 0.45], 0.025, 10);
    }
    head.tube(0.783, 0.805, 0.59, RED, [0, 0.04, -0.16], undefined, 0.04, 16, [1, 1, 0.76]);
    head.ball(1, skin, [0, 0, 0], R);
    for (const k of both) {
      on(k * 0.41, 0.29, [0.09, 0.115, 0.055], INK);
      on(k * 0.41, 0.345, [0.027, 0.03, 0.074], WHITE);
      on(k * 0.66, 0.06, [0.113, 0.054, 0.04], 0xff9985);
      on(k * 0.42, 0.53, [0.124, 0.036, 0.055], INK, -k * 0.19);
      on(k * 0.18, 0.055, [0.193, 0.072, 0.085], INK, -k * 0.28);
      head.box(0.33, 0.89, 0.42, GOLD, [k * 0.78, 0.05, 0], [0, 0, k * 0.27], 0.04);
      head.box(0.245, 0.79, 0.44, RED, [k * 0.79, 0.07, 0.042], [0, 0, k * 0.27], 0.015);
      for (const y of [-0.18, 0.08]) head.ball(0.05, GOLD, [k*(0.79 - y*0.27), y, 0.28], undefined, undefined, 0);
    }
    head.pipe(curve(8, t => [(t - 0.5) * 0.36, -0.19 + 0.09*(2 * t-1)**2, 0.728]), 0.028, INK, 0);
    head.wheel([[0, -0.64], [0.205, -0.4], [0.21, -0.29], [0, -0.32]], INK, [0, 0, 0.565], [1, 1, 0.66], undefined, 0, 10);
    const tilt = [-0.42, 0, 0];
    head.ball(0.87, iron, [0, 0.36, 0], [1, 0.78, 1], tilt, 0.05, 0).tube(0.89, 0.91, 0.13, GOLD, [0, 0.36, 0], tilt, 0.035, 20);
    const seam = t => turned(placed(undefined, tilt), [0, 0.71 * Math.sin(t * Math.PI), 0.9 * Math.cos(t * Math.PI)]);
    head.pipe(curve(12, t => minus(seam(t), [0, -0.36, 0])), 0.06, GOLD, 0.02);
    head.ball(0.13, GOLD, [0, 0.8, 0.76], undefined, undefined, 0.027);
    head.tube(0.045, 0.15, 0.47, GOLD, [0, 1.13, -0.09], undefined, 0.04, 8).ball(0.095, GOLD, [0, 1.42, -0.09]);
    head.pipe(smoothLine([[0, 1.26, -0.1], [-0.35, 1.28, -0.13], [-0.78, 0.9, -0.2], [-1.17, 0.83, -0.24]], 10), 0.147, RED, 0.042, 8);
    head.ball(0.148, RED, [-1.17, 0.83, -0.24], undefined, undefined, 0.04);
    return { body: {solid: body, at: [0, 0, 0]}, head: {solid: head, at: [0, 2.24, 0]}, ...moving };
  }
  return {
    places: [study, lookout, yard, turtle], tops: [7.65, 7.79, 4.96, 7.34],
    plants: [{ make: kite, room: 0.75, size: 0.66 }, { make: drum, room: 1, size: 0.85 }, { make: pine, room: 0.9, tall: true }],
    friend: admiral, size: 1.12, grass: 0xf5dc9a, bank: 0xd6ae63, earth: 0xaf7044, path: 0xfffaf0, verge: 0xe6c587,
    sea: [0.055, 0.66, 0.94], foam: [0x65d6ff, 0xb2edff],
  };
})();
