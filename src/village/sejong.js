/* ---------- King Sejong in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const sejongVillage = (() => {
  const { LYING, WOOD, DARK, WHITE, YELLOW, CREAM, around, curve, tiledRoof, flower, limbs, onBall } = villageParts,
    RED = 0xf42532, GREEN = 0x139855, BLUE = 0x2974d8, GOLD = 0xffb921, BRONZE = 0xcb7b22,
    PINE = 0xdf974e, STONE = 0xc5c3ca, PALE = 0xeeeae4, SILK = 0x312f34, SKIN = 0xffd5ae;

  function steps(s, n, front) {
    for (let i = 0; i < n; i++) {
      const h = (n - i) * 0.26;
      s.box(2.9, h, 0.35, PALE, [0, h / 2, front + i * 0.36], undefined, 0.045);
      s.box(2.88, 0.18, 0.06, 0x9996a1, [0, h-0.16, front+i*0.36+0.195], undefined, 0);
    }
  }

  function hall(royal = false) {
    const s = new Solid(), post = royal ? RED : WOOD, beam = royal ? GREEN : PINE;
    tiledRoof(s, 4.65, { z: -0.68, deep: 1.97, high: 1.6, rows: 7, lift: 0.4, top: PALE, cap: 0x686c82 });
    s.box(8.4, 0.55, 0.52, beam, [0, 4.22, 1.04]).box(7.8, 3.9, 0.22, CREAM, [0, 2.46, -2.16]);
    s.box(8.4, 0.44, 5.25, royal ? STONE : WOOD, [0, 0.22, 0.28]).box(8.1, 0.15, 5.2, 0xf7ca80, [0, 0.52, 0.28]);
    for (const k of [-1, 1]) {
      s.box(0.23, 3.9, 3.24, CREAM, [k * 3.8, 2.46, -0.56]);
      for (const z of [-2, 1.08]) {
        s.box(0.45, 4.28, 0.45, post, [k * 3.74, 2.49, z]);
        s.box(0.66, 0.36, 0.68, PALE, [k * 3.74, 0.76, z], undefined, 0.06);
      }
      s.box(0.89, 0.26, 0.76, beam, [k * 3.74, 3.91, 1.06], undefined, 0.06);
    }
    return s;
  }

  function book(s, x, y, z, r) {
    s.box(0.047*r, 0.12*r, 0.71*r, DARK, [x, y+0.091*r, z], undefined, 0);
    for (const k of [-1, 1]) {
      const turn = [0, 0, k * 0.14];
      s.box(0.54*r, 0.07*r, 0.78*r, DARK, [x+k*0.26*r, y+0.05*r, z], turn, 0.025);
      s.box(0.46*r, 0.1*r, 0.7*r, 0xfff9e4, [x+k*0.25*r, y+0.14*r, z], turn, 0.025);
    }
  }
  function desk(s, x, z, r) {
    s.box(1.75*r, 0.16, 1.04*r, PINE, [x, 1.07, z], undefined, 0.06);
    for (const k of [-1, 1]) s.box(0.2, 0.46, 0.76*r, DARK, [x+k*0.67*r, 0.8, z], undefined, 0.045);
    book(s, x, 1.15, z, 1.23*r);
  }

  function library() {
    const s = hall(true);
    steps(s, 2, 3.1);
    s.box(7.8, 0.09, 0.13, 0x77cf60, [0, 4.06, 1.33], undefined, 0);
    for (let i = -2; i <= 2; i++) {
      s.tube(0.35, 0.35, 0.09, 0xa41121, [i*1.58, 4.15, 1.39], LYING, 0.045, 12);
      flower(s, [i*1.58, 4.15, 1.52], RED, 0.35, YELLOW);
    }
    for (const x of [-2.54, -0.85, 0.85, 2.54]) {
      const z = Math.abs(x) > 2 ? 1.17 : 0.23;
      s.box(1.66, 2.55, 0.67, DARK, [x, 1.87, z], undefined, 0.065);
      for (let j = 0; j < 3; j++) {
        const y = 0.71+j*0.78;
        s.box(1.57, 0.12, 0.54, WOOD, [x, y, z+0.49], undefined, 0.04);
        for (let i = -2; i <= 2; i++) {
          const a = x+i*0.285, h = (i+j)%2 ? 0.58 : 0.51;
          s.box(0.246, h, 0.32, i%2 ? CREAM : 0xffdf8c, [a, y+0.06+h/2, z+0.55], undefined, 0.016);
          s.box(0.23, 0.052, 0.04, WOOD, [a, y+0.38, z+0.73], undefined, 0);
        }
      }
    }
    desk(s, 0, 2.07, 1.46);
    return s;
  }

  // The three consonants on the blocks and the school board.
  function letter(s, i, x, y, z, r, colour) {
    const stroke = (a, b, w, h, d) => s.box(w*r, h*r, 0.05, colour, [x+a*r, y+b*r, z+d], undefined, 0);
    stroke(i ? -0.34 : 0.34, 0, 0.21, 0.92, 0);
    for (const k of [-1, 1]) if (i === 2 || k === (i ? -1 : 1)) stroke(0, k*0.36, 0.88, 0.2, 0.032);
  }
  function school() {
    const s = hall();
    for (const k of [-1, 1]) {
      const x = k*3;
      s.box(0.92, 3.3, 0.18, CREAM, [x, 2.25, 0.85]);
      for (const a of [-0.44, -0.15, 0.15, 0.44]) s.box(0.08, 3.3, 0.14, WOOD, [x+a, 2.25, 1], undefined, 0);
      for (let j = 0; j < 7; j++) s.box(0.96, 0.09, 0.12, WOOD, [x, 0.83+j*0.46, 1.06], undefined, 0);
      s.box(0.18, 1, 0.22, DARK, [k*1.79, 1.04, 0.6]);
    }
    s.box(4.75, 1.98, 0.23, DARK, [0, 2.45, 0.64]).box(4.52, 1.78, 0.08, 0xfffdf0, [0, 2.45, 0.79], undefined, 0);
    for (let i = 0; i < 3; i++) {
      const x = (i-1)*1.45;
      letter(s, i, x-0.29, 2.45, 0.89, 0.83, INK);
      s.box(0.18, 1.21, 0.06, INK, [x+0.29, 2.45, 0.89], undefined, 0);
      s.box(0.34, 0.2, 0.06, INK, [x+0.44, 2.45, 0.93], undefined, 0);
      desk(s, (i-1)*2.23, 1.82, 1);
      s.ball(0.59, BLUE, [(i-1)*2.23, 0.73, 2.66], [1.13, 0.28, 0.66], undefined, 0.055);
    }
    return s;
  }

  function workshop() {
    const s = hall(), water = 0x48dcff;
    for (let i = 0; i < 3; i++) {
      const x = -2.85+i*0.94, y = 2.49-i*0.59, z = 1.27+i*0.36;
      s.box(0.91, y-0.56, 1.13, WOOD, [x, (y+0.56)/2, z], undefined, 0.055);
      s.box(1.04, 0.14, 1.27, PINE, [x, y, z], undefined, 0.05);
      s.wheel([[0.29, 0], [0.5, 0.26], [0.52, 0.58], [0.33, 0.82], [0.38, 0.9]], BRONZE, [x, y, z], undefined, undefined, 0.055, 12);
      s.tube(0.404, 0.4, 0.1, GOLD, [x, y+0.87, z], undefined, 0.036, 12);
      s.tube(0.29, 0.3, 0.05, water, [x, y+0.933, z], undefined, 0.028, 12);
      s.pipe(curve(8, t => [x+0.29+0.61*t, y+0.65+0.2*t-0.68*t*t, z+0.27+0.09*t]), 0.107, water, 0.04);
    }
    s.tube(0.31, 0.34, 0.94, BRONZE, [-0.03, 1.06, 2.35]).disc(0.24, 1.56, water, [-0.03, 2.35]);
    // The bronze sundial, with a pointer inside its bowl.
    s.box(1.91, 1.06, 1, PINE, [1.15, 1.12, 0.63]);
    for (const x of [0.65, 1.65]) s.tube(0.09, 0.14, 0.55, DARK, [x, 1.9, 0.63], undefined, 0.04, 8);
    s.wheel([[0, 0], [0.48, 0.08], [0.86, 0.41], [0.95, 0.63], [0.79, 0.66], [0.53, 0.31], [0, 0.21]], BRONZE, [1.15, 2.03, 0.63], undefined, undefined, 0.055);
    s.tube(0, 0.16, 0.98, YELLOW, [1.24, 2.66, 0.63], [0, 0, -0.45], 0.045);
    around(12, a => s.box(0.15, 0.04, 0.055, DARK, [1.15+0.86*Math.cos(a), 2.712, 0.63-0.86*Math.sin(a)], [0, a, 0], 0));
    workbench(s);
    return s;
  }
  function workbench(s) {
    s.box(3, 0.2, 1.4, PINE, [1.98, 1.35, 1.94]);
    for (const x of [0.77, 3.19]) s.box(0.25, 0.75, 1, WOOD, [x, 0.96, 1.94]);
    for (const [x, r] of [[1.5, 0.43], [2.66, 0.54]]) {
      const y = 1.47+r;
      s.tube(r, r, 0.21, GOLD, [x, y, 1.68], LYING, 0.05);
      s.tube(r*0.41, r*0.41, 0.06, DARK, [x, y, 1.82], LYING, 0.04, 10);
      around(8, a => s.box(0.23, 0.21, 0.18, GOLD, [x+r*Math.cos(a), y+r*Math.sin(a), 1.68], [0, 0, a], 0.035));
    }
    s.box(1.21, 0.08, 0.42, CREAM, [2.48, 1.5, 2.31], undefined, 0.04);
    s.box(0.91, 0.1, 0.13, DARK, [1.15, 1.52, 2.31], [0, 0.35, 0], 0.035).box(0.2, 0.2, 0.5, STONE, [1.52, 1.57, 2.18], [0, 0.35, 0], 0.04);
  }

  function tower() {
    const s = new Solid();
    for (let i = 0; i < 3; i++) {
      s.box(8.4-i*0.16, 0.515, 4.5-i*0.2, STONE, [0, 0.26+i*0.52, -0.52], undefined, 0.045);
      s.box(8.35-i*0.16, 0.065, 0.08, 0x898593, [0, 0.49+i*0.52, 1.74-i*0.1], undefined, 0);
      for (const k of [-1, 1]) s.box(0.07, 0.51, 0.08, 0x898593, [k*(2.41+i%2), 0.26+i*0.52, 1.74-i*0.1], undefined, 0);
    }
    s.box(8.28, 0.22, 4.4, PALE, [0, 1.66, -0.52]);
    steps(s, 6, 1.82);
    for (const k of [-1, 1]) {
      s.box(0.39, 0.31, 2.7, STONE, [k*1.59, 0.92, 2.62], [0.63, 0, 0]);
      for (const [a, z] of [[1.8, 1.38], [3.81, 1.38], [3.81, -0.51], [3.81, -2.4], [1.85, -2.4]]) {
        s.box(0.28, 1, 0.28, STONE, [k*a, 2.21, z], undefined, 0.055).ball(0.22, PALE, [k*a, 2.77, z], undefined, undefined, 0.05);
      }
      s.box(2, 0.17, 0.17, PALE, [k*2.8, 2.39, 1.38]).box(0.17, 0.17, 3.8, PALE, [k*3.81, 2.39, -0.51]);
      s.box(3.8, 0.17, 0.17, PALE, [k*1.9, 2.39, -2.4]);
      s.pipe([[k*1.39, 1.85, 0], [k*1.04, 2.14, 0], [k*1.15, 2.72, 0.45], [k*1.6, 3.26, 0.56]], 0.17, GOLD, 0.06, 8);
    }
    s.tube(1.6, 1.75, 0.24, BRONZE, [0, 1.9, 0]).tube(0.12, 0.18, 4.82, GOLD, [0, 4.36, 0]);
    s.ball(0.25, YELLOW, [0, 6.82, 0]).ball(0.59, YELLOW, [0, 4.48, 0]);
    for (const [r, a, b] of [[2.1, 1.14, 0], [2.17, -0.43, 0], [1.89, 0.65, 1.18], [1.72, 0.21, -0.86]]) {
      const profile = curve(6, t => [r+0.115*Math.cos(t*2*Math.PI), 0.115*Math.sin(t*2*Math.PI)]);
      s.wheel(profile, GOLD, [0, 4.48, 0], undefined, [a, 0, b], 0.055, 32);
    }
    return s;
  }

  function blocks() {
    const s = new Solid(0.065);
    [RED, BLUE, GREEN].forEach((c, i) => {
      const x = [ -0.67, 0.67, 0 ][i], y = i === 2 ? 1.96 : 0.65;
      s.box(1.25, 1.3, 1.26, CREAM, [x, y, 0]);
      s.box(1.24, 1.28, 0.06, 0xffedbe, [x, y, 0.64], undefined, 0.032);
      letter(s, i, x, y, 0.72, 0.84, c);
    });
    return s;
  }
  function brush() {
    const s = new Solid(0.065), turn = [-0.77, 0, -0.58], at = t => [0.55*t, 1.29+0.6*t, -0.58*t];
    s.box(2.46, 0.52, 2.02, SILK, [0, 0.26, 0]).box(2.12, 0.07, 1.69, 0x504e52, [0, 0.54, 0], undefined, 0.05);
    s.tube(0.164, 0.18, 2.2, 0xffba49, at(0.94), turn);
    for (const t of [0, 0.85, 1.68]) s.tube(0.19, 0.19, 0.07, DARK, at(t), turn, 0, 10);
    s.wheel([[0.24, -0.61], [0.29, -0.34], [0.17, -0.1]], CREAM, at(0), undefined, turn);
    s.tube(0.241, 0, 0.58, INK, at(-0.9), turn, 0.04);
    s.pipe(curve(14, t => [1.2+0.14*Math.cos(6.28*t), 2.65+0.18*Math.sin(6.28*t), -1.23]), 0.055, INK, 0);
    return s;
  }
  function blossom() {
    const s = new Solid(0.06);
    s.tube(0.14, 0.33, 1.73, DARK, [0, 0.865, 0], undefined, undefined, 9);
    const buds = [[-1.17, 1.58, 0.2], [-0.86, 2.95, -0.12], [0.18, 3.32, -0.17], [1.33, 2.5, 0], [0.91, 1.56, 0.3], [-0.42, 2.28, 0.48], [0.6, 2.55, 0.55]];
    for (const [x, y, z] of buds) {
      s.pipe([[0, 0.75, 0], [x*0.31, y*0.62, 0], [x, y, z]], 0.105, DARK, 0.05);
      flower(s, [x, y, z+0.07], 0xffb9d0, 0.55, 0xe43676);
      around(5, a => {
        const start = [x, y+0.055, z+0.18], end = [x+0.18*Math.cos(a), y+0.055+0.15*Math.sin(a), z+0.18-0.085*Math.sin(a)];
        s.pipe([start, end], 0.032, 0xe43676, 0, 4);
      });
    }
    return s;
  }

  function king() {
    const body = new Solid(0.048), head = new Solid(0.048), R = [0.86, 0.78, 0.76], on = onBall(head, R);
    const { legs, arms } = limbs({ leg: SILK, foot: SILK, sleeve: RED, hand: SKIN, shoulders: 0.62, neck: 1.54, long: 0.72 });
    body.tube(0.54, 0.77, 1.38, RED, [0, 1.095, 0], undefined, undefined, 16, [1, 1, 0.76]);
    body.tube(0.66, 0.68, 0.17, GREEN, [0, 0.99, 0], undefined, 0.03, 16, [1, 1, 0.8]).box(0.28, 0.16, 0.1, GOLD, [0, 0.99, 0.57], undefined, 0.02);
    const badge = (s, x, y, z, r) => {
      s.tube(r, r, 0.08, GOLD, [x, y, z], LYING, 0.025);
      s.pipe(curve(15, t => [x+r*t*0.83*Math.cos(9*t), y+r*t*0.83*Math.sin(9*t), z+0.05]), r*0.12, 0xcf4220, 0, 5);
    };
    badge(body, 0, 1.43, 0.51, 0.32);
    head.ball(1, SKIN, [0, 0, 0], R);
    for (const k of [-1, 1]) {
      head.ball(0.17, SKIN, [k*0.81, 0, 0.04]);
      on(k*0.72, 0.23, [0.14, 0.09, 0.045], 0xff9690);
      on(k*0.51, 0.61, [0.117, 0.035, 0.045], INK, -k*0.05);
      for (const j of [-1, 1]) on(k*0.45+j*0.06, 0.389, [0.082, 0.032, 0.041], INK, -j*0.55);
      head.ball(0.17, SILK, [k*0.15, 0.119, 0.77], [1, 0.34, 0.45], [0, 0, -k*0.33], 0.015);
      head.ball(0.14, SILK, [k*0.13, 1.03, -0.48], [0.78, 1.74, 0.58], [0, 0, -k*0.18], 0.03);
      const arm = arms[k>0 ? 1 : 0].solid;
      arm.ball(0.196, RED, [k*0.04, -0.06, 0]);
      badge(arm, k*0.1, -0.09, 0.18, 0.154);
      arm.tube(0.235, 0.24, 0.09, WHITE, [k*0.267, -0.59, 0], [0, 0, k*0.45], 0.026, 10);
    }
    head.ball(0.068, 0xffae89, [0, 0.194, 0.77], [1.25, 0.75, 1], undefined, 0.012);
    head.ball(0.16, 0xb52943, [0, 0, 0.764], [1, 0.86, 0.36], undefined, 0.025);
    head.ball(0.096, 0xff7484, [0, -0.043, 0.808], [1.26, 0.7, 0.36], undefined, 0);
    head.wheel([[0, -0.55], [0.16, -0.28], [0.14, -0.17], [0, -0.15]], SILK, [0, 0, 0.69], [1, 1, 0.65], undefined, 0.028, 10);
    head.ball(0.85, SILK, [0, 0.35, -0.18], [1, 0.66, 0.94], [-0.43, 0, 0], undefined, -0.22);
    head.ball(0.66, 0x25242a, [0, 0.57, -0.32], [1, 0.76, 0.94], [-0.43, 0, 0], undefined, -0.1);
    for (const leg of legs) {
      leg.solid.ball(0.28, SILK, [0, -0.43, 0.23], [1, 0.58, 1.29], undefined, 0.032);
      leg.solid.tube(0.27, 0.26, 0.07, WHITE, [0, -0.574, 0.21], undefined, 0.02, 12, [1, 1, 1.38]);
    }
    arms[0].solid.ball(0.17, SKIN, [-0.34, -0.77, 0.32], [1, 0.8, 1.42], undefined, 0.038);
    for (let i = -1; i <= 1; i++) arms[1].solid.ball(0.086, SKIN, [0.36+i*0.115, -0.89+i*0.05, 0], [1, 1.65, 1], [0, 0, 0.38+i*0.23], 0.021);
    book(arms[0].solid, -0.34, -0.63, 0.58, 0.9);
    return { body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.4, 0] }, legs, arms };
  }

  return {
    places: [library, school, workshop, tower], tops: [7.6, 7.6, 7.6, 7.5],
    plants: [{ make: blocks, room: 1.1, size: 0.75 }, { make: brush, room: 1.1, size: 0.75 }, { make: blossom, room: 0.85, tall: true }],
    friend: king, size: 1.12, grass: 0xa5e58a, bank: 0x72bf68, earth: 0xd69c62, path: 0xf6e6c4, verge: 0xd3b786,
    sea: [0.48, 0.83, 0.97], foam: [0xade9ff, 0xe1f8ff],
  };
})();
