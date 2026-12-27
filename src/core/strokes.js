/* ---------- how each letter is written ---------- */
// Each letter's strokes, in the order they're written. A stroke is a list of points, across and down from 0 to 1, starting where
// the pen starts. There's no official order, so this follows the charts of a Korean teachers' college:
// http://contents2.kocw.or.kr/KOCW/document/2016/gnue/limsonggyu/1.pdf (pages 4 to 7).
// "o" is the ring of ㅇ and ㅎ, which goes round to the left from the top, with the box it fills.
const across = (y, from = 0, to = 1) => [[from, y], [to, y]], // prettier-ignore
  down = (x, from = 0, to = 1) => [[x, from], [x, to]], // prettier-ignore
  tent = y => [[[0.5, y], [0, 1]], [[0.47, y + (1 - y) * 0.36], [1, 1]]]; // prettier-ignore
// The end of ㅈ and ㅊ: across and down to the left in one stroke, then the right leg.
const hooked = y => [[[0.04, y], [0.92, y], [0, 1]], [[0.55, y + (1 - y) * 0.42], [1, 1]]]; // prettier-ignore
const STROKES = {
  ㄱ: [[[0, 0], [1, 0], [1, 1]]], // prettier-ignore
  ㄴ: [[[0, 0], [0, 1], [1, 1]]], // prettier-ignore
  ㄷ: [across(0), [[0, 0], [0, 1], [1, 1]]], // prettier-ignore
  ㄹ: [[[0, 0], [1, 0], [1, 0.5]], across(0.5), [[0, 0.5], [0, 1], [1, 1]]], // prettier-ignore
  ㅁ: [down(0), [[0, 0], [1, 0], [1, 1]], across(1)], // prettier-ignore
  ㅂ: [down(0), down(1), across(0.5), across(1)],
  ㅅ: tent(0),
  ㅇ: [{ o: [0, 0, 1, 1] }],
  ㅈ: hooked(0),
  ㅊ: [across(0, 0.32, 0.68), ...hooked(0.27)],
  ㅋ: [[[0, 0], [1, 0], [1, 1]], across(0.5)], // prettier-ignore
  ㅌ: [across(0), across(0.5), [[0, 0], [0, 1], [1, 1]]], // prettier-ignore
  ㅍ: [across(0), down(0.3), down(0.7), across(1)],
  ㅎ: [across(0, 0.32, 0.68), across(0.27), { o: [0.12, 0.45, 0.76, 0.55] }],
  ㅏ: [down(0.3), across(0.5, 0.3, 1)],
  ㅑ: [down(0.3), across(0.34, 0.3, 1), across(0.64, 0.3, 1)],
  ㅓ: [across(0.5, 0, 0.7), down(0.7)],
  ㅕ: [across(0.34, 0, 0.7), across(0.64, 0, 0.7), down(0.7)],
  ㅐ: [down(0.15), across(0.5, 0.15, 0.85), down(0.85)],
  ㅒ: [down(0.15), across(0.34, 0.15, 0.85), across(0.64, 0.15, 0.85), down(0.85)],
  ㅔ: [across(0.5, 0, 0.5), down(0.5), down(1)],
  ㅖ: [across(0.34, 0, 0.5), across(0.64, 0, 0.5), down(0.5), down(1)],
  ㅣ: [down(0.5)],
  ㅗ: [down(0.5), across(1)],
  ㅛ: [down(0.33), down(0.67), across(1)],
  ㅜ: [across(0), down(0.5)],
  ㅠ: [across(0), down(0.33), down(0.67)],
  ㅡ: [across(0.5)],
};
// Many people write ㅈ and ㅊ with the bar on its own, then the two legs from its middle. That's right too.
const BOTH = {
  ㅈ: [across(0), ...tent(0)],
  ㅊ: [across(0, 0.32, 0.68), across(0.27), ...tent(0.27)],
};
// Letters made of two others, side by side.
const DOUBLES = {
  ㄲ: "ㄱㄱ", ㄸ: "ㄷㄷ", ㅃ: "ㅂㅂ", ㅆ: "ㅅㅅ", ㅉ: "ㅈㅈ", ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ",
  ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ",
}; // prettier-ignore
// The two vowels in one like ㅘ, which goes both under and beside the first letter.
const MIXED = { ㅘ: "ㅗㅏ", ㅙ: "ㅗㅐ", ㅚ: "ㅗㅣ", ㅝ: "ㅜㅓ", ㅞ: "ㅜㅔ", ㅟ: "ㅜㅣ", ㅢ: "ㅡㅣ" };
// Where each letter goes in a square of 100 by 100, as [left, top, width, height]: the first letter, the vowel (or its two
// parts), then the bottom letter.
const PLACES = {
  beside: [[14, 24, 36, 48], [62, 10, 26, 80]],
  under: [[27, 14, 46, 36], [10, 62, 80, 24]],
  mixed: [[14, 14, 36, 32], [9, 58, 48, 22], [68, 10, 23, 80]],
  besideLast: [[15, 13, 35, 34], [62, 8, 26, 46], [28, 66, 54, 24]],
  underLast: [[28, 8, 44, 27], [10, 43, 80, 13], [28, 68, 44, 23]],
  mixedLast: [[15, 10, 34, 23], [10, 41, 46, 14], [68, 8, 22, 48], [28, 68, 52, 23]],
}; // prettier-ignore
const HALF = 0.5; // how wide each half of a double letter is, as they take a little more room
const between = (a, b, t) => a + (b - a) * t;
function ring([x, y, w, h]) {
  const rx = Math.min(w, h * 1.25) / 2,
    ry = Math.min(h, w * 1.25) / 2;
  return Array.from({ length: 33 }, (_, i) => {
    const a = (i / 32) * 2 * Math.PI;
    return [x + w / 2 - rx * Math.sin(a), y + h / 2 - ry * Math.cos(a)];
  });
}
function letterStrokes(letter, box) {
  const [x, y, w, h] = box,
    two = DOUBLES[letter],
    fit = s => (s.o ? ring([x + s.o[0] * w, y + s.o[1] * h, s.o[2] * w, s.o[3] * h]) : s.map(([a, b]) => [x + a * w, y + b * h]));
  if (two) return [...two].flatMap((l, i) => letterStrokes(l, [x + w * (i * 0.7 - 0.1), y, w * HALF, h]));
  const both = BOTH[letter] && [STROKES[letter], BOTH[letter]].map(way => way.map(fit));
  return both ? writtenAs({ letter, both }, 0) : STROKES[letter].map(s => ({ points: fit(s) }));
}
// The strokes of ㅈ or ㅊ, written in one of its two ways. Until they part, each has either: what's needed to change to the other.
function writtenAs(either, way) {
  const { both } = either,
    parting = both[0].length - 2;
  return both[way].map((points, step) => ({ points, ...(step <= parting && { either: { ...either, way, step } }) }));
}
// The same strokes, but with the letter that's being written at i written the other way.
function otherWay(strokes, i) {
  const { either, part } = strokes[i],
    start = i - either.step,
    other = writtenAs(either, 1 - either.way).map(s => ({ ...s, part }));
  return [...strokes.slice(0, start), ...other, ...strokes.slice(start + either.both[either.way].length)];
}
// Before a vowel on its right, the end of ㄱ or ㅋ leans to the left, as in 가. The bar of ㅋ stops where it meets it.
const LEAN = 0.75;
function lean(points, w) {
  const [a, b, c] = points;
  if (!c) return [a, [b[0] - (w * LEAN) / 4, b[1]]];
  return [
    a,
    ...Array.from({ length: 13 }, (_, i) => {
      const t = i / 12,
        x = between(between(b[0], b[0], t), between(b[0], c[0] - w * LEAN, t), t);
      return [x, between(b[1], c[1], t)];
    }),
  ];
}
// Every stroke of a syllable, in order. part: 0 for the first letter, 1 for the vowel and 2 for the bottom letter.
function strokesOf(syllable) {
  const [first, vowel, last] = letters(syllable),
    kind = MIXED[vowel] ? "mixed" : "ㅗㅛㅜㅠㅡ".includes(vowel) ? "under" : "beside",
    places = PLACES[kind + (last ? "Last" : "")],
    parts = [
      [first, 0],
      ...[...(MIXED[vowel] || vowel)].map(v => [v, 1]),
      ...(last ? [[last, 2]] : []),
    ];
  return parts.flatMap(([letter, part], n) => {
    const plain = DOUBLES[letter]?.[0] || letter,
      leans = !part && kind !== "under" && "ㄱㅋ".includes(plain),
      width = places[n][2] * (DOUBLES[letter] ? HALF : 1);
    return letterStrokes(letter, places[n]).map(s => ({ ...s, part, points: leans ? lean(s.points, width) : s.points }));
  });
}
/* ---------- checking a stroke ---------- */
const lengthOf = path => path.reduce((sum, p, i) => (i ? sum + Math.hypot(p[0] - path[i - 1][0], p[1] - path[i - 1][1]) : 0), 0);
// The same path as n points, evenly spread along it.
function evenly(path, n) {
  const step = lengthOf(path) / (n - 1),
    out = [path[0]];
  let gone = 0;
  for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    while (d && out.length < n && gone + d >= step * out.length - 1e-6) {
      const t = (step * out.length - gone) / d;
      out.push([between(a[0], b[0], t), between(a[1], b[1], t)]);
    }
    gone += d;
  }
  while (out.length < n) out.push(path[path.length - 1]);
  return out;
}
// How far a drawn stroke is from the one wanted, on average, or Infinity if it isn't that stroke. It has to start and end near
// the right places and go the same way, but it needn't be neat.
const NEAR = 16, // for its two ends
  CLOSE = 10; // on average
function distanceFrom(drawn, wanted) {
  const [long, right] = [lengthOf(drawn), lengthOf(wanted)];
  if (long < right * 0.4 || long > right * 2 + 8) return Infinity;
  const a = evenly(drawn, 25),
    b = evenly(wanted, 25),
    gaps = a.map((p, i) => Math.hypot(p[0] - b[i][0], p[1] - b[i][1]));
  if (gaps[0] > NEAR || gaps[24] > NEAR) return Infinity;
  // Each third has to go the right way, or a short stroke as a whole, as a small wobble turns it a lot.
  const part = right < 16 ? 24 : 8;
  for (let i = 0; i < 24; i += part) {
    const [c, d, e, f] = [a[i], a[i + part], b[i], b[i + part]];
    if ((d[0] - c[0]) * (f[0] - e[0]) + (d[1] - c[1]) * (f[1] - e[1]) <= 0) return Infinity;
  }
  const mean = gaps.reduce((x, y) => x + y) / 25;
  return mean < CLOSE ? mean : Infinity;
}
// What a drawn stroke was, when strokes[next] was wanted: "right", "order", "backwards" or "missed". Or "other", if it was
// ㅈ or ㅊ written the other way.
function checkStroke(drawn, strokes, next) {
  const { points, either } = strokes[next],
    here = distanceFrom(drawn, points),
    later = Math.min(Infinity, ...strokes.slice(next + 1).map(s => distanceFrom(drawn, s.points)));
  if (here < Infinity && here <= later * 1.6) return "right";
  if (either && distanceFrom(drawn, either.both[1 - either.way][either.step]) < later) return "other";
  if (later < Infinity) return "order";
  return distanceFrom([...drawn].reverse(), points) < Infinity ? "backwards" : "missed";
}
