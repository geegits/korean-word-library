const $ = (s, r = document) => r.querySelector(s);
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props))
    k.startsWith("on")
      ? e.addEventListener(k.slice(2), v)
      : k in e && typeof v !== "string"
        ? (e[k] = v)
        : v != null && e.setAttribute(k, v);
  if ("value" in props) e.value = props.value;
  e.append(...kids.filter(k => k != null));
  return e;
}
const clean = s =>
  String(s || "")
    .normalize("NFC")
    .trim();
const LEVELS = ["1", "2", "3", "4", "5", "6", "7", "general"];
const levelName = level => (level === "general" ? "General" : "Level " + level);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const hasPic = p => !!(p.asset || clean(p.emoji));
const ready = p => !!clean(p.word) && hasPic(p);
const started = p => !!clean(p.word) || hasPic(p);
// Distraction words are only ever wrong answers. They need a word, but not a picture.
const extras = s => s.distractors || [];
const todo = s =>
  s.pairs.filter(p => started(p) && !ready(p)).length + extras(s).filter(p => hasPic(p) && !clean(p.word)).length;
const EMOJI_END =
  /\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[0-9#*]\ufe0f?\u20e3)[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\ufe0f\u200d\u20e3]*)\s*$/u;

// Suggested pictures for common words
const IDEAS = new Map(
  "사과🍎 바나나🍌 딸기🍓 포도🍇 수박🍉 복숭아🍑 오렌지🍊 귤🍊 레몬🍋 배🍐 파인애플🍍 체리🍒 망고🥭 키위🥝 토마토🍅 당근🥕 옥수수🌽 감자🥔 고구마🍠 양파🧅 마늘🧄 버섯🍄 오이🥒 고추🌶️ 빵🍞 밥🍚 우유🥛 물💧 주스🧃 계란🥚 달걀🥚 치즈🧀 고기🥩 김밥🍙 라면🍜 국수🍜 피자🍕 햄버거🍔 케이크🍰 사탕🍬 초콜릿🍫 과자🍪 아이스크림🍦 떡🍡 강아지🐶 개🐕 고양이🐱 토끼🐰 곰🐻 돼지🐷 호랑이🐯 원숭이🐵 물고기🐟 사자🦁 코끼리🐘 기린🦒 말🐴 소🐮 양🐑 염소🐐 닭🐔 병아리🐥 오리🦆 새🐦 펭귄🐧 개구리🐸 거북이🐢 뱀🐍 쥐🐭 여우🦊 늑대🐺 판다🐼 코알라🐨 다람쥐🐿️ 고래🐳 상어🦈 문어🐙 게🦀 나비🦋 벌🐝 개미🐜 거미🕷️ 공룡🦖 악어🐊 엄마👩 아빠👨 아기👶 할머니👵 할아버지👴 가족👨‍👩‍👧 친구👫 선생님🧑‍🏫 의사🧑‍⚕️ 경찰👮 소방관🧑‍🚒 요리사🧑‍🍳 눈👁️ 코👃 입👄 귀👂 손✋ 발🦶 다리🦵 이🦷 머리💇 자동차🚗 차🚗 버스🚌 택시🚕 기차🚆 지하철🚇 비행기✈️ 배🚢 자전거🚲 오토바이🏍️ 트럭🚚 소방차🚒 구급차🚑 경찰차🚓 집🏠 학교🏫 병원🏥 은행🏦 공원🏞️ 바다🌊 산⛰️ 책📖 연필✏️ 가방🎒 가위✂️ 자📏 책상🪑 의자🪑 시계⏰ 전화📱 컴퓨터💻 텔레비전📺 우산☂️ 안경👓 모자🧢 옷👕 바지👖 치마👗 신발👟 양말🧦 장갑🧤 해☀️ 태양☀️ 달🌙 별⭐ 구름☁️ 비🌧️ 눈사람⛄ 무지개🌈 바람💨 번개⚡ 불🔥 꽃🌸 나무🌳 나뭇잎🍃 공⚽ 축구⚽ 농구🏀 야구⚾ 수영🏊 풍선🎈 선물🎁 인형🧸 하트❤️ 음악🎵 기타🎸 피아노🎹 행복해요😊 슬퍼요😢 화나요😠 무서워요😨 졸려요😴 아파요🤒 놀라요😲 추워요🥶 더워요🥵 하나1️⃣ 둘2️⃣ 셋3️⃣ 넷4️⃣ 다섯5️⃣ 빨간색🔴 파란색🔵 노란색🟡 초록색🟢 주황색🟠 보라색🟣 검은색⚫ 하얀색⚪ 갈색🟤"
    .split(" ")
    .map(x => {
      const m = x.match(EMOJI_END);
      return [x.slice(0, m.index), m[1]];
    })
    .reverse(),
);

let sets = [],
  rev = "",
  current = "",
  changed = false,
  newPictures = 0,
  past = [],
  lastKey = "",
  dirty = false,
  timer,
  saving = Promise.resolve(),
  stuck = false;
const set = () => sets.find(s => s.id === current);

/* ---------- talking to the server ---------- */
async function api(path, body) {
  let res;
  try {
    res = await fetch("/api/" + path, body === undefined ? {} : { method: "POST", headers: { "X-Editor": "1" }, body });
  } catch {
    throw Object.assign(
      new Error("The editor has stopped. Double-click “Edit words” in your project folder to start it again."),
      { offline: true },
    );
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Something went wrong."), { code: res.status });
  return data;
}
const say = (text, bad) => {
  $("#status").textContent = text;
  $("#status").className = bad ? "bad" : "";
};
function took(s) {
  rev = s.rev;
  changed = s.changed;
  newPictures = s.newPictures;
  if (s.published) published = s.published;
  newSounds = new Set(s.newSounds);
  $("#publish").disabled = !changed;
  drawNav();
}
// The letter a clue asks for, if it's about first letters: "ㄱ", or "Words that start with ㄱ".
function letterOf(clue) {
  const found = clean(clue).match(/[ㄱ-ㅎ]/g) || [];
  return found.length === 1 && (clean(clue).length === 1 || /start|begin|시작/i.test(clue)) ? found[0] : "";
}
const firstLetter = word =>
  "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"[Math.floor((clean(word).charCodeAt(0) - 0xac00) / 588)];
// The ids of the words that belong to a question. With auto, a clue about a first letter ticks them, now and as words are added.
function ticked(pairs, q) {
  const letter = q.auto && letterOf(q.clue);
  return pairs
    .filter(p => started(p) && (letter ? firstLetter(p.word) === letter : q.words.includes(p.id)))
    .map(p => p.id);
}
const tidy = p => ({
  id: p.id,
  word: clean(p.word),
  ...(p.asset ? { asset: p.asset } : { emoji: clean(p.emoji) }),
});
const forSaving = () =>
  sets.map(({ questions, pairs, distractors, diagram, ...s }) => ({
    ...s,
    title: clean(s.title) || "Untitled set",
    pairs: pairs
      .filter(p => started(p) || clean(p.sentence))
      .map(p => ({ ...tidy(p), ...(clean(p.sentence) ? { sentence: clean(p.sentence) } : {}) })),
    ...(questions?.some(q => clean(q.clue) || q.words.length)
      ? {
          questions: questions.map(q => ({
            id: q.id,
            clue: clean(q.clue),
            auto: q.auto,
            words: ticked(pairs, q),
          })),
        }
      : {}),
    ...(distractors?.some(started) ? { distractors: distractors.filter(started).map(tidy) } : {}),
    ...(diagram?.asset
      ? { diagram: { asset: diagram.asset, points: diagram.points.map(q => ({ ...q, word: clean(q.word) })) } }
      : {}),
  }));
function save() {
  clearTimeout(timer);
  return (saving = saving.then(async () => {
    if (!dirty || stuck) return !dirty;
    dirty = false;
    try {
      took(await api("sets", JSON.stringify({ rev, sets: forSaving() })));
      if (!dirty) say(changed ? "Saved. Not published yet" : "Saved");
      return true;
    } catch (e) {
      dirty = true;
      if (e.code === 409) {
        stuck = true;
        say("Not saved", true);
        if (
          await ask(
            "Your word sets were changed somewhere else, such as by Claude or in another tab. Load the latest version? Your last unsaved edit will be lost.",
            "Load latest",
            "Not yet",
          )
        ) {
          dirty = false;
          location.reload();
        }
        stuck = false;
      } else {
        say(e.message, true);
        timer = setTimeout(save, 3000);
      }
      return false;
    }
  }));
}
function touch() {
  dirty = true;
  say("Saving…");
  clearTimeout(timer);
  timer = setTimeout(save, 500);
  drawNav();
  questions.show?.();
}
addEventListener("pagehide", () => {
  if (dirty && !stuck)
    fetch("/api/sets", {
      method: "POST",
      keepalive: true,
      headers: { "X-Editor": "1" },
      body: JSON.stringify({ rev, sets: forSaving() }),
    });
});

/* ---------- undo ---------- */
// Call before each change. Typing in one box counts as a single step.
function remember(key = "") {
  if (key && key === lastKey) return;
  lastKey = key;
  past.push(JSON.stringify({ sets, current }));
  if (past.length > 100) past.shift();
  $("#undo").disabled = false;
}
function undo() {
  if (!past.length) return;
  ({ sets, current } = JSON.parse(past.pop()));
  lastKey = "";
  $("#undo").disabled = !past.length;
  $(".toast")?.remove();
  draw();
  touch();
}

/* ---------- messages ---------- */
function ask(text, yes = "OK", no) {
  return new Promise(done => {
    const d = el(
      "dialog",
      {},
      el("p", {}, text),
      el(
        "div",
        {},
        no ? el("button", { class: "btn", onclick: () => d.close() }, no) : null,
        el("button", { class: "btn main", onclick: () => d.close("yes") }, yes),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(d.returnValue === "yes");
    });
    document.body.append(d);
    d.showModal();
  });
}
// Shows publishing in the middle of the screen, a line for each stage. It can only be closed once the words have been sent.
const STAGES = [
  ["audio", "Recording new words"],
  ["build", "Building the games"],
  ["send", "Sending to GitHub"],
  ["live", "Updating the students' website"],
];
function publishBox() {
  const title = el("h2", {}, "Publishing to students"),
    note = el("p", { role: "status" }),
    rows = STAGES.map(([, text]) => el("li", {}, el("i", { "aria-hidden": "true" }), text)),
    button = el("button", { class: "btn main", onclick: () => d.close() }),
    d = el("dialog", { class: "publishing" }, title, el("ol", {}, ...rows), note, el("div", {}, button));
  let at = -1;
  const mark = (row, state) => (row.className = state);
  const closable = text => {
    button.textContent = text;
    button.hidden = !text;
  };
  const box = {
    note: text => (note.textContent = text),
    // Stages only move forward, as an answer about an earlier one can arrive late.
    stage(name) {
      const next = STAGES.findIndex(([id]) => id === name);
      if (next <= at) return;
      at = next;
      rows.forEach((row, i) => mark(row, i < at ? "done" : i === at ? "now" : ""));
      if (name === "live") closable("Keep editing");
    },
    warn: name => mark(rows[STAGES.findIndex(([id]) => id === name)], "warn"),
    // state: "done", "warn" or "bad"
    finish(state, heading, text) {
      mark(rows[Math.max(at, 0)], state);
      title.textContent = heading;
      box.note(text);
      d.classList.add(state);
      closable(state === "bad" ? "Close" : "Done");
      if (d.open) button.focus();
    },
    get open() {
      return d.open;
    },
  };
  closable("");
  d.addEventListener("cancel", e => button.hidden && e.preventDefault());
  // Some browsers let a second press of Escape through.
  d.addEventListener("close", () => (button.hidden ? d.showModal() : d.remove()));
  document.body.append(d);
  d.showModal();
  return box;
}
function toast(text, label, act) {
  $(".toast")?.remove();
  const t = el(
    "div",
    { class: "toast", role: "status" },
    el("span", {}, text),
    label
      ? el(
          "button",
          {
            onclick: () => {
              t.remove();
              act();
            },
          },
          label,
        )
      : null,
  );
  document.body.append(t);
  setTimeout(() => t.remove(), 9000);
}

/* ---------- pictures ---------- */
async function shrink(file, max) {
  const url = URL.createObjectURL(file);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    const w = im.naturalWidth || 500,
      h = im.naturalHeight || 500,
      k = Math.min(1, max / Math.max(w, h));
    const c = el("canvas", { width: Math.max(1, Math.round(w * k)), height: Math.max(1, Math.round(h * k)) }),
      x = c.getContext("2d");
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(im, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(r, "image/jpeg", 0.88));
  } finally {
    URL.revokeObjectURL(url);
  }
}
async function upload(file, max = 640) {
  let blob;
  try {
    blob = await shrink(file, max);
  } catch {
    await ask(`“${file.name}” couldn't be opened as a picture. Try a JPG or PNG.`);
    return "";
  }
  try {
    return (await api("picture", blob)).asset;
  } catch (e) {
    await ask("The picture wasn't added. " + e.message);
    return "";
  }
}
function pick(many, then) {
  const i = el("input", { type: "file", accept: "image/*", multiple: many });
  i.onchange = () => i.files.length && then([...i.files]);
  i.click();
}
async function setPicture(p, file) {
  const asset = await upload(file);
  if (!asset) return;
  remember();
  Object.assign(p, { asset, emoji: "" });
  draw();
  touch();
}
// A picture's file name as a word: "아이스_커피 (1).png" is 아이스 커피. Names that aren't Korean don't count.
function wordFrom(file) {
  const name = clean(
    clean(file.name)
      .replace(/\.[^.]+$/, "")
      .replace(/\s*\(\d+\)$/, "")
      .replace(/[_\s]+/g, " "),
  );
  return /[가-힣]/.test(name) ? name : "";
}
// Each picture goes to the word it's named after. Other pictures become new words.
async function addPictures(files) {
  const s = set(),
    added = [];
  for (const f of files) {
    const asset = await upload(f);
    if (asset) added.push({ word: wordFrom(f), asset });
  }
  if (!added.length) return;
  remember();
  s.pairs = s.pairs.filter(started);
  const same = w => clean(w).replace(/[^\p{L}\p{N}]/gu, ""), // spaces and punctuation don't matter
    filled = new Set();
  let matched = 0,
    skipped = 0,
    blank;
  for (const { word, asset } of added) {
    let p = word && [...s.pairs, ...extras(s)].find(p => same(p.word) === same(word));
    if (p && filled.has(p)) {
      skipped++;
      continue;
    }
    if (p) {
      Object.assign(p, { asset, emoji: "" });
      matched++;
    } else {
      p = { id: uid(), word, asset };
      s.pairs.push(p);
      if (!word) blank ||= p;
    }
    filled.add(p);
  }
  draw();
  touch();
  if (blank) $(`[data-id="${blank.id}"] .word`)?.focus();
  const notes = [
    matched ? `Added ${matched === 1 ? "1 picture" : matched + " pictures"} to words already in this set.` : "",
    skipped ? `Skipped ${skipped === 1 ? "1 extra picture" : skipped + " extra pictures"} with the same name.` : "",
  ].filter(Boolean);
  if (notes.length) toast(notes.join(" "), "Undo", undo);
}

/* ---------- the page ---------- */
// The list of sets. Levels fold away, and the level of the set being edited opens by itself. A search looks through every
// level, at set names and words.
const unfolded = new Set();
let lastShown = "";
function drawNav() {
  compare();
  const nav = $("#sets"),
    find = clean($("#find").value).toLowerCase(),
    focused = nav.contains(document.activeElement) ? document.activeElement.dataset.key : "",
    shown = set() ? current + set().level : "",
    moved = shown !== lastShown;
  if (moved && shown) unfolded.add(set().level);
  lastShown = shown;
  const groups = LEVELS.flatMap(level => {
    const all = sets.filter(s => s.level === level),
      list = all.filter(s => !find || clean(s.title).toLowerCase().includes(find) || wordsFound(s, find).length);
    return list.length ? [levelGroup(level, list, find)] : [];
  });
  nav.replaceChildren(...groups);
  $("#none").hidden = !find || groups.length > 0;
  if (focused) nav.querySelector(`[data-key="${CSS.escape(focused)}"]`)?.focus({ preventScroll: true });
  if (moved) nav.querySelector('[aria-current="true"]')?.scrollIntoView({ block: "nearest" });
  showChanges();
}
const wordsFound = (s, find) =>
  [...s.pairs, ...extras(s)].map(p => clean(p.word)).filter(w => w.toLowerCase().includes(find));
function levelGroup(level, list, find) {
  const open = !!find || unfolded.has(level),
    needsWork = list.some(s => todo(s) || s.pairs.filter(ready).length < 2),
    edits = list.filter(s => changes.byId.get(s.id).state !== "published").length;
  return el(
    "li",
    {},
    el(
      "button",
      {
        class: "level",
        "data-key": "level-" + level,
        "aria-expanded": String(open),
        disabled: !!find,
        onclick: () => {
          unfolded.has(level) ? unfolded.delete(level) : unfolded.add(level);
          drawNav();
        },
      },
      el("span", {}, levelName(level)),
      needsWork && !open ? el("small", { class: "todo" }, "Unfinished") : null,
      edits && !open ? el("small", { class: "pill edited" }, `${edits} changed`) : null,
      el("small", { title: list.length === 1 ? "1 set" : list.length + " sets" }, String(list.length)),
    ),
    open ? el("ul", {}, ...list.map(s => navItem(s, find))) : null,
  );
}
function navItem(s, find) {
  const n = s.pairs.filter(ready).length,
    t = todo(s),
    found = find ? wordsFound(s, find) : [],
    state = changes.byId.get(s.id).state,
    problem = n < 2 ? "Needs at least 2 finished words" : t ? `${t} unfinished` : "";
  return el(
    "li",
    {},
    el(
      "button",
      {
        "data-key": s.id,
        "aria-current": String(s.id === current),
        onclick: () => {
          current = s.id;
          lastKey = "";
          draw();
          scrollTo(0, 0);
        },
      },
      el("span", {}, s.title || "Untitled set"),
      state === "published" ? null : pill(state),
      el("small", { title: n === 1 ? "1 word" : n + " words" }, String(n)),
      problem ? el("small", { class: "todo line" }, problem) : null,
      found.length ? el("small", { class: "line" }, found.slice(0, 4).join(", ")) : null,
    ),
  );
}
// key: the list this word is in, "pairs" or "distractors".
function row(p, key = "pairs") {
  const s = set(),
    distracts = key === "distractors",
    li = el("li", { "data-id": p.id }),
    note = el("div", { class: "note" }),
    tile = el("button", {
      class: "pic",
      "aria-label": "Choose a picture",
      title: "Choose, drag or paste a picture",
      onclick: () => pick(false, ([f]) => setPicture(p, f)),
    });
  const emoji = el("input", {
    class: "emoji",
    value: p.emoji || "",
    "aria-label": "Emoji",
    placeholder: "Emoji",
    autocomplete: "off",
    oninput: e => {
      remember("e" + p.id);
      p.emoji = e.target.value;
      if (clean(p.emoji)) p.asset = "";
      show();
      touch();
    },
  });
  const word = el("input", {
    class: "word",
    value: p.word || "",
    lang: "ko",
    "aria-label": "Korean word",
    placeholder: "단어",
    autocomplete: "off",
    spellcheck: false,
    oninput: e => {
      remember("w" + p.id);
      p.word = e.target.value;
      show();
      touch();
    },
    onkeydown: e => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      const next = li.nextElementSibling;
      next ? $(".word", next).focus() : addRow(key);
    },
  });
  const sentence = el("input", {
    class: "sentence",
    value: p.sentence || "",
    lang: "ko",
    "aria-label": "Sentence (optional)",
    placeholder: "Sentence (optional)",
    autocomplete: "off",
    spellcheck: false,
    oninput: e => {
      remember("s" + p.id);
      p.sentence = e.target.value;
      show();
      touch();
    },
  });
  function show() {
    const w = clean(p.word),
      t = clean(p.sentence),
      idea = !hasPic(p) && IDEAS.get(w);
    tile.replaceChildren(
      p.asset
        ? el("img", { src: "/pictures/" + p.asset, alt: "" })
        : clean(p.emoji)
          ? el("b", {}, clean(p.emoji))
          : "Add picture",
    );
    li.classList.toggle("todo", distracts ? hasPic(p) && !w : started(p) && !ready(p));
    if (distracts) {
      note.textContent =
        !w && hasPic(p)
          ? "Needs a word."
          : w && s.pairs.some(q => clean(q.word) === w)
            ? "This is also one of the set's words, so it won't be used as a distraction."
            : "";
      return;
    }
    note.replaceChildren(
      ...(w && !hasPic(p)
        ? idea
          ? [
              "Needs a picture.",
              el(
                "button",
                {
                  onclick: () => {
                    remember();
                    p.emoji = emoji.value = idea;
                    show();
                    touch();
                  },
                },
                "Use " + idea,
              ),
            ]
          : ["Needs a picture or an emoji."]
        : !w && hasPic(p)
          ? ["Needs a word."]
          : w && t && !t.includes(w)
            ? [`To use this in Complete the sentence, include “${w}” exactly as written.`]
            : []),
    );
  }
  li.append(
    tile,
    word,
    emoji,
    distracts ? el("span") : sentence,
    el("span", { class: "state" }),
    el(
      "div",
      { class: "actions" },
      el("button", { class: "quiet", "aria-label": "Listen", title: "Listen", onclick: () => speak(p.word) }, "🔊"),
      el(
        "button",
        { class: "quiet", onclick: () => chooseTake(p.word, distracts ? "" : p.sentence) },
        "Try other takes",
      ),
      el(
        "button",
        {
          class: "quiet",
          "aria-label": "Remove " + (p.word || "word"),
          title: "Remove",
          onclick: () => {
            remember();
            s[key] = s[key].filter(q => q !== p);
            draw();
            touch();
            toast(`Removed ${clean(p.word) || "the word"}.`, "Undo", undo);
          },
        },
        "✕",
      ),
    ),
    note,
  );
  show();
  return li;
}
// Plays the clip students will hear, making it if needed. Without one, this uses the computer's own voice.
const voice = new Audio();
async function speak(text) {
  text = clean(text);
  if (!text) return;
  voice.pause();
  speechSynthesis.cancel();
  try {
    const res = await fetch("/api/speech", { method: "POST", headers: { "X-Editor": "1" }, body: text });
    if (!res.ok) throw new Error((await res.json()).error);
    voice.src = URL.createObjectURL(await res.blob());
    voice.onended = () => URL.revokeObjectURL(voice.src);
    await voice.play();
  } catch (e) {
    if (e.name === "AbortError") return; // another word was chosen
    toast(`This is your computer's voice, not the one students hear. ${e.message}`);
    deviceSpeak(text);
  }
}
function deviceSpeak(text) {
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ko-KR";
  u.rate = 0.8;
  const v = speechSynthesis.getVoices().filter(v => v.lang.replace("_", "-").startsWith("ko"));
  u.voice = v.find(v => /yuna|유나|google|sunhi/i.test(v.name)) || v[0] || null;
  speechSynthesis.speak(u);
}

/* ---------- choosing how a word is said ---------- */
function chooseTake(...texts) {
  texts = [...new Set(texts.map(clean))].filter(Boolean);
  if (!texts.length) return toast("Type a word first.");
  const d = el(
    "dialog",
    { class: "takes", "aria-label": "Choose how it sounds" },
    ...texts.map((text, i) => takesFor(text, i === 0)),
    el("div", { class: "end" }, el("button", { class: "btn", onclick: () => d.close() }, "Done")),
  );
  d.addEventListener("close", () => {
    voice.pause();
    d.remove();
  });
  document.body.append(d);
  d.showModal();
}
// One word or sentence, with the clip in use and the takes made so far.
function takesFor(text, now) {
  const list = el("ul"),
    message = el("p", { class: "hint", role: "status" }),
    more = el("button", { class: "btn", onclick: make }, "Make four takes");
  let used = "",
    made = 0;
  function add(take, name) {
    const use = el("button", { class: "btn", "data-take": take.id, onclick: () => choose(take.id) });
    const play = () => {
      voice.onended = null;
      voice.src = "data:audio/mp4;base64," + take.audio;
      voice.play().catch(() => {});
    };
    list.append(el("li", {}, el("button", { class: "quiet", onclick: play }, "🔊 " + name), use));
  }
  function mark() {
    for (const b of list.querySelectorAll("[data-take]")) {
      b.disabled = b.dataset.take === used;
      b.textContent = b.disabled ? "In use" : "Use this one";
    }
  }
  async function make() {
    more.disabled = true;
    message.textContent = "Making four takes…";
    try {
      const { current, takes } = await api("takes", text);
      if (!used) {
        used = current.id;
        add(current, "Current clip");
      }
      for (const t of takes) add(t, `Take ${++made}, ${t.slow ? "slow" : "normal speed"}`);
      mark();
      message.textContent = "";
      more.textContent = "Make four more";
    } catch (e) {
      message.textContent = e.message;
    }
    more.disabled = false;
  }
  async function choose(id) {
    try {
      await save();
      const state = await api("take", JSON.stringify({ text, id }));
      used = id;
      mark();
      took(state);
      say(changed ? "Saved. Not published yet" : "Saved");
      message.textContent = changed ? "Saved. Students will hear it once you publish." : "Saved.";
    } catch (e) {
      message.textContent = e.message;
    }
  }
  if (now) make();
  return el("section", {}, el("h2", { lang: "ko" }, text), list, message, more);
}
function addRow(key) {
  remember();
  const p = { id: uid(), word: "", emoji: "" };
  (set()[key] ||= []).push(p);
  draw();
  $(`[data-id="${p.id}"] .word`).focus();
}
function addList(text, key) {
  const lines = text
    .split(/[\n,]+/)
    .map(clean)
    .filter(Boolean);
  if (!lines.length) return;
  const s = set();
  // A set's own word can't also be a distraction word.
  let known = new Set([...s.pairs, ...(key === "distractors" ? extras(s) : [])].map(p => clean(p.word))),
    skipped = 0;
  remember();
  s[key] = (s[key] || []).filter(started);
  for (const l of lines) {
    const m = l.match(EMOJI_END),
      word = clean(m ? l.slice(0, m.index) : l);
    if (word && known.has(word)) {
      skipped++;
      continue;
    }
    known.add(word);
    s[key].push({ id: uid(), word, emoji: m ? m[1] : IDEAS.get(word) || "" });
  }
  draw();
  touch();
  $("#list-" + key).focus();
  if (skipped)
    toast(
      skipped === 1
        ? "Skipped 1 word that's already in this set."
        : `Skipped ${skipped} words that are already in this set.`,
    );
}
function draw() {
  questions.show = null;
  const s = set() || sets[0],
    main = $("#main");
  drawNav();
  if (!s) return main.replaceChildren(el("p", {}, "No sets yet. Choose “New set” to add your first words."));
  if (current !== s.id) {
    current = s.id;
    drawNav();
  }
  const choice = (label, key, options) =>
    el(
      "label",
      { class: "field" },
      label,
      el(
        "select",
        {
          onchange: e => {
            remember();
            s[key] = key === "perRound" ? +e.target.value : e.target.value;
            if (s.question === "belong" && !s.questions?.length) s.questions = [newQuestion()];
            if (key === "question" || key === "level") draw();
            touch();
          },
        },
        ...options.map(([v, t]) => el("option", { value: String(v), selected: s[key] == v }, t)),
      ),
    );
  const list = listBox("pairs", "Add words", "사과, 바나나 🍌, 딸기");
  // Sets move among the others in their level.
  const i = sets.indexOf(s),
    peers = sets.filter(q => q.level === s.level),
    at = peers.indexOf(s),
    move = by => {
      const j = sets.indexOf(peers[at + by]);
      remember();
      [sets[i], sets[j]] = [sets[j], s];
      draw();
      touch();
    };
  const parts = [
    el(
      "div",
      { class: "top" },
      el("input", {
        class: "name",
        value: s.title,
        "aria-label": "Set name",
        oninput: e => {
          remember("t" + s.id);
          s.title = e.target.value;
          touch();
        },
      }),
      choice(
        "Level",
        "level",
        LEVELS.map(level => [level, levelName(level)]),
      ),
      choice("Words per round", "perRound", [
        [4, "4"],
        [6, "6"],
        [8, "8"],
      ]),
      choice("Game speed", "speed", [
        ["slow", "Slow"],
        ["medium", "Medium"],
        ["fast", "Fast"],
      ]),
      choice("Question type", "question", [
        ["match", "Match words and pictures"],
        ["belong", "Find all that belong"],
      ]),
    ),
    s.question === "belong" ? questions(s) : null,
    el(
      "div",
      { class: "add" },
      list,
      el("button", { class: "btn", onclick: () => addList(list.value, "pairs") }, "Add words"),
      el("button", { class: "btn", onclick: () => pick(true, addPictures) }, "Add pictures"),
    ),
    el(
      "p",
      { class: "hint" },
      "Type or paste several words at once, separated by commas or new lines. Common words get an emoji automatically. Drop pictures anywhere here: a file named 사과.jpg goes to the word 사과, or adds it if it isn't here yet.",
    ),
    el("ul", { class: "rows" }, ...s.pairs.map(p => row(p))),
    el(
      "div",
      { class: "end" },
      el("button", { class: "btn", onclick: () => addRow("pairs") }, "Add one word"),
      el("button", { class: "quiet", disabled: at === 0, onclick: () => move(-1) }, "Move set up"),
      el("button", { class: "quiet", disabled: at === peers.length - 1, onclick: () => move(1) }, "Move set down"),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            sets.splice(i, 1);
            current = (peers[at + 1] || peers[at - 1] || sets[0])?.id || "";
            draw();
            touch();
            toast(`Deleted ${s.title || "the set"}.`, "Undo", undo);
          },
        },
        "Delete set",
      ),
    ),
    distractions(s),
    diagram(s),
  ];
  main.replaceChildren(...parts.filter(Boolean));
  showChanges();
}
// A box for typing or pasting several words into one of the set's lists.
function listBox(key, label, placeholder) {
  const box = el("textarea", {
    id: "list-" + key,
    lang: "ko",
    "aria-label": label,
    placeholder,
    spellcheck: false,
    onkeydown: e => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        addList(box.value, key);
      }
    },
  });
  return box;
}
const newQuestion = () => ({ id: uid(), clue: "", auto: true, words: [] });
// For sets that ask students to find every word that belongs, such as "Words that start with ㄱ". The set's words are listed
// once, and each question ticks its own.
function questions(s) {
  const list = (s.questions ||= []),
    boxes = list.map(q => questionBox(s, q));
  // Runs after every change, as the ticks follow the words. It leaves the clue being typed alone.
  questions.show = () => boxes.forEach(b => b.show());
  questions.show();
  return el(
    "section",
    { class: "questions" },
    el("h2", {}, "Questions"),
    el(
      "p",
      { class: "hint" },
      "Picture ninja, Whack-a-mole, Balloon pop and Group sort ask these. Tick the words that belong to each clue. Every other word counts as wrong, so check the ticks when you add words. The other games match words and pictures as usual.",
    ),
    ...boxes.map(b => b.box),
    el(
      "button",
      {
        class: "btn",
        onclick: () => {
          remember();
          const q = newQuestion();
          list.push(q);
          questions.open = q.id;
          draw();
          touch();
          $(`[data-question="${q.id}"] input`).focus();
        },
      },
      "Add a question",
    ),
  );
}
function questionBox(s, q) {
  const name = el("b", { lang: "ko" }),
    count = el("small"),
    note = el("div", { class: "note" }),
    chips = el("div", { class: "chips" });
  const show = () => {
    const on = ticked(s.pairs, q),
      letter = letterOf(q.clue),
      words = s.pairs.filter(started),
      wrong = words.length - on.length + extras(s).filter(p => clean(p.word)).length;
    name.textContent = clean(q.clue) || "New question";
    count.textContent = on.length === 1 ? "1 word" : on.length + " words";
    const focused = document.activeElement?.dataset?.chip;
    chips.replaceChildren(
      ...words.map(p =>
        el(
          "button",
          {
            class: "chip",
            lang: "ko",
            "data-chip": p.id,
            "aria-pressed": String(on.includes(p.id)),
            onclick: () => {
              remember();
              q.words = on.includes(p.id) ? on.filter(id => id !== p.id) : [...on, p.id];
              q.auto = false;
              touch();
            },
          },
          clean(p.word) || "(no word)",
        ),
      ),
    );
    if (focused) $(`[data-chip="${focused}"]`, chips)?.focus();
    note.replaceChildren(
      ...(!clean(q.clue)
        ? ["Type a clue for students to see."]
        : letter && !q.auto
          ? [
              el(
                "button",
                {
                  onclick: () => {
                    remember();
                    q.auto = true;
                    touch();
                  },
                },
                `Tick every word that starts with ${letter}`,
              ),
            ]
          : !on.length
            ? ["Tick at least one word."]
            : !wrong
              ? ["Leave at least one word unticked, or add a distraction word, so there's something to choose between."]
              : letter
                ? [`Words that start with ${letter} are ticked automatically.`]
                : []),
    );
    note.classList.toggle("fine", !!(clean(q.clue) && on.length && wrong));
  };
  const box = el(
    "details",
    {
      "data-question": q.id,
      open: s.questions.length === 1 || questions.open === q.id,
      ontoggle: e => e.target.open && (questions.open = q.id),
    },
    el("summary", {}, name, " ", count),
    el(
      "div",
      { class: "clue" },
      el("input", {
        value: q.clue,
        "aria-label": "Clue students see",
        placeholder: "Clue, such as ㄱ or Animals",
        autocomplete: "off",
        maxlength: "40",
        oninput: e => {
          remember("c" + q.id);
          q.clue = e.target.value;
          touch();
        },
      }),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            s.questions = s.questions.filter(x => x !== q);
            draw();
            touch();
            toast(`Removed ${clean(q.clue) || "the question"}.`, "Undo", undo);
          },
        },
        "Remove question",
      ),
    ),
    chips,
    note,
  );
  return { box, show };
}
// Distraction words become the set's own words, so that questions can use them.
function moveToWords(s) {
  remember();
  const known = new Set(s.pairs.map(p => clean(p.word))),
    moved = extras(s).filter(p => started(p) && !known.has(clean(p.word)));
  s.pairs = [...s.pairs.filter(started), ...moved];
  s.distractors = [];
  draw();
  touch();
  toast(`Moved ${moved.length === 1 ? "1 word" : moved.length + " words"}.`, "Undo", undo);
}
function distractions(s) {
  const words = extras(s),
    list = listBox("distractors", "Add distraction words", "나비, 버스 🚌, 토끼");
  return el(
    "details",
    {
      open: words.length > 0 || distractions.open === s.id,
      ontoggle: e => (distractions.open = e.target.open ? s.id : ""),
    },
    el("summary", {}, "Distraction words (optional)"),
    el(
      "p",
      { class: "hint" },
      "Extra words that appear only as wrong answers. They aren't on flash cards or worksheets. Pictures are optional, but Picture ninja and Word miner can only use the ones that have a picture.",
    ),
    el(
      "div",
      { class: "add" },
      list,
      el("button", { class: "btn", onclick: () => addList(list.value, "distractors") }, "Add distraction words"),
    ),
    el("ul", { class: "rows" }, ...words.map(p => row(p, "distractors"))),
    s.question === "belong" && words.length
      ? el("button", { class: "btn", onclick: () => moveToWords(s) }, "Move all to this set's words")
      : null,
  );
}
function diagram(s) {
  const d = s.diagram,
    box = el(
      "details",
      { open: !!d || diagram.open === s.id, ontoggle: e => (diagram.open = e.target.open ? s.id : "") },
      el("summary", {}, "Labelled diagram (optional)"),
    );
  const choose = () =>
    pick(false, async ([f]) => {
      const asset = await upload(f, 1200);
      if (!asset) return;
      remember();
      s.diagram = { asset, points: d?.points || [] };
      draw();
      touch();
    });
  if (!d) {
    box.append(
      el("p", { class: "hint" }, "Add one picture, such as a body or a classroom, then click the places to name."),
      el("button", { class: "btn", onclick: choose }, "Add diagram picture"),
    );
    return box;
  }
  const pic = el(
    "div",
    {
      class: "dots",
      onclick: e => {
        const r = pic.getBoundingClientRect();
        remember();
        d.points.push({
          x: +((e.clientX - r.x) / r.width).toFixed(4),
          y: +((e.clientY - r.y) / r.height).toFixed(4),
          word: "",
        });
        draw();
        touch();
        $(".places li:last-child input").focus();
      },
    },
    el("img", { src: "/pictures/" + d.asset, alt: "Diagram", draggable: false }),
    ...d.points.map((q, i) =>
      el("span", { class: "dot", style: `left:${q.x * 100}%;top:${q.y * 100}%` }, String(i + 1)),
    ),
  );
  box.append(
    el(
      "p",
      { class: "hint" },
      "Click the picture to mark a place, then type its word. The game needs at least 2 places.",
    ),
    pic,
    el(
      "ul",
      { class: "places" },
      ...d.points.map((q, i) =>
        el(
          "li",
          {},
          el("span", { class: "dot" }, String(i + 1)),
          el("input", {
            value: q.word,
            lang: "ko",
            "aria-label": "Word for place " + (i + 1),
            oninput: e => {
              remember("d" + s.id + i);
              q.word = e.target.value;
              touch();
            },
          }),
          el("button", { class: "quiet", "aria-label": "Listen", title: "Listen", onclick: () => speak(q.word) }, "🔊"),
          el("button", { class: "quiet", onclick: () => chooseTake(q.word) }, "Try other takes"),
          el(
            "button",
            {
              class: "quiet",
              "aria-label": "Remove place " + (i + 1),
              onclick: () => {
                remember();
                d.points.splice(i, 1);
                draw();
                touch();
              },
            },
            "✕",
          ),
        ),
      ),
    ),
    el(
      "div",
      { class: "end" },
      el("button", { class: "btn", onclick: choose }, "Change picture"),
      el(
        "button",
        {
          class: "quiet",
          onclick: () => {
            remember();
            delete s.diagram;
            draw();
            touch();
            toast("Removed the diagram.", "Undo", undo);
          },
        },
        "Remove diagram",
      ),
    ),
  );
  return box;
}

/* ---------- buttons, drag and paste ---------- */
$("#find").oninput = drawNav;
$("#find").onkeydown = e => {
  if (e.key === "Enter") $("#sets ul button")?.click();
  if (e.key === "Escape") {
    e.target.value = "";
    drawNav();
  }
};
// The list of sets scrolls by itself, below the header, however tall that is.
new ResizeObserver(() => document.documentElement.style.setProperty("--head", $("header").offsetHeight + "px")).observe(
  $("header"),
);
$("#new").onclick = () => {
  $("#find").value = "";
  remember();
  const s = {
    id: "set-" + uid(),
    title: "New set",
    level: set()?.level || "general",
    perRound: 8,
    speed: "slow",
    pairs: [],
  };
  sets.push(s);
  current = s.id;
  draw();
  touch();
  $(".name").select();
};
$("#undo").onclick = undo;
$("#preview").onclick = async () => {
  const w = open("", "word-preview");
  if (await save()) w.location = "/preview/";
  else w.close();
};
$("#publish").onclick = $("#changes").onclick = async () => {
  const b = $("#publish");
  if (!(await save())) return;
  const n = newPictures,
    short = sets.filter(s => s.pairs.filter(ready).length < 2).length,
    left = sets.reduce((a, s) => a + todo(s), 0);
  const notes = [
    n
      ? `${n === 1 ? "1 new picture" : n + " new pictures"} will be public, and will stay in the project's history even if you remove ${n === 1 ? "it" : "them"} later. Check there are no photos or names of children.`
      : "",
    left || short ? "Unfinished words, and sets with fewer than 2 finished words, won't appear in the games." : "",
  ].filter(Boolean);
  if (!(await reviewChanges(notes))) return;
  // Publishing deletes pictures no word uses any more, so undo can't go back past it.
  past = [];
  lastKey = "";
  $("#undo").disabled = true;
  $(".toast")?.remove();
  b.disabled = true;
  b.textContent = "Publishing…";
  say("Publishing…");
  const box = publishBox();
  box.stage("audio");
  box.note("This usually takes 1 to 3 minutes.");
  const watch = setInterval(
    () =>
      api("stage").then(
        r => r.stage && box.stage(r.stage),
        () => {}, // the publish itself reports any problem
      ),
    400,
  );
  try {
    const sent = await api("publish", "").finally(() => clearInterval(watch));
    took(sent);
    const voice = sent.audioProblem ? ` New words will use each device's own voice for now. ${sent.audioProblem}` : "";
    box.stage("live");
    if (voice) box.warn("audio");
    box.note(
      "Your words have been sent. This last step usually takes a minute or two, and you can keep editing." + voice,
    );
    say("Sent. Waiting for the students' website to update…");
    let live = false;
    for (let i = 0; i < 24 && !live; i++) {
      await new Promise(r => setTimeout(r, 8000));
      if (changed || dirty) break;
      live = await api("live").then(
        r => r.live,
        () => false, // the words have been sent, so a failed check isn't a failed publish
      );
    }
    if (live) {
      const text = "Students can see your latest words.";
      if (!box.open) toast("Published. " + text);
      box.finish("done", "Published!", text + voice);
      say("Published. " + text);
    } else if (!changed && !dirty) {
      const text = "The students' website is taking longer than usual, so check it in a few minutes.";
      box.finish("warn", "Sent to GitHub", text + voice);
      say("Sent. Check the website in a few minutes.");
    }
  } catch (err) {
    say("Not published", true);
    $("#publish").disabled = false;
    box.finish("bad", "Not published", err.message);
  } finally {
    b.textContent = "Publish to students";
  }
};
addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key === "z" && !e.target.matches("textarea")) {
    e.preventDefault();
    undo();
  }
});
const files = e => [...(e.dataTransfer || e.clipboardData).files].filter(f => f.type.startsWith("image/"));
addEventListener("dragover", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  (e.target.closest?.(".rows>li") || $("#main")).classList.add("drop");
});
addEventListener("dragleave", e => {
  if (!e.relatedTarget) document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
});
function receive(e, f) {
  if (!set() || !f.length) return;
  e.preventDefault();
  const p = [...set().pairs, ...extras(set())].find(p => p.id === e.target.closest?.(".rows>li")?.dataset.id);
  f.length === 1 && p ? setPicture(p, f[0]) : addPictures(f);
}
addEventListener("drop", e => {
  e.preventDefault();
  document.querySelectorAll(".drop").forEach(x => x.classList.remove("drop"));
  receive(e, files(e));
});
addEventListener("paste", e => receive(e, files(e)));

if (location.protocol !== "file:")
  api("state")
    .then(s => {
      sets = s.sets;
      for (const q of sets) if (!LEVELS.includes(q.level)) q.level = "general";
      took(s);
      current = sets[0]?.id || "";
      draw();
      say(changed ? "Not published yet" : "Students have your latest words");
    })
    .catch(e => say(e.message, true));
