/* ---------- Spell the word ---------- */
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
function spellGame(g) {
  run(g, p => {
    const syls = syllables(p.word),
      steps = syls.flatMap((s, i) => letters(s).map(key => ({ key, i })));
    let used = [],
      done = false;
    const out = syls.map(() => el("div", { class: "syl", lang: "ko" })),
      slots = el("div", { class: "slots" }, ...out);
    const keys = shuffle(steps.map(s => s.key)).map(k => {
      const b = el("button", { class: "bit", lang: "ko", onclick: () => tap(b) }, k);
      return b;
    });
    const undo = el("button", { class: "btn", onclick: () => back(1) }, "Undo"),
      reset = el("button", { class: "btn", onclick: () => back(used.length) }, "Reset");
    const draw = () => {
      out.forEach((o, i) => {
        o.textContent = compose(used.filter((_, k) => steps[k].i === i).map(b => b.textContent));
        o.classList.toggle("now", steps[used.length]?.i === i);
      });
      keys.forEach(b => b.classList.toggle("used", used.includes(b)));
      undo.disabled = reset.disabled = done || !used.length;
    };
    const back = n => {
      if (g.paused || done) return;
      used.splice(used.length - n);
      snd.drop();
      draw();
    };
    draw();
    g.layout = null;
    g.stage.className = "order";
    g.stage.replaceChildren(
      el("div", { class: "ask" }, pic(p)),
      slots,
      el("div", { class: "bits" }, ...keys),
      el("div", { class: "row", style: "justify-content:center" }, undo, reset),
    );
    function tap(b) {
      if (g.paused || done || used.includes(b)) return;
      used.push(b);
      snd.drop();
      const full = used.length === steps.length;
      if (full && used.every((x, k) => x.textContent === steps[k].key)) {
        done = true;
        draw();
        slots.classList.add("good");
        hit(g, p);
        speak(p.word);
        g.after(1500, g.nextWord);
        return;
      }
      draw();
      if (full) {
        miss(g, p);
        shake(slots);
        g.msg.textContent = "Nearly! Use Undo or Reset.";
      }
    }
  });
}
