/* ---------- Listen and choose ---------- */
// The style's character says a word, and the student answers. Nothing on the screen gives the word away.
function listenGame(g) {
  const friend = el("img", { class: "friend", src: friendPicture(), alt: "", draggable: false }),
    line = el("p", { role: "status" }),
    again = el("button", { class: "btn main", onclick: () => !g.paused && say() }),
    bubble = el("div", { class: "bubble" }, line, again),
    choices = el("div", { class: "opts4" });
  let word = "";
  const show = (korean, english) => {
    line.replaceChildren(el("b", { lang: "ko" }, korean), el("span", {}, english));
    again.textContent = muted ? "🔊 Turn on the sound" : "🔊 Listen again";
  };
  // The button also turns the sound back on, as the game can't be played without it.
  const say = () => {
    if (muted) {
      g.sound.click();
      show("잘 들어 보세요!", "Listen carefully.");
    }
    speak(word);
    friend.classList.remove("cheer");
    replay(friend, "talk");
  };
  g.stage.className = "listen";
  g.stage.replaceChildren(el("div", { class: "chat" }, friend, bubble), choices);
  run(g, p => {
    word = p.word;
    let done = false;
    const tiles = pickWords(g, p, 4).map((w, i) => {
      const t = el("button", { class: "tile", lang: "ko", onclick: () => tap(t) }, w);
      t.word = w;
      t.style.setProperty("--c", COLORS[[3, 1, 2, 5][i]]);
      return t;
    });
    choices.replaceChildren(...tiles);
    bubble.classList.remove("yes");
    again.hidden = false;
    if (muted) show("소리를 켜 주세요!", "I can't be heard while the sound is off.");
    else {
      show("잘 들어 보세요!", "Listen carefully.");
      g.after(400, () => done || say());
    }
    g.layout = () =>
      tiles.forEach(
        t => (t.style.fontSize = textSize(t.word, t.clientWidth * 0.74, Math.min(t.clientHeight * 0.5, 64)) + "px"),
      );
    g.layout();
    function tap(t) {
      if (done || g.paused || t.classList.contains("dim")) return;
      const ok = t.word === p.word;
      t.append(mark(ok));
      if (!ok) {
        miss(g, p);
        shake(t);
        t.classList.add("dim");
        show("다시 들어 보세요!", "Not that one. Listen again.");
        g.after(700, () => done || muted || say());
        return;
      }
      done = true;
      tiles.forEach(x => x.classList.add(x === t ? "right" : "dim"));
      hit(g, p);
      bubble.classList.add("yes");
      again.hidden = true;
      show(p.word + "!", "맞아요! That's right.");
      if (!muted) say();
      replay(friend, "cheer");
      g.after(1700, g.nextWord);
    }
  });
}
