/* ---------- Palace garden in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const palaceVillage = (() => {
  const { CREAM, WHITE, YELLOW, around, curve, tiledRoof, pointedRoof, flower, bush, onBall } = villageParts,
    RED = 0xf33132, JADE = 0x00bf77, GREEN = 0x08754b, BLUE = 0x2455c8, GOLD = 0xffad33, WOOD = 0x915325,
    TILE = 0x51576f, PINK = 0xff86b6, LEAF = 0x84c71c, sides = [-1, 1];

  function steps(s) {
    s.box(8, 0.56, 4.6, CREAM, [0, 0.28, 0]);
    for (let i = 0; i < 3; i++) {
      s.box(2.7 + i * 0.12, 0.2, 0.52, CREAM, [0, 0.5 - i * 0.2, 2.52 + i * 0.43], undefined, 0.055);
      s.box(2.7 + i * 0.12, 0.11, 0.05, 0xbd9466, [0, 0.51 - i * 0.2, 2.79 + i * 0.43], undefined, 0);
    }
  }
  function eaves(s, y, w, d, z, high, ridge, rows = 8) {
    tiledRoof(s, y, { wide: w, deep: d, z, high, ridge, rows, lift: 0.34, tile: TILE, cap: TILE, top: CREAM });
    s.box(w * 1.78, 0.37, d * 1.94, GREEN, [0, y - 0.31, z], undefined, 0.06);
    s.box(w * 1.68, 0.32, d * 1.89, JADE, [0, y - 0.6, z], undefined, 0.05);
    for (const k of [-1, 0, 1]) flower(s, [k * w * 0.64, y - 0.54, z + d + 0.09], 0xff482b, 0.32, YELLOW);
  }
  function windowPane(s, x, y, z, w, h) {
    s.box(w, h, 0.14, CREAM, [x, y, z], undefined, 0.055);
    for (const k of [-1, 0, 1]) {
      s.box(0.07, h, 0.08, WOOD, [x + w * k / 4, y, z + 0.1], undefined, 0);
      s.box(w, 0.07, 0.08, WOOD, [x, y + h * k / 4, z + 0.14], undefined, 0);
    }
  }
  function upper(s, y, z) {
    s.box(5.1, 1.55, 2.5, GREEN, [0, y + 0.77, z - 1.25]);
    for (const x of [-2.52, -0.84, 0.84, 2.52]) s.box(0.29, 1.6, 0.32, RED, [x, y + 0.8, z], undefined, 0.055);
    for (const x of [-1.68, 0, 1.68]) windowPane(s, x, y + 0.86, z + 0.07, 1.34, 1.13);
    eaves(s, y + 2.22, 3.38, 1.69, z - 1.38, 0.81, 1.96, 6);
  }
  function library() {
    const s = new Solid();
    steps(s);
    s.box(7.1, 2.35, 3.8, GREEN, [0, 1.72, -0.08]);
    for (const k of sides) {
      for (const x of [1.54, 3.52]) s.box(0.35, 2.4, 0.4, RED, [x * k, 1.75, 1.89]);
      windowPane(s, k * 2.58, 1.83, 1.91, 1.46, 1.6);
      const turn = [0, -k * 0.98, 0];
      s.box(0.98, 2.07, 0.18, GOLD, [k * 1.78, 1.68, 2.42], turn, 0.065);
      s.box(0.64, 1.42, 0.1, CREAM, [k * 1.65, 1.73, 2.51], turn, 0.045);
      for (const y of [1.5, 2]) s.box(0.66, 0.08, 0.1, WOOD, [k * 1.59, y, 2.55], turn, 0);
    }
    s.box(2.82, 2.1, 0.14, 0x532516, [0, 1.63, 1.94]);
    for (const y of [0.78, 1.68]) {
      s.box(2.73, 0.12, 0.34, WOOD, [0, y, 2.12], undefined, 0.045);
      for (let i = -4; i <= 4; i++)
        s.box(0.23, i % 2 ? 0.61 : 0.71, 0.23, [CREAM, GOLD, 0xfff7cd, 0x73cdd3][(i + 4) % 4], [i * 0.29, y + 0.4, 2.12], undefined, 0);
    }
    eaves(s, 3.57, 4.4, 2.31, -0.05, 0.73, 1.92, 4);
    upper(s, 3.64, 0.93);
    return s;
  }

  function bloom(s, x, y, z, r) {
    s.tube(0.06, 0.08, y, GREEN, [x, y / 2, z], undefined, 0.035, 6);
    around(7, (a, i) => {
      const tilt = i % 2 ? 1.24 : 0.93, d = r * Math.sin(tilt) * 0.58;
      s.wheel([[0, -0.56], [0.34, -0.29], [0.36, 0.08], [0, 0.62]], i % 2 ? PINK : 0xffacd0,
        [x + d * Math.sin(a), y + 0.46 * r * Math.cos(tilt), z + d * Math.cos(a)], [r, r, r * 0.57], [tilt, a, 0], 0.045, 7);
    });
    s.ball(r * 0.22, YELLOW, [x, y + r * 0.35, z], undefined, undefined, 0.04);
  }
  function pond() {
    const s = new Solid();
    s.tube(4.65, 4.68, 0.13, 0x1ecfe1, [0, 0.065, 0], undefined, undefined, 40, [1, 1, 0.79]);
    for (const k of sides) {
      bloom(s, k * 3.37, 1.13, 1.16, 1.02);
      s.tube(0.7, 0.7, 0.08, LEAF, [k * 3.18, 0.2, 1.78], undefined, 0.05);
      s.pipe(curve(8, t => [k * (0.59 + t * 1.53), 0.17, 2.64 - (t - 0.45) ** 2]), 0.052, 0xa8ffff, 0);
    }
    const z = -0.48;
    s.tube(2.12, 2.12, 0.08, CREAM, [0, 1.39, z], undefined, 0, 6);
    for (const [y, r, h, c] of [[1.24, 2.33, 0.29, RED], [4.18, 2.56, 0.36, JADE], [4.49, 2.79, 0.27, GREEN]])
      s.tube(r, r, h, c, [0, y, z], undefined, 0.065, 6);
    around(6, a => {
      const at = (r, y, b = a) => [Math.cos(b) * r, y, z + Math.sin(b) * r], b = a + Math.PI / 6;
      s.tube(0.4, 0.5, 0.38, CREAM, at(1.94, 0.34), undefined, 0.06, 8);
      s.tube(0.26, 0.26, 0.68, CREAM, at(1.94, 0.81), undefined, 0.055, 8);
      s.tube(0.18, 0.18, 2.79, RED, at(1.94, 2.71), undefined, 0.065, 8);
      s.box(2.24, 0.51, 0.13, GREEN, at(1.9, 1.65, b), [0, Math.PI / 2 - b, 0], 0.04);
      s.pipe([at(2.27, 1.95), at(2.27, 1.95, a + Math.PI / 3)], 0.12, RED, 0.05);
      if (Math.sin(b) > 0) {
        flower(s, at(2.42, 4.07, b), 0xff502e, 0.33, YELLOW);
        s.ball(0.12, 0x72e762, at(2.01, 1.63, b), [2, 1, 0.55], [0, Math.PI / 2 - b, 0], 0);
      }
    });
    pointedRoof(s, 4.72, { z, r: 3.06, high: 1.5, ridge: CREAM, knob: CREAM });
    return s;
  }
  function tower() {
    const s = new Solid();
    steps(s);
    for (const x of [-3.12, -1.49, 1.49, 3.12])
      for (const z of [-1.53, 1.52]) s.tube(0.21, 0.23, 4.64, RED, [x, 2.85, z], undefined, 0.07, 10);
    s.box(7.22, 0.33, 3.97, RED, [0, 1.86, 0]);
    s.box(6.82, 0.08, 3.67, 0xf2c989, [0, 2.045, 0], undefined, 0);
    s.box(7.13, 0.55, 0.19, GREEN, [0, 2.27, 1.96]).box(7.4, 0.16, 0.28, RED, [0, 2.6, 1.96], undefined, 0.06);
    for (let i = -3; i <= 3; i++) {
      s.box(0.18, 0.7, 0.24, RED, [i * 1.16, 2.31, 2.06], undefined, 0.04);
      if (i < 3) s.ball(0.14, 0x72e762, [(i + 0.5) * 1.16, 2.27, 2.08], [2.1, 1.21, 0.4], undefined, 0);
    }
    for (const k of sides) s.box(0.22, 1.71, 0.42, RED, [k * 0.93, 2.78, 1.33], [0, 0, -k * 0.34]);
    const tilt = 1.15, turn = [tilt, 0, 0], at = d => [0, 3.36 + Math.cos(tilt) * d, 1.05 + Math.sin(tilt) * d];
    s.tube(1.22, 1.18, 1.34, WOOD, at(0), turn, 0.08, 32).tube(1.19, 1.19, 0.12, CREAM, at(0.71), turn, 0.055, 32);
    // Three curved fields meet at the centre of the drum.
    [RED, BLUE, YELLOW].forEach((c, k) => {
      s.grid(9, 8, (i, j) => {
        const r = j / 8, a = (k + i / 9) * Math.PI * 2 / 3 + 0.45 + 2.45 * (1 - r) ** 1.6;
        return [[r * Math.cos(a), 0, -r * Math.sin(a)], [0, 1, 0]];
      }, c, { at: at(0.81), turn, line: 0 });
    });
    eaves(s, 5.83, 4.25, 2.16, -0.17, 0.76, 2.1, 7);
    return s;
  }

  function gate() {
    const s = new Solid(), stone = 0xffe9be;
    for (const k of sides) {
      for (let i = 0; i < 6; i++) {
        const end = i < 4 ? 4.58 - i * 0.09 : 3.08, w = end - 1.4;
        s.box(w, 0.53, 3.02, stone, [k * (1.4 + w / 2), 0.265 + i * 0.53, 0], undefined, 0.032);
        for (let x = 1.93 + (i % 2) * 0.58; x < end; x += 1.26)
          s.box(0.06, 0.5, 0.05, 0xbe9871, [k * x, 0.265 + i * 0.53, 1.53], undefined, 0);
      }
      s.box(0.31, 1.33, 0.24, CREAM, [k * 1.39, 0.665, 1.59], undefined, 0.055);
      s.box(0.95, 2.07, 0.16, RED, [k * 1.035, 1.05, 1.05], [0, -k * 0.72, 0]);
      for (const y of [0.58, 1.22])
        for (const i of [-1, 0, 1]) s.ball(0.097, YELLOW, [k * (0.965 + i * 0.2), y, 1.16 + i * 0.175], undefined, undefined, 0.023);
      s.tube(0.075, 0.075, 2.21, RED, [k * 4.39, 3.15, 1.34], undefined, 0.05, 8);
      s.ball(0.19, YELLOW, [k * 4.39, 4.32, 1.34]);
      const cord = t => [k * (2.62 + t * 1.77), 4.19 - Math.sin(t * Math.PI) * 0.26, 1.34];
      s.pipe(curve(9, cord), 0.055, INK, 0);
      [RED, YELLOW, BLUE].forEach((c, i) => {
        const [x, y, z] = cord((i + 0.5) / 3);
        s.tube(0.29, 0, 0.61, c, [x, y - 0.29, z], [0, 0, (i - 1) * k * 0.34], 0.04, 4, [1, 1, 0.26]);
      });
    }
    const arch = (i, r, z) => [Math.cos(i * Math.PI / 20) * r, 1.31 + Math.sin(i * Math.PI / 20) * r, z];
    s.grid(20, 1, (i, j) => {
      const p = arch(i, 1.41, 1.51);
      if (j) p[1] = 3.18;
      return [p, [0, 0, 1]];
    }, stone, { line: 0 });
    s.grid(20, 1, (i, j) => [arch(i, 1.4, j ? 1.51 : -1.51), [0, -1, 0]], 0xb28e66, { line: 0 });
    s.grid(20, 1, (i, j) => [arch(i, 1.23 + j * 0.32, 1.74), [0, 0, 1]], CREAM, { line: 0 });
    for (const k of sides)
      s.grid(20, 1, (i, j) => {
        const a = i * Math.PI / 20;
        return [arch(i, 1.39 + k * 0.16, 1.47 + j * 0.27), [k * Math.cos(a), k * Math.sin(a), 0]];
      }, 0xd5b587, { line: 0.05 });
    s.box(6.22, 0.25, 3.17, CREAM, [0, 3.25, 0]);
    upper(s, 3.38, 1.33);
    return s;
  }

  function blossomTree() {
    const s = new Solid(0.075);
    s.wheel([[0.56, 0], [0.32, 0.38], [0.22, 1.42], [0.13, 2.62], [0.08, 3.81]], 0x9e512e, [0, 0, 0], undefined, undefined, 0.08, 9);
    for (const [x, y, z] of [[-1.65, 2, 0.15], [-1.24, 3.79, -0.2], [-0.57, 2.86, 0.6], [0.24, 4.32, 0], [0.81, 3.32, 0.5],
      [1.69, 2.89, -0.21], [1.27, 1.97, 0.41]]) {
      s.pipe([[0, y * 0.57, 0], [x * 0.62, y * 0.8, z * 0.5], [x, y, z]], 0.112, 0x9e512e, 0.075, 5);
      flower(s, [x, y - 0.045, z - 0.026], INK, 0.83, INK);
      flower(s, [x, y, z + 0.06], 0xffbfd4, 0.73, 0xe93877);
    }
    return s;
  }
  function lotus() {
    const s = new Solid(0.055);
    for (const k of sides) {
      s.pipe([[0, 0, 0], [k * 0.68, 0.45, 0.2]], 0.056, GREEN);
      s.tube(0.67, 0.64, 0.13, LEAF, [k * 0.71, 0.51, 0.25], [0.25, 0, 0], 0.055, 16);
      for (const a of [-1, 0, 1]) {
        const end = t => [k * 0.71 + t * Math.cos(a), 0.61 - t * Math.sin(a) * 0.25, 0.25 + t * Math.sin(a)];
        s.pipe([end(-0.46), end(0.46)], 0.026, 0x398b21, 0, 5);
      }
    }
    bloom(s, 0, 1.1, -0.08, 1.24);
    return s;
  }

  function magpie() {
    const navy = 0x252e49, black = 0x35333c, grey = 0x898792, body = new Solid(0.054), head = new Solid(0.05);
    body.ball(1, navy, [0, 1.06, 0], [0.73, 0.79, 0.59]).ball(1, WHITE, [0, 1, 0.19], [0.67, 0.69, 0.53], undefined, 0);
    const legs = [], arms = [], feather = [[0, -1], [0.86, -0.72], [1, 0], [0.83, 0.78], [0, 1]];
    for (const k of sides) {
      body.wheel(feather, navy, [k * 0.14, 0.82, -0.95], [0.19, 0.86, 0.11], [1.34, k * 0.1, 0], 0.042, 9);
      body.wheel(feather, WHITE, [k * 0.21, 0.69, -1.56], [0.16, 0.48, 0.1], [1.34, k * 0.1, 0], 0.032, 9);
      const leg = new Solid(0.038).tube(0.081, 0.081, 0.36, grey, [0, -0.16, 0], undefined, undefined, 8);
      for (const i of [-1, 0, 1]) leg.ball(0.091, grey, [i * 0.103, -0.37, 0.09], [1, 1, 2.05], [0, i * 0.32, 0]);
      legs.push({ solid: leg, at: [k * 0.29, 0.46, 0] });
      const wing = new Solid(0.043).ball(1, navy, [k * 0.17, -0.4, 0], [0.3, 0.63, 0.32], [0, 0, k * 0.31]);
      for (let i = -1; i <= 1; i++) wing.ball(1, WHITE, [k * (0.26 + i * 0.147), -0.74 + i * 0.09, 0.16],
        [0.125, 0.39, 0.134], [0, 0, k * 0.31], 0.027);
      arms.push({ solid: wing, at: [k * 0.63, 1.42, 0.13] });
      body.box(0.13, 0.52, 0.07, black, [k * 0.103, 1.28, 0.712], [-0.15, 0, k * 0.21], 0.032);
    }
    body.ball(0.13, black, [0, 1.53, 0.72]).ball(0.18, black, [0.27, 1.54, 0.65], [1.63, 0.68, 0.55]);
    head.ball(1, navy, [0, 0, 0], [0.92, 0.83, 0.82]);
    const face = [0.81, 0.63, 0.51], on = onBall(head, face, [0, -0.01, 0.45]);
    head.ball(1, WHITE, [0, -0.01, 0.45], face, undefined, 0);
    for (const k of sides) {
      for (let i = -3; i <= 3; i++) on(k * 0.63 + i * 0.071, 0.57 - i * i * 0.018, [0.055, 0.04, 0.046], INK, -i * 0.32);
    }
    head.ball(0.2, 0x92263f, [0, 0.014, 0.98], [0.91, 1.19, 0.48], [-0.38, 0, 0], 0.034);
    head.ball(0.13, 0xff8392, [0, -0.051, 1.09], [1, 0.89, 0.37], undefined, 0);
    head.ball(0.22, grey, [0, 0.22, 1.062], [1.09, 0.44, 0.75], undefined, 0.034);
    head.tube(1.24, 1.26, 0.09, black, [0, 0.72, 0], [-0.31, 0, 0], 0.046, 32);
    head.tube(0.45, 0.64, 0.71, 0x414049, [0, 1.07, -0.12], [-0.31, 0, 0], 0.05, 24);
    return { body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.24, 0] }, legs, arms };
  }

  return {
    places: [library, pond, tower, gate], tops: [7.8, 7.3, 7.85, 7.6],
    plants: [{ make: blossomTree, room: 0.91, tall: true }, { make: lotus, room: 0.88 }, { make: () => bush(0x248f36), room: 0.88 }],
    friend: magpie, size: 1.12,
    grass: 0xa5e58a, bank: 0x65b669, earth: 0xca9058, path: 0xf6e6c4, verge: 0xd3b384,
    sea: [0.22, 0.79, 0.79], foam: [0x79e5df, 0xbff7ec],
  };
})();
