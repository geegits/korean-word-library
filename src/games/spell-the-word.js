/* ---------- Spell the word, Remember the spelling and Remember the syllables ---------- */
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
const REVEAL = 3, // seconds a secret word is shown for
  READY = 0.8; // and the warning before it
// A few syllables from other words, so that there's always something to choose between.
function otherSyllables(g, syls) {
  const others = new Set(
    [...g.words, ...g.distractors.map(d => d.word)].flatMap(syllables).filter(s => !syls.includes(s)),
  );
  return shuffle(others).slice(0, Math.max(2, 4 - syls.length));
}
// They all show the picture. secret: also shows the word, then hides it. whole: the tiles are syllables, not letters.
function spellGame(g, { secret, whole } = {}) {
  run(g, p => {
    const syls = syllables(p.word),
      steps = syls.flatMap((s, i) => (whole ? [s] : letters(s)).map(key => ({ key, i }))),
      extras = whole ? otherSyllables(g, syls) : [];
    let used = [],
      done = false,
      looking = false;
    const out = syls.map(() => el("div", { class: "syl", lang: "ko" })),
      slots = el("div", { class: "slots" }, ...out);
    const keys = shuffle([...steps.map(s => s.key), ...extras]).map(k => {
      const b = el("button", { class: "bit", lang: "ko", onclick: () => tap(b) }, k);
      return b;
    });
    const undo = el("button", { class: "btn", onclick: () => back(1) }, "Undo"),
      reset = el("button", { class: "btn", onclick: () => back(used.length) }, "Reset"),
      again = el("button", { class: "btn", onclick: () => lookAgain() }, "👀 Look again"),
      bits = el("div", { class: "bits" }, ...keys),
      buttons = el("div", { class: "row", style: "justify-content:center" }, undo, reset, secret ? again : null),
      card = el("div", { class: "secret", role: "status" }),
      ask = el("div", { class: secret ? "ask both" : "ask" }, pic(p), secret ? card : null);
    const draw = () => {
      out.forEach((o, i) => {
        o.textContent = compose(used.filter((_, k) => steps[k].i === i).map(b => b.textContent));
        o.classList.toggle("now", steps[used.length]?.i === i);
      });
      keys.forEach(b => b.classList.toggle("used", used.includes(b)));
      undo.disabled = reset.disabled = done || !used.length;
      again.disabled = done;
    };
    const back = n => {
      if (g.paused || done || looking) return;
      used.splice(used.length - n);
      snd.drop();
      draw();
    };
    // Shows the word for a few seconds of game time, so pausing stops the countdown. The letters wait until it's hidden.
    const reveal = () => {
      const word = el("b", { lang: "ko" }, p.word),
        bar = el("i");
      let left = REVEAL + READY;
      looking = true;
      bits.classList.add("wait");
      buttons.classList.add("wait");
      card.replaceChildren("준비! Ready?");
      g.step = dt => {
        left -= dt;
        if (left <= 0) {
          g.step = null;
          looking = false;
          bits.classList.remove("wait");
          buttons.classList.remove("wait");
          card.replaceChildren(el("span", {}, "🙈"), "Now spell it!");
          return;
        }
        if (left > REVEAL) return;
        if (!word.isConnected) {
          card.replaceChildren(word, bar);
          fit();
        }
        bar.style.transform = `scaleX(${left / REVEAL})`;
      };
    };
    const fit = () => {
      const b = $("b", card);
      if (b) b.style.fontSize = textSize(p.word, card.clientWidth * 0.8, card.clientHeight * 0.55) + "px";
    };
    // Looking again is always allowed, but then the word doesn't count as right first time.
    const lookAgain = () => {
      if (g.paused || done || looking) return;
      g.missed.add(p.id);
      reveal();
    };
    draw();
    g.layout = secret ? fit : null;
    g.stage.className = "order";
    g.stage.replaceChildren(ask, slots, bits, buttons);
    if (secret) reveal();
    function tap(b) {
      if (g.paused || done || looking || used.includes(b)) return;
      used.push(b);
      snd.drop();
      const full = used.length === steps.length;
      if (full && used.every((x, k) => x.textContent === steps[k].key)) {
        done = true;
        draw();
        slots.classList.add("good");
        if (secret) {
          card.replaceChildren(el("b", { lang: "ko" }, p.word));
          card.classList.add("yes");
          fit();
        }
        hit(g, p);
        speak(p.word);
        g.after(1500, g.nextWord);
        return;
      }
      draw();
      if (full) {
        miss(g, p);
        shake(slots);
        g.msg.textContent = secret ? "Nearly! Fix it, or look again." : "Nearly! Use Undo or Reset.";
      }
    }
  });
}
