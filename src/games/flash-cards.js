/* ---------- Flash cards ---------- */
function flipCard(front, back) {
  const c = el("button", { class: "flip" }, el("i", {}, front, back));
  front.classList.add("face", "a");
  back.classList.add("face", "b");
  return c;
}
function flashStart(g) {
  let i = 0,
    card,
    x0 = null,
    swiped = false;
  const n = g.all.length;
  g.timeEl.style.visibility = "hidden";
  const turn = (icon, label, step) => {
    const b = el("button", { class: "turn", "aria-label": label, onclick: () => go(step) });
    b.innerHTML = I[icon];
    return b;
  };
  const prev = turn("prev", "Previous card", -1),
    next = turn("next", "Next card", 1);
  const show = () => {
    const p = g.all[i],
      word = el("b", {}, p.word),
      up = () => card.classList.contains("up");
    swiped = false;
    card = flipCard(el("div", {}, pic(p)), el("div", {}, word));
    card.setAttribute("aria-label", "Picture card. Tap to see the word");
    card.onclick = () => {
      if (g.paused || swiped) return (swiped = false);
      card.classList.toggle("up");
      if (up()) speak(p.word);
      else snd.drop();
      card.setAttribute("aria-label", up() ? p.word : "Picture card. Tap to see the word");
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
    g.msg.textContent = `${i + 1} of ${n}`;
    prev.disabled = !i;
    g.layout = () => (word.style.fontSize = textSize(p.word, card.clientWidth * 0.8, card.clientHeight * 0.4) + "px");
    g.layout();
  };
  const go = step => {
    if (g.paused || i + step < 0) return;
    if (i + step >= n) return finish(g);
    i += step;
    snd.drop();
    show();
  };
  show();
}
