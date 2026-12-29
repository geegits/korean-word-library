/* ---------- Han River park in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const riverVillage = (() => {
  const { LYING, WHITE, YELLOW, CREAM, WOOD, DARK, curve, around, flower, limbs, onBall } = villageParts,
    blue = 0x08aafa, glass = 0x79d7ff, grey = 0xdfe4ef, lime = 0xa1eb17, green = 0x63d312, red = 0xfa5049, pink = 0xff85ac,
    aqua = 0x28ced1, ivory = 0xfff6e0, gold = 0xffda00;
  // Rounded shapes for small details.
  function puff(s, at, size, colour, line = 0.06, n = 9, turn) {
    s.wheel([[0, -1], [0.67, -0.75], [0.97, -0.27], [0.97, 0.27], [0.67, 0.75], [0, 1]], colour, at, size, turn, line, n);
  }
  function windows(s, x, y, z, w, h) {
    s.box(w, h, 0.12, glass, [x, y, z]);
    for (const k of [-1, 1]) {
      s.box(0.09, h, 0.12, INK, [x+k*w/2, y, z+0.09], undefined, 0);
      s.box(k===1 ? 0.15 : 0.06, h*0.76, 0.04, 0xd6f8ff, [x+k*0.14, y, z+0.11], [0, 0, -0.54], 0);
    }
  }
  function library() {
    const s = new Solid(), colours = [pink, gold, blue, 0xff7954, lime, 0x9362e9];
    s.tube(4.65, 4.65, 0.18, 0x25bdf9, [0, 0.09, 2.08], undefined, 0.09, 32, [1, 1, 0.38]);
    for (const x of [-3, -1]) s.path(curve(10, t => [x+t, 0, 3.02+0.08*Math.sin(10*t)]), 0.045, 0.22, WHITE);
    s.box(8.6, 0.56, 4.6, grey, [0, 0.31, -0.39]);
    for (let i = 0; i<3; i++) s.box(2.75, 0.16, 0.46, i%2?grey: WHITE, [2.45, 0.54-i*0.14, 2+i*0.38], undefined, 0.065);
    for (let i = 0; i<3; i++) s.box(2.76, 0.065, 0.07, INK, [2.45, 0.54-i*0.14, 2.24+i*0.38], undefined, 0);
    for (const y of [0.6, 3.04]) {
      s.box(7.5, 2.2, 3.6, glass, [0, y+1.1, -0.53]).box(8, 0.25, 3.95, WHITE, [0, y+2.32, -0.48]);
      for (const x of [-3.15, 1.66, 3.03]) windows(s, x, y+1.1, 1.32, 1.29, 2.12);
      for (const x of [-1.64, 0.06]) {
        s.box(1.7, 1.72, 0.23, WOOD, [x, y+0.88, 1.42], undefined, 0.05);
        for (let j = 0; j<2; j++) {
          const base = y+0.13+j*0.8;
          s.box(1.68, 0.1, 0.3, CREAM, [x, base, 1.58], undefined, 0.035);
          for (let i = 0; i<6; i++) {
            const h = 0.48+0.07*((i+j)%3);
            s.box(0.208, h, 0.17, colours[(i+2*j)%6], [x-0.65+i*0.26, base+0.06+h/2, 1.6], undefined, 0.018);
          }
        }
      }
      for (const x of [-2.53, -0.79, 0.97]) s.box(0.09, 2.2, 0.1, INK, [x, y+1.1, 1.78], undefined, 0);
    }
    for (const x of [1.95, 2.36]) s.box(0.07, 0.71, 0.12, WHITE, [x, 1.45, 1.56], undefined, 0.036);
    for (const x of [-3.13, 1.62, 3.03]) puff(s, [x, 4.94, 1.45], [0.25, 0.1, 0.13], 0xfff5bc, 0.035, 8);
    s.box(2.97, 0.17, 1.1, grey, [2.38, 2.8, 1.87]);
    for (let i = -3; i<=3; i++) puff(s, [i, 5.63, -0.67], [0.82, 0.69+0.25*Math.cos(i*2), 1.2], lime, 0.08, 12);
    for (let i = -2; i<=2; i++) puff(s, [i*1.26, 5.68, 0.52], [0.91, 0.46, 0.61], green, 0.05, 10);
    for (const x of [-2, -0.15, 1, 2.6]) flower(s, [x, 6.06, 0.94], pink, 0.39);
    return s;
  }

  function store() {
    const s = new Solid();
    s.box(9.1, 0.2, 5, grey, [0, 0.1, 0]).box(5.9, 3.8, 3.18, WHITE, [-1.38, 2.1, -0.83]);
    s.box(6.15, 1.02, 3.45, WHITE, [-1.38, 4.42, -0.78]).box(6.24, 0.45, 3.54, lime, [-1.38, 4.48, -0.78], undefined, 0);
    for (let i = 0; i<3; i++) puff(s, [2.03+i*0.77, 1.2-i*0.2, -1.48], [0.8, 1.03-i*0.2, 0.83], lime, 0.07, 10);
    for (let i = 0; i<10; i++) {
      const c = i%2 ? WHITE : green, x = -4.17+i*0.62;
      s.box(0.62, 0.15, 1, c, [x, 3.77, 1.29], [0.38, 0, 0], 0.035).tube(0.31, 0.31, 0.15, c, [x, 3.53, 1.72], LYING, 0.04, 10);
    }
    for (const k of [-1, 1]) {
      windows(s, -1.38+k*0.52, 1.94, 0.86, 1.04, 3.38);
      s.box(0.07, 0.65, 0.1, WHITE, [-1.38+k*0.17, 1.61, 1.05], undefined, 0.035);
      const x = -1.38+1.94*k;
      s.box(1.65, 3, 0.2, glass, [x, 1.73, 0.89]);
      for (let j = 0; j<3; j++) {
        const y = 0.43+j*0.87;
        s.box(1.7, 0.12, 0.58, WHITE, [x, y, 1.17], undefined, 0.05);
        for (let i = -1; i<=1; i++) {
          const a = x+i*0.51, c = (k>0 ? [green, 0xff970a, blue] : [gold, pink, red])[j];
          if (k<0) s.box(0.42, 0.6, 0.28, c, [a, y+0.39, 1.26], [0.14, 0, -0.09], 0.04);
          else {
            s.wheel([[0.19, 0], [0.2, 0.43], [0.11, 0.55], [0.11, 0.64]], c, [a, y+0.06, 1.23], undefined, undefined, 0.04, 8);
            s.tube(0.21, 0.21, 0.16, WHITE, [a, y+0.31, 1.23], undefined, 0, 8).tube(0.13, 0.13, 0.1, WHITE, [a, y+0.73, 1.23], undefined, 0.025, 8);
          }
        }
      }
    }
    s.tube(0.075, 0.075, 3.2, WHITE, [3, 1.8, 0.85]).tube(0.74, 0.74, 0.14, CREAM, [3, 1.13, 0.85]);
    around(10, (a, i) => s.grid(3, 3, (u, v) => {
      const b = a+Math.PI*u/15, r = v*0.53;
      return [[3+r*Math.cos(b), 3.55-0.27*r*r, 0.85+r*Math.sin(b)], unit([0.45*r*Math.cos(b), 1, 0.45*r*Math.sin(b)])];
    }, i%2 ? WHITE : green, {line: 0.055}));
    s.pipe(curve(30, t => [3+1.59*Math.cos(t*6.283), 2.86, 0.85+1.59*Math.sin(t*6.283)]), 0.054, INK, 0);
    s.ball(0.14, WHITE, [3, 3.56, 0.85]);
    for (const k of [-1, 1]) {
      const x = 3+k*1.03;
      s.tube(0.43, 0.43, 0.14, gold, [x, 0.72, 1.49], undefined, 0.055, 10).box(0.2, 0.84, 0.76, gold, [x+k*0.36, 1.1, 1.49], [0, 0, -k*0.2], 0.06);
      for (const j of [-1, 1]) s.box(0.12, 0.48, 0.43, DARK, [x+j*0.24, 0.44, 1.49], undefined, 0.04);
    }
    return s;
  }

  function ramyeon() {
    const s = new Solid();
    s.box(8.4, 1.1, 3.8, 0x9d3026, [0, 0.55, 0.25]).box(8.85, 0.24, 4.1, 0xffdda5, [0, 1.2, 0.28]);
    for (let i = -5; i<=5; i++) s.box(0.71, 0.96, 0.14, red, [i*0.76, 0.54, 2.17], undefined, 0);
    s.box(7.9, 3.4, 0.23, 0xfff0dc, [0, 3, -1.35]);
    for (const x of [-4, 4]) s.tube(0.14, 0.14, 3.6, WHITE, [x, 3.1, 0.32]);
    for (let i = -3; i<=3; i++) {
      const x = i*1.26;
      s.box(1.26, 0.2, 3.22, red, [x, 5.27, -0.8], [0.33, 0, 0], 0.025);
      s.box(0.05, 0.06, 3.2, 0xa52b27, [x+0.63, 5.41, -0.75], [0.33, 0, 0], 0);
      puff(s, [x, 4.76, 0.71], [0.64, 0.26, 0.28], red);
    }
    for (const x of [-2.55, 0, 2.55]) puff(s, [x, 4.44, 0.92], [0.39, 0.23, 0.34], 0xfff9b5);
    // A bowl on the sign.
    s.box(1.89, 1.46, 1.28, WHITE, [-2.66, 3, -0.66]);
    s.box(2.12, 1.75, 0.18, YELLOW, [-2.66, 3.04, -0.05]);
    for (const x of [-2.65, -2.45]) s.box(0.08, 0.86, 0.09, WOOD, [x, 3.31, 0.16], [0, 0, -0.47], 0.035);
    s.tube(0.65, 0.37, 0.59, WHITE, [-2.66, 2.73, 0.24], undefined, 0.055, 14, [1, 1, 0.36]);
    s.tube(0.59, 0.52, 0.13, red, [-2.66, 2.79, 0.24], undefined, 0, 14, [1, 1, 0.43]);
    s.tube(0.33, 0.28, 0.76, WHITE, [-3.51, 1.7, 1.52]);
    for (let i = -2; i<=2; i++) s.tube(0.064, 0.064, 1, WOOD, [-3.51+0.15*i, 2.32, 1.52], [0, 0, -i*0.17], 0.028, 6);
    s.box(1.5, 0.38, 1, grey, [-2.24, 1.52, 1.46], undefined, 0.05);
    for (let i = 0; i<3; i++) puff(s, [-2.65+i*0.41, 1.74, 1.46], [0.22, 0.28, 0.32], [green, WHITE, YELLOW][i]);
    for (const x of [-0.15, 2.28]) {
      s.box(2.02, 2.45, 1.23, grey, [x, 2.59, -0.04]).box(1.86, 1.64, 0.18, 0x413f48, [x, 2.23, 0.65]);
      s.box(2.08, 0.84, 0.86, WHITE, [x, 3.46, 0.86]).box(1.26, 0.56, 0.12, INK, [x, 3.61, 1.36], undefined, 0);
      s.box(1, 0.36, 0.06, blue, [x, 3.61, 1.46], undefined, 0);
      s.tube(0.16, 0.11, 0.38, grey, [x, 2.88, 1.35], undefined, 0.05, 10);
      s.box(2, 0.16, 1.61, grey, [x, 1.42, 1.4], undefined, 0.06);
      s.tube(0.86, 0.56, 0.64, WHITE, [x, 1.84, 1.52], undefined, 0.07, 20).disc(0.77, 2.2, 0xff9725, [x, 1.52]);
      for (const r of [0.26, 0.42, 0.6]) s.disc(r, 2.24, 0xffed59, [x, 1.52], r-0.09);
      puff(s, [x+0.29, 2.26, 1.52], [0.41, 0.1, 0.36], WHITE, 0.028);
      puff(s, [x+0.29, 2.35, 1.52], [0.21, 0.1, 0.2], gold, 0);
      for (const z of [1.17, 1.49, 1.81]) s.disc(0.14, 2.29, 0x2caa24, [x-0.36, z], 0.052);
    }
    return s;
  }

  function bike(s = new Solid(0.05), x = 0, y = 0, z = 0, k = 1) {
    const at = (a, b, c = 0) => [x+k*a, y+k*b, z+k*c], line = 0.052*k;
    for (const a of [-1, 1]) {
      s.wheel([[0.52, -0.1], [0.7, -0.1], [0.7, 0.1], [0.52, 0.1], [0.52, -0.1]], 0x41444a, at(a, 0.7), [k, k, k], LYING, line, 20);
      s.tube(0.53*k, 0.53*k, 0.05*k, 0xfffee0, at(a, 0.7), LYING, 0, 20);
    }
    const frame = (...points) => s.pipe(points.map(([a, b]) => at(a, b, 0.16)), 0.089*k, blue, line, 8);
    frame([-1, 0.7], [-0.12, 0.7], [0.57, 1.64]);
    frame([-1, 0.7], [-0.36, 1.44]); frame([-0.12, 0.7], [-0.52, 1.78]); frame([1, 0.7], [0.39, 2.15]);
    s.pipe([at(0.4, 2.1, 0.16), at(0.29, 2.34, 0.16), at(-0.24, 2.34, 0.16)], 0.073*k, grey, line);
    puff(s, at(-0.51, 1.81, 0.16), [0.43*k, 0.14*k, 0.21*k], 0x855742, line);
    s.tube(0.14*k, 0.14*k, 0.16*k, grey, at(-0.12, 0.7, 0.27), LYING, line, 10);
    for (let i = 0; i<3; i++) {
      s.box((0.79+i*0.08)*k, 0.068*k, 0.07*k, INK, at(0.95, 1.59+0.28*i, 0.21), undefined, 0);
      s.box(0.065*k, 0.59*k, 0.06*k, INK, at(0.95+(i-1)*0.395, 1.87, 0.205), [0, 0, (1-i)*0.14], 0);
    }
    s.box(0.48*k, 0.19*k, 0.2*k, 0x805039, at(-0.08, 2.34, 0.16), undefined, line);
    s.pipe([at(-0.12, 0.7, 0.34), at(0.06, 0.46, 0.34), at(0.3, 0.46, 0.34)], 0.055*k, INK, 0);
    return s;
  }
  function cycling() {
    const s = new Solid(), road = smoothLine([[-3, 0, 2.5], [-2.8, 0, -0.6], [-1.6, 0, -1.9], [2, 0, -1.9], [3.75, 0, -0.5], [3, 0, 0.7], [0, 0, 1.35]], 48);
    s.path(road, 0.98, 0.04, INK).path(road, 0.89, 0.08, 0xf56557);
    for (let i = 0; i<48; i+=4) s.path(road.slice(i, i+2), 0.08, 0.12, WHITE);
    for (const x of [-4.26, -1.67]) {
      s.tube(0.16, 0.16, 2.47, blue, [x, 1.24, 1.74]).tube(0.33, 0.36, 0.42, CREAM, [x, 0.21, 1.74]);
      s.tube(0.18, 0.18, 0.24, WHITE, [x, 2.19, 1.74], undefined, 0);
    }
    puff(s, [-2.96, 2.56, 1.74], [1.4, 0.88, 0.23], ivory, 0.08, 18);
    s.pipe(curve(16, t => [-2.96+1.3*Math.cos(Math.PI*t), 2.48+0.91*Math.sin(Math.PI*t), 1.79]), 0.14, blue, 0.055, 8);
    for (const x of [-3.4, -2.52]) s.tube(0.25, 0.25, 0.08, blue, [x, 2.56, 2], LYING, 0.035, 12).tube(0.14, 0.14, 0.1, WHITE, [x, 2.56, 2.04], LYING, 0, 12);
    s.pipe([[-3.4, 2.56, 2.1], [-3.17, 2.92, 2.1], [-2.95, 2.56, 2.1], [-2.7, 2.97, 2.1], [-2.52, 2.56, 2.1]], 0.055, blue, 0);
    s.pipe([[-3.4, 2.56, 2.1], [-2.95, 2.56, 2.1]], 0.052, blue, 0);
    s.box(0.31, 0.09, 0.07, blue, [-3.17, 2.95, 2.1], undefined, 0).box(0.22, 0.08, 0.07, blue, [-2.79, 3, 2.1], undefined, 0);
    for (const x of [-0.62, 0, 0.62]) puff(s, [x, x?0.59: 0.79, -3.12], [0.62, 0.59, 0.61], lime);
    for (const x of [-3.35, 3.35]) {
      s.tube(0.12, 0.23, 1.65, WOOD, [x, 0.83, -2.35]);
      for (const j of [-1, 0, 1]) puff(s, [x+j*0.51, 1.94-0.34*Math.abs(j), -2.35], [0.61, 0.7, 0.63], lime, 0.08, 10);
    }
    return bike(s, 1.3, 0.12, 1.8, 1.35);
  }

  function ginkgo() {
    const s = new Solid();
    s.tube(0.14, 0.31, 3.22, WOOD, [0, 1.61, 0]).tube(0.35, 0.66, 0.24, 0xf5a740, [0, 0.12, 0]);
    for (const [x, y, k, a] of [[0, 3.1, 1.2, 0], [-1, 2, 1, 0.62], [1, 2.4, 1, -0.64], [0.89, 1.4, 0.65, -1], [-0.27, 1.48, 0.68, 0.19]]) {
      const at = [x, y, x===-1?0.06: x<0?0.42: 0], turn = [-0.4, 0, a];
      if (x) s.pipe([[0, y-0.86, 0], at], 0.14, WOOD);
      const leaf = (i, j) => {
        const t = i/10-1.2, r = k*j/3*(1.15+0.13*Math.abs(Math.sin(i*Math.PI/6)));
        return [[r*Math.sin(t), r*Math.cos(t), 0.26*Math.sin(j)], [0, 0, 1]];
      };
      const point = (i, j) => turned(placed(undefined, turn), leaf(i, j)[0]).map((v, n) => v+at[n]);
      s.grid(24, 3, leaf, gold, {at, turn, line: 0});
      s.pipe([at, ...curve(12, t => point(t*24, 3)), at], 0.057, INK, 0, 3);
      for (const i of [9, 15]) s.pipe([point(i, 1), point(i, 2)], 0.043, INK, 0, 4);
    }
    return s;
  }
  function picnic() {
    const s = new Solid(0.055);
    s.box(3.4, 0.09, 2.52, 0xffe2ee, [0, 0.045, 0]);
    for (let i = 0; i<8; i++) for (let j = i%2; j<6; j+=2) s.box(0.425, 0.04, 0.42, pink, [(i-3.5)*0.425, 0.11, (j-2.5)*0.42], undefined, 0);
    s.box(2.32, 0.14, 1.09, CREAM, [0, 0.21, 0], [0, 0.42, 0]);
    for (let i = -1.5; i<2; i++) {
      const x = i*0.43, z = -i*0.2, turn = [1, 0.5, 0], at = d => [x+0.4*d, 0.72+0.54*d, z+0.74*d];
      s.tube(0.44, 0.44, 0.29, INK, at(0), turn, 0, 14).tube(0.36, 0.36, 0.05, WHITE, at(0.17), turn, 0, 14);
      around(3, (a, j) => s.tube(0.12, 0.12, 0.06, [gold, green, 0xff7720][j],
        at(0.24).map((v, i) => v+turned(placed(undefined, turn), [0.11*Math.cos(a), 0, 0.11*Math.sin(a)])[i]), turn, 0, 6));
    }
    return s;
  }
  function haetae() {
    const body = new Solid(0.05), head = new Solid(0.045), R = [0.82, 0.73, 0.69], on = onBall(head, R);
    const spiral = (s, x, y, z, r) => s.pipe(curve(12, t => [x+r*t*Math.cos(8*t), y+r*t*Math.sin(8*t), z-0.13*t*t]), 0.021, INK, 0, 3);
    body.tube(0.43, 0.63, 0.89, gold, [0, 1.22, 0]).tube(0.51, 0.43, 0.29, aqua, [0, 0.59, 0]);
    body.box(0.62, 0.29, 0.1, YELLOW, [0, 1, 0.598], [-0.23, 0, 0], 0.028);
    puff(body, [0, 1.42, -0.32], [0.58, 0.32, 0.42], gold, 0.045);
    puff(body, [0, 1.4, 0.57], [0.17, 0.17, 0.14], 0xffad00, 0.03);
    body.pipe([[0, 1.32, 0.72], [0, 1.4, 0.72]], 0.02, INK, 0);
    body.pipe([[0, 0.76, -0.34], [-0.58, 0.66, -0.72], [-1.24, 0.78, -0.77], [-1.36, 1.14, -0.75]], 0.19, aqua);
    puff(body, [-1.36, 1.2, -0.75], [0.38, 0.39, 0.32], aqua); spiral(body, -1.36, 1.2, -0.43, 0.26);
    puff(head, [0, 0, -0.31], [0.91, 0.81, 0.55], aqua, 0.04, 12);
    head.ball(1, ivory, [0, 0, 0], R);
    around(10, a => {
      const x = 0.89*Math.sin(a), y = 0.73*Math.cos(a);
      puff(head, [x, y, -0.13], [0.37, 0.34, 0.49], aqua, 0.045, 10);
      spiral(head, x, y, 0.359, 0.23);
    });
    for (const k of [-1, 1]) {
      puff(head, [k*0.69, 0.57, 0.38], [0.25, 0.25, 0.14], aqua);
      puff(head, [k*0.69, 0.57, 0.51], [0.14, 0.14, 0.05], pink, 0.025);
      on(k*0.42, 0.16, [0.12, 0.125, 0.065], INK); on(k*0.4, 0.21, [0.042, 0.042, 0.103], WHITE);
      puff(head, [k*0.33, 0.39, 0.62], [0.23, 0.116, 0.09], ivory, 0.032);
      puff(head, [k*0.25, 0.45, 0.64], [0.12, 0.12, 0.1], ivory, 0.025);
    }
    puff(head, [0, -0.025, 0.72], [0.2, 0.11, 0.11], 0x54423d, 0.035);
    const smile = (t, j) => [0.53*t, -0.21+0.085*t*t-0.31*(1-t*t)*j, 0.72-0.14*t*t-0.1*j];
    head.grid(16, 2, (i, j) => [smile(i/8-1, j/2), [0, 0, 1]], 0xe83446, {line: 0});
    for (const j of [0, 1]) head.pipe(curve(16, t => smile(t*2-1, j)), 0.027, INK, 0, 4);
    for (let i = -2; i<=2; i++) head.box(0.145, 0.109, 0.05, WHITE, [i*0.166, -0.26+0.01*i*i, 0.74-0.014*i*i], [0, i*0.18, i*0.15], 0.015);
    for (const k of [-1, 1]) head.tube(0.072, 0.012, 0.17, WHITE, [k*0.41, -0.25, 0.68], undefined, 0.015, 6);
    // Lift the face towards the player.
    const tilt = placed(undefined, [-0.43, 0, 0]);
    for (const [data, stride] of [[head.faces, 7], [head.edges, 3]]) for (let i = 0; i<data.length; i+=stride) {
      for (let j = i; j<i+stride-1; j+=3) [data[j], data[j+1], data[j+2]] = turned(tilt, data.slice(j, j+3));
    }
    const parts = limbs({leg: aqua, foot: WHITE, sleeve: gold, hand: ivory, long: 0.76, shoulders: 0.5});
    for (const arm of parts.arms) arm.at[2] = 0.295;
    const paw = parts.arms[1].solid;
    puff(paw, [0.35, -0.76, 0.207], [0.084, 0.083, 0.028], pink, 0, 7);
    for (const i of [-1, 0, 1]) puff(paw, [0.44+i*0.044, -0.69-i*0.065, 0.17], [0.036, 0.036, 0.03], pink, 0, 5);
    return {body: {solid: body, at: [0, 0, 0]}, head: {solid: head, at: [0, 2.26, 0]}, ...parts};
  }
  return {
    places: [library, store, ramyeon, cycling], tops: [6.95, 5.33, 6.3, 3.95],
    plants: [{ make: ginkgo, room: 0.9, tall: true }, { make: picnic, room: 1.2 }, { make: bike, room: 1.1 }],
    friend: haetae, size: 1.12, grass: 0xb5ee51, bank: 0x82ca32, earth: 0xd79254, path: 0xe9e4dc, verge: 0xc2b9af, sea: [0.12,
      0.73, 0.98], foam: [0x76deff, 0xc4f4ff],
  };
})();
