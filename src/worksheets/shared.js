/* ---------- worksheets ---------- */
// Pages are drawn on a canvas at 200 dots per inch, so Hangul prints without embedding a font, then wrapped in a PDF.
const MM = 200 / 25.4,
  KR = "'Apple SD Gothic Neo','Malgun Gothic','Noto Sans KR',sans-serif";
const SHEETS = {
  trace: { name: "Tracing", how: "Trace each word, then copy it", min: 1, make: traceSheet },
  match: { name: "Match up", how: "Draw a line from each word to its picture", min: 2, make: matchSheet },
  search: { name: "Word search", how: "Find the hidden words", min: 2, make: searchSheet },
  cross: { name: "Crossword", how: "One syllable in each square, with picture clues", min: 2, make: crossSheet },
  cards: { name: "Flash cards", how: "Cut out, then fold, or play matching pairs", min: 1, make: cardSheet },
  bingo: { name: "Bingo", how: "24 different cards and a caller's list", min: 5, make: bingoSheet },
};
async function loadPic(p) {
  const src = srcOf(p);
  if (!src) return null;
  const url = p.asset
    ? URL.createObjectURL(
        await fetch(src).then(r => {
          if (!r.ok) throw new Error("picture " + r.status);
          return r.blob();
        }),
      )
    : src;
  const im = new Image();
  im.src = url;
  await im.decode();
  return im;
}
const pageCount = (n, per) => Math.ceil(n / per);
const pagesOf = (list, per) =>
  Array.from({ length: pageCount(list.length, per) }, (_, i) => list.slice(i * per, i * per + per));
function newPage(title, note, name = true) {
  const c = el("canvas", { width: Math.round(210 * MM), height: Math.round(297 * MM) }),
    x = c.getContext("2d");
  x.scale(MM, MM);
  x.fillStyle = "#fff";
  x.fillRect(0, 0, 210, 297);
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
  x.put(title, 14, 21, 7, { weight: 700, width: name ? 95 : 180 });
  if (name) {
    x.put("이름 Name", 120, 21, 4, { color: "#555" });
    x.line(143, 21.5, 196, 21.5);
  }
  if (note) x.put(note, 14, 29, 4, { color: "#555" });
  x.canvasEl = c;
  return x;
}
