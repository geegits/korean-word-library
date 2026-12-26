/* ---------- romanisation ---------- */
// Writes Korean words in English letters by South Korea's official system, Revised Romanisation. It follows how a word is said,
// so a syllable's letters depend on the ones beside it: 국물 is "gung mul". Sounds that only become tense aren't shown.
const ROMAN = {
  first: Object.fromEntries("g kk n d tt r m b pp s ss _ j jj ch k t p h".split(" ").map((r, i) => [JAMO[0][i], r.replace("_", "")])),
  vowel: Object.fromEntries("a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i".split(" ").map((r, i) => [JAMO[1][i], r])),
  last: { "": "", ㄱ: "k", ㄴ: "n", ㄷ: "t", ㄹ: "l", ㅁ: "m", ㅂ: "p", ㅇ: "ng" },
};
const PAIRS = { ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ" };
// The one sound that the letters under a syllable make when nothing follows to change them.
const lastSound = last => {
  const group = ["ㄱㄲㅋㄳㄺ", "ㄴㄵㄶ", "ㄷㅌㅅㅆㅈㅊㅎ", "ㄹㄼㄽㄾㅀ", "ㅁㄻ", "ㅂㅍㅄㄿ", "ㅇ"].find(g => last && g.includes(last));
  return group ? group[0] : "";
};
const BREATHY = { ㄱ: "ㅋ", ㄲ: "ㅋ", ㅋ: "ㅋ", ㄷ: "ㅌ", ㅌ: "ㅌ", ㅅ: "ㅌ", ㅆ: "ㅌ", ㅈ: "ㅊ", ㅊ: "ㅊ", ㅂ: "ㅍ", ㅍ: "ㅍ" };
const NASAL = { ㄱ: "ㅇ", ㄷ: "ㄴ", ㅂ: "ㅁ" };
// Changes the end of one syllable and the start of the next to how they're said together. Each is [first, vowel, last].
function joinSounds(a, b) {
  const [stay, move] = PAIRS[a[2]] || ["", a[2]];
  if (!a[2]) return;
  if (b[0] === "ㅇ") {
    if (move === "ㅇ") return;
    a[2] = stay;
    if (move !== "ㅎ") b[0] = "ㅣㅕ".includes(b[1]) ? { ㄷ: "ㅈ", ㅌ: "ㅊ" }[move] || move : move;
    else if (stay) [a[2], b[0]] = ["", stay];
    return;
  }
  if (move === "ㅎ" && "ㄱㄷㅈㅅ".includes(b[0])) {
    a[2] = stay;
    if (b[0] !== "ㅅ") b[0] = BREATHY[b[0]];
    return;
  }
  if (b[0] === "ㅎ" && BREATHY[move]) {
    // 굳히다 and 닫혀요, but not 맏형
    [a[2], b[0]] = [stay, move === "ㄷ" && !b[2] && "ㅣㅕ".includes(b[1]) ? "ㅊ" : BREATHY[move]];
    return;
  }
  a[2] = lastSound(a[2]);
  if ("ㄴㅁㄹ".includes(b[0]) && NASAL[a[2]]) a[2] = NASAL[a[2]];
  if (b[0] === "ㄹ" && "ㅁㅇ".includes(a[2])) b[0] = "ㄴ";
  else if (b[0] === "ㄹ" && a[2] === "ㄴ") a[2] = lastSound("ㄹ");
  else if (b[0] === "ㄴ" && a[2] === "ㄹ") b[0] = "ㄹ";
}
// Each syllable of a word with its sound, as [["국", "gung"], ["물", "mul"]]. Anything that isn't Hangul has an empty sound.
function romanise(word) {
  const parts = [...word].map(c => {
    const n = c.charCodeAt(0) - 0xac00;
    return n >= 0 && n < 11172 ? [JAMO[0][(n / 588) | 0], JAMO[1][((n % 588) / 28) | 0], JAMO[2][n % 28]] : null;
  });
  parts.forEach((a, i) => {
    const b = parts[i + 1];
    if (a && b) joinSounds(a, b);
  });
  return [...word].map((c, i) => {
    const s = parts[i],
      before = parts[i - 1];
    if (!s) return [c, ""];
    const first = s[0] === "ㄹ" && before?.[2] === "ㄹ" ? "l" : ROMAN.first[s[0]];
    return [c, first + ROMAN.vowel[s[1]] + ROMAN.last[lastSound(s[2])]];
  });
}
// The same for a whole word or phrase, as a list for each part of it between spaces. A word's own "romanisation" is used instead
// if it has one, such as "chuk ha" for 축하, with a sound for each syllable. That's for words the rules get wrong.
function soundsFor(p) {
  const parts = p.word.split(" ").map(romanise),
    spoken = parts.flat().filter(([, sound]) => sound),
    own = p.romanisation?.split(" ");
  if (own?.length === spoken.length) spoken.forEach((s, i) => (s[1] = own[i]));
  return parts;
}
