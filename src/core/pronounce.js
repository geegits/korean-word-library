/* ---------- how words are said ---------- */
// Writes a word in Hangul the way it's said, by the standard pronunciation rules, as Korean dictionaries do: 국물 is [궁물].
// PRONUNCIATION.md explains the rules.
const PAIRS = { ㄳ: "ㄱㅅ", ㄵ: "ㄴㅈ", ㄶ: "ㄴㅎ", ㄺ: "ㄹㄱ", ㄻ: "ㄹㅁ", ㄼ: "ㄹㅂ", ㄽ: "ㄹㅅ", ㄾ: "ㄹㅌ", ㄿ: "ㄹㅍ", ㅀ: "ㄹㅎ", ㅄ: "ㅂㅅ" };
// The one sound that the letters under a syllable make when nothing follows to change them.
const lastSound = last => {
  const group = ["ㄱㄲㅋㄳㄺ", "ㄴㄵㄶ", "ㄷㅌㅅㅆㅈㅊㅎ", "ㄹㄼㄽㄾㅀ", "ㅁㄻ", "ㅂㅍㅄㄿ", "ㅇ"].find(g => last && g.includes(last));
  return group ? group[0] : "";
};
const BREATHY = { ㄱ: "ㅋ", ㄲ: "ㅋ", ㅋ: "ㅋ", ㄷ: "ㅌ", ㅌ: "ㅌ", ㅅ: "ㅌ", ㅆ: "ㅌ", ㅈ: "ㅊ", ㅊ: "ㅊ", ㅂ: "ㅍ", ㅍ: "ㅍ" };
const NASAL = { ㄱ: "ㅇ", ㄷ: "ㄴ", ㅂ: "ㅁ" };
const STRONG = { ㄱ: "ㄲ", ㄷ: "ㄸ", ㅂ: "ㅃ", ㅅ: "ㅆ", ㅈ: "ㅉ" };
// The starts of the action and describing words with ㄺ: 읽, 맑, 밝, 늙, 굵, 긁, 묽, 붉, 낡 and 갉.
const RG_STEMS = ["ㅇㅣ", "ㅁㅏ", "ㅂㅏ", "ㄴㅡ", "ㄱㅜ", "ㄱㅡ", "ㅁㅜ", "ㅂㅜ", "ㄴㅏ", "ㄱㅏ"];
// Changes the end of one syllable and the start of the next to how they're said together. Each is [first, vowel, last].
function joinSounds(a, b) {
  const last = a[2],
    [stay, move] = PAIRS[last] || ["", last];
  if (!last) return;
  if (b[0] === "ㅇ") {
    if (move === "ㅇ") return;
    a[2] = stay;
    if (move === "ㅎ") {
      if (stay) [a[2], b[0]] = ["", stay];
    } else if (stay && move === "ㅅ") b[0] = "ㅆ";
    else b[0] = "ㅣㅕ".includes(b[1]) ? { ㄷ: "ㅈ", ㅌ: "ㅊ" }[move] || move : move;
    return;
  }
  if (move === "ㅎ" && "ㄱㄷㅈㅅ".includes(b[0])) {
    a[2] = stay;
    b[0] = b[0] === "ㅅ" ? "ㅆ" : BREATHY[b[0]];
    return;
  }
  if (b[0] === "ㅎ" && BREATHY[move]) {
    // 굳히다 and 닫혀요, but not 맏형
    [a[2], b[0]] = [stay, move === "ㄷ" && !b[2] && "ㅣㅕ".includes(b[1]) ? "ㅊ" : BREATHY[move]];
    return;
  }
  // 읽고 and 맑게, but not 닭고기, which is a noun
  a[2] = last === "ㄺ" && b[0] === "ㄱ" && "ㅗㅔㅣㅓ".includes(b[1]) && RG_STEMS.includes(a[0] + a[1]) ? "ㄹ" : lastSound(last);
  // 넓다, but not 여덟도, which is a number
  if (STRONG[b[0]] && (NASAL[a[2]] || ("ㄵㄺㄻㄼㄾ".includes(last) && !(last === "ㄼ" && a[0] + a[1] === "ㄷㅓ")))) b[0] = STRONG[b[0]];
  softenSounds(a, b);
}
function softenSounds(a, b) {
  if ("ㄴㅁㄹ".includes(b[0]) && NASAL[a[2]]) a[2] = NASAL[a[2]];
  if (b[0] === "ㄹ" && "ㅁㅇ".includes(a[2])) b[0] = "ㄴ";
  else if (b[0] === "ㄹ" && a[2] === "ㄴ") a[2] = "ㄹ";
  else if (b[0] === "ㄴ" && a[2] === "ㄹ") b[0] = "ㄹ";
}
// Words with a space between them are said separately, apart from two kinds that always run together.
const NUMBER = /(다섯|여섯|일곱|여덟|아홉)$/;
function joinWords(before, after, a, b) {
  if (NUMBER.test(before)) {
    // 여섯 시 and 여섯 마리
    if (STRONG[b[0]]) b[0] = STRONG[b[0]];
    else if (b[0] !== "ㅇ" && b[0] !== "ㅎ") softenSounds(a, b);
  } else if (a[2] === "ㄹ" && /^[거것]/.test(after)) b[0] = "ㄲ"; // 먹을 거예요
}
const parted = c => {
  const n = c.charCodeAt(0) - 0xac00;
  return n >= 0 && n < 11172 ? [JAMO[0][(n / 588) | 0], JAMO[1][((n % 588) / 28) | 0], JAMO[2][n % 28]] : null;
};
// A word or phrase as it's said, with the same syllables and spaces. Marks like "?" are left out.
const spelt = word => clean(word.replace(/\p{P}/gu, ""));
function pronounce(word) {
  const words = spelt(word).split(" "),
    parts = words.map(w => [...w].map(c => parted(c) || c));
  for (const part of parts) {
    part.forEach((a, i) => {
      const b = part[i + 1];
      if (typeof a !== "string") {
        if (b && typeof b !== "string") joinSounds(a, b);
        else a[2] = lastSound(a[2]);
        if (a[1] === "ㅢ" && a[0] !== "ㅇ") a[1] = "ㅣ"; // 무늬
        if (a[1] === "ㅕ" && "ㅈㅉㅊ".includes(a[0])) a[1] = "ㅓ"; // 가르쳐
      }
    });
  }
  parts.forEach((part, i) => {
    const a = part.at(-1),
      b = parts[i + 1]?.[0];
    if (a && b && typeof a !== "string" && typeof b !== "string") joinWords(words[i], words[i + 1], a, b);
  });
  return parts.map(part => part.map(s => (typeof s === "string" ? s : compose(s.filter(Boolean)))).join("")).join(" ");
}
// How a word is said, or "" if that's the same as how it's spelt. A word's own "pronunciation" is used instead of the rules if it
// has one, such as "물꼬기" for 물고기. It needs the same syllables and spaces, or it belongs to a word that has since changed.
const sameShape = (a, b) => a.replace(/\S/g, "_") === b.replace(/\S/g, "_");
function saidAs(p) {
  const word = spelt(p.word),
    said = p.pronunciation && sameShape(p.pronunciation, word) ? p.pronunciation : pronounce(word);
  return said === word ? "" : said;
}
