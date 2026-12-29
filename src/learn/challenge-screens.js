/* ---------- the screens of the challenge lessons ---------- */
// The Korean, with its English under it.
const inBoth = ([korean, english], name = "lesson-text") => el("div", { class: name + " both", lang: "ko" }, el("p", {}, korean), inEnglish(english));
const koreanTitle = (korean, english) => el("div", { class: "both" }, el("h1", { lang: "ko" }, korean), inEnglish(english));
// A line to tap and hear. onclick: does something else instead.
function lineButton([say, english], name, onclick = () => speak(noBrackets(say))) {
  const b = el("button", { class: name, onclick }, el("b", { lang: "ko" }, ...pinkIn(say)), inEnglish(english));
  return b;
}
function idiomsScreen(box, { text, ask }, { lesson }) {
  box.append(
    el("h1", {}, lesson.name),
    inBoth(text),
    el(
      "div",
      { class: "hear-words idioms" + (lesson.long ? " long" : ""), style: "--n: 2" },
      ...lesson.idioms.map(({ word, says }) => {
        const b = el("button", { onclick: () => (speak(word), replay(b, "bounce")) }, ...[lessonPicture(word)].filter(Boolean), el("b", { lang: "ko" }, word), inEnglish(says));
        return b;
      }),
    ),
    inBoth(ask, "lesson-text lesson-ask"),
  );
}
// The words of an idiom, with what they say one by one.
const idiomLine = word => {
  const b = el("button", { class: "said-line sentence-line", lang: "ko", onclick: () => speak(word) });
  b.innerHTML = I.on;
  b.prepend(el("b", { class: "little" }, word));
  return b;
};
function guessScreen(box, { word, says, means, not }, { wait, done }) {
  let open = true;
  wait();
  const buttons = shuffle([means, ...not]).map(choice => {
    const b = lineButton(choice, "btn", () => {
      if (!open) return speak(noStop(means[0]));
      if (choice !== means) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      for (const other of buttons) if (other !== b) other.disabled = true;
      snd.ok();
      setTimeout(() => box.isConnected && speak(noStop(means[0])), EFFECT * 1000);
      done();
    });
    return b;
  });
  box.append(
    koreanTitle("무슨 뜻일까요?", "What does it mean?"),
    ...[lessonPicture(word)].filter(Boolean),
    inEnglish(says),
    idiomLine(word),
    el("div", { class: "ways-said meanings" }, ...buttons),
  );
}
function idiomScreen(box, { word, means, when }) {
  box.append(
    koreanTitle("이런 뜻이에요", "This is what it means"),
    ...[lessonPicture(noStop(means[0]))].filter(Boolean),
    idiomLine(word),
    lineButton(means, "said-line idiom-means", () => speak(noStop(means[0]))),
    lineButton(when, "idiom-when"),
  );
}
function talkScreen(box, { means, talk }) {
  box.append(
    koreanTitle("이렇게 말해요", "This is how people say it"),
    ...[lessonPicture(noStop(means[0]))].filter(Boolean),
    el("div", { class: "talk-lines" }, ...talk.map(line => lineButton(line, "talk-line"))),
    inBoth(["눌러서 들어 보세요.", "Tap each one to hear it."], "lesson-text lesson-ask"),
  );
}
function realScreen(box, { ask, lines }, { wait, done }) {
  const why = el("div", { class: "real-why", "aria-live": "polite" });
  wait();
  let open = true;
  const buttons = lines.map(line => {
    const b = lineButton(line.say, "talk-line", () => {
      if (!open) return speak(noBrackets(line.say[0]));
      why.replaceChildren(inBoth(line.why));
      if (!line.yes) {
        b.classList.add("wrong");
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      both.classList.remove("unanswered");
      snd.ok();
      setTimeout(() => box.isConnected && speak(noBrackets(line.say[0])), EFFECT * 1000);
      done();
    });
    return b;
  });
  const both = el("div", { class: "real-lines unanswered" }, ...buttons);
  box.append(
    koreanTitle(...ask),
    inBoth(["하나는 관용어이고, 하나는 낱말 뜻 그대로예요.", "One is the idiom. The other means just what it says."]),
    both,
    why,
  );
}
function whichIdiom(box, { word, say }, { lesson, first, wait, done }) {
  const right = lesson.answers[lesson.idioms.findIndex(q => q.word === word)];
  let open = true;
  wait();
  const buttons = shuffle(lesson.answers).map(text => {
    const b = el("button", { class: "btn", lang: "ko" }, text);
    b.onclick = () => {
      if (!open) return speak(word);
      first[word] ??= text === right;
      if (text !== right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      for (const other of buttons) if (other !== b) other.disabled = true;
      why.style.visibility = "";
      snd.ok();
      setTimeout(() => box.isConnected && speak(word), EFFECT * 1000);
      done();
    };
    return b;
  });
  const why = inBoth(lesson.idioms.find(q => q.word === word).means, "lesson-text lesson-ask");
  why.style.visibility = "hidden";
  box.append(
    koreanTitle("어떤 말이 어울릴까요?", "Which one fits?"),
    lineButton(say, "talk-line"),
    el("div", { class: "ways-said idiom-choices" + (lesson.long ? " long" : "") }, ...buttons),
    why,
  );
}

// One right answer among a few buttons. finish: what happens then. It's given the button. tried: told whether each answer is right.
function pickOne(buttons, isRight, { wait, done }, finish, tried = () => {}) {
  let open = true;
  wait();
  buttons.forEach(b => {
    b.onclick = () => {
      if (!open) return;
      const right = isRight(b);
      tried(right);
      if (!right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      for (const other of buttons) if (other !== b) other.disabled = true;
      snd.ok();
      finish(b);
      done();
    };
  });
}
const sayNext = (box, text) => setTimeout(() => box.isConnected && speak(text), EFFECT * 1000);
// A proverb with a word left out.
function finishScreen(box, { say, choices }, { lesson, wait, done }) {
  const [before, right, after] = inPieces(say),
    word = noBrackets(say),
    { says } = lesson.idioms.find(q => q.word === word),
    line = idiomLine(word),
    gap = el("p", { class: "gap-line", lang: "ko" }, before, el("span", { class: "gap" }), after),
    buttons = choices.map(text => el("button", { class: "choice ending", lang: "ko" }, text)),
    tray = el("div", { class: "choices" }, ...buttons);
  line.style.display = "none";
  pickOne(buttons, b => b.textContent === right, { wait, done }, () => {
    gap.style.display = tray.style.display = "none";
    line.style.display = "";
    sayNext(box, word);
  });
  box.append(
    koreanTitle("속담을 완성해 보세요", "Finish the proverb"),
    ...[lessonPicture(word)].filter(Boolean),
    inEnglish(says),
    el("div", { class: "lesson-tray fill" }, gap, tray, line),
  );
}
// Sentences or words to tap and compare, with their pictures if they have any.
function cardsScreen(box, { title, text, cards, ask }) {
  const pictures = cards.map(q => lessonPicture(q.drawn ? drawnAs(q) : q.pic));
  box.append(
    koreanTitle(...title),
    ...(text ? [inBoth(text)] : []),
    el(
      "div",
      { class: pictures[0] ? "challenge-cards" : "talk-lines plain", style: `--n: ${cards.length}` },
      ...cards.map((q, i) => {
        const b = lineButton([q.say, q.means], pictures[0] ? "challenge-card" : "talk-line", () => speak(heardAs(q)));
        if (pictures[i]) b.prepend(pictures[i]);
        return b;
      }),
    ),
    inBoth(ask || ["눌러서 들어 보세요.", "Tap each one to hear it."], "lesson-text lesson-ask"),
  );
}
// What goes with what: each row has something on the left and what it leads to on the right.
function rowsScreen(box, { title, text, rows, note }) {
  const cell = ([korean, english]) => el("div", { class: "both" }, el("p", { lang: "ko" }, ...pinkIn(korean.replace(/ (?=[⭕❌])/g, "\u00a0"))), inEnglish(english)); // a tick or cross stays with its word
  box.append(
    koreanTitle(...title),
    ...(text ? [inBoth(text)] : []),
    el("div", { class: "rule-rows" }, ...rows.map(([left, right]) => el("div", { class: "rule-row" }, cell(left), el("i", { "aria-hidden": "true" }, "→"), cell(right)))),
    ...(note ? [inBoth(note, "lesson-text lesson-ask")] : []),
  );
}
function gapScreen(box, { because, scored, say, choices, why, ...q }, { first, wait, done }) {
  const [before, right, after] = inPieces(say),
    picture = lessonPicture(q.drawn ? drawnAs({ say }) : q.pic),
    line = lineButton([say], "said-line sentence-line", () => speak(heardAs({ ...q, say }))),
    reason = el("div", { class: "real-why", "aria-live": "polite" }),
    gap = el("p", { class: "gap-line", lang: "ko" }, before, el("span", { class: "gap" }), after),
    buttons = choices.map(text => el("button", { class: "choice ending", lang: "ko" }, text)),
    tray = el("div", { class: "choices" }, ...buttons);
  line.style.display = "none";
  pickOne(
    buttons,
    b => b.textContent === right,
    { wait, done },
    () => {
      gap.style.display = tray.style.display = "none";
      line.style.display = "";
      reason.replaceChildren(inBoth(why));
      sayNext(box, heardAs({ ...q, say }));
    },
    ok => scored && (first[q.word] ??= ok),
  );
  box.append(
    koreanTitle(...(scored ? ["어느 것이 맞을까요?", "Which one is right?"] : ["여러분 차례예요!", "Your turn!"])),
    ...(because ? [inBoth(because)] : []),
    ...[picture].filter(Boolean),
    inEnglish(q.means),
    el("div", { class: "lesson-tray fill" }, gap, tray, line),
    reason,
  );
}
function findScreen(box, { title, text, words }, { wait, done }) {
  const why = el("div", { class: "real-why", "aria-live": "polite" });
  let left = words.filter(q => q.yes).length;
  wait();
  box.append(
    koreanTitle(...title),
    inBoth(text),
    el(
      "div",
      { class: "challenge-cards", style: `--n: ${words.length}` },
      ...words.map(q => {
        const b = lineButton([q.word, clean(lessonWord(q.word).english)], "challenge-card", () => {
          speak(q.word);
          why.replaceChildren(inBoth(q.why));
          if (!q.yes) {
            b.classList.add("wrong");
            return shake(b);
          }
          if (b.classList.contains("right")) return;
          b.classList.add("right");
          if (!--left) done();
        });
        b.prepend(lessonPicture(q.word));
        return b;
      }),
    ),
    why,
  );
}
function rootScreen(box, { root, hanja, words, means, not }, { wait, done }) {
  const little = root + (bottomOf(root) ? "은" : "는"),
    why = el("div", { class: "real-why", "aria-live": "polite" }),
    buttons = shuffle([means, ...not]).map(choice => lineButton(choice, "btn", null));
  pickOne(buttons, b => b.querySelector("b").textContent === means[0], { wait, done }, b => {
    why.replaceChildren(inBoth([`${little} 한자로 ${hanja}${bottomOf(root) ? "이에요" : "예요"}. ‘${means[0]}’${bottomOf(means[0]) ? "이라는" : "라는"} 뜻이에요.`, `This ${root} comes from ${hanja}, which means “${means[1]}”.`]));
    sayNext(box, means[0]);
    b.onclick = () => speak(means[0]);
  });
  box.append(
    koreanTitle(`${little} 무슨 뜻일까요?`, `What does ${root} mean?`),
    inBoth(["눌러서 들어 보고, 뜻을 맞혀 보세요.", "Tap to hear them, then work out what it means."]),
    el("div", { class: "talk-lines plain" }, ...words.map(q => lineButton(q, "talk-line"))),
    el("div", { class: "ways-said meanings roots" }, ...buttons),
    why,
  );
}
function newWordScreen(box, { word, drawn, hint, means, not }, { first, wait, done }) {
  const picture = drawn && lessonPicture(word),
    buttons = shuffle([means, ...not]).map(choice => lineButton(choice, "btn", null));
  // It would give the answer away.
  if (picture) picture.style.visibility = "hidden";
  pickOne(
    buttons,
    b => b.querySelector("b").textContent === means[0],
    { wait, done },
    b => {
      if (picture) picture.style.visibility = "";
      sayNext(box, word);
      b.onclick = () => speak(means[0]);
    },
    ok => (first[word] ??= ok),
  );
  box.append(
    koreanTitle("새 낱말이에요. 무슨 뜻일까요?", "A new word! What does it mean?"),
    ...[picture].filter(Boolean),
    idiomLine(word),
    inBoth(hint),
    el("div", { class: "ways-said meanings" }, ...buttons),
  );
}
// Something true, something to say or something to act out. There's no wrong answer.
function sayOneScreen(box, { title, text, words }, { wait, done }) {
  const place = el("div", { class: "lesson-tray" });
  wait();
  box.append(
    koreanTitle(...title),
    inBoth(text),
    el(
      "div",
      { class: "mine-words people" + (words[0].label ? " labels" : "") },
      ...words.map(({ word, pic: name = word, label, say, means }) => {
        const b = el("button", { "aria-label": label || name, lang: "ko" }, label ? el("b", {}, label) : lessonPicture(name));
        b.onclick = () => {
          for (const other of b.parentNode.children) other.classList.toggle("right", other === b);
          place.replaceChildren(lineButton([say, means], "talk-line"));
          speak(noBrackets(say));
          done();
        };
        return b;
      }),
    ),
    place,
  );
}
const CHALLENGE_SCREENS = {
  idioms: idiomsScreen,
  guess: guessScreen,
  idiom: idiomScreen,
  talk: talkScreen,
  real: realScreen,
  finish: finishScreen,
  which: whichIdiom,
  people: sayOneScreen,
  cards: cardsScreen,
  rule: rowsScreen,
  gap: gapScreen,
  sort: findScreen,
  root: rootScreen,
  word: newWordScreen,
  mine: sayOneScreen,
};
