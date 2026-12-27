/* ---------- the QR code on worksheets ---------- */
// Opens the word set that a worksheet came from. Every code is the same size: "version 4" in the QR standard, with 33 dots
// a side, which still scans if about 15% of it is dirty or creased. It holds an address of up to 62 letters.
const DOTS = 33;
const setLink = set => `https://www.missleesgames.com/?set=${set.id}`;
// The 18 bytes that let a scanner repair 32 others (Reed-Solomon).
function repairBytes(bytes) {
  const times = (a, b) => {
    let sum = 0;
    for (; b; b >>= 1, a = (a << 1) ^ (a & 128 ? 0x11d : 0)) if (b & 1) sum ^= a;
    return sum;
  };
  let by = [1];
  for (let i = 0, root = 1; i < 18; i++, root = times(root, 2))
    by = [...by, 0].map((n, k) => n ^ (k ? times(by[k - 1], root) : 0));
  const left = [...bytes, ...Array(18).fill(0)];
  bytes.forEach((_, i) => {
    const first = left[i];
    by.forEach((n, k) => (left[i + k] ^= times(n, first)));
  });
  return left.slice(-18);
}
// The rows of a code, from the top, with true for each black dot.
function qrCode(text) {
  const bytes = [...text].map(ch => ch.charCodeAt(0)),
    bits = (n, length) => [...n.toString(2).padStart(length, "0")].map(Number);
  if (bytes.length > 62) throw Error("This address is too long for a worksheet's QR code");
  // What kind of text it is, how long, the text and an end mark, then filling up to 64 bytes.
  const all = [...bits(4, 4), ...bits(bytes.length, 8), ...bytes.flatMap(b => bits(b, 8)), 0, 0, 0, 0],
    data = Array.from({ length: all.length / 8 }, (_, i) => parseInt(all.slice(i * 8, i * 8 + 8).join(""), 2));
  for (let i = 0; data.length < 64; i++) data.push(i % 2 ? 17 : 236);
  // The two halves take turns, and so do their repair bytes.
  const halves = [data.slice(0, 32), data.slice(32)],
    turns = ([a, b]) => a.flatMap((n, i) => [n, b[i]]),
    stream = [...turns(halves), ...turns(halves.map(repairBytes))].flatMap(b => bits(b, 8));

  const rows = Array.from({ length: DOTS }, () => Array(DOTS).fill(null)),
    end = DOTS - 1,
    set = (r, c, on) => r >= 0 && c >= 0 && r <= end && c <= end && (rows[r][c] = !!on);
  // A square target, with rings in and out of it.
  const target = (r, c, reach, white) => {
    for (let a = -reach; a <= reach; a++)
      for (let b = -reach; b <= reach; b++) set(r + a, c + b, !white.includes(Math.max(Math.abs(a), Math.abs(b))));
  };
  for (const [r, c] of [
    [3, 3],
    [3, end - 3],
    [end - 3, 3],
  ])
    target(r, c, 4, [2, 4]);
  target(26, 26, 2, [1]);
  for (let i = 8; i < DOTS - 8; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  // Says how much can be repaired, and that every other dot is swapped below. It's there twice.
  [..."101010000010010"].forEach((bit, i) => {
    set(i < 8 ? 8 : i < 9 ? 7 : 14 - i, i < 6 ? i : i < 8 ? i + 1 : 8, +bit);
    set(i < 7 ? end - i : 8, i < 7 ? 8 : end - 14 + i, +bit);
  });
  set(end - 7, 8, true);
  // The rest goes up and down in columns two wide, from the right, passing over what's there already.
  let at = 0;
  for (let right = end, up = true; right > 0; right -= 2, up = !up) {
    if (right === 6) right--;
    for (let i = 0; i < DOTS; i++)
      for (const c of [right, right - 1]) {
        const r = up ? end - i : i;
        if (rows[r][c] === null) set(r, c, (stream[at++] || 0) ^ ((r + c) % 2 === 0));
      }
  }
  return rows;
}
