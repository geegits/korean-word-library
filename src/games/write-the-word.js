/* ---------- Write the word ---------- */
const WRITE_HINTS = {
  order: n => `Not yet! Stroke ${n} comes first.`,
  backwards: () => "Other way! Start at the dot.",
  missed: () => "Nearly! Follow the arrow.",
};
const SHOW_AFTER = 5; // seconds without writing, before the next stroke is shown
const pathOf = points => "M" + points.map(p => p.map(n => n.toFixed(1)).join(" ")).join("L");
// Writes one syllable at a time in a big square. Strokes must be in order and go the right way, but needn't be neat: each one is
// tidied up once it's right.
function writeGame(g) {
  let way = 0; // how ㅈ and ㅊ are shown: 0 as Korean schools teach them, or 1 with the bar on its own
  run(g, p => {
    const syls = syllables(p.word),
      chips = syls.map(s => el("div", { class: "syl", lang: "ko" }, s)),
      hint = el("p", { class: "tell", role: "status" }),
      show = el("button", { class: "btn", onclick: () => !g.paused && !done && !drawn && demo(next) }, "👀 Show me"),
      either = el("div", { class: "either" }), // ㅈ: 2 or 3 strokes
      paper = svgEl('<svg viewBox="0 0 100 100"></svg>', "paper"),
      svg = $("svg", paper);
    let at = 0, // which syllable
      next = 0, // which of its strokes
      strokes = [],
      drawn = null, // the points of the stroke being written
      idle = 0,
      done = false;
    const line = (points, cls) => `<path class="${cls}" d="${pathOf(points)}"/>`;
    const draw = () => {
      const now = strokes[next],
        thin = strokes.length > 9 || /[ㄲㄸㅃㅆㅉ]/.test(letters(syls[at])[0]) ? "thin" : "";
      let html = `<path class="cross" d="M50 2V98M2 50H98"/><g class="${thin}">`;
      strokes.forEach((s, i) => i >= next && (html += line(s.points, "ghost")));
      strokes.forEach((s, i) => i < next && (html += line(s.points, `ink part-${s.part}`)));
      if (now) {
        const { points } = now,
          [x, y] = points[0],
          all = evenly(points, 30),
          [tx, ty] = all[28],
          [fx, fy] = all[25],
          turn = (Math.atan2(ty - fy, tx - fx) * 180) / Math.PI;
        html +=
          line(points, "now") +
          line(points, "way") +
          `<path class="tip" d="M-2.6-2.6L1 0-2.6 2.6" transform="translate(${tx} ${ty})rotate(${turn})"/>` +
          `<circle class="start" cx="${x}" cy="${y}" r="4.6"/><text x="${x}" y="${y}" dy=".36em">${next + 1}</text>`;
      }
      const e = now?.either;
      either.hidden = !e;
      if (e)
        either.replaceChildren(
          el("b", { lang: "ko" }, e.letter),
          ...e.both.flatMap((strokes, i) => [
            i ? "or" : "",
            el("button", { "aria-pressed": String(i === e.way), "aria-label": `${strokes.length} strokes`, onclick: () => choose(i) }, strokes.length),
          ]),
          "strokes",
        );
      svg.innerHTML = html + '</g><g class="demo"></g><path class="trace"/>';
      chips.forEach((c, i) => {
        c.classList.toggle("now", i === at && !done);
        c.classList.toggle("written", i < at || done);
      });
    };
    // Each one gets a new group, as the fade at the end of the last would hide this one too.
    const stopDemo = () => {
      idle = 0;
      const old = $(".demo", svg),
        group = old.cloneNode();
      old.replaceWith(group);
      return group;
    };
    // Shows strokes being written, one after another.
    const demo = (from, to = strokes.length) => {
      const group = stopDemo();
      group.innerHTML = strokes
        .slice(from, to)
        .map(s => `<path pathLength="1" d="${pathOf(s.points)}"/>`)
        .join("");
      let wait = 0;
      [...group.children].forEach((path, i) => {
        const time = 350 + lengthOf(strokes[from + i].points) * 9;
        path.animate([{ strokeDashoffset: 1.01 }, { strokeDashoffset: 0 }], {
          duration: time,
          delay: wait,
          fill: "both",
          easing: "ease-in-out",
        });
        wait += time + 150;
        idle -= (time + 150) / 1000;
      });
      group.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, delay: wait + 300, fill: "forwards" });
    };
    // Changes every ㅈ and ㅊ that's still to be written.
    const change = to => {
      way = to;
      for (let i = next; i < strokes.length; i++) if (strokes[i].either && strokes[i].either.way !== way) strokes = otherWay(strokes, i);
    };
    const choose = to => {
      if (g.paused || done || drawn) return;
      change(to);
      hint.textContent = "";
      idle = 0;
      draw();
    };
    const begin = () => {
      strokes = strokesOf(syls[at]);
      next = 0;
      change(way);
      next = idle = 0;
      draw();
    };
    const place = (x, y) => {
      const { a, d, e, f } = svg.getScreenCTM();
      return [(x - e) / a, (y - f) / d];
    };
    paper.addEventListener("pointerdown", () => {
      if (g.paused || done) return;
      stopDemo();
      hint.textContent = "";
    });
    followDrag(paper, {
      free: () => !g.paused && !done && next < strokes.length,
      lift: () => {
        drawn = [];
      },
      move: (dx, dy, x, y) => {
        if (!drawn.length) drawn.push(place(x - dx, y - dy));
        drawn.push(place(x, y));
        $(".trace", svg).setAttribute("d", pathOf(drawn));
      },
      end: at => {
        const path = drawn;
        drawn = null;
        idle = 0;
        $(".trace", svg).removeAttribute("d");
        if (at && path.length > 1 && !g.paused) write(checkStroke(path, strokes, next));
      },
    });
    function write(result) {
      // Carries on the way the student writes it.
      if (result === "other") {
        change(1 - way);
        result = "right";
      }
      if (result !== "right") {
        // Untidy writing doesn't cost the point, as the order was right.
        if (result === "missed") snd.no();
        else miss(g, p);
        hint.textContent = WRITE_HINTS[result](next + 1);
        shake(paper);
        demo(next, next + 1);
        return;
      }
      next++;
      hint.textContent = "";
      snd.drop();
      draw();
      if (next < strokes.length) return;
      if (at < syls.length - 1) {
        g.after(500, () => {
          at++;
          begin();
        });
        return;
      }
      done = true;
      draw();
      paper.classList.add("good");
      show.disabled = true;
      hit(g, p);
      speak(p.word);
      g.after(1700, g.nextWord);
    }
    g.stage.className = "write";
    g.stage.replaceChildren(
      el("div", { class: "to-write" }, pic(p), el("div", { class: "syls" }, ...chips)),
      paper,
      el("div", { class: "write-help" }, either, hint, show),
    );
    begin();
    speak(p.word);
    g.step = dt => {
      if (!done && !drawn && next < strokes.length && (idle += dt) > SHOW_AFTER) demo(next, next + 1);
    };
  });
}
