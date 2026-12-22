/* ---------- editor ---------- */
function edit(set) {
  view = "edit";
  busySet = set;
  let active = null,
    timer,
    trash = [];
  const status = el("span", { id: "status", role: "status" }, "Changes save automatically");
  const flush = async () => {
    clearTimeout(timer);
    const ok = await save(set);
    status.textContent = ok ? "Saved" : "Not saved. Check your connection.";
    if (ok) trash.splice(0).forEach(dropAsset);
  };
  const touch = () => {
    status.textContent = "Saving…";
    clearTimeout(timer);
    timer = setTimeout(flush, 250);
  };
  const list = el("ul", { class: "pairs" });
  const setPic = async (pair, file, max) => {
    let url;
    const old = pair.asset;
    try {
      url = await readPicture(file, max);
    } catch {
      ask(`“${file.name}” couldn't be opened as a picture. Try a JPG or PNG.`);
      return false;
    }
    status.textContent = "Adding picture…";
    try {
      await setPicData(pair, url);
      if (old) trash.push(old);
      return true;
    } catch (e) {
      console.error(e);
      status.textContent = "Picture not added";
      ask("The picture couldn't be uploaded. Check your connection and try again.");
      return false;
    }
  };
  async function addMany(files) {
    set.pairs = set.pairs.filter(p => p.word || hasPic(p));
    for (const f of files) {
      const p = makePair(),
        nm = clean(f.name.replace(/\.[^.]+$/, ""));
      if (/[가-힣]/.test(nm)) p.word = nm;
      if (await setPic(p, f)) set.pairs.push(p);
    }
    draw();
    touch();
  }
  function rowFor(pair) {
    const li = el("li", { class: "pair" });
    const choose = el("button", {
      class: "choose",
      type: "button",
      "aria-label": "Choose picture",
      onclick: () =>
        pickFiles("image/*", false, async ([f]) => {
          if (await setPic(pair, f)) refresh(true);
        }),
    });
    const word = el("input", {
      class: "word",
      value: pair.word,
      lang: "ko",
      placeholder: "사과",
      autocomplete: "off",
      oninput: e => {
        pair.word = e.target.value;
        state();
        check();
        touch();
      },
    });
    const emoji = el("input", {
      class: "emoji",
      value: pair.emoji,
      autocomplete: "off",
      oninput: e => {
        pair.emoji = e.target.value.trim();
        if (pair.emoji) {
          if (pair.asset) trash.push(pair.asset);
          pair.img = pair.asset = "";
        }
        show();
        touch();
      },
    });
    const wf = el("label", { class: "field" }, "Korean word", word);
    const state = () => {
      const started = clean(pair.word) || hasPic(pair);
      li.classList.toggle("todo", !!started && !ready(pair));
      wf.setAttribute("data-todo", clean(pair.word) ? "Add a picture or emoji" : "Add the word");
    };
    const show = () => {
      const has = hasPic(pair);
      choose.classList.toggle("has", !!has);
      choose.replaceChildren(has ? pic(pair) : "Add picture");
      state();
    };
    const sentence = el("input", {
        value: pair.sentence || "",
        lang: "ko",
        placeholder: "저는 사과를 먹어요",
        autocomplete: "off",
        oninput: e => {
          pair.sentence = e.target.value;
          check();
          touch();
        },
      }),
      hint = el("span");
    const check = () => {
      const w = clean(pair.word),
        t = clean(pair.sentence);
      hint.textContent =
        "Sentence (optional)" +
        (t && w && !t.includes(w) ? `. Include “${w}” exactly as written to use it in Complete the sentence.` : "");
    };
    const refresh = s => {
      emoji.value = pair.emoji;
      show();
      if (s) touch();
    };
    li.append(
      choose,
      wf,
      el("label", { class: "field" }, "or emoji", emoji),
      el(
        "button",
        {
          class: "btn",
          type: "button",
          "aria-label": "Remove this pair",
          onclick: () => {
            if (pair.asset) trash.push(pair.asset);
            set.pairs = set.pairs.filter(p => p !== pair);
            li.remove();
            touch();
          },
        },
        "Remove",
      ),
      el("label", { class: "field sentence" }, hint, sentence),
    );
    check();
    const me = (li.me = { pair, refresh });
    li.addEventListener("focusin", () => (active = me));
    li.addEventListener("pointerdown", () => (active = me));
    li.addEventListener("dragover", e => {
      e.preventDefault();
      li.classList.add("over");
    });
    li.addEventListener("dragleave", () => li.classList.remove("over"));
    li.addEventListener("drop", async e => {
      e.preventDefault();
      e.stopPropagation();
      li.classList.remove("over");
      const f = [...e.dataTransfer.files];
      if (f.length > 1) addMany(f);
      else if (f[0] && (await setPic(pair, f[0]))) refresh(true);
    });
    refresh();
    return li;
  }
  const draw = () => list.replaceChildren(...set.pairs.map(rowFor));
  editing = {
    paste: async f => {
      active = document.activeElement?.closest(".pair")?.me || active;
      if (active && set.pairs.includes(active.pair)) {
        const a = active;
        if (await setPic(a.pair, f)) a.refresh(true);
      } else addMany([f]);
    },
  };
  const diagram = el("section", { class: "diagram" });
  function drawDiagram() {
    const d = set.diagram,
      has = d && srcOf(d);
    const choose = () =>
      pickFiles("image/*", false, async ([f]) => {
        const n = { points: d?.points || [] };
        if (await setPic(n, f, 1200)) {
          if (d?.asset) trash.push(d.asset);
          set.diagram = { img: n.img, asset: n.asset, points: n.points };
          drawDiagram();
          touch();
        }
      });
    diagram.replaceChildren(
      el("h2", {}, "Labelled diagram (optional)"),
      el(
        "p",
        { class: "hint" },
        has
          ? "Tap the picture to mark a place, then type its Korean word. The game needs at least 2 places."
          : "Add one picture, such as a body or a classroom, and mark the places to name.",
      ),
    );
    if (!has) return diagram.append(el("button", { class: "btn", onclick: choose }, "Add diagram picture"));
    const box = el(
      "div",
      {
        class: "dots",
        onclick: e => {
          const r = box.getBoundingClientRect();
          d.points.push({
            x: +((e.clientX - r.x) / r.width).toFixed(4),
            y: +((e.clientY - r.y) / r.height).toFixed(4),
            word: "",
          });
          drawDiagram();
          touch();
          diagram.querySelector("li:last-child input").focus();
        },
      },
      el("img", { src: srcOf(d), alt: "Diagram picture", draggable: false }),
    );
    d.points.forEach((q, i) => {
      const t = el("span", { class: "dot" }, String(i + 1));
      t.style.left = q.x * 100 + "%";
      t.style.top = q.y * 100 + "%";
      box.append(t);
    });
    diagram.append(
      box,
      el(
        "ul",
        { class: "labels" },
        ...d.points.map((q, i) =>
          el(
            "li",
            {},
            el("span", { class: "dot" }, String(i + 1)),
            el("input", {
              value: q.word,
              lang: "ko",
              "aria-label": "Word for place " + (i + 1),
              autocomplete: "off",
              oninput: e => {
                q.word = e.target.value;
                touch();
              },
            }),
            el(
              "button",
              {
                class: "btn",
                onclick: () => {
                  d.points.splice(i, 1);
                  drawDiagram();
                  touch();
                },
              },
              "Remove",
            ),
          ),
        ),
      ),
      el(
        "div",
        { class: "row" },
        el("button", { class: "btn", onclick: choose }, "Change picture"),
        el(
          "button",
          {
            class: "btn",
            onclick: async () => {
              if (!(await ask("Remove the diagram picture and its words?", "Remove"))) return;
              if (d.asset) trash.push(d.asset);
              set.diagram = null;
              drawDiagram();
              touch();
            },
          },
          "Remove diagram",
        ),
      ),
    );
  }
  drawDiagram();
  const opt = (label, key, choices) =>
    el(
      "label",
      { class: "field" },
      label,
      el(
        "select",
        {
          onchange: e => {
            set[key] = key === "perRound" ? +e.target.value : e.target.value;
            touch();
          },
        },
        ...choices.map(([v, t]) => el("option", { value: v, selected: set[key] == v }, t)),
      ),
    );
  const leave = fn => async () => {
    await flush();
    fn();
  };
  draw();
  app.replaceChildren(
    el(
      "div",
      { class: "page" },
      el(
        "div",
        { class: "head slim" },
        el("h1", {}, "Edit set"),
        el(
          "div",
          { class: "side" },
          styleButton(),
          el("button", { class: "btn main", onclick: leave(() => home()) }, "Done"),
        ),
      ),
      warn(),
      el(
        "div",
        { class: "sheet light" },
        el(
          "div",
          { class: "opts" },
          el(
            "label",
            { class: "field" },
            "Set name",
            el("input", {
              value: set.title,
              oninput: e => {
                set.title = e.target.value;
                touch();
              },
            }),
          ),
          opt("Words per round", "perRound", [
            [4, "4"],
            [6, "6"],
            [8, "8"],
          ]),
          opt("Game speed", "speed", [
            ["slow", "Slow"],
            ["medium", "Medium"],
            ["fast", "Fast"],
          ]),
        ),
        el(
          "p",
          { class: "hint" },
          "Tap a picture box to choose or take a photo. On a computer you can also drag or paste a picture onto a row. Pictures named in Korean, like 사과.jpg, fill in their own word.",
        ),
        list,
        el(
          "div",
          { class: "row" },
          el(
            "button",
            {
              class: "btn main",
              onclick: () => {
                const p = makePair();
                set.pairs.push(p);
                const li = rowFor(p);
                list.append(li);
                $(".word", li).focus();
                touch();
              },
            },
            "Add pair",
          ),
          el("button", { class: "btn", onclick: () => pickFiles("image/*", true, addMany) }, "Add several pictures"),
          el(
            "button",
            {
              class: "btn",
              onclick: async () => {
                if (
                  await ask(
                    `Delete “${set.title}” and its ${set.pairs.length} pairs? This can't be undone.`,
                    "Delete set",
                  )
                ) {
                  clearTimeout(timer);
                  await drop(set);
                  home();
                }
              },
            },
            "Delete set",
          ),
          status,
        ),
        diagram,
      ),
    ),
  );
  scrollTo(0, 0);
}
addEventListener("paste", e => {
  const f = [...(e.clipboardData?.files || [])].find(f => f.type.startsWith("image/"));
  if (editing && f) {
    e.preventDefault();
    editing.paste(f);
  }
});
for (const t of ["dragover", "drop"]) addEventListener(t, e => e.preventDefault());
