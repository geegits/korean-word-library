/* ---------- Anagram and Unjumble ---------- */
function orderGame(g, split, say) {
  run(g, p => {
    // A full stop would give away the last word, so it's left off until the answer is right.
    const whole = split(p),
      parts = whole.map((t, i) => (i === whole.length - 1 && whole.length > 1 ? t.replace(/[.!?]+$/, "") : t)),
      answer = parts.join(" ");
    let mixed,
      tries = 0,
      locked = false;
    do mixed = shuffle(parts);
    while (mixed.join(" ") === answer && new Set(parts).size > 1 && tries++ < 30);
    const slots = el("div", { class: "slots" }),
      bits = el("div", { class: "bits" });
    const tiles = mixed.map(t => {
      const b = el(
        "button",
        { class: "bit" + (split === syllableParts ? "" : " long"), lang: "ko", onclick: () => tap(b) },
        t,
      );
      return b;
    });
    bits.append(...tiles);
    g.layout = null;
    g.stage.className = "order";
    g.stage.replaceChildren(el("div", { class: "ask" }, pic(p)), slots, bits);
    function tap(b) {
      if (locked || g.paused) return;
      snd.drop();
      (b.parentNode === bits ? slots : bits).append(b);
      if (bits.children.length) return;
      const got = [...slots.children];
      locked = true;
      if (got.map(x => x.textContent).join(" ") === answer) {
        slots.classList.add("good");
        got.at(-1).textContent = whole.at(-1);
        hit(g, p);
        speak(say(p));
        g.after(split === syllableParts ? 1500 : 3000, g.nextWord);
        return;
      }
      miss(g, p);
      shake(slots);
      g.msg.textContent = "Nearly! Try again.";
      // Keep the part that is right so far.
      g.after(800, () => {
        const k = got.findIndex((x, i) => x.textContent !== parts[i]);
        bits.append(...shuffle(got.slice(k)));
        locked = false;
      });
    }
  });
}
const syllableParts = p => syllables(p.word),
  sentenceParts = p => chunksOf(p.sentence);
