/* ---------- taking words and sentences apart ---------- */
// Spaces and marks like "?" aren't part of the spelling.
const joined = w => w.replace(/[\s\p{P}]/gu, "");
const syllables = w => [...joined(w)];
const chunksOf = s => clean(s).split(/\s+/);
const JAMO = [
  [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"],
  [..."ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ"],
  ["", ..."ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ"],
];
function letters(syl) {
  const n = syl.charCodeAt(0) - 0xac00;
  if (n < 0 || n > 11171) return [syl];
  return [JAMO[0][(n / 588) | 0], JAMO[1][((n % 588) / 28) | 0], JAMO[2][n % 28]].filter(Boolean);
}
// Letters that can't make a syllable, like two vowels, are shown side by side so the mistake is easy to see.
function compose(keys) {
  const [a, b, c] = JAMO.map((list, i) => (keys[i] ? list.indexOf(keys[i]) : 0));
  return keys.length > 1 && keys.length < 4 && a >= 0 && b >= 0 && c >= 0
    ? String.fromCharCode(0xac00 + a * 588 + b * 28 + c)
    : keys.join("");
}
