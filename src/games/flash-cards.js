/* ---------- Flash cards ---------- */
function flashStart(g) {
  let i = 0,
    card,
    x0 = null,
    swiped = false;
  const n = g.all.length,
    heard = new Set(); // the next card stays locked until this one has been turned over and heard
  g.timeEl.style.visibility = "hidden";
  const turn = (icon, label, step) => {
    const b = el("button", { class: "turn", "aria-label": label, onclick: () => go(step) });
    b.innerHTML = I[icon];
    return b;
  };
  const prev = turn("prev", "Previous card", -1),
    next = turn("next", "Next card", 1);
  const place = () => `${i + 1} of ${n}` + (heard.has(i) ? "" : " · Tap the card");
  const show = () => {
    const p = g.all[i],
      word = el("b", { lang: "ko" }, p.word),
      hint = "Picture card. Tap to see the word";
    swiped = false;
    card = flipCard(el("div", {}, pic(p)), el("div", {}, word, pronunciation(p), meaning(p)));
    card.setAttribute("aria-label", hint);
    card.onclick = () => {
      if (g.paused || swiped) return (swiped = false);
      if (turnCard(card, hint)) {
        speak(p.word);
        heard.add(i);
        next.disabled = false;
        g.msg.textContent = place();
      } else snd.drop();
    };
    // Swiping left or right also changes card.
    card.onpointerdown = e => {
      x0 = e.clientX;
      swiped = false;
    };
    card.onpointerup = e => {
      const d = e.clientX - x0;
      if (x0 === null) return;
      x0 = null;
      if (Math.abs(d) > 60) {
        swiped = true;
        go(d < 0 ? 1 : -1);
      }
    };
    g.stage.className = "flash";
    g.stage.replaceChildren(prev, card, next);
    g.msg.textContent = place();
    prev.disabled = !i;
    next.disabled = !heard.has(i);
    g.layout = () => fitCard(g, card, word);
    g.layout();
  };
  const go = step => {
    if (g.paused || i + step < 0) return;
    if (step > 0 && !heard.has(i)) return shake(card);
    if (i + step >= n) return finish(g);
    i += step;
    snd.drop();
    show();
  };
  show();
}
