// Only a single word of two or more syllables can be hidden: one syllable is just a square, and a phrase loses its
// spaces.
const hides = word => /^[가-힣]{2,10}$/.test(joined(word)) && !/\s/.test(word);
// A set suits a word search if at least five of its words can be hidden, and they are most of the set.
function suitsSearch(words) {
  const n = new Set(words.filter(hides)).size;
  return n >= 5 && n > words.length / 2;
}
// Everyday syllables to go in the empty squares: ones without a bottom letter, then ones with.
const COMMON = [
  [..."가나다라마바사아자차카타파하거너더러머버서어저고노도로모소오조초구누두루무부수우주기니디리미비시이치개내대래매배새해게네데레세제야여요유"],
  [..."강공국군글길김날남눈달동들말문물반밤밥방별봄북산상손송숲식실안양연영옷용운원은일잎잠장전점종줄집책천청촌춤칠콩탈통풀학한할행형홍활힘"],
];
// What the squares must never spell by accident: rude, unkind or grim words. They are in separate letters here, so that
// the words themselves aren't in the page.
const NEVER = [
  "ㅂㅗ ㅈㅣ,ㅈㅏ ㅈㅣ,ㅈㅏㅁ ㅈㅣ,ㅂㅜㄹ ㅇㅏㄹ,ㅂㅜ ㄹㅏㄹ,ㅂㅜㅇ ㅇㅏㄹ,ㅈㅗㅈ,ㅈㅗㅅ,ㅆㅣㅂ,ㅅㅔㄱ ㅅㅡ,ㅅㅔㄱ ㅅㅣ,ㅇㅑ ㄷㅗㅇ,ㅇㅑ ㅅㅓㄹ,ㅈㅏ ㅇㅟ,ㄱㅏㅇ ㄱㅏㄴ,ㅅㅓㅇ ㄱㅛ",
  "ㅅㅓㅇ ㄱㅣ,ㅇㅡㅁ ㄱㅕㅇ,ㅇㅡㅁ ㅂㅜ,ㅇㅡㅁ ㅁㅗ,ㅈㅓㅈ,ㅈㅓㅇ ㅇㅐㄱ,ㅅㅏ ㅈㅓㅇ,ㅇㅐ ㅁㅜ,ㅂㅕㄴ ㅌㅐ,ㅋㅗㄴ ㄷㅗㅁ,ㅊㅏㅇ ㄴㅕ,ㅁㅐ ㅊㅜㄴ,ㄱㅓㄹ ㄹㅔ,ㄴㅜ ㄷㅡ,ㄴㅏ ㅊㅔ",
  "ㅇㅏㄹ ㅁㅗㅁ,ㅎㅜ ㅈㅏㅇ,ㄱㅗ ㅈㅏ,ㅈㅏ ㄱㅜㅇ,ㅇㅠ ㅂㅏㅇ,ㄱㅗ ㅎㅘㄴ,ㅎㅏㅇ ㅁㅜㄴ,ㅈㅗ ㄹㅜ,ㅂㅏㄹ ㄱㅣ,ㄸㅓㄱ ㅊㅣ,ㅅㅣ ㅂㅏㄹ,ㅆㅣ ㅂㅏㄹ,ㅅㅣ ㅂㅏ,ㅆㅣ ㅂㅏ,ㅅㅟ ㅂㅏㄹ",
  "ㅅㅠ ㅂㅏㄹ,ㅆㅡ ㅂㅏㄹ,ㅅㅣ ㅂㅓㄹ,ㅆㅣ ㅂㅓㄹ,ㅅㅣ ㅍㅏㄹ,ㅆㅣ ㅍㅏㄹ,ㅅㅣ ㅂㅜㄹ,ㅆㅣ ㅂㅜㄹ,ㅇㅕㅁ ㅂㅕㅇ,ㅈㅣ ㄹㅏㄹ,ㄴㅣ ㅁㅣ,ㅈㅗ ㄲㅏ,ㅂㅕㅇ ㅅㅣㄴ,ㅂㅣㅇ ㅅㅣㄴ,ㄷㅡㅇ ㅅㅣㄴ",
  "ㅁㅣ ㅊㅣㄴ,ㅅㅐ ㄲㅣ,ㅅㅐ ㅋㅣ,ㄱㅐ ㅅㅐ,ㅆㅑㅇ,ㄴㅗㅁ,ㅆㅏㅇ ㄴㅕㄴ,ㅅㅏㅇ ㄴㅕㄴ,ㅈㅏㅂ ㄴㅕㄴ,ㄱㅐ ㄴㅕㄴ,ㅇㅣ ㄴㅕㄴ,ㅈㅓ ㄴㅕㄴ,ㄱㅡ ㄴㅕㄴ,ㄴㅔ ㄴㅕㄴ,ㅈㅗㄴ ㄴㅏ,ㅈㅗㄹ ㄹㅏ",
  "ㅇㅕㅅ ㅁㅓㄱ,ㄲㅓ ㅈㅕ,ㄷㅏㄱ ㅊㅕ,ㄷㅏㄱ ㅊㅣ,ㄷㅟ ㅈㅕ,ㄷㅟ ㅈㅣㄹ,ㄷㅣ ㅈㅕ,ㅈㅔㄴ ㅈㅏㅇ,ㅈㅔ ㄱㅣㄹ,ㅁㅏㅇ ㅎㅏㄹ,ㅇㅐ ㅁㅣ,ㅇㅐ ㅂㅣ,ㅇㅔ ㅁㅣ,ㅇㅔ ㅂㅣ,ㄴㅡ ㄱㅡㅁ,ㅇㅔㅁ ㅊㅏㅇ",
  "ㄷㅗㄹ ㅇㅏ ㅇㅣ,ㄸㅗ ㄹㅏ ㅇㅣ,ㄸㅗㄹ ㅇㅏ ㅇㅣ,ㅁㅗ ㄱㅏ ㅈㅣ,ㄷㅐ ㄱㅏ ㄹㅣ,ㅇㅏ ㄱㅏ ㄹㅣ,ㅉㅣㄴ ㄸㅏ,ㅉㅣ ㅈㅣㄹ,ㄲㅗㄹ ㅌㅗㅇ,ㅁㅓㅇ ㅊㅓㅇ,ㅂㅏ ㅂㅗ,ㅈㅓ ㄴㅡㅇ,ㅇㅐ ㅈㅏ",
  "ㅈㅏㅇ ㅇㅐ,ㄱㅓ ㅈㅣ,ㄱㅗ ㅇㅏ,ㅊㅣ ㅁㅐ,ㅁㅣ ㄱㅐ,ㅇㅘㅇ ㄸㅏ,ㅉㅗㄱ ㅂㅏㄹ,ㅉㅏㅇ ㄲㅐ,ㄲㅏㅁ ㄷㅜㅇ,ㅎㅏㄴ ㄴㅏㅁ,ㄴㅏ ㅊㅣ,ㅈㅜㄱ ㅇㅓ,ㅈㅜㄱ ㅇㅕ,ㅈㅜㄱ ㅇㅡㄹ,ㅈㅜㄱ ㅇㅣㄹ",
  "ㅈㅏ ㅅㅏㄹ,ㅈㅏ ㅎㅐ,ㅅㅏㄹ ㅇㅣㄴ,ㅅㅏㄹ ㅎㅐ,ㅅㅣ ㅊㅔ,ㅇㅠ ㅅㅓ,ㅁㅏ ㅇㅑㄱ,ㄷㅐ ㅁㅏ,ㄷㅏㅁ ㅂㅐ,ㅅㅗ ㅈㅜ,ㅁㅐㄱ ㅈㅜ,ㄸㅗㅇ ㄲㅗ,ㅇㅗ ㅈㅜㅁ,ㅂㅏㅇ ㄱㅜ,ㅂㅏㅇ ㄱㅟ,ㅅㅓㄹ ㅅㅏ",
].flatMap(line => line.split(",").map(word => word.split(" ").map(s => compose([...s])).join("")));
// Every place where one of these words can be read, in any direction, as a list of squares.
function readings(grid, size, words) {
  const found = [];
  grid.forEach((ch, q) => {
    for (const word of words.filter(w => w[0] === ch))
      for (const down of [-1, 0, 1])
        for (const across of [-1, 0, 1]) {
          const squares = [...word].map((_, k) => {
            const r = ((q / size) | 0) + k * down,
              c = (q % size) + k * across;
            return r >= 0 && c >= 0 && r < size && c < size ? r * size + c : -1;
          });
          if ((down || across) && squares.every((p, k) => grid[p] === word[k])) found.push(squares);
        }
  });
  return found;
}
// Puts the words in the grid, longest first, half across and half down. Two words can share one square, but no more.
function placeWords(words, grid, size) {
  const down = shuffle(words.map((_, i) => i % 2)),
    order = words.map((_, i) => i).sort((a, b) => words[b].length - words[a].length),
    spots = [];
  for (const i of order) {
    const word = words[i];
    let spot;
    for (let n = 0; n < 120 && !spot; n++) {
      const line = (Math.random() * size) | 0,
        start = (Math.random() * (size - word.length + 1)) | 0,
        squares = [...word].map((_, k) => (down[i] ? (start + k) * size + line : line * size + start + k));
      if (
        squares.every((q, k) => !grid[q] || grid[q] === word[k]) &&
        spots.every(other => squares.filter(q => other.includes(q)).length < 2)
      )
        spot = squares;
    }
    if (!spot) return null;
    spot.forEach((q, k) => (grid[q] = word[k]));
    spots[i] = spot;
  }
  return spots;
}
function makeSearch(list) {
  const words = list.map(joined),
    own = [...words.join("")],
    never = [...new Set([...words, ...NEVER])],
    any = from => from[(Math.random() * from.length) | 0];
  // The other squares have syllables from the words themselves, or everyday ones. They have a bottom letter as often as
  // the words do, so that no word stands out.
  const other = () => {
    const ch = any(own);
    return Math.random() < 0.5 ? ch : any(COMMON[letters(ch).length > 2 ? 1 : 0]);
  };
  const smallest = Math.max(7, ...words.map(w => w.length), Math.ceil(Math.sqrt(own.length * 2.2)));
  for (let t = 0; t < 400; t++) {
    const size = smallest + ((t / 40) | 0),
      grid = Array(size * size).fill(""),
      spots = placeWords(words, grid, size);
    if (!spots) continue;
    const empty = new Set(grid.keys());
    spots.flat().forEach(q => empty.delete(q));
    empty.forEach(q => (grid[q] = other()));
    // Change any squares that spell a word again, or something they never should, until none do.
    for (let n = 0; n < 100; n++) {
      const wrong = readings(grid, size, never).filter(at => !spots.some(spot => at.every(q => spot.includes(q))));
      if (!wrong.length) return { grid, size, spots };
      if (wrong.some(at => !at.some(q => empty.has(q)))) break; // the words do it by themselves, so they have to move
      wrong.flat().forEach(q => empty.has(q) && (grid[q] = other()));
    }
  }
  throw Error("These words don't fit in a word search");
}
function searchSheet(title, rows, link) {
  const list = rows.filter((r, i) => hides(r.word) && rows.findIndex(other => other.word === r.word) === i);
  return pagesOf(list, 10).map(list => () => {
    const { grid, size } = makeSearch(list.map(r => r.word)),
      x = newPage(title, "Find each word. Look across and down.", link),
      cell = Math.min(172 / size, 21),
      left = 105 - (cell * size) / 2,
      top = 33;
    grid.forEach((ch, q) => {
      const a = left + (q % size) * cell,
        b = top + ((q / size) | 0) * cell;
      x.box(a, b, cell, cell, "#bbb");
      x.mid(ch, a + cell / 2, b + cell / 2, cell * 0.6);
    });
    const across = list.length > 5 ? Math.ceil(list.length / 2) : list.length,
      wide = 182 / across,
      y0 = top + size * cell + 7,
      h = Math.min(36, (260 - y0) / 2);
    list.forEach((r, k) => {
      const cx = 14 + wide * ((k % across) + 0.5),
        cy = y0 + ((k / across) | 0) * h;
      x.pic(r, cx - (h - 9) / 2, cy, h - 9);
      x.put(r.word, cx, cy + h - 3, 5, { align: "center", weight: 600, width: 34 });
    });
    return x;
  });
}
