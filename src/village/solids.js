/* ---------- simple solid shapes, for a map that's built in 3D ---------- */
// Everything in a village is made of a few simple shapes, so a building is a page of code instead of a picture. A Solid collects shapes
// into one list of triangles, each corner with its place, the way it faces and its colour. Around them goes a black outline like the one
// in the drawings: the same shapes again, a little bigger and inside out. stage.js draws them.
// x goes right, y up and z towards the student. Angles are in radians, turned around x, then y, then z.
const INK = 0x1d1016;
// Turns, then moves. Four by four, listed by column, as WebGL has them.
function placed([x, y, z] = [0, 0, 0], [a, b, c] = [0, 0, 0], size = 1) {
  const [sa, ca, sb, cb, sc, cc] = [a, b, c].flatMap(t => [Math.sin(t), Math.cos(t)]),
    m = [cb * cc, ca * sc + sa * sb * cc, sa * sc - ca * sb * cc, 0, -cb * sc, ca * cc - sa * sb * sc, sa * cc + ca * sb * sc, 0, sb, -sa * cb, ca * cb, 0];
  return [...m.map(v => v * size), x, y, z, 1];
}
// First b, then a.
const combined = (a, b) =>
  Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[(i % 4) + k * 4] * b[k + 4 * ((i / 4) | 0)], 0));
const turned = (m, [x, y, z]) => [0, 1, 2].map(i => m[i] * x + m[i + 4] * y + m[i + 8] * z);
const unit = v => {
  const long = Math.hypot(...v) || 1;
  return v.map(n => n / long);
};
const minus = (a, b) => a.map((v, i) => v - b[i]);
const crossed = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x];
const partWay = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// A smooth line through points, as n + 1 points. The gaps between them can be uneven without it making loops (a centripetal Catmull-Rom spline).
function smoothLine(points, n) {
  const last = points.length - 1,
    all = [minus(points[0], minus(points[1], points[0])), ...points, minus(points[last], minus(points[last - 1], points[last]))];
  return Array.from({ length: n + 1 }, (_, k) => {
    const at = (k / n) * last,
      i = Math.min(last - 1, at | 0),
      p = all.slice(i, i + 4),
      t = [0];
    for (let j = 0; j < 3; j++) t.push(t[j] + Math.sqrt(Math.hypot(...minus(p[j + 1], p[j])) || 1e-6));
    const now = t[1] + (at - i) * (t[2] - t[1]),
      mix = (a, b, from, to) => partWay(a, b, (now - from) / (to - from)),
      [a, b, c] = [0, 1, 2].map(j => mix(p[j], p[j + 1], t[j], t[j + 1]));
    return mix(mix(a, b, t[0], t[2]), mix(b, c, t[1], t[3]), t[1], t[2]);
  });
}

class Solid {
  // line: how thick the outline is, unless a shape says otherwise. 0 is none.
  constructor(line = 0.09) {
    this.line = line;
    this.faces = [];
    this.edges = [];
  }
  // Adds a shape that's a grid of points: point(i, j) gives [place, the way it faces, the way its outline goes].
  // The last two are the same for round shapes. size stretches it.
  grid(across, down, point, color, { at, turn, size, line = this.line } = {}) {
    const m = placed(at, turn),
      s = size || [1, 1, 1],
      rows = [];
    for (let j = 0; j <= down; j++) {
      const row = [];
      for (let i = 0; i <= across; i++) {
        const [p, facing, out = facing] = point(i, j),
          place = turned(m, p.map((v, k) => v * s[k])).map((v, k) => v + m[12 + k]),
          long = Math.hypot(...out),
          away = unit(turned(m, out.map((v, k) => v / s[k])));
        row.push({ place, facing: unit(turned(m, facing.map((v, k) => v / s[k]))), edge: line ? place.map((v, k) => v + away[k] * long * line) : 0 });
      }
      rows.push(row);
    }
    for (let j = 0; j < down; j++)
      for (let i = 0; i < across; i++) {
        const [a, b, c, d] = [rows[j][i], rows[j][i + 1], rows[j + 1][i + 1], rows[j + 1][i]];
        this.triangle(a, b, c, color);
        this.triangle(a, c, d, color);
      }
    return this;
  }
  // The corners go anticlockwise as seen from outside, which is how the outline is told from the shape.
  triangle(a, b, c, color) {
    const normal = crossed(minus(b.place, a.place), minus(c.place, a.place));
    if (Math.hypot(...normal) < 1e-7) return; // where a shape comes to a point
    const outward = [0, 1, 2].reduce((sum, k) => sum + normal[k] * (a.facing[k] + b.facing[k] + c.facing[k]), 0) >= 0,
      corners = outward ? [a, b, c] : [a, c, b];
    for (const v of corners) this.faces.push(...v.place, ...v.facing, color);
    if (a.edge) for (const v of corners) this.edges.push(...v.edge);
  }
  box(w, h, d, color, at, turn, line) {
    for (const [x, y, z] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]])
      for (const side of [-1, 1])
        this.grid(
          1,
          1,
          (i, j) => {
            const corner = [0, 0, 0],
              facing = [0, 0, 0];
            corner[x] = i * 2 - 1;
            corner[y] = j * 2 - 1;
            corner[z] = facing[z] = side;
            return [[(corner[0] * w) / 2, (corner[1] * h) / 2, (corner[2] * d) / 2], facing, corner];
          },
          color,
          { at, turn, line },
        );
    return this;
  }
  // A ball. size stretches it. Small ones have fewer sides, as nobody can see them. top: only the part above this height, from -1 to 1.
  ball(r, color, at, size, turn, line, top = -1) {
    const big = r * (size ? Math.max(...size) : 1),
      [across, down] = big < 0.13 ? [5, 4] : big < 0.3 ? [7, 5] : big < 0.6 ? [11, 8] : [16, 11],
      reach = Math.acos(top);
    const point = (i, j) => {
      const a = (i / across) * Math.PI * 2,
        b = (j / down) * reach,
        out = [Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)];
      return [out.map(v => v * r), out];
    };
    return this.grid(across, down, point, color, { at, size, turn, line });
  }
  // A shape turned on a wheel, as a jar is: a list of [distance from the middle, height], from the bottom up.
  wheel(points, color, at, size, turn, line, sides = 16) {
    const slope = points.map((_, j) => {
      const [a, b] = [points[Math.max(0, j - 1)], points[Math.min(points.length - 1, j + 1)]];
      return unit([b[1] - a[1], a[0] - b[0]]);
    });
    const point = (i, j) => {
      const a = (i / sides) * Math.PI * 2,
        [r, y] = points[j];
      return [
        [Math.cos(a) * r, y, Math.sin(a) * r],
        [Math.cos(a) * slope[j][0], slope[j][1], Math.sin(a) * slope[j][0]],
      ];
    };
    return this.grid(sides, points.length - 1, point, color, { at, size, turn, line });
  }
  // A tube, or a cone if its ends are different sizes, with flat ends.
  tube(top, low, h, color, at, turn, line, sides = 16, size) {
    const lean = (low - top) / h;
    const around = (i, r, y, facing, out) => {
      const a = (i / sides) * Math.PI * 2,
        spin = ([x, up]) => [Math.cos(a) * x, up, Math.sin(a) * x];
      return [spin([r, y]), spin(facing), spin(out)];
    };
    const wall = (i, j) => around(i, j ? low : top, j ? -h / 2 : h / 2, [1, lean], [1, j ? -1 : 1]);
    this.grid(sides, 1, wall, color, { at, turn, line, size });
    for (const [r, y, up] of [[top, h / 2, 1], [low, -h / 2, -1]])
      this.grid(sides, 1, (i, j) => around(i, j ? r : 0, y, [0, up], [j ? 1 : 0, up]), color, { at, turn, line, size });
    return this;
  }
  // A pipe along a line of points.
  pipe(points, r, color, line, sides = 6) {
    const rings = points.map((p, k) => {
      const along = unit(minus(points[Math.min(points.length - 1, k + 1)], points[Math.max(0, k - 1)])),
        side = unit(crossed(along, Math.abs(along[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])),
        up = crossed(side, along);
      return { p, side, up };
    });
    const point = (i, j) => {
      const a = (i / sides) * Math.PI * 2,
        { p, side, up } = rings[j],
        out = side.map((v, k) => v * Math.cos(a) + up[k] * Math.sin(a));
      return [p.map((v, k) => v + out[k] * r), out];
    };
    return this.grid(sides, points.length - 1, point, color, { line });
  }
  // A flat shape that faces up, from the points around it, as [x, z]. It must bulge everywhere, as it's a fan from its middle.
  // deep: how far down its sides go, in the colour given.
  slab(points, y, color, deep = 0, side = color, line = 0) {
    const mid = points.reduce((a, b) => partWay(a, b, 0.5)),
      n = points.length,
      at = i => points[i % n];
    if (color !== null) this.grid(n, 1, (i, j) => [j ? [at(i)[0], y, at(i)[1]] : [mid[0], y, mid[1]], [0, 1, 0]], color, { line: 0 });
    const wall = (i, j) => {
      const [a, b] = [at(i + n - 1), at(i + 1)],
        out = unit([b[1] - a[1], 0, a[0] - b[0]]);
      return [[at(i)[0], y - j * deep, at(i)[1]], out[0] * (at(i)[0] - mid[0]) + out[2] * (at(i)[1] - mid[1]) > 0 ? out : out.map(v => -v)];
    };
    return deep ? this.grid(n, 1, wall, side, { line }) : this;
  }
  // A flat path along points, as [x, 0, z], with round ends.
  path(points, half, y, color) {
    const flat = { line: 0 },
      n = points.length - 1;
    const side = k => {
      const [a, , c] = unit(minus(points[Math.min(n, k + 1)], points[Math.max(0, k - 1)]));
      return [-c, 0, a];
    };
    this.grid(1, n, (i, j) => [points[j].map((v, k) => (k === 1 ? y : v + side(j)[k] * half * (i * 2 - 1))), [0, 1, 0]], color, flat);
    for (const [x, , z] of [points[0], points[n]]) this.disc(half, y, color, [x, z]);
    return this;
  }
  // A flat circle, or a ring with a hole in the middle.
  disc(r, y, color, [x, z] = [0, 0], hole = 0) {
    const point = (i, j) => {
      const a = (i / 28) * Math.PI * 2,
        far = j ? r : hole;
      return [[x + Math.cos(a) * far, y, z + Math.sin(a) * far], [0, 1, 0]];
    };
    return this.grid(28, 1, point, color, { line: 0 });
  }
  // The finished list, packed small: for each corner, three numbers for its place, then a byte each for the way it faces, and for its colour.
  // The outline comes after the shapes, facing nowhere.
  pack() {
    const solid = this.faces.length / 7,
      edges = this.edges.length / 3,
      data = new ArrayBuffer((solid + edges) * 20),
      floats = new Float32Array(data),
      ways = new Int8Array(data),
      colors = new Uint8Array(data);
    const paint = (i, c) => colors.set([c >> 16, (c >> 8) & 255, c & 255, 255], i * 20 + 16);
    for (let i = 0; i < solid; i++) {
      const f = i * 7;
      for (let k = 0; k < 3; k++) {
        floats[i * 5 + k] = this.faces[f + k];
        ways[i * 20 + 12 + k] = Math.round(this.faces[f + 3 + k] * 127);
      }
      paint(i, this.faces[f + 6]);
    }
    for (let i = 0; i < edges; i++) {
      for (let k = 0; k < 3; k++) floats[(solid + i) * 5 + k] = this.edges[i * 3 + k];
      paint(solid + i, INK);
    }
    return { data, solid, edges };
  }
}
