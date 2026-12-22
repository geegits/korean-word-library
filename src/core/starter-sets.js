/* ---------- starter sets ---------- */
const S = body => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#fff"/>${body}</svg>`);
const man = d => `<g stroke="#e5a50a" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${d}"/></g>`;
const crate = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="4" fill="#d98a4b" stroke="#8a4f22" stroke-width="5"/><path d="M${x} ${y + w * .3}h${w}" stroke="#8a4f22" stroke-width="4"/>`;
const arrow = (x1, x2, y) => { const s = x2 > x1 ? 1 : -1; return `<path d="M${x1} ${y}H${x2}M${x2 - 14 * s} ${y - 13}L${x2} ${y}L${x2 - 14 * s} ${y + 13}" stroke="#2a7fc4" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
const floor = '<path d="M10 184H190" stroke="#999" stroke-width="5" stroke-linecap="round"/>';
const ART = Object.fromEntries([
    ["front", S(floor + crate(60, 62, 100) + '<text x="62" y="180" font-size="82" text-anchor="middle">🐭</text>')],
    ["down", S('<path d="M100 20V165M45 112L100 170L155 112" stroke="#d6453d" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')],
    ["weak", S(floor + '<circle cx="104" cy="66" r="17" fill="#e5a50a"/>' + man("M64 176L60 130L70 96Q78 78 88 80M80 92L98 160") + '<path d="M74 164H154" stroke="#555" stroke-width="7"/><circle cx="72" cy="164" r="17" fill="#555"/><circle cx="156" cy="164" r="17" fill="#555"/><path d="M128 52q9 13 0 17q-9-4 0-17M142 78q8 12 0 15q-8-3 0-15" fill="#58b4ee"/>')],
    ["strong", S(floor + '<circle cx="100" cy="72" r="18" fill="#e5a50a"/>' + man("M75 176L100 138L125 176M100 138V100M58 38L70 86L100 102L130 86L142 38") + '<path d="M28 36H172" stroke="#555" stroke-width="8"/><rect x="14" y="8" width="20" height="56" rx="6" fill="#444"/><rect x="166" y="8" width="20" height="56" rx="6" fill="#444"/>')],
    ["pull", S(floor + crate(126, 118, 62) + '<path d="M82 118L128 146" stroke="#7a5230" stroke-width="6"/><circle cx="34" cy="64" r="17" fill="#e5a50a"/>' + man("M42 92L56 134L36 176M56 134L84 174M44 96L84 118") + arrow(150, 88, 32))],
    ["up", S('<path d="M100 180V35M45 88L100 30L155 88" stroke="#2f9e5b" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')],
    ["behind", S(floor + '<text x="118" y="92" font-size="82" text-anchor="middle">🐭</text>' + crate(46, 72, 110))],
    ["push", S(floor + crate(120, 108, 72) + '<circle cx="82" cy="66" r="17" fill="#e5a50a"/>' + man("M70 92L50 134L20 176M50 134L78 150L70 176M70 94L112 122") + arrow(104, 170, 32))] ]);
const STARTERS = [
  { title: "Moving words", pairs: [["앞으로", "front"], ["아래로", "down"], ["약해요", "weak"], ["강해요", "strong"], ["당겨요", "pull"], ["위로", "up"], ["뒤로", "behind"], ["밀어요", "push"]] },
  { title: "Animals", pairs: [["강아지", "🐶"], ["고양이", "🐱"], ["토끼", "🐰"], ["곰", "🐻"], ["돼지", "🐷"], ["호랑이", "🐯"], ["원숭이", "🐵"], ["물고기", "🐟"]] },
  { title: "Fruit", pairs: [["사과", "🍎"], ["바나나", "🍌"], ["딸기", "🍓"], ["포도", "🍇"], ["수박", "🍉"], ["복숭아", "🍑"]] }
];
const makePair = (word = "", p = "") => ({ id: uid(), word, img: "", asset: "", art: ART[p] ? p : "", emoji: ART[p] ? "" : p, sentence: "" });
const makeSet = (title, pairs = []) => { const s = { id: uid(), created: Date.now() + sets.length, title, perRound: 8, speed: "slow", best: {}, pairs, diagram: null }; fresh.add(s); return s; };
