// Pages are drawn one at a time, because several big canvases at once is too much for a phone.
async function makePdf(pages) {
  const enc = new TextEncoder(),
    parts = [],
    at = [];
  let size = 0;
  const put = d => {
    const b = typeof d === "string" ? enc.encode(d) : d;
    parts.push(b);
    size += b.length;
  };
  const obj = (n, head, body) => {
    at[n] = size;
    put(`${n} 0 obj\n${head}\n`);
    if (body) {
      put("stream\n");
      put(body);
      put("\nendstream\n");
    }
    put("endobj\n");
  };
  put("%PDF-1.4\n");
  obj(1, "<</Type/Catalog/Pages 2 0 R>>");
  obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${3 + i * 3} 0 R`).join(" ")}]>>`);
  for (const [i, make] of pages.entries()) {
    const x = make(),
      c = x.canvasEl;
    if (pages.length > 1) x.put(`${i + 1} / ${pages.length}`, 196, 293, 3, { color: "#999", align: "right" });
    const n = 3 + i * 3,
      jpg = new Uint8Array(await (await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.92))).arrayBuffer()),
      draw = enc.encode("q 595.28 0 0 841.89 0 0 cm /I Do Q");
    obj(
      n,
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Contents ${n + 1} 0 R/Resources<</XObject<</I ${n + 2} 0 R>>>>>>`,
    );
    obj(n + 1, `<</Length ${draw.length}>>`, draw);
    obj(
      n + 2,
      `<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>`,
      jpg,
    );
    c.width = c.height = 0;
  }
  const start = size;
  put(
    `xref\n0 ${at.length}\n0000000000 65535 f \n` +
      at
        .slice(1)
        .map(o => String(o).padStart(10, "0") + " 00000 n \n")
        .join("") +
      `trailer\n<</Size ${at.length}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF\n`,
  );
  return new Blob(parts, { type: "application/pdf" });
}
// Makes a PDF and saves it. pages gets the pictures ready, then returns a function for each page.
async function savePdf(title, kind, status, pages) {
  status.textContent = "Making worksheet…";
  try {
    bunny ??= await loadPic({ img: drawing("games/bunny") }).catch(() => null);
    const data = await makePdf(await pages());
    const filename = `${title.replace(/[^\p{L}\p{N} -]/gu, "").trim() || "Korean words"} ${kind}.pdf`;
    status.textContent = "";
    const a = el("a", { href: URL.createObjectURL(data), download: filename });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 600000); // iPads ask before saving, so keep it available
  } catch (e) {
    console.error(e);
    status.textContent = "The worksheet couldn't be made. Check your connection, then reload the page and try again.";
  }
}
function worksheet(set, kind, status) {
  const sheet = SHEETS[kind],
    title = clean(set.title) || "Korean words";
  return savePdf(title, sheet.name.toLowerCase(), status, async () => {
    const rows = await Promise.all(
      set.pairs.filter(ready).map(async p => ({ word: clean(p.word), emoji: p.emoji, im: await loadPic(p) })),
    );
    return sheet.make(title, rows, setLink(set));
  });
}
const homework = (id, status) =>
  savePdf(lessonAt(id).name, "homework", status, async () => {
    const [needed, pages] = LESSONS[id]
      ? [homeworkWords(HOMEWORK[id]), homeworkPages]
      : SENTENCE_LESSONS[id]
        ? [sentenceHomeworkWords(SENTENCE_HOMEWORK[id]), sentenceHomeworkPages]
        : [challengeHomeworkWords(id), challengeHomeworkPages];
    const words = await Promise.all(
      needed.map(async word => {
        const p = lessonWord(word);
        return [word, { ...p, word, im: await loadPic(p) }];
      }),
    );
    return pages(id, Object.fromEntries(words));
  });
// A list to print from. groups: a heading and its buttons for each. status: where it says how it's going.
function printList(title, groups, status) {
  const list = el("div", { class: "print-groups" }, ...groups.flatMap(([name, buttons]) => [name && el("h3", {}, name), el("div", { class: "print-tiles" }, ...buttons)])),
    d = el("dialog", { class: "light print-list" }, el("h2", {}, title), list, el("div", { class: "row" }, status, el("button", { class: "btn main", onclick: () => d.close() }, "Close")));
  openWindow(d);
  list.scrollTop = 0; // it can start where the first button is, under the heading
  return d;
}
// The sets in a level, to choose what to print. last: the one to come back to, if there is one.
function chooseSet(level, last) {
  let back;
  const tile = s => {
    const [name, sounds] = titleParts(s),
      b = el(
        "button",
        {
          class: "btn",
          onclick: () => {
            d.close();
            chooseSheet(s, () => chooseSet(level, s));
          },
        },
        pic(coverOf(s)),
        el("span", {}, name, ...(sounds ? [" ", el("span", { lang: "ko" }, sounds)] : [])),
      );
    if (s === last) back = b;
    return b;
  };
  const groups = inGroups(setsAt(level)),
    d = printList(
      "Choose a word set to print",
      groups.map(({ name, sets }) => [name || (groups.length > 1 ? "Other sets" : ""), sets.map(tile)]),
    );
  back?.scrollIntoView({ block: "center" });
  back?.focus({ preventScroll: true });
}
// back: goes back to the list of sets, if that's where it was opened from.
function chooseSheet(set, back) {
  const words = set.pairs.filter(ready).map(p => clean(p.word)),
    sheets = sheetsFor(words),
    status = el("p", { role: "status" });
  const buttons = sheets.map(([kind, s]) =>
    el(
      "button",
      {
        class: "btn",
        disabled: words.length < s.min,
        onclick: async () => {
          buttons.forEach(b => (b.disabled = true));
          await worksheet(set, kind, status);
          buttons.forEach((b, i) => (b.disabled = words.length < sheets[i][1].min));
        },
      },
      s.name,
      el("small", {}, words.length < s.min ? `Needs at least ${s.min} words` : s.how),
    ),
  );
  const d = el(
    "dialog",
    { class: "light" },
    el("div", { class: "sheets-for" }, pic(coverOf(set)), el("h2", {}, set.title)),
    el("div", { class: "list" }, ...buttons),
    status,
    el(
      "div",
      { class: "row" },
      back &&
        backButton("Word sets", () => {
          d.close();
          back();
        }),
      el("button", { class: "btn main", onclick: () => d.close() }, "Close"),
    ),
  );
  openWindow(d);
}
// The homework for the lessons on one tab of Learn. first: the lesson to start at, if there is one.
function chooseHomework(work, first) {
  let start;
  const groupOf = id => lessonAt(id).group,
    ids = Object.keys(work),
    status = el("p", { role: "status" });
  const sheet = id => {
    const { name, letter, colour } = lessonAt(id),
      tile = letterTile(letter);
    tile.style.setProperty("--c", colour);
    const b = el(
      "button",
      {
        class: "btn",
        onclick: async () => {
          const buttons = [...d.querySelectorAll("button")];
          buttons.forEach(b => (b.disabled = true));
          await homework(id, status);
          buttons.forEach(b => (b.disabled = false));
        },
      },
      tile,
      el("span", {}, name),
    );
    if (id === first) start = b;
    return b;
  };
  const groups = [...new Set(ids.map(groupOf))].map(group => [group, ids.filter(id => groupOf(id) === group).map(sheet)]),
    d = printList("Homework to print", groups, status);
  start?.scrollIntoView({ block: "center" });
  start?.focus({ preventScroll: true });
}
