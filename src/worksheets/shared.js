/* ---------- worksheets ---------- */
// A box with round corners, ready to fill. iPads before iPadOS 16 can't draw one by themselves.
function roundBox(x, left, top, w, h, r) {
  if (x.roundRect) return x.roundRect(left, top, w, h, r);
  const right = left + w,
    end = top + h;
  x.moveTo(left + r, top);
  x.arcTo(right, top, right, end, r);
  x.arcTo(right, end, left, end, r);
  x.arcTo(left, end, left, top, r);
  x.arcTo(left, top, right, top, r);
  x.closePath();
}
// Pages are drawn on a canvas at 200 dots per inch, so Hangul prints without embedding a font, then wrapped in a PDF.
const MM = 200 / 25.4,
  KR = "'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";
// min is how many words a sheet needs. A sheet with suits is only offered for the sets that pass it.
const SHEETS = {
  trace: { name: "Tracing", how: "Trace each word, then copy it", min: 1, make: traceSheet },
  match: { name: "Match up", how: "Draw a line from each word to its picture", min: 2, make: matchSheet },
  write: { name: "Write the word", how: "Choose each picture's word from the box", min: 2, make: writeSheet },
  search: { name: "Word search", how: "Find the hidden words", min: 5, suits: suitsSearch, make: searchSheet },
  cards: { name: "Flash cards", how: "Cut out, then fold, or play matching pairs", min: 1, make: cardSheet },
  bingo: { name: "Bingo", how: "24 cards. Use Random wheel to call the words", min: 5, make: bingoSheet },
};
const sheetsFor = words => Object.entries(SHEETS).filter(([, s]) => !s.suits || s.suits(words));
async function loadPic(p) {
  if (!p.img) return null;
  const im = new Image();
  im.src = p.img;
  await im.decode();
  return im;
}
// Shares a list out, in order, between as few pages as possible, so that no page has only a word or two left over.
function pagesOf(list, per) {
  const pages = Math.ceil(list.length / per),
    start = i => Math.round((i * list.length) / pages);
  return Array.from({ length: pages }, (_, i) => list.slice(start(i), start(i + 1)));
}
// Mixes a list up so that nothing stays in its place.
function mixed(list) {
  const order = shuffle(list.map((_, i) => i)),
    out = [];
  order.forEach((from, i) => (out[order[(i + 1) % order.length]] = list[from]));
  return out;
}
// A square for each syllable or mark, with its place, in squares, from the start. Words are half a square apart.
function squaresOf(word) {
  let at = 0;
  const squares = [];
  for (const ch of word) {
    const space = /\s/.test(ch);
    if (!space) squares.push({ ch, at });
    at += space ? 0.5 : 1;
  }
  return { squares, length: at };
}
let bunny; // the picture beside the web address, which worksheet() loads first. Without it there's only the address.
// link is for the QR code in the bottom corner, if it has one, so anything further right than 175 has to end by 260. credit is for the
// bunny and the web address in the middle, so everything else has to end by 278. Pages that are cut up have a credit on each piece instead.
function newPage(title, note, link, name = true, credit = true) {
  const c = el("canvas", { width: Math.round(210 * MM), height: Math.round(297 * MM) }),
    x = c.getContext("2d");
  x.scale(MM, MM);
  x.fillStyle = "#fff";
  x.fillRect(0, 0, 211, 298); // a little over, or the last row of dots is only partly white
  // Text shrinks to fit the width it is given.
  x.put = (t, px, py, size, { color = "#222", align = "left", weight = 500, width = 1e3 } = {}) => {
    x.font = `${weight} ${size}px ${KR}`;
    const w = x.measureText(t).width;
    if (w > width) x.font = `${weight} ${(size * width) / w}px ${KR}`;
    x.fillStyle = color;
    x.textAlign = align;
    x.textBaseline = "alphabetic";
    x.fillText(t, px, py);
  };
  x.mid = (t, cx, cy, size, o = {}) => {
    x.font = `${o.weight || 500} ${size}px ${KR}`;
    let k = Math.min(1, (o.width || 1e3) / x.measureText(t).width);
    x.font = `${o.weight || 500} ${size * k}px ${KR}`;
    const m = x.measureText(t);
    x.put(t, cx, cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, size, { ...o, align: "center" });
  };
  x.line = (a, b, c2, d, color = "#999", w = 0.3, dash = []) => {
    x.strokeStyle = color;
    x.lineWidth = w;
    x.setLineDash(dash);
    x.beginPath();
    x.moveTo(a, b);
    x.lineTo(c2, d);
    x.stroke();
    x.setLineDash([]);
  };
  x.box = (a, b, w, h, color = "#8a8a8a", lw = 0.3, dash = []) => {
    x.strokeStyle = color;
    x.lineWidth = lw;
    x.setLineDash(dash);
    x.strokeRect(a, b, w, h);
    x.setLineDash([]);
  };
  // A square to write in, with dotted guides.
  x.square = (a, b, S) => {
    x.box(a, b, S, S);
    x.line(a + S / 2, b, a + S / 2, b + S, "#cfcfcf", 0.2, [1, 1]);
    x.line(a, b + S / 2, a + S, b + S / 2, "#cfcfcf", 0.2, [1, 1]);
  };
  x.pic = ({ im, emoji }, px, py, S) => {
    if (im) {
      const w = im.naturalWidth || 1,
        h = im.naturalHeight || 1,
        k = S / Math.max(w, h);
      x.drawImage(im, px + (S - w * k) / 2, py + (S - h * k) / 2, w * k, h * k);
    } else {
      // Emoji are drawn big, then shrunk, because small ones sit off centre.
      const big = el("canvas", { width: 300, height: 300 }),
        e = big.getContext("2d");
      e.font = `240px ${KR}`;
      e.textAlign = "center";
      e.textBaseline = "middle";
      e.fillStyle = "#222";
      e.fillText(emoji, 150, 159);
      x.drawImage(big, px, py, S, S);
    }
  };
  const round = (px, py, w, h, r, color) => {
    x.fillStyle = color;
    x.beginPath();
    roundBox(x, px, py, w, h, r);
    x.fill();
  };
  // The bunny, H mm high, beside the web address, in the middle of cx.
  x.credit = (text, cx, top, H, size) => {
    x.font = `600 ${size}px ${KR}`;
    const W = bunny ? (H * bunny.naturalWidth) / bunny.naturalHeight : 0,
      left = cx - (W + 1.5 + x.measureText(text).width) / 2;
    x.imageSmoothingQuality = "high";
    if (bunny) x.drawImage(bunny, left, top, W, H);
    x.put(text, left + W + 1.5, top + H * 0.66 + size * 0.36, size, { color: "#333", weight: 600 });
  };
  // A QR code in the face of the Chuseok moon's bunny: 20 mm wide and 27 mm high. A scanner still reads round dots, but it needs the
  // clear space inside the frame, and dark colours.
  x.qr = (link, right, top) => {
    const dot = 4 / MM, // four of the canvas's own dots
      S = DOTS * dot,
      W = 20,
      left = right - W,
      face = top + 7,
      a = Math.round((left + (W - S) / 2) * MM) / MM,
      b = Math.round((face + (W - S) / 2) * MM) / MM;
    x.fillStyle = "#fff";
    x.fillRect(left, top, W, W + 7);
    // Each ear leans out, and its bottom is hidden behind the face.
    for (const [cx, lean] of [
      [left + 5.6, -0.22],
      [right - 5.6, 0.22],
    ])
      for (const [wide, tall, color] of [
        [2.9, 6.6, "#111"],
        [2.35, 6.05, "#fff"],
        [1.2, 4.4, "#ffb3cf"],
      ]) {
        x.fillStyle = color;
        x.beginPath();
        x.ellipse(cx, top + 6.7, wide, tall, lean, 0, 7);
        x.fill();
      }
    round(left, face, W, W, 4, "#111");
    round(left + 0.6, face + 0.6, W - 1.2, W - 1.2, 3.4, "#fff");
    const dark = "#111",
      last = DOTS - 7,
      corners = [
        [0, 0],
        [0, last],
        [last, 0],
      ];
    qrCode(link).forEach((row, r) =>
      row.forEach((on, c) => {
        if (on && !corners.some(([p, q]) => r >= p && r < p + 7 && c >= q && c < q + 7))
          round(a + c * dot, b + r * dot, dot, dot, dot / 2, dark);
      }),
    );
    for (const [r, c] of corners)
      for (const [inset, curve, color] of [
        [0, 2.2, dark],
        [1, 1.4, "#fff"],
        [2, 1.1, dark],
      ])
        round(a + (c + inset) * dot, b + (r + inset) * dot, (7 - inset * 2) * dot, (7 - inset * 2) * dot, curve * dot, color);
  };
  x.put(title, 14, 21, 7, { weight: 700, width: name ? 84 : 180 });
  if (name) {
    x.put("이름 Name", 102, 21, 5, { color: "#333" });
    x.line(128, 21.5, 196, 21.5);
  }
  if (note) x.put(note, 14, 29.5, 5, { color: "#333", width: 182 });
  if (link) x.qr(link, 197, 261);
  if (credit) x.credit("www.missleesgames.com", 105, 279.5, 8.4, 3.6);
  x.canvasEl = c;
  return x;
}
