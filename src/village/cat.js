/* ---------- Star cat in 3D ---------- */
// Its places, plants and character, in the same way as hanok.js, which explains it.
const catVillage = (() => {
  const { WHITE, LYING, around, curve, limbs, onBall } = villageParts,
    GOLD = 0xffa30a, SUN = 0xffed09, PINK = 0xff92ce, VIOLET = 0x963bf1, PLUM = 0x50178c, SKY = 0x29eafb,
    LILAC = 0xca99ff, ORANGE = 0xff9323, ROSE = 0xff729a, sides = [-1, 1];

  function star(s, at, r, tilt = -0.5, line = 0.065) {
    const rings = [[0, -0.22], [1, -0.15], [1, 0.15], [0, 0.26]];
    s.grid(20, 3, (i, j) => {
      const a = (Math.floor(i / 4) + [-0.07, 0, 0.07, 0.5][i % 4]) * Math.PI * 0.4,
        x = Math.sin(a), y = Math.cos(a), [w, z] = rings[j], d = w * [0.94, 1, 0.94, 0.54][i % 4];
      return [[x * d * r, y * d * r, z * r], [x * w, y * w, z * 3], [x * w, y * w, z * 5]];
    }, SUN, { at, turn: [tilt, 0, 0], line });
    return s;
  }

  function rock() {
    const s = new Solid().wheel([[3.85, 0], [4.36, 0.21], [4.42, 0.4], [4.18, 0.6], [0, 0.6]], WHITE, [0, 0, 0], [1, 1, 0.74], undefined, 0.09, 28);
    for (const [x, z, r] of [[-3.86, 0.65, 0.45], [-2.68, 2.14, 0.31], [-1.13, 2.86, 0.19], [1.57, 2.68, 0.36], [3.45, 1.4, 0.42], [2.61, 2.1, 0.16]])
      s.tube(r, r, 0.1, GOLD, [x, 0.59, z], undefined, 0.05, 10);
    return s;
  }

  // A round-topped doorway with a continuous dark frame.
  function door(s, x, z, r, y, c) {
    s.box(2 * r, y - 0.6, 0.35, c, [x, (y + 0.6) / 2, z], undefined, 0);
    s.tube(r, r, 0.34, c, [x, y, z - 0.044], LYING, 0);
    const arch = curve(12, t => [x - r * Math.cos(t * Math.PI), y + r * Math.sin(t * Math.PI), z + 0.2]);
    s.pipe([[x - r, 0.62, z + 0.2], ...arch, [x + r, 0.62, z + 0.2]], 0.065, INK, 0);
  }

  function hedge(s, x, z) {
    for (const k of [-1, 0, 1]) s.ball(k ? 0.43 : 0.57, VIOLET, [x + 0.46 * k, k ? 0.89 : 1.12, z + (k ? 0.1 : 0)]);
  }

  function school() {
    const s = rock();
    s.tube(2.86, 2.86, 0.25, LILAC, [0, 0.73, -0.27]);
    s.tube(2.71, 2.71, 2.57, WHITE, [0, 2.07, -0.27], undefined, 0.09, 28, [1, 1, 0.83]);
    s.tube(2.9, 2.9, 0.22, PINK, [0, 3.39, -0.27], undefined, 0.09, 28, [1, 1, 0.84]);
    s.ball(2.76, WHITE, [0, 3.46, -0.27], [1, 0.91, 0.83], undefined, 0.08, 0);
    door(s, 0, 1.94, 0.62, 2.04, PINK);
    s.ball(0.1, GOLD, [0.38, 1.53, 2.16], undefined, undefined, 0.04);
    for (const k of sides) {
      const x = k * 1.6, turn = [0, k * 0.54, 0];
      s.tube(0.59, 0.59, 0.34, INK, [x, 2.07, 1.59], [1.57, 0, -k * 0.54], 0);
      s.tube(0.5, 0.5, 0.36, SUN, [x + k * 0.03, 2.07, 1.64], [1.57, 0, -k * 0.54], 0);
      s.box(1, 0.09, 0.08, INK, [x + k * 0.15, 2.07, 1.85], turn, 0);
      s.box(0.09, 1, 0.08, INK, [x + k * 0.15, 2.07, 1.85], turn, 0);
      hedge(s, k * 2.81, 1.08);
    }
    s.tube(0.12, 0.12, 0.75, VIOLET, [-0.36, 6.13, -0.28]);
    star(s, [-0.36, 6.65, -0.28], 0.62);
    star(s, [-1.27, 4.77, 1.72], 0.76);
    star(s, [0, 0.49, 3.13], 0.53, -1);
    s.ball(1.1, PLUM, [0.93, 4.63, 1.19], [1, 1.14, 0.62], [-0.55, 0, 0]);
    const turn = [0.49, 0, -0.91], axis = turned(placed(undefined, turn), [0, 1, 0]);
    for (const [d, r, h, c] of [[0.85, 0.39, 1.7, WHITE], [0.76, 0.5, 0.24, GOLD], [2.1, 0.65, 1.49, WHITE],
      [1.5, 0.68, 0.22, GOLD], [2.91, 0.81, 0.34, GOLD], [3.09, 0.61, 0.11, INK], [3.16, 0.49, 0.1, SKY]])
      s.tube(r, r, h, c, axis.map((v, i) => [0.87, 4.6, 1.18][i] + v * d), turn);
    return s;
  }

  function market() {
    const s = new Solid(0.07);
    // The crescent curls round the counters and up behind the bunting.
    const moon = smoothLine([[-4.24, 3.33, 0, 0.04], [-3.93, 2, 1, 0.45], [-2.72, 0.79, 2, 0.68], [0, 0.69, 2.35, 0.66],
      [2.88, 0.95, 1.95, 0.69], [4, 3, 0, 0.76], [3.64, 5.3, -1, 0.65], [2.15, 6.84, -1.4, 0.43], [0.1, 7.16, -1.55, 0.035]], 40);
    s.grid(12, 40, (i, j) => {
      const [x, y, z, r] = moon[j], [dx, dy] = minus(moon[Math.min(40, j + 1)], moon[Math.max(0, j - 1)]),
        a = i * Math.PI / 6, t = Math.cos(a) / Math.hypot(dx, dy), out = [dy * t, -dx * t, Math.sin(a)];
      return [[x + out[0] * r, y + out[1] * r, z + out[2] * r], out];
    }, SUN);
    s.tube(3.55, 3.2, 0.77, SUN, [0, 0.46, 0.35], undefined, 0.07, 24, [1, 1, 0.54]);
    for (const k of sides) {
      s.box(0.16, 5.05, 0.16, GOLD, [k * 2.43, 3.44, -0.81]);
      s.ball(0.22, GOLD, [k * 2.43, 6.02, -0.81]);
      s.pipe(curve(8, t => [k * 2.43 * t, 6.46 - 1.75 * t + 1.36 * t * t, -0.81]), 0.065, INK, 0);
    }
    for (const k of [-1, 0, 1]) {
      const x = k * 2.18, c = k ? PINK : VIOLET, h = k ? 3.7 : 4.08;
      s.box(1.98, 1.49, 2.2, c, [x, 1.49, 0.47]).box(2.06, 0.16, 2.42, WHITE, [x, 2.23, 0.54]);
      s.box(2.06, 0.085, 0.08, INK, [x, 2.22, 1.76], undefined, 0);
      for (const a of sides) s.box(0.15, h - 1.9, 0.68, GOLD, [x + a * 0.89, h / 2 + 0.98, 0.16]);
      for (let i = -2; i <= 2; i++) {
        const u = x + i * 0.423, stripe = i % 2 ? WHITE : c;
        s.box(0.423, 0.16, 1.86, stripe, [u, h + 0.28, -0.29], [0.31, 0, 0], 0.055);
        s.tube(0.212, 0.212, 0.19, stripe, [u, h - 0.07, 0.59], LYING, 0.05, 10);
      }
      for (const a of [-1, 0, 1]) {
        const at = [x + 0.45 * a, a ? 2.55 : 2.81, a ? 1.44 : 0.96];
        if (!k) star(s, at, 0.43, -0.52, 0.045);
        else s.ball(0.39, k < 0 ? WHITE : GOLD, at, [1, 0.87, 1], undefined, 0.055);
      }
      const u = k * 1.55, y = k ? 5.17 : 5.61;
      s.box(0.08, 0.67, 0.08, INK, [u, y + 0.47, -0.84], undefined, 0);
      star(s, [u, y, -0.74], 0.49);
    }
    return s;
  }

  function workshop() {
    const s = rock();
    s.tube(3.11, 3.22, 0.18, LILAC, [0, 0.69, 0], undefined, 0.07, 24, [1, 1, 0.68]);
    s.wheel([[1.12, 1.75], [1.37, 3.1], [1.32, 4.49], [1.12, 5.49], [0, 5.49]], WHITE);
    s.tube(1.19, 1.19, 0.11, INK, [0, 5.46, 0], undefined, 0);
    s.wheel([[1.14, 5.45], [0.96, 6], [0.51, 6.86], [0.23, 7.12], [0, 7.17]], GOLD);
    s.tube(1.1, 1.32, 0.58, SUN, [0, 1.69, 0]);
    s.tube(0.8, 0.8, 0.39, INK, [0, 4.04, 1.285], [1.28, 0, 0], 0);
    s.tube(0.71, 0.71, 0.41, SUN, [0, 4.05, 1.31], [1.28, 0, 0]);
    s.tube(0.6, 0.6, 0.12, INK, [0, 4.11, 1.5], [1.28, 0, 0], 0);
    s.tube(0.49, 0.49, 0.15, SKY, [0, 4.13, 1.55], [1.28, 0, 0]);
    for (const k of sides) {
      s.ball(0.64, VIOLET, [1.48 * k, 2.11, 0.27], [0.85, 2.12, 0.83], [0, 0, k * 0.35]);
      s.box(0.19, 0.85, 0.2, GOLD, [0.72 * k, 1.23, 0.92], [0, 0, k * 0.34]);
      s.tube(0.29, 0.39, 0.23, GOLD, [0.84 * k, 0.89, 0.92]);
      s.tube(0.41, 0.41, 0.08, INK, [0.84 * k, 0.8, 0.92], undefined, 0);
      const x = k * 2.77, n = k < 0 ? 4 : 3;
      for (const a of sides) {
        s.box(0.2, n + 0.42, 0.32, SUN, [x + a * 0.45, n / 2 + 0.85, -0.46]);
        s.ball(0.16, SUN, [x + a * 0.45, n + 1.04, -0.46], undefined, undefined, 0.06);
        s.tube(0.19, 0.26, 0.19, GOLD, [x + a * 0.45, 0.7, -0.46]);
      }
      for (let j = 0; j < n; j++) s.box(0.16, 1.24, 0.19, SUN, [x, j + 1.24, -0.46], [0, 0, j % 2 ? -0.72 : 0.72], 0.055);
      s.box(1.57, 0.21, 0.56, SUN, [x, n + 0.77, -0.46]);
      s.box(1.52, 0.18, 0.65, PINK, [k * 1.93, n - 0.08, -0.42]);
      for (const [u, y, c] of [[3.41, 1, k < 0 ? PINK : GOLD], [2.58, 1.12, VIOLET], [3.15, 1.88, k < 0 ? SUN : WHITE]]) {
        s.box(0.76, 0.76, 0.8, c, [k * u, y, 0.97], undefined, 0.065);
        s.box(0.82, 0.12, 0.86, c, [k * u, y + 0.29, 0.97], undefined, 0.05);
      }
      s.box(0.13, 1.53, 0.14, SUN, [1.59 + k * 0.32, 1.4, 1.44], [-0.57, 0, 0.27], 0.055);
    }
    for (let j = -1; j <= 1; j++) s.box(0.64, 0.12, 0.12, SUN, [1.59 - j * 0.11, 1.4 + j * 0.31, 1.44 - j * 0.21], undefined, 0.05);
    for (const x of [-0.56, 0, 0.56]) s.ball(0.105, WHITE, [x, 1.7, 1.28 - x * x * 0.4], undefined, undefined, 0.045);
    return s;
  }

  function slide() {
    const s = rock();
    s.tube(1.46, 1.64, 3.2, PINK, [2.02, 2.17, -0.68]);
    for (const x of [1.48, 2.41]) door(s, x, 0.79, 0.34, 2.17, WHITE);
    s.tube(1.67, 1.67, 0.24, PINK, [2.02, 3.78, -0.68]);
    s.tube(1.04, 1.04, 1.72, SUN, [2.02, 4.7, -0.68]);
    s.ball(0.5, PLUM, [1.81, 4.54, 0.31], [1, 1.6, 0.5]);
    for (const k of sides) s.tube(0.09, 0.09, 1.76, SUN, [2.02 + k * 1.35, 4.75, -0.68]);
    around(10, (a, k) => {
      const panel = (i, j) => {
        const b = a + i * Math.PI / 20, t = j * Math.PI / 12, r = Math.sin(t) * (1.57 + 0.12 * Math.sin(i * Math.PI / 4));
        return [[2.02 + Math.cos(b) * r, 6.54 - (1 - Math.cos(t)) - 0.18 * (j / 6) ** 4 * Math.sin(i * Math.PI / 4),
          -0.68 + Math.sin(b) * r], [Math.cos(b) * Math.sin(t), Math.cos(t), Math.sin(b) * Math.sin(t)]];
      };
      s.pipe(curve(4, t => panel(t * 4, 6)[0]), 0.052, INK, 0, 5);
      s.grid(4, 6, panel, k % 2 ? WHITE : VIOLET);
      s.pipe(curve(6, t => panel(0, t * 6)[0]), 0.039, INK, 0, 4);
    });
    star(s, [2.02, 6.95, -0.68], 0.55);
    hedge(s, 3.27, 0.66);
    const track = smoothLine([[1.57, 3.96, 0.63], [0.15, 3.82, 0.66], [-1.36, 2.93, 0.83], [-1.97, 1.32, 1.44], [-2.42, 0.68, 1.68]], 24),
      lane = (i, j, h = 0) => {
        const [x, y, z] = track[j];
        return [x + i * 0.69, y + h, z + i * 0.79];
      };
    for (let i = -1; i <= 1; i++) {
      s.grid(1, 24, (u, j) => [lane(i + u - 0.5, j), [0, 1, 0.5]], [PINK, SUN, SKY][i + 1]);
      const p = lane(i, [7, 19, 13][i + 1], 0.34);
      for (const k of [-1, 0, 1]) {
        const q = p.map((v, a) => v + [0.68 + k * 0.32, 0.66 - k * 0.24, -0.25 + k * 0.14][a] * (k ? 0.83 : 1.22));
        const axis = unit(minus(q, p)), side = unit(crossed(axis, [0, 0, 1])), up = crossed(axis, side);
        s.grid(7, 1, (u, j) => {
          const a = u * Math.PI * 2 / 7, out = side.map((v, b) => v * Math.cos(a) + up[b] * Math.sin(a));
          return [(j ? q : p).map((v, b) => v + out[b] * (j ? 0.026 : 0.26)), out];
        }, GOLD, { line: 0.052 });
      }
      s.ball(0.32, WHITE, p, [1, 1.25, 1], [0, 0, -0.65], 0.06);
    }
    for (const i of [-1.5, -0.5, 0.5, 1.5]) s.pipe(track.map((_, j) => lane(i, j)), 0.061, INK, 0, 5);
    s.pipe(curve(3, t => lane(t * 3 - 1.5, 24)), 0.075, INK, 0);
    return s;
  }

  function planet() {
    const at = [0, 1.19, 0];
    return new Solid().ball(1.2, 0x179fff, at)
      .wheel([[1.08, -0.07], [1.68, -0.07], [1.68, 0.07], [1.08, 0.07]], 0xffda10, at, undefined, [-0.31, 0, 0.2], 0.075, 32);
  }
  function cloud() {
    const s = new Solid();
    for (const k of sides) s.ball(0.64, PINK, [k * 1.02, 0.55, 0], [1, 0.85, 1]);
    return s.ball(0.94, PINK, [0, 0.93, 0], [1.12, 1, 0.95]);
  }
  function crater() {
    return new Solid().wheel([[0, 0], [1.43, 0], [1.09, 0.52], [0.91, 0.59], [0.74, 0.51], [0.61, 0.17]], WHITE)
      .tube(0.78, 0.78, 0.21, PLUM, [0, 0.11, 0]).ball(0.26, GOLD, [-0.92, 0.26, 0.91]);
  }

  function cat() {
    const body = new Solid(0.045), head = new Solid(0.045), R = [1.02, 0.84, 0.81], on = onBall(head, R),
      { arms, legs } = limbs({ leg: WHITE, foot: WHITE, hand: WHITE, sleeve: WHITE, shoulders: 0.61, neck: 1.36, line: 0.045, long: 0.81 });
    body.ball(0.57, WHITE, [0, 1.04, 0], [1, 1.26, 0.9]);
    body.ball(0.65, 0x873bdb, [0, 1.43, 0], [1, 0.39, 0.96]);
    body.tube(0.49, 0.94, 1.06, 0x873bdb, [0, 1.03, -0.59], [0.56, 0, 0], 0.05, 16, [1, 1, 0.33]);
    star(body, [0, 1.41, 0.67], 0.24, -0.48, 0.033);
    const tail = smoothLine([[0, 0.68, -0.38], [-0.95, 0.72, -1.19], [-1.4, 1.25, -0.94], [-1.31, 1.92, -0.83]], 16);
    // Keep the rings aligned as the striped tail bends.
    for (let n = 0; n < 16; n++) body.grid(10, 1, (i, j) => {
      const t = n + j, axis = unit(minus(tail[Math.min(16, t + 1)], tail[Math.max(0, t - 1)])),
        side = unit(crossed(axis, [0, 0, 1])), up = crossed(axis, side), a = i * Math.PI / 5,
        out = side.map((v, b) => v * Math.cos(a) + up[b] * Math.sin(a));
      return [tail[t].map((v, b) => v + out[b] * 0.19), out];
    }, n % 6 >= 3 || n >= 14 ? WHITE : ORANGE);
    body.ball(0.19, WHITE, tail[16]);
    head.ball(1, WHITE, [0, 0, 0], R);
    for (const k of sides) {
      const turn = [-0.19, 0, -k * 0.33];
      head.wheel([[0.42, -0.4], [0.29, 0.08], [0.09, 0.47], [0, 0.52]], ORANGE, [k * 0.71, 0.82, 0], [1, 1, 0.67], turn, 0.045, 12);
      head.tube(0.03, 0.25, 0.53, PINK, [k * 0.72, 0.9, 0.17], turn, 0.024, 9, [1, 1, 0.45]);
      on(k * 0.39, 0.45, [0.091, 0.13, 0.05], INK);
      on(k * 0.6, 0.19, [0.17, 0.105, 0.045], 0xffafd4);
      for (const j of [-1, 0, 1]) head.pipe([[k * 0.64, 0.14 + j * 0.081, 0.65], [k * 1.045, 0.22 + j * 0.13, 0.69]], 0.022, INK, 0);
      const arm = arms[k < 0 ? 0 : 1], paw = arm.solid;
      arm.at[2] = 0.34;
      paw.ball(0.234, WHITE, [k * 0.28, -0.87, 0.065]);
      paw.ball(0.091, ROSE, [k * 0.28, -0.84, 0.282], undefined, undefined, 0);
      for (const j of [-1, 0, 1]) paw.ball(0.04, ROSE, [k * 0.28 + j * 0.1, -0.99 + j * j * 0.038, 0.248], undefined, undefined, 0);
    }
    on(-1.18, 0.09, [0.32, 0.27, 0.095], ORANGE);
    on(0, 1.32, [0.47, 0.38, 0.062], ORANGE);
    on(-0.24, 1.02, [0.24, 0.19, 0.056], ORANGE);
    on(Math.PI, 0, [0.39, 0.34, 0.091], ORANGE);
    on(0, 0.27, [0.09, 0.052, 0.065], ROSE, 0, 0.022);
    const smile = t => [0.42 * t - 0.21, 0.12 - 0.044 * Math.abs(Math.sin(t * 2 * Math.PI)), 0.85];
    head.grid(12, 1, (i, j) => {
      const t = i / 12, p = smile(t);
      if (j) p[1] = 0.12 - 0.29 * Math.sin(t * Math.PI);
      return [p, [0, 0, 1]];
    }, 0xfb637e, { line: 0 });
    head.pipe(curve(12, smile), 0.021, INK, 0);
    head.pipe(curve(12, t => [0.42 * t - 0.21, 0.12 - 0.29 * Math.sin(t * Math.PI), 0.85]), 0.02, INK, 0);
    return { body: { solid: body, at: [0, 0, 0] }, head: { solid: head, at: [0, 2.37, 0] }, legs, arms };
  }

  return {
    places: [school, market, workshop, slide], tops: [7.6, 7.7, 7.6, 7.85],
    plants: [{ make: planet, room: 1.35 }, { make: () => star(new Solid(), [0, 1.05, 0], 1.27, -0.35, 0.1), room: 0.95 },
      { make: cloud, room: 1.2 }, { make: crater, room: 1 }],
    friend: cat, size: 1.12, grass: 0xb490f6, bank: 0x8960cf, earth: 0x633fa1, path: WHITE, verge: 0xe4d3ff,
    sea: [0.15, 0.1, 0.36], foam: [0x48368a, 0x664db0],
  };
})();
