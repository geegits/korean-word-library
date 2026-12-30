/* ---------- homework for the lessons ---------- */
// One page for each lesson in Learn. Everything on it can be worked out from the page itself, without hearing the word, so there are
// no questions such as "which letter is missing?". The QR code opens the lesson, for hearing the sounds.
//
// The basics:
//   trace: the lesson's letters, with their strokes in order, then a syllable with each
//   hunt: a letter to look for, and four words. The page says how many there are to find.
//   table: first letters down the side and vowels across the top
//   sums: letters to put together. The last part is the answer's picture, if there is one. The first sum is done as an example.
//   splits: syllables to take apart, in the same way
//   ng: words with ㅇ, for finding the ones that aren't silent
// Each sound rule has two pages. The first explains it: it says that only the sound changes, never the spelling, then has:
//   text: when it happens, above the lesson's formula.
//   examples: words that follow it, each with a full reason
//   but: a word where it doesn't happen, or works differently, and why
// The second has the questions, with the formula again at the top:
//   match: four words that follow the rule, or fewer if there aren't four, then ones that don't. They're mixed up on the page.
//   ends: words for finding which of the seven sounds each ends with
//   pick: words with two letters at the bottom, for circling the one that's said
//   say: words to write the way they're said, which pronounce.js works out. The first is done as an example.
//     If there aren't enough words for a rule, some can be said as they're spelt, but the hint has to say how many.
//   hint: help for any word in say that needs something the examples don't show
// No word is in two of the questions, as one would give away the answer to the other.
// Every word needs a picture, from the word sets or sets/lessons.json. tests/worksheets.js checks these.
const HOMEWORK = {
  vowels: {
    trace: true,
    hunt: ["ㅏ 나비 모자 버스 바다", "ㅓ 머리 버스 부채 커피", "ㅗ 포도 치마 모자 파도", "ㅜ 나무 토끼 누나 가수", "ㅡ 버스 모자 카드 튜브", "ㅣ 기차 머리 나무 치마"],
  },
  "first-letters": {
    trace: true,
    hunt: ["ㄱ 기차 나무 가방 가수", "ㄴ 누나 토끼 나비 바나나", "ㄷ 다리 포도 모래 바다", "ㄹ 머리 라디오 모자 모래", "ㅁ 치마 나비 모자 하마"],
  },
  blocks: { table: ["ㄱㄴㄷㄹㅁ", "ㅏㅓㅗㅜㅡㅣ"], splits: ["나", "고", "리", "두", "머", "그"] },
  "more-letters": {
    trace: true,
    hunt: ["ㅂ 바다 모자 나비 바나나", "ㅅ 가수 주스 나무 버스", "ㅇ 아기 치마 오이 우유", "ㅈ 모자 조개 나비 공주", "ㅎ 하마 바다 하나 해"],
  },
  "y-vowels": {
    trace: true,
    hunt: ["ㅑ 야구 나비 야옹 고양이", "ㅕ 여우 병원 머리 겨울", "ㅛ 요요 포도 요리 학교", "ㅠ 우유 유리 나무 튜브"],
  },
  "bottom-letters": {
    sums: ["가ㅇ강", "바ㅇ방", "고ㅁ곰", "사ㄴ산", "다ㄹ달", "무ㄴ문", "누ㄴ눈", "소ㄴ손"],
    splits: ["김", "공", "밤", "집", "발", "봄"],
    ng: ["강아지", "공", "오이", "가방", "우유", "고양이", "야옹", "여우"],
  },
  puffs: {
    trace: true,
    hunt: ["ㅋ 코 커피 가방 포크", "ㅌ 토끼 다리 튜브 도토리", "ㅍ 파도 나비 포도 풍선", "ㅊ 기차 치마 모자 까치"],
  },
  doubles: {
    trace: true,
    hunt: ["ㄲ 토끼 고리 꼬리 까치", "ㄸ 딸기 땅콩 다리 떡", "ㅃ 빵 방 아빠 오빠", "ㅆ 쌀 사과 씨 싸요", "ㅉ 찌개 짝짝 자요 짜요"],
  },
  twins: {
    trace: true,
    hunt: ["ㅐ 새 나비 배 모래", "ㅔ 가게 레몬 머리 넷", "ㅒ 야구 얘기 고양이 해", "ㅖ 시계 여우 계단 계란"],
  },
  "mixed-vowels": { trace: true, sums: ["ㄱㅗㅏ", "ㄷㅜㅣ", "ㅎㅗㅣ", "ㅇㅜㅓ", "ㅇㅡㅣ", "ㄷㅗㅐ", "ㅎㅗㅏ", "ㅇㅜㅔ"] },
  "empty-seat": {
    text: "ㅇ at the start of a syllable is silent, like an empty seat. When there's a letter at the bottom just before it, you say that letter in the place of ㅇ. ㅎ is different, as it goes silent. ㄷ and ㅌ change before 이. “The 이 trick” shows how. Some words made from two words are different too: 맛없어요 (맛 + 없어요) sounds like 마덥써요.",
    examples: [
      ["한국어", "ㄱ is at the bottom of 국, and ㅇ comes next. You say ㄱ in the place of ㅇ, so 어 sounds like 거."],
      ["놀아요", "ㄹ is at the bottom of 놀, and ㅇ comes next. You say ㄹ in the place of ㅇ, so 아 sounds like 라."],
      ["앉아요", "앉 has two letters at the bottom. ㄴ stays, and you say only the second one, ㅈ, in the place of ㅇ."],
    ],
    but: ["강아지", "강 ends with ㅇ, which says “ng” at the bottom. It never moves, so the sound stays the same."],
    match: ["신어요 할아버지 먹어요 거북이", "나무 고양이 학교 아기"],
    say: ["한국어", "입어요", "웃어요", "만들어요", "작아요", "읽어요"],
    hint: "읽 has two letters at the bottom. You say the second one in the place of ㅇ.",
  },
  "end-sounds": {
    text: "This happens at the end of a word, or when the next letter isn't ㅇ. These letters then make only three sounds: ㄱ, ㄷ and ㅂ. If silent ㅇ comes next, the letter moves there and keeps its own sound.",
    examples: [
      ["빗", "ㅅ is at the end of the word, so it sounds like ㄷ."],
      ["부엌", "ㅋ is at the end of the word, so it sounds like ㄱ."],
      ["숲", "ㅍ is at the end of the word, so it sounds like ㅂ."],
    ],
    but: ["곰", "ㅁ is at the end. ㄴ, ㄹ, ㅁ and ㅇ always keep their own sound."],
    ends: ["꽃", "밥", "밖", "옷", "떡", "낮", "집", "붓"],
    say: ["빗", "버섯", "무릎", "밭", "로봇", "그릇"],
  },
  "power-up": {
    text: "First, a syllable ends with a ㄱ, ㄷ or ㅂ sound. Then the next one starts with ㄱ, ㄷ, ㅂ, ㅅ or ㅈ. You say that next letter tighter and stronger.",
    examples: [
      ["국밥", "국 ends with a ㄱ sound, and ㅂ comes next. The ㅂ sounds like ㅃ."],
      ["걷다", "걷 ends with a ㄷ sound, and ㄷ comes next. The second ㄷ sounds like ㄸ."],
      ["낚시", "ㄲ at the bottom of 낚 has a ㄱ sound, and ㅅ comes next. The ㅅ sounds like ㅆ."],
    ],
    but: ["침대", "침 ends with ㅁ. That isn't a ㄱ, ㄷ or ㅂ sound, so ㄷ stays the same."],
    match: ["학교 택시 늑대 책상", "가방 국물 친구 딸기"],
    say: ["국밥", "식당", "접시", "떡국", "숙제", "숟가락"],
  },
  "nose-sounds": {
    text: "First, a syllable ends with a ㅂ, ㄷ or ㄱ sound. Then the next one starts with ㄴ or ㅁ. The ending sound changes to its nose partner. That's the nose sound you make in the same part of your mouth.",
    examples: [
      ["국물", "국 ends with a ㄱ sound, and ㅁ comes next. The nose partner of ㄱ is ㅇ, so 국 sounds like 궁."],
      ["앞문", "ㅍ at the bottom sounds like ㅂ, and ㅁ comes next. The nose partner of ㅂ is ㅁ, so 앞 sounds like 암."],
      ["꽃나무", "ㅊ at the bottom sounds like ㄷ, and ㄴ comes next. The nose partner of ㄷ is ㄴ, so 꽃 sounds like 꼰."],
    ],
    but: ["장갑", "ㅇ comes first here, and ㄱ comes after it. The ㄱ has to come first, so nothing changes."],
    match: ["식물 앞문 꽃나무", "국밥 나무 학교 앵무새 늑대"],
    say: ["국물", "한국말", "윷놀이", "끝났어요"],
    hint: "윷 and 끝 end with a ㄷ sound. 놀이 sounds like 노리, and 났어요 sounds like 나써요.",
  },
  "silent-h": {
    text: "When ㅎ is at the bottom and ㅇ comes next, you don't say the ㅎ at all. ㄶ and ㅀ have another letter beside the ㅎ. You say that one in the place of ㅇ.",
    examples: [
      ["좋아요", "ㅎ is at the bottom of 좋, and ㅇ comes next. You don't say the ㅎ, so 좋 sounds like 조."],
      ["많아요", "ㄶ is ㄴ and ㅎ. You don't say the ㅎ, and you say ㄴ in the place of ㅇ, so 아 sounds like 나."],
      ["싫어요", "ㅀ is ㄹ and ㅎ. You don't say the ㅎ, and you say ㄹ in the place of ㅇ, so 어 sounds like 러."],
    ],
    but: ["하마", "ㅎ is at the start of 하, not at the bottom, so you say it."],
    match: ["많아요 싫어요", "놓고 학교 좋다 입학 호랑이 하나"],
    say: ["좋아요", "쌓아요", "괜찮아요", "전화"],
    hint: "찮 has ㄶ at the bottom. One of these words sounds the same as its spelling.",
  },
  "h-puffs": {
    text: "It works both ways. When ㅎ is just before or just after one of these letters, you say the two as one sound. ㅅ at the bottom sounds like ㄷ, so it works too: 못해요 sounds like 모태요.",
    examples: [
      ["좋다", "ㅎ comes first, then ㄷ. Together they sound like ㅌ."],
      ["많다", "ㄶ ends with ㅎ, and ㄷ comes next. ㅎ and ㄷ together sound like ㅌ, and ㄴ stays."],
      ["약해요", "ㄱ comes first, then ㅎ. Together they sound like ㅋ."],
      ["입학", "ㅂ comes first, then ㅎ. Together they sound like ㅍ."],
    ],
    but: ["전화", "ㄴ comes before ㅎ. ㅎ can't join ㄴ, so nothing changes."],
    match: ["놓고 입학 많다 약해요", "학교 좋아요 하마 싫어요"],
    say: ["좋다", "끊다", "끓다", "맞히다", "목욕해요"],
    hint: "In 목욕해요, you say the first ㄱ in the place of ㅇ.",
  },
  "two-letters": {
    text: "Some syllables have two letters at the bottom. At the end of a word, or when the next letter isn't ㅇ, you say only one. It's usually the first. ㄺ, ㄻ and ㄿ say the second, but action and describing words with ㄺ say ㄹ before ㄱ: 읽고 sounds like 일꼬.",
    examples: [
      ["닭", "ㄺ is ㄹ and ㄱ. It's one of the three that say the second letter, so you say only the ㄱ."],
      ["값", "ㅄ is ㅂ and ㅅ. You say the first letter, so you say only the ㅂ."],
      ["끊다", "ㄶ is ㄴ and ㅎ. You say the first letter, ㄴ. The ㅎ joins the ㄷ after it, so 다 sounds like 타."],
    ],
    but: ["읽어요", "When ㅇ comes next, you say both. The first letter stays, and you say the second in the place of ㅇ."],
    pick: ["흙", "몫", "젊다", "삶다", "앉다", "많다", "넓다", "핥다"],
    say: ["닭", "여덟", "읽다", "없다", "끓다", "읊다"],
    hint: "ㅍ at the bottom sounds like ㅂ. After a ㄱ or ㅂ sound, ㄷ sounds like ㄸ. ㅎ and ㄷ together sound like ㅌ.",
  },
  "power-up-again": {
    text: "First, a syllable ends with ㄵ, ㄻ, ㄼ or ㄾ. Then the next one starts with ㄱ, ㄷ, ㅅ or ㅈ. You say that next letter tighter and stronger. This is only for doing and describing words.",
    examples: [
      ["닮다", "ㄻ is at the bottom, and ㄷ comes next. The ㄷ sounds like ㄸ. From ㄻ, you say only the ㅁ."],
      ["넓고", "ㄼ is at the bottom, and ㄱ comes next. The ㄱ sounds like ㄲ. From ㄼ, you say only the ㄹ."],
      ["핥다", "ㄾ is at the bottom, and ㄷ comes next. The ㄷ sounds like ㄸ. From ㄾ, you say only the ㄹ."],
    ],
    but: ["짧아요", "ㅇ comes next, and ㅇ can't sound tight. You just say ㅂ in the place of ㅇ."],
    match: ["앉다 넓다 핥다", "많다 좋다 앉아요 넓어요 끓다"],
    say: ["닮다", "젊다", "삶다", "짧다"],
    hint: "ㄻ says its second letter. The others say their first.",
  },
  "double-l": {
    text: "When ㄴ and ㄹ are side by side, you say both of them as ㄹ. It doesn't matter which one comes first.",
    examples: [
      ["설날", "ㄹ comes first, then ㄴ. The ㄴ sounds like ㄹ, so 날 sounds like 랄."],
      ["난로", "ㄴ comes first, then ㄹ. The ㄴ still sounds like ㄹ, so 난 sounds like 날."],
    ],
    but: ["연필", "ㄴ is at the bottom, but ㅍ comes next. It has to be ㄹ, so nothing changes."],
    match: ["난로 달나라", "딸기 친구 나무 라디오 전화 호랑이"],
    say: ["설날", "한라산", "물놀이", "열넷"],
    hint: "In 물놀이, you say the second ㄹ in the place of ㅇ. 넷 ends with a ㄷ sound.",
  },
  "l-to-n": {
    text: "First, a syllable ends with ㅁ or ㅇ. Then the next one starts with ㄹ. You say the ㄹ as ㄴ. The ㅁ or ㅇ stays the same. It happens after a ㄱ or ㅂ sound too, but then the ㄱ sounds like ㅇ, or the ㅂ sounds like ㅁ.",
    examples: [
      ["종로", "종 ends with ㅇ, and ㄹ comes next. The ㄹ sounds like ㄴ, so 로 sounds like 노."],
      ["음료수", "음 ends with ㅁ, and ㄹ comes next. The ㄹ sounds like ㄴ, so 료 sounds like 뇨."],
      ["독립", "독 ends with ㄱ, and ㄹ comes next. The ㄹ sounds like ㄴ, and the ㄱ sounds like ㅇ, so 독 sounds like 동."],
    ],
    but: ["양말", "양 ends with ㅇ, but ㅁ comes next. It has to be ㄹ, so nothing changes."],
    match: ["음료수 정류장", "호랑이 요리 모래 풍선 강아지 경찰차"],
    say: ["종로", "대통령", "냉면", "라디오"],
    hint: "Two of these words sound the same as their spelling.",
  },
  "i-trick": {
    text: "First, ㄷ or ㅌ is at the bottom. Then 이 comes next. You say ㄷ and 이 together as 지. You say ㅌ and 이 together as 치. ㄷ and 히 together also sound like 치.",
    examples: [
      ["같이", "ㅌ is at the bottom of 같, and 이 comes next. You say them together as 치."],
      ["해돋이", "ㄷ is at the bottom of 돋, and 이 comes next. You say them together as 지."],
      ["닫히다", "ㄷ is at the bottom of 닫, and 히 comes next. You say them together as 치."],
    ],
    but: ["받아요", "ㄷ is at the bottom, but 아 comes next, not 이. You just say ㄷ in the place of ㅇ."],
    match: ["해돋이 붙이다", "걷다 닫다 고양이 신어요 먹어요 나비"],
    say: ["같이", "미닫이", "호랑이", "아이"],
    hint: "Two of these words sound the same as their spelling.",
  },
  "shy-ui": {
    text: "Look at the letter in front of ㅢ. If you can hear that letter, like ㄴ or ㅎ, then ㅢ just sounds like ㅣ. If it's silent ㅇ at the start of a word, ㅢ keeps its own sound.",
    examples: [
      ["무늬", "ㄴ is in front of ㅢ, and you can hear it. The ㅢ sounds like ㅣ, so 늬 sounds like 니."],
      ["희망", "ㅎ is in front of ㅢ, and you can hear it. The ㅢ sounds like ㅣ, so 희 sounds like 히."],
    ],
    but: ["의자", "Silent ㅇ is in front of ㅢ, at the start of the word, so ㅢ keeps its own sound."],
    match: ["무늬", "의자 아이 나무 하마 그림 바다 나비"],
    say: ["희망", "의사", "흰색"],
    hint: "One of these words sounds the same as its spelling.",
  },
};
const lessonLink = id => `https://www.missleesgames.com/?learn=${id}`;
const homeworkWords = ({ hunt = [], sums = [], splits = [], ng = [], match = [], ends = [], pick = [], say = [], examples = [], but = [] }) => [
  ...new Set(
    [
      ...hunt.flatMap(row => row.split(" ").slice(1)),
      ...sums.filter(s => /[가-힣]$/.test(s)).map(s => s.at(-1)),
      ...splits.filter(s => letters(s).length > 2),
      ...match.flatMap(list => list.split(" ")),
      ...[ng, ends, pick, say, examples.map(([word]) => word), but.slice(0, 1)].flat(),
    ],
  ),
];
const NUMBERS = ["No", "one", "two", "three", "four"];
// How many times a letter is in a word. A letter inside another, such as ㄱ in ㄲ, doesn't count.
const timesIn = (letter, word) => [...word].flatMap(letters).filter(l => l === letter).length;

// What every page of homework is drawn with: a box with round corners, and a question with its number.
function homeworkTools(x) {
  let parts = 0;
  const rounded = (left, top, w, h, r, fill, edge) => {
    x.beginPath();
    roundBox(x, left, top, w, h, r);
    x.fillStyle = fill;
    x.fill();
    if (!edge) return;
    x.strokeStyle = edge;
    x.lineWidth = 0.4;
    x.stroke();
  };
  const heading = (text, y) => {
    x.beginPath();
    x.arc(17.5, y, 3.5, 0, 7);
    x.fillStyle = "#222";
    x.fill();
    x.mid(String(++parts), 17.5, y, 4.5, { color: "#fff", weight: 700 });
    x.put(text, 23.5, y + 2, 5.6, { weight: 600, width: 172 });
  };
  return { rounded, heading };
}

// pics: each word, with its picture as im. Returns a function for each page, like the other worksheets.
function homeworkPages(id, pics) {
  const lesson = LESSONS[id],
    work = HOMEWORK[id];
  const page = explains => () => {
    const note = !explains && work.examples ? "The first page explains the rule." : "",
      x = newPage(lesson.name, note, lessonLink(id), !explains);
    const { rounded, heading } = homeworkTools(x);
    // Everything is drawn from y down.
    const tile = (text, left, top, w, h, dark) => {
      rounded(left, top, w, h, 2, dark ? "#222" : "#fff", "#222");
      const small = /[a-z]/.test(text);
      x.mid(text, left + w / 2, top + h / 2, h * (small ? 0.48 : 0.66), { weight: 700, width: w - 2, color: dark ? "#fff" : "#222" });
    };
    // [ opens to the right, with way as 1, and ] to the left, as -1. h is the height of the squares inside.
    const bracket = (at, way, cy, h) => {
      const [top, bottom] = [cy - h / 2 - 0.6, cy + h / 2 + 0.6];
      x.line(at, top, at, bottom, "#222", 0.6);
      for (const y of [top, bottom]) x.line(at - way * 0.3, y, at + way * 1.4, y, "#222", 0.6);
    };
    const strokes = (list, left, top, S, color, width, inOrder) => {
      const at = ([a, b]) => [left + (a * S) / 100, top + (b * S) / 100],
        paths = list.map(s => s.points.map(at));
      const go = (path, color, width) => {
        x.strokeStyle = color;
        x.lineWidth = width;
        x.lineCap = x.lineJoin = "round";
        x.beginPath();
        path.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p)));
        x.stroke();
      };
      paths.forEach(path => go(path, color, width));
      if (inOrder) numberStrokes(paths, S, go);
      x.lineCap = "butt";
      x.lineJoin = "miter";
    };
    // A white arrow inside each stroke, and its number just before it, or wherever else has room.
    const numberStrokes = (paths, S, go) => {
      const used = paths.flatMap(path => evenly(path, 24)),
        away = S * 0.14;
      paths.forEach((path, i) => {
        const [a, b] = path,
          end = path.at(-1),
          before = path.at(-2),
          turn = Math.atan2(end[1] - before[1], end[0] - before[0]),
          back = Math.atan2(a[1] - b[1], a[0] - b[0]);
        go(path, "#fff", 0.35);
        x.beginPath();
        for (const t of [0, 2.5, -2.5]) x.lineTo(end[0] + Math.cos(turn + t) * 1.1, end[1] + Math.sin(turn + t) * 1.1);
        x.fillStyle = "#fff";
        x.fill();
        const places = [1, 1.4].flatMap(far =>
          [0, 1, -1, 2, -2, 3, -3, 4].map(n => {
            const angle = back + (n * Math.PI) / 4;
            return [a[0] + Math.cos(angle) * away * far, a[1] + Math.sin(angle) * away * far];
          }),
        );
        const room = p => Math.min(...used.map(q => Math.hypot(p[0] - q[0], p[1] - q[1]))),
          place = places.find(p => room(p) > away * 0.93) || places.sort((p, q) => room(q) - room(p))[0];
        used.push(place, [place[0], place[1] - 1], [place[0], place[1] + 1]);
        x.mid(String(i + 1), ...place, S * 0.17, { weight: 700 });
      });
    };
    // A sound's hint, such as "f*a*ther", with the part between the stars in bold.
    const hintText = (text, cx, y, width) => {
      const pieces = text
        .replace(/^between (.+) and (.+)$/, "$1 / $2")
        .split("*")
        .map((t, i) => [t, i % 2 ? 700 : 500]);
      const measure = size =>
        pieces.map(([t, weight]) => {
          x.font = `${weight} ${size}px ${KR}`;
          return x.measureText(t).width;
        });
      let size = 5,
        wide = measure(size).reduce((a, b) => a + b);
      if (wide > width) [size, wide] = [(size * width) / wide, width];
      let left = cx - wide / 2;
      measure(size).forEach((w, i) => {
        const [t, weight] = pieces[i];
        if (t) x.put(t, left, y + size * 0.35, size, { weight, color: weight > 500 ? "#222" : "#555" });
        left += w;
      });
    };
    const drawing = (word, left, top, S) => x.pic(pics[word], left, top, S);

    const DRAW = {
      trace(y) {
        const list = lesson.hear.letters,
          S = [0, 0, 0, 0, 21, 21, 18, 17][list.length],
          step = S + [0, 0, 0, 0, 5, 3, 2.3, 2.3][list.length],
          times = Math.floor(67 / (S + 1)),
          gap = (66 - times * S) / (times - 1);
        heading("Trace each letter in order. Then write it by yourself.", y + 3.5);
        y += 10;
        for (const [letter, syllable, hint] of list) {
          const inPlace = strokesOf(syllable),
            alone = MIXED[letter] ? inPlace.filter(s => s.part === 1) : letterStrokes(letter, [27, 27, 48, 48]);
          rounded(14, y, S, S, 0.5, "#f0f0f0", "#222");
          strokes(spread(letter, alone), 14, y, S, "#222", S * 0.115, true);
          const said = hint.replace(/, /g, ",\n").split("\n");
          said.forEach((line, i) => hintText(line, (16 + S + 53) / 2, y + S / 2 + (i - (said.length - 1) / 2) * 5.5, 39 - S));
          for (let i = 0; i < times; i++)
            for (const [left, list, width] of [
              [55, alone, 0.085],
              [130, inPlace, 0.075],
            ]) {
              const a = left + i * (S + gap);
              x.square(a, y, S);
              if (i < 2) strokes(list, a, y, S, "#c4c4c4", S * width);
            }
          y += step;
        }
        return y + 2;
      },
      hunt(y, list) {
        const step = Math.min(20, (259 - y - 9) / list.length),
          S = Math.min(16, step - 2);
        heading("Letter hunt! Circle the letter every time you see it.", y + 3.5);
        y += 9;
        for (const row of list) {
          const [letter, ...words] = row.split(" "),
            cy = y + S / 2;
          tile(letter, 14, cy - 5.5, 11, 11, true);
          x.mid(`Find ${words.reduce((n, w) => n + timesIn(letter, w), 0)}`, 34.5, cy, 4.8, { color: "#333" });
          words.forEach((word, i) => {
            const a = 44 + i * 38.5;
            drawing(word, a, y, S);
            x.mid(word, a + S + 11, cy, 7.5, { weight: 600, width: 20.5 });
          });
          y += step;
        }
        return y;
      },
      table(y, [firsts, vowels]) {
        const S = 20;
        heading("Put the letters together to fill in the table.", y + 3.5);
        y += 10;
        [...vowels].forEach((v, i) => tile(v, 34 + (i + 1) * S + 2, y + 2, S - 4, S - 4));
        [...firsts].forEach((f, r) => {
          const top = y + (r + 1) * S;
          tile(f, 36, top + 2, S - 4, S - 4, true);
          [...vowels].forEach((v, i) => {
            const left = 34 + (i + 1) * S;
            x.square(left, top, S);
            if (!r && !i) x.mid(compose([f, v]), left + S / 2, top + S / 2, S * 0.75, { color: "#777" });
          });
        });
        return y + (firsts.length + 1) * S + 8;
      },
      sums(y, list) {
        const pictures = homeworkWords({ sums: list }).length > 0,
          S = pictures ? 16 : 14,
          step = S + (pictures ? 4 : 2);
        heading("Put the letters together.", y + 3.5);
        y += 10;
        list.forEach((sum, i) => {
          const parts = [...sum].slice(0, pictures ? 2 : 3),
            top = y + ((i / 2) | 0) * step,
            answer = pictures ? sum.at(-1) : compose([parts[0], together(parts.slice(1))]);
          let left = i % 2 ? 106 : 14;
          parts.forEach((part, n) => {
            if (n) x.mid("+", left + 2.5, top + S / 2, 5);
            if (n) left += 5;
            tile(part, left, top + 1.5, S - 3, S - 3);
            left += S - 3;
          });
          x.mid("=", left + 3.5, top + S / 2, 5);
          x.square(left + 7, top, S);
          if (!i) x.mid(answer, left + 7 + S / 2, top + S / 2, S * 0.75, { color: "#777" });
          if (pictures) drawing(answer, left + 11 + S, top, S);
        });
        return y + Math.ceil(list.length / 2) * step + 5;
      },
      splits(y, list) {
        const S = 14;
        heading("Take each block apart.", y + 3.5);
        y += 10;
        list.forEach((syllable, i) => {
          const parts = letters(syllable),
            pictured = parts.length > 2,
            top = y + ((i / 2) | 0) * (S + 4);
          let left = i % 2 ? 110 : 14;
          if (pictured) drawing(syllable, left, top, S);
          if (pictured) left += S + 3;
          x.mid(syllable, left + 5, top + S / 2, 10, { weight: 600 });
          x.mid("=", left + 13.5, top + S / 2, 5);
          left += 17;
          parts.forEach((part, n) => {
            if (n) x.mid("+", left + 2.25, top + S / 2, 4.5);
            if (n) left += 4.5;
            x.square(left, top, S);
            if (!i) x.mid(part, left + S / 2, top + S / 2, S * 0.7, { color: "#777" });
            left += S;
          });
        });
        return y + Math.ceil(list.length / 2) * (S + 4) + 4;
      },
      ng(y, list) {
        heading("Circle each ㅇ that says “ng”. Some are silent.", y + 3.5);
        x.put(`Find ${list.join("").split("").filter(s => letters(s)[2] === "ㅇ").length}.`, 196, y + 5.5, 5, { color: "#333", align: "right", width: 22 });
        list.forEach((word, i) => {
          const a = 14 + (i % 4) * 41,
            top = y + 9 + ((i / 4) | 0) * 16;
          drawing(word, a, top, 13);
          x.mid(word, a + 26, top + 6.5, 7.5, { weight: 600, width: 23 });
        });
        return y + 43;
      },
      match(y, [yes, no]) {
        const right = yes.split(" "),
          words = [...right, ...no.split(" ")];
        heading(`Circle the ${NUMBERS[right.length]} ${right.length > 1 ? "words" : "word"} where the sound changes like this.`, y + 3.5);
        x.put("Look at the spelling. Colour the letters that change the sound.", 23.5, y + 11, 4.8, { color: "#333", width: 172 });
        // The same order each time the page is printed, so that a class can check it together.
        const order = [3, 0, 5, 1, 6, 2, 4, 7].map(i => words[i]);
        return wordGrid(y + 14, order, 34, (word, left, top) => x.mid(word, left, top + 26, 8, { weight: 600, width: 43 }));
      },
      ends(y, list) {
        heading("How does the last letter sound? Write ㄱ, ㄷ or ㅂ.", y + 3.5);
        return wordGrid(y + 10, list, 35, (word, left, top) => {
          x.mid(word, left - 8, top + 28.5, 8.5, { weight: 600 });
          x.square(left + 1, top + 23, 11);
        });
      },
      pick(y, list) {
        heading("You write both bottom letters. Circle the one you say.", y + 3.5);
        return wordGrid(y + 10, list, 35, (word, left, top) => {
          const last = letters([...word].find(s => PAIRS[letters(s)[2]]))[2];
          x.mid(word, left - 9, top + 28, 8, { weight: 600, width: 21 });
          [...PAIRS[last]].forEach((l, i) => x.mid(l, left + 8 + i * 9, top + 28, 7, { weight: 600, color: "#333" }));
        });
      },
      say(y, list) {
        heading("Write how each word sounds. The spelling stays the same.", y + 3.5);
        for (const a of [14, 107]) {
          x.mid("You write", a + 28, y + 11.5, 4.6, { color: "#333" });
          x.mid("You say", a + 53, y + 11.5, 4.6, { color: "#333" });
        }
        y += 15;
        const rows = Math.ceil(list.length / 2),
          step = Math.min(22, (254 - y) / rows);
        list.forEach((word, i) => {
          const a = 14 + (i % 2) * 93,
            top = y + ((i / 2) | 0) * step,
            C = Math.min(14, 43 / word.length),
            cy = top + 8;
          drawing(word, a, top, 16);
          x.mid(word, a + 28, cy, 7, { weight: 600, width: 22 });
          bracket(a + 41.3, 1, cy, C);
          [...(saidAs(pics[word]) || word)].forEach((s, n) => {
            x.square(a + 43 + n * C, cy - C / 2, C);
            if (!i) x.mid(s, a + 43 + (n + 0.5) * C, cy, C * 0.75, { color: "#777" });
          });
          bracket(a + 44.7 + word.length * C, -1, cy, C);
        });
        return y + rows * step;
      },
    };
    // Eight pictures, in two rows. under draws what goes below each, from its middle.
    const wordGrid = (y, words, step, under) => {
      words.forEach((word, i) => {
        const middle = 37 + (i % 4) * 45.5,
          top = y + ((i / 4) | 0) * step;
        drawing(word, middle - 10.5, top, 21);
        under(word, middle, top);
      });
      return y + 2 * step + 2;
    };
    // Text on as many lines as it needs, of about the same length, so that no letter is left on a line of its own. With middle, y is
    // the middle of it. Gives how many lines there were.
    const paragraph = (text, left, y, size, width, middle) => {
      x.font = `500 ${size}px ${KR}`;
      const fit = width => {
        const lines = [""];
        for (const word of text.split(" ")) {
          const longer = `${lines.at(-1)} ${word}`.trim();
          if (lines.at(-1) && x.measureText(longer).width > width) lines.push(word);
          else lines[lines.length - 1] = longer;
        }
        return lines;
      };
      const { length } = fit(width);
      while (width > 20 && fit(width - 2).length === length) width -= 2;
      if (middle) y -= ((length - 1) * size * 1.45) / 2 - size * 0.35;
      fit(width).forEach((line, i) => x.put(line, left, y + i * size * 1.45, size));
      return length;
    };
    const widthOf = (text, H) => {
      x.font = `700 ${H * (/[a-z]/.test(text) ? 0.48 : 0.66)}px ${KR}`;
      return Math.max(H, x.measureText(text).width + 4.5);
    };
    // The lesson's formula, as lines of sums. A rule with two sides, such as ㅎ first or second, has a line for each. In a sum, the
    // white letters are what's written and the black one is what's said.
    const sides = [lesson.rule || {}].flat(),
      rowsOf = side =>
        lesson.partners?.pairs.map(pair => pair.slice(0, 2)) || side.rows || lesson.when.turns.map(t => [...t]);
    const sums = (rows, y, H) => {
      const items = rows.map(row => {
          const tiles = row.map(text => ({ text, w: widthOf(text, H) }));
          return { tiles, w: tiles.reduce((sum, t) => sum + t.w, 0) + (tiles.length - 1) * 6 };
        }),
        width = line => line.reduce((sum, item) => sum + item.w, 0) + (line.length - 1) * 7;
      if (!items.length) return y;
      // A long line gets smaller tiles.
      if (width(items) > 180) return sums(rows, y, H - 0.5);
      let left = 105 - width(items) / 2;
      for (const { tiles } of items) {
        tiles.forEach(({ text, w }, i) => {
          const last = i === tiles.length - 1;
          if (i) x.mid(last ? "→" : "+", left + 3, y + H / 2, 4.5);
          if (i) left += 6;
          tile(text, left, y, w, H, last);
          left += w;
        });
        left += 7;
      }
      return y + H + 3;
    };
    // A word, how it's said, and why.
    const example = ([word, why], y) => {
      const H = 12;
      drawing(word, 16, y, 20);
      let left = 41;
      for (const [label, text, dark] of [
        ["You write", word],
        ["You say", saidAs(pics[word]) || word, true],
      ]) {
        const w = Math.max(20, widthOf(text, H));
        x.mid(label, left + w / 2, y + 2.5, 4.6, { color: "#333" });
        tile(text, left, y + 6, w, H, dark);
        left += w + 8;
        if (!dark) x.mid("→", left - 4, y + 6 + H / 2, 4.5);
      }
      left = Math.max(left, 105);
      paragraph(why, left, y + 12, 4.8, 196 - left, true);
      return y + (work.examples.length > 3 ? 23 : 27);
    };
    const title = (text, y) => x.put(text, 14, y + 5, 5.6, { weight: 700 });

    if (explains) {
      rounded(14, 29, 182, 13, 4, "#f0f0f0");
      x.mid("This rule changes how you say a word, not how you spell it.", 105, 35.5, 5.6, { weight: 700, width: 174 });
      let y = 47;
      title("When does it happen?", y);
      y += 11 + paragraph(work.text, 14, y + 12, 5.2, 182) * 7.54;
      if (sides.some(side => rowsOf(side).length)) {
        x.put("White is what you write. Black is what you say.", 14, y + 2, 4.8, { color: "#333" });
        y += 7;
      }
      for (const side of sides) {
        if (sides.length > 1) {
          x.put(side.title, 14, y + 3, 4.8, { weight: 700 });
          y += 5.5;
        }
        y = sums(rowsOf(side), y, sides.length > 1 ? 10 : 11) + (sides.length > 1 ? 1.5 : 0);
      }
      y += 3;
      title("How it works", y);
      y += 9;
      for (const e of work.examples) y = example(e, y);
      y += 1;
      title(saidAs(pics[work.but[0]]) ? "When it works differently" : "When it doesn't happen", y);
      example(work.but, y + 9);
      return x;
    }
    let y = note ? 34 : 29;
    if (work.examples) {
      const top = y;
      y += 4;
      const lines = sides.map(rowsOf).filter(rows => rows.length);
      rounded(14, top, 182, 14 + lines.length * 13, 4, "#f0f0f0");
      for (const rows of lines) y = sums(rows, y, 10);
      x.mid("Say it differently. Spell it the same.", 105, y + 3.5, 4.8, { weight: 700 });
      y = top + 20 + lines.length * 13;
    }
    for (const [kind, draw] of Object.entries(DRAW)) if (work[kind]) y = draw(y, work[kind]);
    if (work.hint) paragraph(`Hint: ${work.hint}`, 14, Math.min(y + 3.5, 262), 4.8, 158);
    return x;
  };
  return work.examples ? [page(true), page(false)] : [page(false)];
}
// A letter's strokes, with room around them for the numbers: a double letter is pulled apart, and a mixed vowel is a little smaller.
const spread = (letter, strokes) =>
  DOUBLES[letter]
    ? [...DOUBLES[letter]].flatMap((half, i) => letterStrokes(half, [22 + i * 37, 28, 22, 46]))
    : MIXED[letter]
      ? strokes.map(s => ({ ...s, points: s.points.map(([x, y]) => [15 + x * 0.75, 14 + y * 0.77]) }))
      : strokes;
// The vowel that two make together, such as ㅗ and ㅏ.
const together = pair => Object.keys(MIXED).find(v => MIXED[v] === pair.join(""));
