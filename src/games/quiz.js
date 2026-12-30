/* ---------- Quiz and Complete the sentence ---------- */
function quizGame(g, sentence) {
  run(g, p => {
    let done = false;
    const blank = el("span", { class: "blank" }, "\u00a0");
    const ask = el("div", { class: sentence ? "ask text" : "ask" }, pic(p));
    if (sentence) {
      const at = p.sentence.indexOf(p.word);
      ask.append(el("p", { lang: "ko" }, p.sentence.slice(0, at), blank, p.sentence.slice(at + p.word.length)));
    }
    const tiles = pickWords(g, p, 4).map((w, i) => {
      const t = el("button", { class: "tile", lang: "ko", onclick: () => tap(t) }, w);
      t.word = w;
      t.style.setProperty("--c", COLORS[[3, 1, 2, 5][i]]);
      return t;
    });
    g.stage.className = "quiz";
    g.stage.replaceChildren(ask, el("div", { class: "opts4" }, ...tiles));
    g.layout = () =>
      tiles.forEach(
        t => (t.style.fontSize = textSize(t.word, t.clientWidth * 0.74, Math.min(t.clientHeight * 0.5, 64)) + "px"),
      );
    g.layout();
    function tap(t) {
      if (done || g.paused) return;
      done = true;
      const ok = t.word === p.word;
      t.append(mark(ok));
      tiles.forEach(x => x.classList.add(x.word === p.word ? "right" : x === t ? "wrong" : "dim"));
      if (ok) hit(g, p);
      else {
        miss(g, p);
        shake(t);
      }
      blank.textContent = p.word;
      speak(sentence ? p.sentence : p.word);
      g.after(sentence ? 3200 : ok ? 1200 : 2300, g.nextWord);
    }
  });
}
