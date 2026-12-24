/* ---------- helpers, and what is open in the editor ---------- */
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
// The levels, in the order students see them. The editor shows General first.
let levels = [],
  publishedLevels = [],
  maxLevels = 0;
// The title on the first page of the students' website.
let siteTitle = "",
  publishedTitle = "",
  maxTitle = 0;
const levelIds = () => ["general", ...levels.map(v => v.id).filter(id => id !== "general")];
const levelName = id => [...levels, ...publishedLevels].find(v => v.id === id)?.name || "General";
const groupOf = s => clean(s.group);
// Splits sets into their groups, in the order students see them. Sets without a group come last.
function inGroups(list) {
  const names = [...new Set(list.map(groupOf))].sort((a, b) => !a - !b);
  return names.map(name => ({ name, sets: list.filter(s => groupOf(s) === name) }));
}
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
  base = "",
  current = "",
  changed = false,
  newPictures = 0,
  past = [],
  lastKey = "",
  dirty = false,
  timer,
  saving = Promise.resolve(),
  stuck = false;
const together = (a, b) => a.level === b.level && groupOf(a) === groupOf(b);
// Puts a set after the others in its level and group.
function place(s) {
  sets = sets.filter(q => q !== s);
  const last = sets.findLastIndex(q => together(q, s));
  sets.splice(last < 0 ? sets.length : last + 1, 0, s);
}
const set = () => sets.find(s => s.id === current);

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
// Asks for a short text. problem(text) says what's wrong with it, if anything. Resolves to "" if cancelled.
function askText(title, value, yes, problem, max = 24) {
  return new Promise(done => {
    const input = el("input", { value, "aria-label": title, maxlength: String(max), autocomplete: "off" }),
      note = el("p", { class: "note", role: "alert" });
    let answer = "";
    const send = e => {
      e.preventDefault();
      note.textContent = problem(clean(input.value));
      if (note.textContent) return input.focus();
      answer = clean(input.value);
      d.close();
    };
    const d = el(
      "dialog",
      { class: "text" },
      el(
        "form",
        { onsubmit: send },
        el("h2", {}, title),
        input,
        note,
        el(
          "div",
          {},
          el("button", { class: "btn", type: "button", onclick: () => d.close() }, "Cancel"),
          el("button", { class: "btn main" }, yes),
        ),
      ),
    );
    d.addEventListener("close", () => {
      d.remove();
      done(answer);
    });
    document.body.append(d);
    d.showModal();
    input.select();
  });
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
