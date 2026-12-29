/* ---------- Soccer stadium in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const soccerVillage = (() => {
  const { WHITE, LYING, ACROSS, around, curve, bush, onBall } = villageParts,
    BLUE = 0x0867ff, RED = 0xff312c, GOLD = 0xffeb15, PURPLE = 0xa27afa, LILAC = 0xc2a4ff, BLACK = 0x121117;

  // Cut the corners off an icosahedron to make the twelve pentagons. Round each panel out to the sphere.
  function football(s, at, r, face = false) {
    const poles = [[0, 0, 1], [0, 0, -1]], n = face ? 2 : 1;
    around(5, a => {
      const p = unit([2 * Math.sin(a), 2 * Math.cos(a), 1]);
      poles.push(p, p.map(v => -v));
    });
    const panel = (points, dark, seams) => {
      const centre = unit(points.reduce((a, b) => a.map((x, i) => x + b[i]))),
        point = v => [v.map(x => x * r), v],
        opts = { at, turn: [-0.52, 0, 0], line: face ? 0.06 : r * 0.085 };
      points.forEach((a, k) => {
        const b = points[(k + 1) % points.length], edge = i => unit(partWay(a, b, i / n)),
          seam = seams && k % 2 && (!face || Math.max(a[2], b[2]) < 0.85),
          inner = j => 0.06 + 0.94 * j / n;
        s.grid(n, n, (i, j) => point(unit(partWay(edge(i), centre, inner(j)))), dark ? BLACK : WHITE, opts);
        s.grid(n, 1, (i, j) => point(unit(partWay(edge(i), centre, j * 0.06))), seam || dark ? BLACK : WHITE, opts);
      });
    };
    poles.forEach((p, i) => {
      const near = poles.filter(q => Math.hypot(...minus(p, q)) < 1.1 && q !== p),
        u = crossed(p, near[0]), v = crossed(p, u),
        angle = q => Math.atan2(...[u, v].map(axis => axis.reduce((t, x, k) => t + x * q[k], 0))),
        cut = (a, b) => unit(partWay(a, b, 1 / 3));
      near.sort((a, b) => angle(a) - angle(b));
      panel(near.map(q => cut(p, q)), !face || i !== 0, false);
      near.forEach((q, j) => {
        const t = near[(j + 1) % 5];
        if (i < poles.indexOf(q) && i < poles.indexOf(t))
          panel([cut(p, q), cut(p, t), cut(t, p), cut(t, q), cut(q, t), cut(q, p)], false, true);
      });
    });
  }

  function shirt(s, x, y, z, c) {
    s.pipe(curve(10, t => [x + 0.116 * Math.sin(5 * t), y + 0.84 - 0.155 * Math.cos(5 * t), z + 0.1]), 0.04, WHITE, 0.028);
    s.tube(0.043, 0.043, 0.15, WHITE, [x, y + 0.63, z + 0.1], undefined, 0.028, 7);
    s.box(0.59, 1.13, 0.24, c, [x, y, z], undefined, 0.055);
    for (const k of [-1, 1]) s.box(0.255, 0.43, 0.22, c, [x + k * 0.364, y + 0.29, z], [0, 0, k * 0.66], 0.048);
    s.ball(0.18, WHITE, [x, y + 0.56, z + 0.09], [1, 0.67, 0.54], undefined, 0.035);
  }

  function changingRoom() {
    const s = new Solid();
    s.box(8.7, 0.23, 5, LILAC, [0, 0.115, 0]).box(8.5, 4.6, 0.25, PURPLE, [0, 2.5, -2.28]);
    s.box(9, 0.28, 2.88, PURPLE, [0, 4.95, -1.06], [0.14, 0, 0]);
    s.box(9.12, 0.31, 0.3, LILAC, [0, 4.73, 0.36]);
    for (const k of [-1, 1]) {
      s.box(0.3, 4.5, 4.46, LILAC, [4.13 * k, 2.49, -0.15]);
      s.box(0.37, 4.59, 0.38, WHITE, [4.13 * k, 2.5, 2.07]);
      for (let j = -1; j <= 1; j++) {
        const x = k * 3.41, z = 2.14 + k * j * 0.104, turn = [0, -k * 0.2, 0];
        s.box(0.47, 3.58, 1.1, GOLD, [x + j * 0.51, 2.08, z - 0.62], turn, 0.05);
        for (let i = 0; i < 3; i++) s.box(0.3, 0.068, 0.06, BLACK, [x + j * 0.51 - k * 0.115, 3.45 - i * 0.19, z - 0.07], turn, 0);
        s.ball(0.09, BLACK, [x + j * 0.51 - k * 0.115, 1.85, z - 0.07], [1, 1.5, 1], undefined, 0);
      }
      s.box(0.2, 0.86, 0.54, WHITE, [2.04 * k, 0.66, 1.49], undefined, 0.06);
    }
    s.tube(0.09, 0.09, 5.55, WHITE, [0, 3.78, 1.42], ACROSS, 0.055, 10);
    s.box(4.38, 0.22, 0.78, PURPLE, [0, 1.13, 1.5], undefined, 0.07);
    for (let i = 0; i < 4; i++) {
      shirt(s, (i - 1.5) * 1.22, 2.84, 1.45, i % 2 ? WHITE : BLUE);
      for (const k of [-1, 1]) {
        const x = i - 1.5 + k * 0.2, c = i % 2 ? WHITE : GOLD;
        s.tube(0.137, 0.148, 0.49, c, [x, 0.52, 2.02], undefined, 0.038, 8);
        s.ball(0.166, c, [x - 0.09, 0.372, 2.2], [1, 0.86, 1.69], [0, -0.61, 0], 0.04);
      }
    }
    return s;
  }

  function shop() {
    const s = new Solid();
    s.box(8.45, 4.66, 3.35, PURPLE, [0, 2.33, -0.48]);
    s.box(1.58, 3.78, 0.27, WHITE, [-3, 1.91, 1.3]);
    for (const y of [0.86, 2.72]) s.box(1.2, 1.39, 0.11, 0x698dfa, [-3, y, 1.47], undefined, 0.055);
    s.box(1.21, 0.1, 0.07, WHITE, [-3, 2.72, 1.57], undefined, 0).box(0.1, 1.4, 0.07, WHITE, [-3, 2.72, 1.61], undefined, 0);
    s.ball(0.17, GOLD, [-2.46, 1.75, 1.56], undefined, undefined, 0.055);
    s.box(5.89, 3.58, 0.23, WHITE, [1, 2.11, 1.31]).box(5.54, 3.22, 0.18, 0xb0afff, [1, 2.11, 1.5], undefined, 0.055);
    s.box(5.85, 0.16, 1.05, WHITE, [1, 0.49, 1.92], undefined, 0.05);
    for (let i = 0; i < 10; i++) {
      const x = (i - 4.5) * 0.88, c = i % 2 ? WHITE : BLUE;
      if (i) s.box(0.057, 0.06, 4.23, BLACK, [x - 0.44, 5.17, -0.13], [0.18, 0, 0], 0);
      s.box(0.88, 0.21, 4.24, c, [x, 5.05, -0.16], [0.18, 0, 0], 0.06);
      s.tube(0.44, 0.44, 0.2, c, [x, 4.59, 1.94], LYING, 0.06, 14).box(0.88, 0.52, 0.24, c, [x, 4.84, 1.98], undefined, 0);
    }
    for (const x of [-1.67, 3.67]) s.box(0.13, 0.13, 0.32, WHITE, [x, 3.56, 1.65], undefined, 0.03);
    s.tube(0.065, 0.065, 5.48, WHITE, [1, 3.56, 1.77], ACROSS, 0.04, 8);
    for (let i = 0; i < 3; i++) {
      const x = -1.24 + i * 0.79;
      s.box(0.55, 1.43, 0.23, BLUE, [x, 2.86, 1.82], undefined, 0.05);
      for (let j = 0; j < 3; j++) {
        s.box(0.56, 0.21, 0.09, WHITE, [x, 2.46 + j * 0.44, 1.94], undefined, 0);
        s.box(0.11, 0.2, 0.14, WHITE, [x + (j - 1) * 0.18, 2.07, 1.86], undefined, 0.025);
      }
    }
    shirt(s, 1.54, 2.65, 1.84, BLUE);
    shirt(s, 2.99, 2.65, 1.84, WHITE);
    for (let i = 0; i < 4; i++) football(s, [1 + (i - 1.5) * 1.29, 1.06, 2.09], 0.51);
    return s;
  }

  function training() {
    const s = new Solid();
    s.slab([[-4.4,-2.3],[-3.85,-2.85],[3.85,-2.85],[4.4,-2.3],[4.4,2.3],[3.85,2.85],[-3.85,2.85],[-4.4,2.3]], 0.16, 0x19c727, 0.16, BLACK, 0.09);
    s.box(4.55, 2.84, 0.25, 0xe7e4fa, [0, 2.66, -2.14], [-0.14, 0, 0]);
    s.box(4.31, 2.59, 0.09, BLACK, [0, 2.68, -1.985], [-0.14, 0, 0], 0);
    s.box(4.21, 2.49, 0.1, WHITE, [0, 2.69, -1.94], [-0.14, 0, 0], 0.047);
    for (const k of [-1, 1]) {
      for (const j of [-1, 1]) {
        s.box(0.21, 1.83, 0.21, WHITE, [1.86 * k, 0.93, -2.04 + j * 0.32], [-j * 0.44, 0, k * 0.21], 0.055);
        s.box(0.19, 0.22, 3.55, PURPLE, [k * 1.43 + j * 1.02, 0.34, 0.74], undefined, 0.055);
        const at = y => [3.48 * k, y, 1.54 * j - 0.43];
        s.tube(0.66, 0.66, 0.07, BLACK, at(0.20), undefined, 0, 20);
        s.tube(0.59, 0.62, 0.19, WHITE, at(0.27), undefined, 0.065);
        s.tube(0.105, 0.43, 1.11, 0xff8810, at(0.91), undefined, 0.06);
      }
      for (let i = 0; i < 5; i++) s.box(2, 0.1, 0.29, GOLD, [k * 1.43, 0.24, i * 0.75 - 0.76], undefined, 0.045);
    }
    return s;
  }

  function stadium() {
    const s = new Solid(0.055);
    s.tube(4.56, 4.56, 0.48, PURPLE, [0, 0.24, 0], undefined, 0.08, 32, [1, 1, 0.72]);
    s.tube(3.83, 3.83, 0.04, 0x0dcc32, [0, 0.47, 0], undefined, 0, 32, [1, 1, 0.72]);
    // The stands rise towards the far touchline.
    const rim = (a, r, h) => [r * Math.cos(a), 0.48 + h * (0.34 + 1.52 * Math.max(0, -Math.sin(a))), r * 0.72 * Math.sin(a)];
    around(32, (a, i) => {
      const b = a + Math.PI / 16, section = [[4.56,0],[4.56,1],[4.26,1],[4.26,0.65],[4,0.65],[4,0.32],[3.76,0.32],[3.76,0]];
      for (let j = 0; j < 7; j++) {
        const d = j % 2 ? 0 : j ? -1 : 1;
        s.grid(1, 1, (u, v) => [rim(u ? b : a, ...section[j + v]), [d * Math.cos(a), j % 2, d * Math.sin(a)]],
          j === 1 ? WHITE : j % 2 ? LILAC : PURPLE, { line: 0 });
      }
      if (!(i % 2) && i > 16) s.pipe(section.slice(1).map(([r, h]) => rim(a, r, h)), 0.035, BLACK, 0, 5);
      if (!(i % 2)) s.pipe([[4.56 * Math.cos(a), 0, 3.28 * Math.sin(a)], rim(a, 4.56, 1)], 0.036, BLACK, 0);
    });
    for (const [r, h] of [[4.56,1],[4.26,1],[4,0.65],[3.76,0.32],[3.76,0]])
      s.pipe(curve(32, t => rim(t * 2 * Math.PI, r, h)), 0.04, BLACK, 0, 4);
    const mark = (x, z, w, d) => s.box(w, 0.025, d, WHITE, [x, 0.525, z], undefined, 0);
    mark(0, 0, 0.08, 3.26);
    s.disc(0.65, 0.57, WHITE, [0, 0], 0.56);
    for (const k of [-1, 1]) {
      mark(0, 1.61 * k, 5.64, 0.08);
      mark(2.8 * k, 0, 0.08, 3.26);
      mark(1.94 * k, 0, 0.08, 1.91);
      for (const j of [-1, 1]) {
        mark(2.37 * k, j * 0.92, 0.86, 0.08);
        for (const x of [2.84, 3.32]) s.box(0.09, 0.82, 0.09, WHITE, [k * x, 0.92, j * 0.59], undefined, 0.026);
        s.box(0.58, 0.09, 0.09, WHITE, [3.08 * k, 1.33, j * 0.59], undefined, 0.026);
        const x = k * (j < 0 ? 2.84 : 3.89), z = j < 0 ? -2.46 : 1.56, y = j < 0 ? 3.26 : 2.08;
        s.box(0.17, y, 0.17, LILAC, [x, y / 2, z]);
        s.box(1.05, 0.76, 0.19, LILAC, [x, y, z], [-0.35, 0, 0]);
        for (let l = -1; l <= 1; l++) for (const m of [-1, 1])
          s.tube(0.115, 0.115, 0.09, GOLD, [x + l * 0.31, y + 0.06 + m * 0.16, z + 0.16 - m * 0.06], [1.22, 0, 0], 0.03, 8);
      }
      for (let i = -2; i <= 2; i++) s.box(0.48, 0.047, 0.066, 0x34498e, [3.08 * k, 1.33, i * 0.2], undefined, 0);
      for (const x of [2.84, 3.32]) s.box(0.1, 0.1, 1.24, WHITE, [x * k, 1.34, 0], undefined, 0.028);
      for (let i = -2; i <= 2; i++) s.box(0.045, 0.8, 0.04, 0x34498e, [3.32 * k, 0.91, i * 0.2], undefined, 0);
      for (const y of [0.74, 1, 1.23]) s.box(0.04, 0.04, 1.18, WHITE, [3.36 * k, y, 0], undefined, 0);
    }
    for (const a of [-2.81, -1.57, -0.33, 1.57]) {
      const [x, y, z] = rim(a, 4.4, 1);
      s.tube(0.045, 0.045, 0.87, WHITE, [x, y + 0.41, z], undefined, 0.032, 6);
      s.box(0.5, 0.3, 0.08, 0x76f40b, [x + 0.26, y + 0.66, z], [0, 0, -0.16], 0.04);
    }
    return s;
  }

  function tuft(s, z) {
    for (const k of [-1, 0, 1]) s.ball(0.23, 0x42ae28, [k * 0.34, 0.25, z], [1, 2, 0.9], [0, 0, -k * 0.79], 0.055);
    return s;
  }
  function flag() {
    const s = new Solid(0.065);
    s.tube(0.12, 0.12, 3.24, 0x009fff, [0, 1.62, 0]).ball(0.29, GOLD, [0, 3.26, 0]);
    for (const k of [-1, 1])
      s.grid(1, 1, (i, j) => [[0.09 + i * 1.72, 2.25 + (1 - i) * (j - 0.5) * 1.52, k * 0.04], [0, 0, k]], RED, { line: 0 });
    for (const y of [1.49, 3.01]) s.pipe([[0.1, y, 0], [1.82, 2.25, 0]], 0.068, BLACK, 0);
    return tuft(s, 0.08);
  }
  function shrubs() {
    const s = bush(0x228e32);
    for (const k of [-1, 1]) s.ball(0.43, 0x228e32, [k * 0.56, 0.92, 0.04], undefined, undefined, 0.07);
    return s;
  }
  function ballGrass() {
    const s = new Solid();
    football(s, [0, 0.9, 0], 0.91);
    return tuft(s, 0.74);
  }

  function player() {
    const body = new Solid(0.045), legs = [], arms = [];
    football(body, [0, 0, 0], 1.16, true);
    const skin = (x, y, r) => [x, y, Math.sqrt(r * r - x * x - y * y)];
    for (const k of [-1, 1]) {
      const eye = (r, a, b, size, c) => onBall(body, [r, r, r])(k * 0.4 + a, b, size, c);
      eye(1.16, 0, 0.63, [0.248, 0.302, 0.04], BLACK);
      eye(1.18, 0, 0.63, [0.216, 0.266, 0.034], WHITE);
      eye(1.204, -k * 0.042, 0.63, [0.144, 0.189, 0.03], BLACK);
      eye(1.23, 0.045 - k * 0.042, 0.692, [0.05, 0.051, 0.026], WHITE);
      body.pipe(curve(8, t => skin(k * (0.19 + t * 0.28), 0.987 + 0.15 * t * (1 - t) - 0.066 * t, 1.17)), 0.028, BLACK, 0);
      const leg = new Solid(0.04), arm = new Solid(0.038);
      leg.tube(0.097, 0.095, 0.69, WHITE, [k * 0.055, -0.28, 0], [0, 0, k * 0.17], undefined, 10);
      leg.tube(0.29, 0.29, 0.09, WHITE, [k * 0.12, -0.8, 0.09], undefined, 0.04, 14, [1, 1, 1.38]);
      leg.ball(0.3, RED, [k * 0.12, -0.74, 0.09], [1, 0.72, 1.36], undefined, 0.035, 0);
      legs.push({ solid: leg, at: [k * 0.41, 0.845, 0] });
      arm.pipe([[0, 0, 0], [k * 0.28, -0.24, 0.08], [k * 0.41, -0.56, 0.18]], 0.083, WHITE, 0.037, 9);
      arm.ball(0.17, WHITE, [k * 0.43, -0.62, 0.19]);
      for (let i = -1; i <= 1; i++) arm.ball(0.078, WHITE, [k * (0.46 + i * 0.11), -0.76 + i * 0.03, 0.21], [1, 1.75, 1], [0, 0, k * (0.2 + i * 0.35)]);
      arm.ball(0.092, WHITE, [k * 0.29, -0.64, 0.24]);
      arms.push({ solid: arm, at: [k * 1.02, 1.66, 0.29] });
    }
    // Smile and tongue follow the curve of the ball.
    for (const [w, top, low, r, c] of [[0.35,0.34,-0.115,1.17,BLACK],[0.306,0.3,-0.073,1.19,0xd20b40],[0.19,0.084,-0.041,1.21,0xff7890]]) {
      body.grid(16, 3, (i, j) => {
        const t = i / 8 - 1, edge = top + (c === 0xff7890 ? -0.09 : 0.078) * t * t,
          p = skin(t * w, edge + (low - edge) * Math.sqrt(1 - t * t) * (1 - j / 3), r);
        return [p, p];
      }, c, { line: 0 });
    }
    return { body: { solid: body, at: [0, 1.8, 0] }, head: { solid: new Solid(), at: [0, 1.8, 0] }, legs, arms };
  }

  return {
    places: [changingRoom, shop, training, stadium], tops: [5.7, 5.9, 4.5, 4.1],
    plants: [{ make: flag, room: 0.77, tall: true }, { make: shrubs, room: 0.94 }, { make: ballGrass, room: 0.84 }],
    friend: player, size: 1.12, grass: 0x66d646, bank: 0x39ac46, earth: 0xd49352, path: 0xf7dc7c, verge: 0xe3b956,
    sea: [0.19, 0.71, 0.98], foam: [0x77d5ff, 0xb5efff],
  };
})();
