/* ---------- lessons about sentences ---------- */
// The Sentences tab in Learn. GRAMMAR.md says where the order and the way of teaching come from. Like the lessons on sounds, each has
// four parts, but its screens are listed one by one in steps, as what a sentence needs changes from lesson to lesson.
//   pair: the two forms of a little word, first the one for after a bottom letter: 을 and 를
//   A sentence is { word, rest }, with before if something comes first. The little word is worked out, so it's never written here:
//   { before: "저는", word: "사과", rest: "좋아해요." } is 저는 사과를 좋아해요.
//   Without rest, the little word ends the sentence: { before: "우리", word: "엄마" } is 우리 엄마예요.
//   When the ending isn't what decides, a sentence is written in full as say, with the little word in brackets: 학교[에] 가요. It needs a
//   word for its picture. pic is another word's picture to use instead. If a whole sentence has its own picture in sets/lessons.json, that's used.
//   group: the stage it suits, as in GRAMMAR.md
//   labels: what each of the pair is for, if it isn't about the bottom letter. choices: what to choose from, if it isn't the pair.
//   tag: what to look for in a tag step, and tagTitle its title
//   means is what it says in English, which students can hide with Help. A word's own meaning comes from its set.
//   Every sentence is from a word set, so that it has a recording, or is listed in sets/lessons.json to get one. Every word has a picture.
// Each step has a part (which of the four dots it's under) and a kind, which is one of SENTENCE_SCREENS:
//   hear: whole sentences to tap
//   english: the same sentence in English and Korean, a piece at a time: [words, what it is, its meaning]
//   swap: why Korean needs it: swapping two words changes what the English means, but not the Korean
//   when: when it's needed and when it isn't. plain is a sentence without the little word.
//   tag: finding the word it goes on, not the other one. who does the action, and by is the little word that shows it. With scored, it
//     counts for the stars.
//   rule: which form goes when
//   watch: the little word joining on
//   sort: words that need the first form (yes) and words that don't, with the reason. With plain, actions that need a little word at all.
//   join: putting the right form in
//   fill: choosing what goes in the space. because says what's happening, if the sentence doesn't. With scored, it counts for the stars.
//   order: putting a sentence in order
//   ask: choosing the right sentence. not is the wrong one, if it isn't the other of the pair. These give the stars.
//   mine: saying something true about yourself. There's no wrong answer.
const SENTENCE_LESSONS = {
  be: {
    name: "이에요 or 예요",
    letter: "예",
    colour: "#a9dcff",
    group: "First sentences",
    about: "우리 엄마예요",
    pair: ["이에요", "예요"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Each one says who it is. 우리 means “our”, or “my” for family.",
        sentences: [
          { before: "우리", word: "가족", means: "It's my family." },
          { before: "우리", word: "엄마", means: "It's my mum." },
        ],
        ask: "Can you hear 이에요 and 예요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "이에요 or 예요 says what someone or something is.",
        sentence: { before: "오늘은", word: "생일" },
        english: [
          ["Today", "person"],
          ["is", "link"],
          ["a birthday", "thing"],
        ],
        korean: [
          ["오늘은", "person", "today"],
          ["생일이에요", "thing", "is a birthday"],
        ],
        note: "In Korean, the “is” joins the end of 생일. 오늘 has 은, another little word, as we're talking about today.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "생일 is only a word: “birthday”. 생일이에요 is a whole sentence: “It's a birthday.” English has three words for this. Korean uses the same one each time.",
        rows: [
          { asks: "I am", answer: "a student.", sentence: { before: "나는", word: "학생" } },
          { asks: "We are", answer: "twins.", sentence: { before: "우리는", word: "쌍둥이" } },
          { asks: "It is", answer: "my mum.", sentence: { before: "우리", word: "엄마" } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “who is it?” or “what is it?”. The answer is a person, an animal, a thing or a day, and it gets 이에요 or 예요.",
        rows: [
          { asks: "Who is it?", answer: "Grandma!", sentence: { before: "우리", word: "할머니" }, means: "It's my grandma." },
          { asks: "What is it?", answer: "A puppy!", sentence: { before: "우리", word: "강아지" }, means: "It's my puppy." },
          { asks: "What day is it?", answer: "Christmas!", sentence: { before: "오늘은", word: "크리스마스" }, means: "Today is Christmas." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "English says “is” here too, but Korean doesn't need 이에요 or 예요.",
        rows: [
          { asks: "What is it like?", answer: "커요 means “is big”, so “is” is already inside.", plain: "곰이 커요.", means: "The bear is big." },
          { asks: "What is it doing?", answer: "자요 is an action. It's a whole sentence already.", plain: "고양이가 자요.", means: "The cat is sleeping." },
          { asks: "Is there one?", answer: "“There is” and “have” are 있어요.", plain: "책이 있어요.", means: "There is a book." },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Does it need 이에요 or 예요?",
        text: "Find the two that say what something is.",
        words: [
          { word: "커요", why: "커요 means “is big”. “Is” is already inside." },
          { word: "토끼", yes: true, why: "Yes! What is it? A rabbit! So it's 토끼예요: “It's a rabbit.”" },
          { word: "자요", why: "자요 is an action. It doesn't need 이에요 or 예요." },
          { word: "책", yes: true, why: "Yes! What is it? A book! So it's 책이에요: “It's a book.”" },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Does it need 이에요 or 예요?",
        text: "Find the two that say who or what it is.",
        words: [
          { word: "선생님", yes: true, why: "Yes! Who is it? A teacher! So it's 선생님이에요: “It's a teacher.”" },
          { word: "웃어요", why: "웃어요 is an action. It doesn't need 이에요 or 예요." },
          { word: "사과", yes: true, why: "Yes! What is it? An apple! So it's 사과예요: “It's an apple.”" },
          { word: "작아요", why: "작아요 means “is small”. “Is” is already inside." },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 이에요 or 예요?",
        text: "You know which words need it. Now look at the last syllable. Does it have a bottom letter?",
        examples: ["가족", "엄마"],
        note: "They mean the same thing. After a bottom letter, the extra 이 makes the word easier to say.",
      },
      { part: 2, kind: "watch", before: "우리", word: "가족", means: "It's my family.", text: "The last syllable is 족. It has a bottom letter, ㄱ. So it needs 이에요." },
      { part: 2, kind: "watch", before: "우리", word: "엄마", means: "It's my mum.", text: "The last syllable is 마. It has no bottom letter, so it needs 예요." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 이에요?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "의자", why: "자 has no bottom letter, so it's 의자예요." },
          { word: "가방", yes: true, why: "Yes! 방 has a bottom letter, ㅇ, so it's 가방이에요." },
          { word: "강아지", why: "강 has a bottom letter, but it isn't the last syllable. 지 has none, so it's 강아지예요." },
          { word: "곰", yes: true, why: "Yes! 곰 has a bottom letter, ㅁ, so it's 곰이에요." },
        ],
      },
      { part: 2, kind: "join", before: "우리", word: "할머니", means: "It's my grandma." },
      { part: 2, kind: "join", before: "오늘은", word: "생일", means: "Today is a birthday." },
      { part: 2, kind: "join", before: "우리", word: "고양이", means: "It's my cat." },
      {
        part: 2,
        kind: "order",
        text: "우리는 means “we”. The word with 예요 goes last.",
        before: "우리는",
        word: "쌍둥이",
        means: "We are twins.",
      },
      { part: 3, kind: "ask", before: "우리", word: "할아버지", means: "It's my grandpa." },
      { part: 3, kind: "ask", before: "오늘은", word: "설날", means: "Today is Lunar New Year." },
      { part: 3, kind: "ask", before: "우리", word: "아기", means: "It's my baby." },
      { part: 3, kind: "ask", before: "오늘은", word: "추석", means: "Today is Chuseok." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Pretend you're showing a photo. Who is it? Tap one, then tell a friend.",
        before: "우리",
        words: ["엄마", "아빠", "할머니", "할아버지", "강아지", "고양이"],
        means: ["It's my mum.", "It's my dad.", "It's my grandma.", "It's my grandpa.", "It's my puppy.", "It's my cat."],
      },
    ],
  },
  topic: {
    name: "은 or 는",
    letter: "은",
    colour: "#c9f2ab",
    group: "First sentences",
    about: "곰은 커요",
    pair: ["은", "는"],
    tag: "Tap the one we're talking about.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Each one starts with what it's about. Then there's a little word.",
        sentences: [
          { word: "곰", rest: "커요.", means: "Bears are big." },
          { word: "나비", rest: "예뻐요.", means: "Butterflies are pretty." },
        ],
        ask: "Can you hear 은 and 는?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "은 or 는 shows who or what you're talking about.",
        sentence: { word: "곰", rest: "커요." },
        english: [
          ["Bears", "thing"],
          ["are big", "action"],
        ],
        korean: [
          ["곰은", "thing", "bears"],
          ["커요", "action", "are big"],
        ],
        note: "It's like saying “Let's talk about bears. They're big.” English has no word for this.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "It tells people what you're talking about, before you say the rest. That's very useful when you compare two things.",
        rows: [
          { asks: "Summer?", answer: "It's hot.", sentence: { word: "여름", rest: "더워요." } },
          { asks: "But winter?", answer: "It's cold.", sentence: { word: "겨울", rest: "추워요." } },
        ],
        note: "은 says: first I'm talking about summer, and now I'm talking about winter.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “who or what am I talking about?”. That word gets 은 or 는, and it usually goes first.",
        rows: [
          { asks: "About you?", answer: "Say 나는, or 저는 to be more polite.", sentence: { word: "나", pic: "배고파요", rest: "배고파요." }, means: "I'm hungry." },
          { asks: "About someone you know?", answer: "Say who it is first.", sentence: { before: "우리", word: "언니", rest: "키가 커요." }, means: "My older sister is tall." },
          { asks: "About all of them?", answer: "Say what they're like.", sentence: { word: "토끼", rest: "귀여워요." }, means: "Rabbits are cute." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These usually have a different little word.",
        rows: [
          { asks: "What is the action done to?", answer: "That word has 을 or 를.", plain: "우유를 마셔요.", means: "I drink milk." },
          { asks: "Is it something new?", answer: "“Look, it's raining!” has 이 or 가.", plain: "비가 와요.", means: "It's raining." },
        ],
        note: "Sometimes 은 or 는 and 이 or 가 are both right, so you'll hear both. If everyone knows who you mean, you can leave the word out.",
      },
      {
        part: 1,
        kind: "tag",
        means: "My older brother rides a bus.",
        word: "형",
        rest: "버스를 타요.",
        other: "버스",
        wrong: "The bus is what he rides. Who are we talking about?",
        why: "We're talking about my older brother. So 형 gets 은.",
      },
      {
        part: 1,
        kind: "tag",
        means: "Mum drinks coffee.",
        word: "엄마",
        rest: "커피를 마셔요.",
        other: "커피",
        wrong: "The coffee is what she drinks. Who are we talking about?",
        why: "We're talking about Mum. So 엄마 gets 는.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 은 or 는?",
        text: "You know which word gets it. Now look at its last syllable. Does it have a bottom letter?",
        examples: ["곰", "나비"],
        note: "They mean the same thing. Having two makes the words easier to say.",
      },
      { part: 2, kind: "watch", word: "곰", rest: "커요.", means: "Bears are big.", text: "곰 has a bottom letter, ㅁ. So it needs 은." },
      { part: 2, kind: "watch", word: "나비", rest: "예뻐요.", means: "Butterflies are pretty.", text: "The last syllable is 비. It has no bottom letter, so it needs 는." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 은?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "강아지", why: "강 has a bottom letter, but it isn't the last syllable. 지 has none, so it's 강아지는." },
          { word: "공", yes: true, why: "Yes! 공 has a bottom letter, ㅇ, so it's 공은." },
          { word: "아기", why: "기 has no bottom letter, so it's 아기는." },
          { word: "달", yes: true, why: "Yes! 달 has a bottom letter, ㄹ, so it's 달은." },
        ],
      },
      { part: 2, kind: "join", word: "여름", rest: "더워요.", means: "Summer is hot." },
      { part: 2, kind: "join", before: "우리", word: "언니", rest: "키가 커요.", means: "My older sister is tall." },
      { part: 2, kind: "join", word: "겨울", rest: "추워요.", means: "Winter is cold." },
      {
        part: 2,
        kind: "order",
        text: "Start with who it's about. The action goes last.",
        word: "누나",
        rest: "모자를 써요.",
        means: "My older sister wears a hat.",
      },
      { part: 3, kind: "ask", word: "가을", rest: "시원해요.", means: "Autumn is cool." },
      { part: 3, kind: "ask", word: "거북이", pic: "느려요", rest: "느려요.", means: "Turtles are slow." },
      { part: 3, kind: "ask", word: "토끼", rest: "귀여워요.", means: "Rabbits are cute." },
      { part: 3, kind: "ask", word: "돌", pic: "무거워요", rest: "무거워요.", means: "Rocks are heavy." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which animal do you like best? Tap it, then tell a friend what it's like.",
        words: [
          { word: "곰", rest: "커요.", means: "Bears are big." },
          { word: "나비", rest: "예뻐요.", means: "Butterflies are pretty." },
          { word: "토끼", rest: "귀여워요.", means: "Rabbits are cute." },
          { word: "거북이", pic: "느려요", rest: "느려요.", means: "Turtles are slow." },
        ],
      },
    ],
  },
  last: {
    name: "The action goes last",
    letter: "요",
    colour: "#ffb199",
    group: "First sentences",
    about: "저는 축구를 해요",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Each sentence has an action. Listen for where it is.",
        sentences: [
          { say: "고양이가 [자요].", word: "고양이", means: "The cat is sleeping." },
          { say: "밥을 [먹어요].", word: "밥", means: "I eat rice." },
        ],
        ask: "Is the action first or last?",
      },
      {
        part: 1,
        kind: "english",
        title: "Where does the action go?",
        text: "In English, the action goes in the middle. In Korean, it goes last.",
        sentence: { say: "돼지가 밥을 [먹어요].", word: "밥" },
        english: [
          ["The pig", "person"],
          ["eats", "action"],
          ["rice", "thing"],
        ],
        korean: [
          ["돼지가", "person", "the pig"],
          ["밥을", "thing", "rice"],
          ["[먹어요]", "action", "eats"],
        ],
        note: "가 and 을 are little words. They have their own lessons.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does it matter?",
        text: "You don't know what happens until the end of a Korean sentence, so listen right to the end. These start in the same way, but end differently.",
        rows: [
          { asks: "The cat", answer: "is sleeping.", sentence: { say: "고양이가 [자요]." } },
          { asks: "The cat", answer: "says meow.", sentence: { say: "고양이가 야옹 [울어요]." } },
        ],
        note: "They both end in 요, which makes them polite.",
      },
      {
        part: 1,
        kind: "when",
        title: "What goes last?",
        text: "It isn't only actions. These three go last too.",
        rows: [
          { asks: "What someone does:", answer: "an action.", sentence: { say: "책을 [읽어요]." }, means: "I read a book." },
          { asks: "What something is like:", answer: "a describing word.", sentence: { say: "산이 [높아요]." }, means: "The mountain is high." },
          { asks: "What something is:", answer: "the word with 이에요 or 예요.", sentence: { say: "우리 [엄마예요]." }, means: "It's my mum." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "What goes before it?",
        text: "Everything else! Who, what, when and where all come before the action.",
        rows: [
          { asks: "When and where?", answer: "", sentence: { say: "저는 아홉 시에 학교에 [가요]." }, means: "I go to school at nine." },
          { asks: "Who with?", answer: "", sentence: { say: "저는 친구하고 [놀아요]." }, means: "I play with my friend." },
        ],
        note: "Questions have the same order: only your voice goes up. When people chat, they sometimes add a word after the action. When you write, always put the action last.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones go last?",
        text: "Find the two actions.",
        words: [
          { word: "학교", why: "학교 is a place, not an action. It goes before the action." },
          { word: "마셔요", yes: true, why: "Yes! 마셔요 is an action, so it goes last." },
          { word: "웃어요", yes: true, why: "Yes! 웃어요 is an action, so it goes last." },
          { word: "사과", why: "사과 is a thing, not an action. It goes before the action." },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones go last?",
        text: "This time, find one action and one word that says what something is like.",
        words: [
          { word: "커요", yes: true, why: "Yes! 커요 says what something is like: “is big”. So it goes last." },
          { word: "친구", why: "친구 is a person. It goes before the action." },
          { word: "연필", why: "연필 is a thing. It goes before the action." },
          { word: "그려요", yes: true, why: "Yes! 그려요 is an action, so it goes last." },
        ],
      },
      { part: 2, kind: "order", text: "Who does it? Then what do they do?", say: "친구가 [웃어요].", word: "친구", means: "My friend laughs." },
      { part: 2, kind: "order", text: "Start with who does it. The action goes last.", say: "엄마가 커피를 [마셔요].", word: "커피", means: "Mum drinks coffee." },
      { part: 2, kind: "order", text: "Start with 저는, which means “I”.", say: "저는 피아노를 [쳐요].", word: "피아노", means: "I play the piano." },
      { part: 2, kind: "order", text: "지수 is a name, and 기차로 means “by train”.", say: "지수는 기차로 [가요].", word: "기차", means: "Jisu goes by train." },
      { part: 3, kind: "ask", say: "왕자가 말을 [타요].", not: "왕자가 타요 말을.", word: "왕자", means: "The prince rides a horse.", why: "타요 is the action, so it goes last." },
      { part: 3, kind: "ask", say: "운동장에서 [놀아요].", not: "놀아요 운동장에서.", word: "운동장", means: "I play on the sports field.", why: "놀아요 is the action, so it goes last." },
      { part: 3, kind: "ask", say: "원숭이가 바나나를 [먹어요].", not: "원숭이가 먹어요 바나나를.", word: "원숭이", means: "The monkey eats the banana.", why: "먹어요 is the action, so it goes last." },
      { part: 3, kind: "ask", say: "나무가 [커요].", not: "커요 나무가.", word: "나무", means: "The tree is big.", why: "커요 says what the tree is like, so it goes last." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which one do you do? Tap it, then say the sentence to a friend. Remember to finish with 해요!",
        words: [
          { word: "축구", say: "저는 축구를 [해요].", means: "I play soccer." },
          { word: "농구", say: "저는 농구를 [해요].", means: "I play basketball." },
          { word: "수영", say: "저는 수영을 [해요].", means: "I swim." },
          { word: "달리기", say: "저는 달리기를 [해요].", means: "I run." },
          { word: "태권도", say: "저는 태권도를 [해요].", means: "I do taekwondo." },
          { word: "야구", say: "저는 야구를 [해요].", means: "I play baseball." },
        ],
      },
    ],
  },
  subject: {
    name: "이 or 가",
    letter: "이",
    colour: "#ff9ecb",
    group: "First sentences",
    about: "비가 와요",
    pair: ["이", "가"],
    tag: "Tap the one that does the action.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Look at the weather! Listen to what comes after the first word.",
        sentences: [
          { word: "바람", rest: "불어요.", means: "The wind blows." },
          { word: "비", rest: "와요.", means: "It's raining." },
        ],
        ask: "Can you hear 이 and 가?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "이 or 가 shows who or what does the action.",
        sentence: { word: "고양이", rest: "자요." },
        english: [
          ["The cat", "thing"],
          ["is sleeping", "action"],
        ],
        korean: [
          ["고양이가", "thing", "the cat"],
          ["자요", "action", "is sleeping"],
        ],
        note: "Who is sleeping? The cat! So 고양이 gets 가.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "In English, the order tells you who does the action. In Korean, words can swap places, so 이 or 가 tells you.",
        rows: [
          { asks: "Who eats?", answer: "The monkey, as it has 가.", sentence: { say: "원숭이[가] 바나나를 먹어요." } },
          { asks: "Swap them. Who eats now?", answer: "Still the monkey! It still has 가.", sentence: { say: "바나나를 원숭이[가] 먹어요." } },
        ],
        note: "Both mean “The monkey eats the banana”.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask one of these questions. The answer gets 이 or 가.",
        rows: [
          { asks: "Who does it?", answer: "The puppy!", sentence: { word: "강아지", rest: "달려요." }, means: "The puppy runs." },
          { asks: "What is like that?", answer: "The bear!", sentence: { word: "곰", rest: "커요." }, means: "The bear is big." },
          { asks: "What is there?", answer: "A book!", sentence: { word: "책", rest: "있어요." }, means: "There is a book." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These usually have a different little word.",
        rows: [
          { asks: "What is the action done to?", answer: "That word has 을 or 를.", plain: "밥을 먹어요.", means: "I eat rice." },
          { asks: "Is it what you're talking about?", answer: "That word can have 은 or 는.", plain: "겨울은 추워요.", means: "Winter is cold." },
        ],
        note: "Sometimes 이 or 가 and 은 or 는 are both right, so you'll hear both. “I” and “who” change: they're 제가 or 내가, and 누가.",
      },
      {
        part: 1,
        kind: "tag",
        means: "The pig eats rice.",
        word: "돼지",
        rest: "밥을 먹어요.",
        other: "밥",
        wrong: "The rice gets eaten. Who does the eating?",
        why: "Who eats? The pig! So 돼지 gets 가.",
      },
      {
        part: 1,
        kind: "tag",
        means: "The teacher reads a book.",
        word: "선생님",
        rest: "책을 읽어요.",
        other: "책",
        wrong: "The book gets read. Who does the reading?",
        why: "Who reads? The teacher! So 선생님 gets 이.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 이 or 가?",
        text: "You know which word gets it. Now look at its last syllable. Does it have a bottom letter?",
        examples: ["바람", "비"],
        note: "They mean the same thing. Having two makes the words easier to say.",
      },
      { part: 2, kind: "watch", word: "바람", rest: "불어요.", means: "The wind blows.", text: "The last syllable is 람. It has a bottom letter, ㅁ. So it needs 이." },
      { part: 2, kind: "watch", word: "비", rest: "와요.", means: "It's raining.", text: "비 has no bottom letter, so it needs 가." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 이?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "연필", yes: true, why: "Yes! 필 has a bottom letter, ㄹ, so it's 연필이." },
          { word: "금붕어", why: "금 and 붕 have bottom letters, but they aren't the last syllable. 어 has none, so it's 금붕어가." },
          { word: "나비", why: "비 has no bottom letter, so it's 나비가." },
          { word: "창문", yes: true, why: "Yes! 문 has a bottom letter, ㄴ, so it's 창문이." },
        ],
      },
      { part: 2, kind: "join", word: "산", rest: "높아요.", means: "The mountain is high." },
      { part: 2, kind: "join", word: "나무", rest: "커요.", means: "The tree is big." },
      { part: 2, kind: "join", word: "꽃", rest: "예뻐요.", means: "The flower is pretty." },
      {
        part: 2,
        kind: "order",
        text: "Start with who does it. 당근 is a carrot.",
        word: "토끼",
        rest: "당근을 먹어요.",
        means: "The rabbit eats a carrot.",
      },
      { part: 3, kind: "ask", word: "해", rest: "떠요.", means: "The sun rises." },
      { part: 3, kind: "ask", word: "옷", rest: "많아요.", means: "There are lots of clothes." },
      { part: 3, kind: "ask", word: "친구", rest: "웃어요.", means: "My friend laughs." },
      { part: 3, kind: "ask", word: "용", rest: "날아요.", means: "The dragon flies." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "What can you see around you? Tap it, then tell a friend.",
        words: ["책", "연필", "가위", "의자", "책상", "창문"],
        means: ["There is a book.", "There is a pencil.", "There are scissors.", "There is a chair.", "There is a desk.", "There is a window."],
        rest: "있어요.",
      },
    ],
  },
  object: {
    name: "을 or 를",
    letter: "을",
    colour: "#ffcf5c",
    group: "First sentences",
    about: "밥을 먹어요",
    pair: ["을", "를"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Two sentences about eating. Each has a little word right after the food.",
        sentences: [
          { word: "밥", rest: "먹어요.", means: "I eat rice." },
          { word: "사과", rest: "먹어요.", means: "I eat an apple." },
        ],
        ask: "Can you hear 을 and 를?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "을 or 를 is like a tag on a word. It says: the action is done to this one.",
        sentence: { before: "돼지가", word: "밥", rest: "먹어요." },
        english: [
          ["The pig", "person"],
          ["eats", "action"],
          ["rice", "thing"],
        ],
        korean: [
          ["돼지가", "person", "the pig"],
          ["밥을", "thing", "rice"],
          ["먹어요", "action", "eats"],
        ],
        note: "Eats what? Rice! So 밥 gets the tag. 돼지 has 가, another little word, as the pig does the eating.",
      },
      {
        part: 1,
        kind: "swap",
        title: "Why does Korean need it?",
        text: "Let's swap the monkey and the banana.",
        english: ["The monkey eats the banana.", "The banana eats the monkey."],
        englishNote: "Now it means something else! In English, the order tells you who gets eaten.",
        sentence: { before: "원숭이가", word: "바나나", rest: "먹어요." },
        koreanNote: "It still means the monkey eats the banana. In Korean, the tag tells you, and 바나나 kept its 를.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Say the action, then ask “what?” or “who?”. If there's an answer, it needs 을 or 를.",
        rows: [
          { asks: "Eat what?", answer: "Rice!", sentence: { word: "밥", rest: "먹어요." }, means: "I eat rice." },
          { asks: "Meet who?", answer: "A friend!", sentence: { word: "친구", rest: "만나요." }, means: "I meet a friend." },
          { asks: "Sleep what?", answer: "That makes no sense, so there's no tag.", plain: "자요.", means: "I sleep." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These need a different little word.",
        rows: [
          { asks: "Go where? Go when?", answer: "Places and times use 에.", plain: "저는 아홉 시에 학교에 가요.", means: "I go to school at nine." },
          { asks: "Have what?", answer: "있어요 (have) uses 이 or 가.", plain: "책이 있어요.", means: "I have a book." },
        ],
        note: "When people chat, they often leave 을 or 를 out. Always put it in when you write.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Does it need 을 or 를?",
        text: "Ask “what?” after each action. Find the two that have an answer.",
        words: [
          { word: "마셔요", yes: true, why: "Yes! Drink what? It could be water or milk. That word needs 을 or 를." },
          { word: "자요", why: "Sleep what? There's no answer, so it doesn't need 을 or 를." },
          { word: "웃어요", why: "Laugh what? There's no answer, so it doesn't need 을 or 를." },
          { word: "읽어요", yes: true, why: "Yes! Read what? It could be a book. That word needs 을 or 를." },
        ],
      },
      {
        part: 1,
        kind: "tag",
        means: "Mum drinks coffee.",
        who: "엄마",
        by: "가",
        word: "커피",
        rest: "마셔요.",
        wrong: "Mum does the drinking. What does she drink?",
        why: "Drinks what? Coffee! So 커피 gets 를.",
      },
      {
        part: 1,
        kind: "tag",
        means: "Dad listens to the radio.",
        who: "아빠",
        by: "가",
        word: "라디오",
        rest: "들어요.",
        wrong: "Dad does the listening. What does he listen to?",
        why: "Listens to what? The radio! So 라디오 gets 를.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 을 or 를?",
        text: "You know which word gets the tag. Now look at its last syllable. Does it have a bottom letter?",
        examples: ["밥", "사과"],
        note: "They mean the same thing. Having two makes the words easier to say.",
      },
      { part: 2, kind: "watch", word: "밥", rest: "먹어요.", means: "I eat rice.", text: "밥 has a bottom letter, ㅂ. So it needs 을." },
      { part: 2, kind: "watch", word: "사과", rest: "먹어요.", means: "I eat an apple.", text: "The last syllable is 과. It has no bottom letter, so it needs 를." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 을?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "우유", why: "유 has no bottom letter, so it's 우유를." },
          { word: "빵", yes: true, why: "Yes! 빵 has a bottom letter, ㅇ, so it's 빵을." },
          { word: "연필", yes: true, why: "Yes! 필 has a bottom letter, ㄹ, so it's 연필을." },
          { word: "김치", why: "김 has a bottom letter, but it isn't the last syllable. 치 has none, so it's 김치를." },
        ],
      },
      { part: 2, kind: "join", word: "물", rest: "마셔요.", means: "I drink water." },
      { part: 2, kind: "join", before: "저는", word: "축구", rest: "해요.", means: "I play soccer." },
      { part: 2, kind: "join", word: "도시락", rest: "먹어요.", means: "I eat my packed lunch." },
      {
        part: 2,
        kind: "order",
        text: "Start with 저는, which means “I”. In Korean, the action goes last.",
        before: "저는",
        word: "포도",
        rest: "좋아해요.",
        means: "I like grapes.",
      },
      { part: 3, kind: "ask", word: "옷", rest: "입어요.", means: "I put on clothes." },
      {
        part: 3,
        kind: "tag",
        scored: true,
        means: "The teacher reads a book.",
        who: "선생님",
        by: "이",
        word: "책",
        rest: "읽어요.",
        wrong: "The teacher does the reading. What gets read?",
        why: "Reads what? A book! So 책 gets 을.",
      },
      { part: 3, kind: "ask", before: "저는", word: "피아노", rest: "쳐요.", means: "I play the piano." },
      { part: 3, kind: "ask", word: "문", rest: "열어요.", means: "I open the door." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which one do you like? Tap it, then say the sentence to a friend.",
        before: "저는",
        words: ["사과", "수박", "딸기", "포도", "바나나", "사탕"],
        means: ["I like apples.", "I like watermelon.", "I like strawberries.", "I like grapes.", "I like bananas.", "I like lollies."],
        rest: "좋아해요.",
      },
    ],
  },
  place: {
    name: "에, for where and when",
    letter: "에",
    colour: "#a9dcff",
    group: "Adding details",
    about: "바다에 가요",
    tagTitle: "Which word gets 에?",
    tag: "Tap the place or the time.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One says where, and one says when. Both have the same little word.",
        sentences: [
          { say: "바다[에] 가요.", word: "바다", means: "I go to the sea." },
          { say: "봄[에] 꽃이 펴요.", word: "봄", means: "Flowers bloom in spring." },
        ],
        ask: "Can you hear 에?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "에 shows where you're going, where something is, or when something happens.",
        sentence: { say: "바다[에] 가요.", word: "바다" },
        english: [
          ["I go", "action"],
          ["to", "link"],
          ["the sea", "thing"],
        ],
        korean: [
          ["바다[에]", "thing", "to the sea"],
          ["가요", "action", "I go"],
        ],
        note: "In English, “to” comes before the place. In Korean, 에 joins the end of it.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "Without it, you'd only hear “sea, go”. English has “to”, “in” and “at” for this. Korean uses 에 for all of them.",
        rows: [
          { asks: "to", answer: "school", sentence: { say: "나는 학교[에] 가요." } },
          { asks: "in", answer: "the room", sentence: { say: "방[에] 침대가 있어요." } },
          { asks: "at", answer: "seven o'clock", sentence: { say: "일곱 시[에] 일어나요." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask one of these questions. The answer gets 에.",
        rows: [
          { asks: "Go where?", answer: "To the park!", sentence: { say: "지수는 공원[에] 가요." }, means: "Jisu goes to the park." },
          { asks: "Where is it?", answer: "In our house!", sentence: { say: "우리 집[에] 소파가 있어요." }, means: "There's a sofa in our house." },
          { asks: "When?", answer: "At Lunar New Year!", sentence: { say: "저는 설날[에] 한복을 입어요." }, means: "I wear a hanbok at Lunar New Year." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "Two things look like they need 에, but they don't.",
        rows: [
          { asks: "Yesterday, today, now or tomorrow?", answer: "어제, 오늘, 지금 and 내일 have no 에.", plain: "저는 지금 그림을 그려요.", means: "I'm drawing a picture now." },
          { asks: "Doing something at a place?", answer: "That's 에서, in its own lesson.", plain: "운동장에서 놀아요.", means: "I play on the sports field." },
        ],
        note: "에 never changes, with a bottom letter or without one: 집에, 학교에.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones can have 에?",
        text: "Find a place and a time.",
        words: [
          { word: "먹어요", why: "먹어요 is an action, not a place or a time." },
          { word: "병원", yes: true, why: "Yes! It's a place, so you can go there: 병원에 가요." },
          { word: "열 시", yes: true, why: "Yes! It's a time. “At ten o'clock” is 열 시에." },
          { word: "커요", why: "커요 says what something is like. It isn't a place or a time." },
        ],
      },
      {
        part: 2,
        kind: "tag",
        means: "I read a book at two o'clock.",
        say: "두 시[에] 책을 읽어요.",
        word: "두 시",
        other: "책",
        wrong: "The book is what you read. When do you read it?",
        why: "When? At two o'clock! So 두 시 gets 에.",
      },
      {
        part: 2,
        kind: "tag",
        means: "There's a computer in the room.",
        say: "방[에] 컴퓨터가 있어요.",
        word: "방",
        other: "컴퓨터",
        wrong: "The computer is the thing that's there. Where is it?",
        why: "Where is it? In the room! So 방 gets 에.",
      },
      {
        part: 2,
        kind: "tag",
        means: "I go to school with my friend.",
        say: "친구와 학교[에] 가요.",
        word: "학교",
        other: "친구",
        wrong: "Your friend goes with you. Where do you go?",
        why: "Go where? To school! So 학교 gets 에.",
      },
      { part: 2, kind: "order", text: "Start with who goes. 우리는 means “we”.", say: "우리는 공항[에] 가요.", word: "공항", means: "We go to the airport." },
      { part: 2, kind: "order", text: "Start with the time. The action goes last.", say: "열 시[에] 과자를 먹어요.", word: "열 시", means: "I eat biscuits at ten o'clock." },
      {
        part: 3,
        kind: "tag",
        scored: true,
        means: "There are lots of trees in the forest.",
        say: "숲[에] 나무가 많아요.",
        word: "숲",
        other: "나무",
        wrong: "The trees are what's there. Where are they?",
        why: "Where are they? In the forest! So 숲 gets 에.",
      },
      {
        part: 3,
        kind: "tag",
        scored: true,
        means: "I play with my friend at four o'clock.",
        say: "네 시[에] 친구와 놀아요.",
        word: "네 시",
        other: "친구",
        wrong: "Your friend plays with you. When do you play?",
        why: "When? At four o'clock! So 네 시 gets 에.",
      },
      {
        part: 3,
        kind: "tag",
        scored: true,
        means: "I eat rice at eight o'clock.",
        say: "여덟 시[에] 밥을 먹어요.",
        word: "여덟 시",
        other: "밥",
        wrong: "The rice is what you eat. When do you eat it?",
        why: "When? At eight o'clock! So 여덟 시 gets 에.",
      },
      { part: 3, kind: "ask", say: "지수는 가게[에] 가요.", not: "지수에 가게는 가요.", word: "가게", means: "Jisu goes to the shop.", why: "The shop is where Jisu goes, so it's 가게에." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Where do you go? Tap it, then tell a friend. Remember 에!",
        words: [
          { word: "학교", say: "저는 학교[에] 가요.", means: "I go to school." },
          { word: "공원", say: "저는 공원[에] 가요.", means: "I go to the park." },
          { word: "도서관", say: "저는 도서관[에] 가요.", means: "I go to the library." },
          { word: "가게", say: "저는 가게[에] 가요.", means: "I go to the shop." },
          { word: "식당", say: "저는 식당[에] 가요.", means: "I go to a restaurant." },
          { word: "바다", say: "저는 바다[에] 가요.", means: "I go to the sea." },
        ],
      },
    ],
  },
  count: {
    name: "개, 마리 or 명",
    letter: "개",
    colour: "#ffcf5c",
    group: "Adding details",
    about: "곰 세 마리",
    pair: ["개", "마리", "명"],
    labels: ["Things", "Animals", "People"],
    choices: ["개가", "마리가", "명이"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "How many are there? Listen to the word after the number.",
        sentences: [
          { say: "사과 한 [개]가 있어요.", word: "사과 한 개", means: "There is one apple." },
          { say: "곰 세 [마리]가 있어요.", word: "곰 세 마리", means: "There are three bears." },
        ],
        ask: "Can you hear 개 and 마리?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "개, 마리 or 명 goes after a number, when you say how many.",
        sentence: { say: "곰 세 [마리]가 있어요.", word: "곰 세 마리" },
        english: [
          ["three", "person"],
          ["bears", "thing"],
        ],
        korean: [
          ["곰", "thing", "bear"],
          ["세", "person", "three"],
          ["[마리]", "link", "for animals"],
        ],
        note: "The order is the word, the number, then the counting word. In the sentence, 가 comes after them all.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "English does this for some things: three slices of pizza. Korean does it for nearly everything. The word itself doesn't change: it's 곰 for one bear, or for three.",
        rows: [
          { asks: "two", answer: "birds", sentence: { say: "새 두 [마리]가 있어요." } },
          { asks: "four", answer: "balls", sentence: { say: "공 네 [개]가 있어요." } },
        ],
      },
      {
        part: 1,
        kind: "rule",
        title: "Which one do you use?",
        text: "Ask what you're counting.",
        examples: ["공 네 [개]", "새 두 [마리]", "아이 세 [명]"],
        note: "To be polite about a teacher or a grandparent, say 분, not 명.",
      },
      {
        part: 1,
        kind: "when",
        title: "The numbers change too",
        text: "Four numbers get shorter before a counting word.",
        rows: [
          { asks: "하나 → 한, 둘 → 두", answer: "", sentence: { say: "새 두 [마리]가 있어요." }, means: "There are two birds." },
          { asks: "셋 → 세, 넷 → 네", answer: "", sentence: { say: "공 네 [개]가 있어요." }, means: "There are four balls." },
          { asks: "Five to ten", answer: "stay the same.", sentence: { say: "별 다섯 [개]가 있어요." }, means: "There are five stars." },
        ],
        note: "Bigger ones do it too: 열하나 → 열한. 스물 (twenty) is 스무.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use them?",
        text: "Not always, and some things have their own.",
        rows: [
          { asks: "No number?", answer: "No counting word.", plain: "가방이 있어요.", means: "There is a bag." },
          { asks: "Only saying numbers?", answer: "하나, 둘, 셋 are enough.", plain: "하나", means: "One" },
          { asks: "A drink, or a ticket?", answer: "That's 잔 for cups, and 장 for flat things.", plain: "비행기표가 두 장 있어요.", means: "There are two plane tickets." },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones use 마리?",
        text: "Find the two animals.",
        words: [
          { word: "의자", why: "A chair is a thing, so it uses 개." },
          { word: "토끼", yes: true, why: "Yes! A rabbit is an animal, so it uses 마리." },
          { word: "가수", why: "A singer is a person, so it uses 명." },
          { word: "나비", yes: true, why: "Yes! A butterfly is an animal, so it uses 마리." },
        ],
      },
      { part: 2, kind: "fill", say: "공 네 [개가] 있어요.", word: "공 네 개", means: "There are four balls.", why: "Balls are things, so it's 개." },
      { part: 2, kind: "fill", say: "새 두 [마리가] 있어요.", word: "새 두 마리", means: "There are two birds.", why: "Birds are animals, so it's 마리." },
      { part: 2, kind: "fill", say: "아이 세 [명이] 있어요.", word: "아이", means: "There are three children.", why: "Children are people, so it's 명." },
      { part: 2, kind: "order", text: "The word, then the number, then the counting word.", say: "곰 세 [마리]가 있어요.", word: "곰 세 마리", means: "There are three bears." },
      { part: 3, kind: "fill", scored: true, say: "개 여섯 [마리가] 있어요.", word: "개 여섯 마리", means: "There are six dogs.", why: "Dogs are animals, so it's 마리. This 개 means “dog”!" },
      { part: 3, kind: "fill", scored: true, say: "친구 두 [명이] 있어요.", word: "친구", means: "There are two friends.", why: "Friends are people, so it's 명." },
      { part: 3, kind: "fill", scored: true, say: "달걀 일곱 [개가] 있어요.", word: "달걀 일곱 개", means: "There are seven eggs.", why: "Eggs are things, so it's 개." },
      { part: 3, kind: "fill", scored: true, say: "오리 여덟 [마리가] 있어요.", word: "오리 여덟 마리", means: "There are eight ducks.", why: "Ducks are animals, so it's 마리." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "How many people are in your family? Tap the number, then tell a friend.",
        words: [
          { label: "2", say: "우리 가족은 두 [명]이에요.", means: "There are two people in my family." },
          { label: "3", say: "우리 가족은 세 [명]이에요.", means: "There are three people in my family." },
          { label: "4", say: "우리 가족은 네 [명]이에요.", means: "There are four people in my family." },
          { label: "5", say: "우리 가족은 다섯 [명]이에요.", means: "There are five people in my family." },
          { label: "6", say: "우리 가족은 여섯 [명]이에요.", means: "There are six people in my family." },
          { label: "7", say: "우리 가족은 일곱 [명]이에요.", means: "There are seven people in my family." },
        ],
      },
    ],
  },
  polite: {
    name: "Polite or casual?",
    letter: "요",
    colour: "#c9e265",
    group: "Adding details",
    about: "먹어요, 먹어",
    pair: ["요", "No 요"],
    labels: ["To a teacher", "To a friend"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "The first is to a teacher, and the second is to a friend.",
        sentences: [
          { say: "사과를 먹어[요].", word: "사과", means: "I'm eating an apple." },
          { say: "사과를 먹어.", word: "사과", means: "I'm eating an apple." },
        ],
        ask: "Which part is different?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "요 at the end makes a sentence polite.",
        sentence: { say: "사과를 먹어[요].", word: "사과" },
        english: [
          ["I'm eating", "action"],
          ["an apple", "thing"],
        ],
        korean: [
          ["사과를", "thing", "an apple"],
          ["먹어", "action", "I'm eating"],
          ["[요]", "link", "polite"],
        ],
        note: "English has no word like 요. We show we're being polite in other ways, such as “please”.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "Korean changes with who you're talking to. The meaning stays the same.",
        rows: [
          { asks: "To your teacher?", answer: "Polite, with 요", sentence: { say: "학교에 가[요]." }, means: "I'm going to school." },
          { asks: "To your friend?", answer: "Casual, without 요", sentence: { say: "학교에 가." }, means: "I'm going to school." },
        ],
        note: "“I” changes too: 저는 is polite, and 나는 is casual.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you use each one?",
        text: "Ask “who am I talking to?”.",
        rows: [
          { asks: "A teacher, or a grown-up you don't know well?", answer: "Polite", sentence: { say: "우유를 마셔[요]." }, means: "I'm drinking milk." },
          { asks: "A friend your age, or a younger child?", answer: "Casual", sentence: { say: "우유를 마셔." }, means: "I'm drinking milk." },
        ],
        note: "With your family, do what your family does. Lots of children leave out 요 with their mum and dad. If you're not sure, use 요.",
      },
      {
        part: 1,
        kind: "sort",
        title: "Who gets 요?",
        text: "Tap everyone you'd be polite to.",
        plain: true,
        words: [
          { word: "선생님", yes: true, why: "A teacher is a grown-up at school, so use 요." },
          { word: "친구", yes: false, why: "A friend is your age, so you can leave out 요." },
          { word: "의사", yes: true, why: "A doctor is a grown-up you don't know well, so use 요." },
          { word: "아기", yes: false, why: "A baby is younger than you, so you can leave out 요." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it casual?",
        text: "Take off 요. But 이에요 and 예요 change.",
        rows: [
          { asks: "먹어요", answer: "→ take off 요", plain: "먹어", means: "eat" },
          { asks: "생일이에요", answer: "→ 이에요 turns into 이야", plain: "생일[이야]", means: "it's a birthday" },
          { asks: "뭐예요?", answer: "→ 예요 turns into 야", plain: "뭐[야]?", means: "What is it?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Good night!",
        text: "Sometimes 요 isn't enough. A few words change completely to show respect to someone much older.",
        rows: [
          { asks: "To a friend", answer: "", sentence: { say: "잘 자" }, means: "Good night" },
          { asks: "To a grown-up", answer: "", sentence: { say: "잘 자[요]" }, means: "Good night" },
          { asks: "To Grandma or Grandpa", answer: "", sentence: { say: "안녕히 주무세요" }, means: "Good night" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Happy birthday!",
        text: "This one changes too. 생신 is a respectful word for 생일.",
        rows: [
          { asks: "To a friend", answer: "", sentence: { say: "생일 축하해" }, means: "Happy birthday" },
          { asks: "To a grown-up", answer: "", sentence: { say: "생일 축하해[요]" }, means: "Happy birthday" },
          { asks: "To Grandma or Grandpa", answer: "", sentence: { say: "생신 축하드려요" }, means: "Happy birthday" },
        ],
        note: "Words that end in 니다, such as 감사합니다 (thank you), are polite too.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So do you need 요?",
        text: "Ask “who am I talking to?”.",
        examples: ["자[요]", "자"],
        note: "이에요 turns into 이야, and 예요 turns into 야.",
      },
      { part: 2, kind: "fill", because: "You're telling your teacher.", say: "빵을 [먹어요].", choices: ["먹어요", "먹어"], word: "빵", means: "I'm eating bread.", why: "A teacher is a grown-up, so it's polite: 먹어요." },
      { part: 2, kind: "fill", because: "You're telling your best friend.", say: "공원에 [가].", choices: ["가요", "가"], word: "공원", means: "I'm going to the park.", why: "It's a friend, so take off 요: 가." },
      { part: 2, kind: "fill", because: "You're telling a friend at school.", say: "오늘은 생일[이야].", choices: ["이에요", "이야"], word: "생일", means: "Today is my birthday.", why: "It's a friend, so 이에요 turns into 이야." },
      { part: 2, kind: "order", text: "You're talking to your teacher, so end with the polite word.", say: "오늘은 학교에 가[요].", word: "학교", means: "I'm going to school today." },
      { part: 3, kind: "fill", scored: true, because: "It's raining. You're asking someone who works in a shop.", say: "우산이 [있어요]?", choices: ["있어요", "있어"], word: "우산이 있어요?", means: "Do you have an umbrella?", why: "It's a grown-up you don't know well, so it's 있어요." },
      { part: 3, kind: "fill", scored: true, because: "You're asking a friend.", say: "이게 [뭐야]?", choices: ["뭐예요", "뭐야"], word: "이게 뭐야?", means: "What is this?", why: "It's a friend, so 예요 turns into 야." },
      { part: 3, kind: "fill", scored: true, because: "Grandpa is going to bed.", say: "[안녕히 주무세요]", choices: ["잘 자", "안녕히 주무세요"], word: "안녕히 주무세요", means: "Good night", why: "Grandpa is much older than you, so show respect: 안녕히 주무세요." },
      { part: 3, kind: "fill", scored: true, because: "It's your friend's birthday.", say: "[생일 축하해]", choices: ["생신 축하드려요", "생일 축하해"], word: "생일 축하해", means: "Happy birthday", why: "It's a friend, so it's casual. 생신 is only for someone much older." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Tap one. Say it to a friend, or go and tell your teacher.",
        words: [
          { word: "딸기", say: "나는 딸기를 좋아해.", means: "To a friend: I like strawberries." },
          { word: "축구", say: "나는 축구를 좋아해.", means: "To a friend: I like soccer." },
          { word: "고양이", say: "나는 고양이를 좋아해.", means: "To a friend: I like cats." },
          { word: "수박", say: "저는 수박을 좋아해[요].", means: "To a teacher: I like watermelon." },
          { word: "책", say: "저는 책을 좋아해[요].", means: "To a teacher: I like books." },
          { word: "강아지", say: "저는 강아지를 좋아해[요].", means: "To a teacher: I like puppies." },
        ],
      },
    ],
  },
  time: {
    name: "Yesterday, now, tomorrow",
    letter: "ㅆ",
    colour: "#d9c2ff",
    group: "Saying more",
    about: "어제 먹었어요",
    pair: ["었어요", "어요", "을 거예요"],
    labels: ["어제 yesterday", "지금 now", "내일 tomorrow"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One is yesterday, and one is now. Listen to how they end.",
        sentences: [
          { say: "저는 어제 김밥을 먹[었어요].", word: "먹었어요", means: "I ate gimbap yesterday." },
          { say: "저는 지금 김밥을 먹[어요].", word: "먹어요", means: "I'm eating gimbap now." },
        ],
        ask: "Which part is different?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "The end of the action shows when it happens.",
        sentence: { say: "저는 어제 김밥을 먹[었어요].", word: "먹었어요" },
        english: [
          ["I ate", "action"],
          ["gimbap", "thing"],
        ],
        korean: [
          ["김밥을", "thing", "gimbap"],
          ["먹[었어요]", "action", "I ate"],
        ],
        note: "“Eat” turns into “ate”. In Korean, the end of 먹어요 changes.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "You can leave out 어제, 지금 and 내일. The ending still tells everyone when.",
        rows: [
          { asks: "I drew", answer: "a picture yesterday.", sentence: { say: "저는 어제 그림을 그[렸어요]." } },
          { asks: "I'm drawing", answer: "a picture now.", sentence: { say: "저는 지금 그림을 그[려요]." } },
          { asks: "I will draw", answer: "a picture tomorrow.", sentence: { say: "저는 내일 그림을 그[릴 거예요]." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you use each one?",
        text: "Ask “has it happened yet?”.",
        rows: [
          { asks: "Yes, it's finished.", answer: "It could be yesterday, or this morning.", sentence: { say: "저는 어제 김밥을 먹[었어요]." }, means: "I ate gimbap yesterday." },
          { asks: "It's happening now.", answer: "Or you do it every day.", sentence: { say: "저는 지금 김밥을 먹[어요]." }, means: "I'm eating gimbap now." },
          { asks: "Not yet.", answer: "It could be tomorrow, or later today.", sentence: { say: "저는 내일 김밥을 먹[을 거예요]." }, means: "I will eat gimbap tomorrow." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "It already happened",
        text: "Take off 요, put ㅆ under the last syllable, then add 어요.",
        rows: [
          { asks: "먹어요", answer: "→ 먹어 + ㅆ + 어요", plain: "먹[었어요]", means: "ate" },
          { asks: "그려요", answer: "→ 그려 + ㅆ + 어요", plain: "그[렸어요]", means: "drew" },
          { asks: "만들어요", answer: "→ 만들어 + ㅆ + 어요", plain: "만들[었어요]", means: "made" },
        ],
        note: "Try 가요 → 갔어요. But 이에요 is 이었어요, and 예요 is 였어요.",
      },
      {
        part: 1,
        kind: "when",
        title: "It hasn't happened yet",
        text: "Take 다 off the dictionary word. Does it have a bottom letter?",
        rows: [
          { asks: "Yes: 먹다", answer: "→ add 을 거예요", plain: "먹[을 거예요]", means: "will eat" },
          { asks: "No: 그리다", answer: "→ put ㄹ under 리, then add 거예요", plain: "그[릴 거예요]", means: "will draw" },
          { asks: "It's already ㄹ: 만들다", answer: "→ just add 거예요", plain: "만들 [거예요]", means: "will make" },
        ],
        note: "A few are different: 듣다 → 들을 거예요.",
      },
      { part: 2, kind: "fill", say: "저는 지금 김밥을 [먹어요].", choices: ["먹었어요", "먹어요", "먹을 거예요"], word: "먹어요", means: "I'm eating gimbap now.", why: "지금 is “now”, so it's 먹어요." },
      { part: 2, kind: "fill", say: "저는 어제 그림을 [그렸어요].", choices: ["그렸어요", "그려요", "그릴 거예요"], word: "그렸어요", means: "I drew a picture yesterday.", why: "어제 is “yesterday”. So it's 그렸어요." },
      { part: 2, kind: "fill", say: "저는 내일 그림을 [그릴 거예요].", choices: ["그렸어요", "그려요", "그릴 거예요"], word: "그릴 거예요", means: "I will draw a picture tomorrow.", why: "내일 is “tomorrow”. So it's 그릴 거예요." },
      { part: 2, kind: "order", text: "Start with 저는, then say when. The action goes last.", say: "저는 어제 김밥을 [먹었어요].", word: "먹었어요", means: "I ate gimbap yesterday." },
      { part: 3, kind: "fill", scored: true, say: "저는 어제 눈사람을 [만들었어요].", choices: ["만들었어요", "만들어요", "만들 거예요"], word: "만들었어요", means: "I made a snowman yesterday.", why: "어제 is “yesterday”. It's finished, so it's 만들었어요." },
      { part: 3, kind: "fill", scored: true, say: "저는 내일 김밥을 [먹을 거예요].", choices: ["먹었어요", "먹어요", "먹을 거예요"], word: "먹을 거예요", means: "I will eat gimbap tomorrow.", why: "내일 is “tomorrow”. It hasn't happened yet, so it's 먹을 거예요." },
      { part: 3, kind: "fill", scored: true, say: "저는 지금 눈사람을 [만들어요].", choices: ["만들었어요", "만들어요", "만들 거예요"], word: "만들어요", means: "I'm making a snowman now.", why: "지금 is “now”, so it's 만들어요." },
      { part: 3, kind: "fill", scored: true, say: "저는 내일 눈사람을 [만들 거예요].", choices: ["만들었어요", "만들어요", "만들 거예요"], word: "만들 거예요", means: "I will make a snowman tomorrow.", why: "내일 is “tomorrow”. It hasn't happened yet, so it's 만들 거예요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Pretend you did it yesterday, or will do it tomorrow. Tap one, then tell a friend.",
        words: [
          { word: "먹었어요", say: "저는 어제 김밥을 먹[었어요].", means: "I ate gimbap yesterday." },
          { word: "그렸어요", say: "저는 어제 그림을 그[렸어요].", means: "I drew a picture yesterday." },
          { word: "만들었어요", say: "저는 어제 눈사람을 만들[었어요].", means: "I made a snowman yesterday." },
          { word: "먹을 거예요", say: "저는 내일 김밥을 먹[을 거예요].", means: "I will eat gimbap tomorrow." },
          { word: "그릴 거예요", say: "저는 내일 그림을 그[릴 거예요].", means: "I will draw a picture tomorrow." },
          { word: "만들 거예요", say: "저는 내일 눈사람을 만들 [거예요].", means: "I will make a snowman tomorrow." },
        ],
      },
    ],
  },
  doing: {
    name: "에 or 에서",
    letter: "서",
    colour: "#8fe0d0",
    group: "Saying more",
    about: "운동장에서 놀아요",
    pair: ["에", "에서"],
    labels: ["Go, be, or a time", "Do something"],
    choices: ["에", "에서"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Both have a place. Listen to what comes after it.",
        sentences: [
          { say: "바다[에] 가요.", word: "바다", means: "I go to the sea." },
          { say: "운동장[에서] 놀아요.", word: "운동장", means: "I play on the sports field." },
        ],
        ask: "Can you hear 에 and 에서?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "에서 shows where you do something.",
        sentence: { say: "도서관[에서] 책을 읽어요.", word: "도서관" },
        english: [
          ["I read", "action"],
          ["a book", "person"],
          ["in", "link"],
          ["the library", "thing"],
        ],
        korean: [
          ["도서관[에서]", "thing", "in the library"],
          ["책을", "person", "a book"],
          ["읽어요", "action", "I read"],
        ],
        note: "Read where? In the library! In Korean, 에서 joins the end of the place.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why are there two?",
        text: "에 is about going to a place, or being there. 에서 is about what you do there. So the little word tells you what's coming next.",
        rows: [
          { asks: "Going to the library?", answer: "에", sentence: { say: "지수는 도서관[에] 가요." }, means: "Jisu goes to the library." },
          { asks: "Reading at the library?", answer: "에서", sentence: { say: "도서관[에서] 책을 읽어요." }, means: "I read a book in the library." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need 에서?",
        text: "Look at the action, and ask “do what there?”. If there's an answer, the place gets 에서.",
        rows: [
          { asks: "Do what there?", answer: "Study!", sentence: { say: "저는 학교[에서] 공부해요." }, means: "I study at school." },
          { asks: "Do what there?", answer: "Play!", sentence: { say: "운동장[에서] 놀아요." }, means: "I play on the sports field." },
          { asks: "Come from where?", answer: "에서 can also mean “from”.", sentence: { say: "저는 호주[에서] 왔어요." }, means: "I'm from Australia." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you use 에?",
        text: "Use 에 if nothing is being done at the place.",
        rows: [
          { asks: "Do what there?", answer: "Nothing yet. You're going there.", sentence: { say: "지수는 집[에] 가요." }, means: "Jisu goes home." },
          { asks: "Do what there?", answer: "Nothing. It's just there.", sentence: { say: "방[에] 거울이 있어요." }, means: "There's a mirror in the room." },
          { asks: "Is it a time?", answer: "Clock times have 에. 어제, 오늘, 지금 and 내일 don't.", sentence: { say: "두 시[에] 책을 읽어요." }, means: "I read a book at two o'clock." },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones need 에서?",
        text: "You're at school. Find the two things you do there.",
        words: [
          { word: "놀아요", yes: true, why: "Yes! You play there, so it's 학교에서 놀아요." },
          { word: "있어요", why: "있어요 only says that something is there. So it's 학교에 있어요." },
          { word: "읽어요", yes: true, why: "Yes! You read there, so it's 학교에서 읽어요." },
          { word: "많아요", why: "많아요 only says that there are lots. So it's 학교에 많아요." },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 에 or 에서?",
        text: "Don't look at the place. Look at the action at the end.",
        examples: ["집[에] 가요", "집[에서] 놀아요"],
        note: "It doesn't matter if the place has a bottom letter.",
      },
      { part: 2, kind: "fill", say: "도서관[에서] 책을 읽어요.", word: "도서관", means: "I read a book in the library.", why: "Do what there? Read! So it's 에서." },
      { part: 2, kind: "fill", say: "지수는 공원[에] 가요.", word: "공원", means: "Jisu goes to the park.", why: "가요 is going to a place. So it's 에." },
      { part: 2, kind: "fill", say: "방[에] 시계가 있어요.", word: "시계", means: "There's a clock in the room.", why: "있어요 only says that it's there. So it's 에." },
      { part: 2, kind: "order", text: "Start with 저는, which means “I”. The action goes last.", say: "저는 학교[에서] 공부해요.", word: "학교", means: "I study at school." },
      { part: 3, kind: "fill", scored: true, say: "간호사는 병원[에서] 일해요.", word: "간호사", means: "Nurses work at a hospital.", why: "Do what there? Work! So it's 에서." },
      { part: 3, kind: "fill", scored: true, say: "가족사진이 벽[에] 있어요.", word: "가족사진", means: "There's a family photo on the wall.", why: "있어요 only says that it's there. So it's 에." },
      { part: 3, kind: "fill", scored: true, say: "부엌[에서] 요리해요.", word: "부엌", means: "I cook in the kitchen.", why: "Do what there? Cook! So it's 에서." },
      { part: 3, kind: "fill", scored: true, say: "숲[에] 나무가 많아요.", word: "숲", means: "There are lots of trees in the forest.", why: "많아요 says there are lots there. Nobody is doing anything, so it's 에." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which one do you do? Tap the place, then tell a friend.",
        words: [
          { word: "운동장", say: "운동장[에서] 놀아요.", means: "I play on the sports field." },
          { word: "공원", say: "공원[에서] 놀아요.", means: "I play in the park." },
          { word: "도서관", say: "도서관[에서] 책을 읽어요.", means: "I read a book in the library." },
          { word: "학교", say: "저는 학교[에서] 공부해요.", means: "I study at school." },
          { word: "책상", say: "책상[에서] 공부해요.", means: "I study at my desk." },
          { word: "부엌", say: "부엌[에서] 요리해요.", means: "I cook in the kitchen." },
        ],
      },
    ],
  },
  not: {
    name: "안 or 못",
    letter: "안",
    colour: "#ffb199",
    group: "Saying more",
    about: "안 먹어요, 못 먹어요",
    pair: ["안", "못"],
    labels: ["Don't, or isn't", "Can't"],
    choices: ["안", "못"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Listen to the little word before the action.",
        sentences: [
          { say: "저는 오이를 [안] 먹어요.", word: "오이", means: "I don't eat cucumber." },
          { say: "저는 땅콩을 [못] 먹어요.", word: "땅콩", means: "I can't eat peanuts." },
        ],
        ask: "Can you hear 안 and 못?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "안 means “don't” or “not”. 못 means “can't”.",
        sentence: { say: "저는 오이를 [안] 먹어요.", word: "오이" },
        english: [
          ["I", "person"],
          ["don't", "link"],
          ["eat", "action"],
          ["cucumber", "thing"],
        ],
        korean: [
          ["저는", "person", "I"],
          ["오이를", "thing", "cucumber"],
          ["[안]", "link", "don't"],
          ["먹어요", "action", "eat"],
        ],
        note: "안 and 못 go just before the action, and the action still goes last.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why are there two?",
        text: "Both say it doesn't happen, but for different reasons.",
        rows: [
          { asks: "You choose not to?", answer: "안", sentence: { say: "저는 커피를 [안] 마셔요." }, means: "I don't drink coffee." },
          { asks: "Something stops you?", answer: "못", sentence: { say: "저는 땅콩을 [못] 먹어요." }, means: "I can't eat peanuts. (I'm allergic.)" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "What else is 안 for?",
        text: "It isn't only for choosing. It's for anything that isn't so.",
        rows: [
          { asks: "It isn't happening?", answer: "안", sentence: { say: "고양이가 [안] 자요." }, means: "The cat isn't sleeping." },
          { asks: "It isn't like that?", answer: "안", sentence: { say: "개미는 [안] 커요." }, means: "Ants aren't big." },
        ],
        note: "안 goes just before 해요, not before the word it's with: 축구를 안 해요.",
      },
      {
        part: 1,
        kind: "when",
        title: "What else is 못 for?",
        text: "It's also for things you don't know how to do.",
        rows: [{ asks: "They don't know how?", answer: "못", sentence: { say: "아기는 책을 [못] 읽어요." }, means: "The baby can't read." }],
        note: "못 is only for actions, so “not big” is always 안 커요. With 해요, leave a space if something stops you: 못\u00a0해요. If you don't know how, it's one word: 못해요. They sound the same.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use them?",
        text: "Some words have an opposite of their own.",
        rows: [
          { asks: "있어요 (there is, have)", answer: "→ 없어요", sentence: { say: "책이 없어요." }, means: "There isn't a book." },
          { asks: "이에요 or 예요 (is)", answer: "→ 이 or 가, then 아니에요", sentence: { say: "곰이 아니에요." }, means: "It isn't a bear." },
          { asks: "알아요 (know)", answer: "→ 몰라요", sentence: { say: "저는 몰라요." }, means: "I don't know." },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 안 or 못?",
        text: "Ask “is it that they don't, or that they can't?”.",
        examples: ["[안] 가요", "[못] 가요"],
        note: "안 가요 is “I'm not going”. 못 가요 is “I can't go”, even if you want to.",
      },
      { part: 2, kind: "fill", because: "It's Saturday, so there's no school.", say: "오늘은 학교에 [안] 가요.", word: "학교", means: "I'm not going to school today.", why: "Nothing is stopping you. You just don't go, so it's 안." },
      { part: 2, kind: "fill", because: "Fish have no legs.", say: "물고기는 [못] 걸어요.", word: "물고기", means: "Fish can't walk.", why: "They can't, even if they want to. So it's 못." },
      { part: 2, kind: "fill", because: "You could play soccer, but you like other sports.", say: "저는 축구를 [안] 해요.", word: "축구", means: "I don't play soccer.", why: "You can, but you choose not to. So it's 안." },
      { part: 2, kind: "order", text: "Start with 저는. 안 goes just before the action.", say: "저는 오이를 [안] 먹어요.", word: "오이", means: "I don't eat cucumber." },
      { part: 3, kind: "fill", scored: true, because: "You haven't learnt how to ride a bike.", say: "저는 자전거를 [못] 타요.", word: "자전거", means: "I can't ride a bike.", why: "You don't know how, so you can't. It's 못." },
      { part: 3, kind: "fill", scored: true, because: "There's lots of cake, but you don't want any.", say: "저는 케이크를 [안] 먹어요.", word: "케이크", means: "I don't eat cake.", why: "You can, but you choose not to. So it's 안." },
      { part: 3, kind: "fill", scored: true, because: "Pigs have no wings.", say: "돼지는 [못] 날아요.", word: "돼지", means: "Pigs can't fly.", why: "They can't, even if they want to. So it's 못." },
      { part: 3, kind: "fill", scored: true, because: "The sun is out, and it's warm.", say: "오늘은 [안] 추워요.", word: "해", means: "It isn't cold today.", why: "추워요 says what it's like, so it can only be 안." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Is there something you don't eat? Tap it, then tell a friend. If you can't eat it, say 못, not 안.",
        words: [
          { word: "버섯", say: "저는 버섯을 [안] 먹어요.", means: "I don't eat mushrooms." },
          { word: "오이", say: "저는 오이를 [안] 먹어요.", means: "I don't eat cucumber." },
          { word: "치즈", say: "저는 치즈를 [안] 먹어요.", means: "I don't eat cheese." },
          { word: "피자", say: "저는 피자를 [안] 먹어요.", means: "I don't eat pizza." },
          { word: "바나나", say: "저는 바나나를 [안] 먹어요.", means: "I don't eat bananas." },
          { word: "땅콩", say: "저는 땅콩을 [안] 먹어요.", means: "I don't eat peanuts." },
        ],
      },
    ],
  },
  why: {
    name: "Saying why",
    letter: "왜",
    colour: "#ffd166",
    group: "Saying more",
    about: "추워서 코트를 입어요",
    pair: ["서", "서요"],
    labels: ["In the middle", "At the end"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One only says what I do. The other says why too.",
        sentences: [
          { say: "코트를 입어요.", word: "코트", means: "I wear a coat." },
          { say: "추워[서] 코트를 입어요.", word: "추워요", means: "It's cold, so I wear a coat." },
        ],
        ask: "Can you hear 서?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "서 gives the reason. It's like “because” or “so”.",
        sentence: { say: "추워[서] 코트를 입어요.", word: "코트" },
        english: [
          ["It's cold", "thing"],
          ["so", "link"],
          ["I wear a coat", "action"],
        ],
        korean: [
          ["추워", "thing", "it's cold"],
          ["[서]", "link", "so"],
          ["코트를 입어요", "action", "I wear a coat"],
        ],
        note: "In a Korean sentence, the reason goes before the action.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "Two short sentences don't say that one is the reason. 서 joins them, and shows it.",
        rows: [
          { asks: "Two sentences", answer: "", plain: "추워요. 코트를 입어요.", means: "It's cold. I wear a coat." },
          { asks: "One, with the reason", answer: "", sentence: { say: "추워[서] 코트를 입어요." }, means: "It's cold, so I wear a coat." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “why?”. In Korean, that's 왜요?",
        rows: [
          { asks: "Why are you going to hospital?", answer: "I'm sick.", sentence: { say: "아파[서] 병원에 가요." }, means: "I'm sick, so I'm going to hospital." },
          { asks: "Why are you drinking water?", answer: "It's hot.", sentence: { say: "더워[서] 물을 마셔요." }, means: "It's hot, so I'm drinking water." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "If someone asks 왜요?",
        text: "You can answer with only the reason. It ends the sentence, so it's 서요.",
        rows: [
          { asks: "Why do you like soccer?", answer: "", sentence: { say: "재미있어[서요]." }, means: "Because it's fun." },
          { asks: "Why do you like strawberries?", answer: "", sentence: { say: "맛있어[서요]." }, means: "Because they're yummy." },
        ],
        note: "With a friend, you can leave out 요: 왜? 재미있어서.",
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it?",
        text: "Take off 요, then add 서. But 이에요 and 예요 change.",
        rows: [
          { asks: "추워요", answer: "→ 추워 + 서", plain: "추워[서]", means: "because it's cold" },
          { asks: "생일이에요", answer: "→ 이에요 turns into 이라서", plain: "생일[이라서]", means: "because it's a birthday" },
          { asks: "친구예요", answer: "→ 예요 turns into 라서", plain: "친구[라서]", means: "because we're friends" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Two things to watch for",
        text: "The part with 서 never says when. And 서 isn't for telling people what to do.",
        rows: [
          { asks: "It already happened?", answer: "Change only the last action.", sentence: { say: "어제 추워[서] 코트를 입었어요." }, means: "It was cold yesterday, so I wore a coat." },
          { asks: "Telling someone to do it?", answer: "Use 니까, not 서.", sentence: { say: "추우[니까] 코트를 입으세요." }, means: "It's cold, so put on a coat." },
        ],
        note: "It's 니까 for “let's” too.",
      },
      {
        part: 1,
        kind: "sort",
        title: "Why are you wearing a coat?",
        text: "Tap every good reason.",
        plain: true,
        words: [
          { word: "추워요", yes: true, why: "Yes! 추워서 코트를 입어요." },
          { word: "더워요", yes: false, why: "If it's hot, you don't need a coat." },
          { word: "겨울", yes: true, why: "Yes! 겨울이에요 turns into 겨울이라서: 겨울이라서 코트를 입어요." },
          { word: "졸려요", yes: false, why: "A coat doesn't help if you're sleepy." },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 서 or 서요?",
        text: "Look at where the reason is.",
        examples: ["더워[서] 물을 마셔요", "더워[서요]"],
        note: "If more comes after the reason, it's 서. If the reason ends the sentence, it's 서요.",
      },
      { part: 2, kind: "fill", because: "Why are you drinking water?", say: "[매워서] 물을 마셔요.", choices: ["매워요", "매워서"], word: "물", means: "It's spicy, so I'm drinking water.", why: "More comes after the reason, so it's 매워서." },
      { part: 2, kind: "fill", because: "Your teacher asks why you like cake: 왜요?", say: "[맛있어서요].", choices: ["맛있어서", "맛있어서요"], word: "케이크", means: "Because it's yummy.", why: "The reason ends the sentence, and you're talking to a teacher, so it's 맛있어서요." },
      { part: 2, kind: "fill", because: "Why are you going to hospital?", say: "[아파서] 병원에 가요.", choices: ["아파서", "아파요"], word: "병원", means: "I'm sick, so I'm going to hospital.", why: "More comes after the reason, so it's 아파서." },
      { part: 2, kind: "order", text: "The reason goes first, and the action goes last.", say: "추워[서] 코트를 입어요.", word: "코트", means: "It's cold, so I wear a coat." },
      { part: 3, kind: "fill", scored: true, because: "Why are you eating bread?", say: "[배고파서] 빵을 먹어요.", choices: ["배고파서", "배고파요"], word: "빵", means: "I'm hungry, so I'm eating bread.", why: "More comes after the reason, so it's 배고파서." },
      { part: 3, kind: "fill", scored: true, because: "Your teacher asks why you like cats: 왜요?", say: "[귀여워서요].", choices: ["귀여워서요", "귀여워서"], word: "고양이", means: "Because they're cute.", why: "The reason ends the sentence, and you're talking to a teacher, so it's 귀여워서요." },
      { part: 3, kind: "fill", scored: true, because: "Why are you going to bed?", say: "[졸려서] 자요.", choices: ["졸려요", "졸려서"], word: "졸려요", means: "I'm sleepy, so I'm going to sleep.", why: "More comes after the reason, so it's 졸려서." },
      { part: 3, kind: "fill", scored: true, because: "Why did you swim yesterday?", say: "어제 [더워서] 수영했어요.", choices: ["더웠어서", "더워서"], word: "수영해요", means: "It was hot yesterday, so I swam.", why: "Only the last action says it already happened, so it's 더워서." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "What do you like, and why? Tap one, then tell a friend.",
        words: [
          { word: "축구", say: "저는 축구가 재미있어[서] 좋아해요.", means: "I like soccer because it's fun." },
          { word: "딸기", say: "저는 딸기가 맛있어[서] 좋아해요.", means: "I like strawberries because they're yummy." },
          { word: "고양이", say: "저는 고양이가 귀여워[서] 좋아해요.", means: "I like cats because they're cute." },
          { word: "책", say: "저는 책을 좋아해요. 재미있어[서요].", means: "I like books, because they're fun." },
          { word: "수박", say: "저는 수박을 좋아해요. 맛있어[서요].", means: "I like watermelon, because it's yummy." },
          { word: "강아지", say: "저는 강아지를 좋아해요. 귀여워[서요].", means: "I like puppies, because they're cute." },
        ],
      },
    ],
  },
};
// The lessons on the Challenge tab, in challenge.js, have screens of their own.
const isChallenge = lesson => Object.values(CHALLENGE_LESSONS).includes(lesson);
const lessonAt = id => LESSONS[id] || STEP_LESSONS[id];

// Whether a word ends in a bottom letter, and so which form it needs.
const bottomOf = word => letters([...word].pop())[2];
const littleWord = (lesson, word) => lesson.pair[bottomOf(word) ? 0 : 1];
const sentenceWith = ({ before, word, rest }, little) => [before, word + little, rest].filter(Boolean).join(" ") + (rest ? "" : ".");
// A sentence with brackets, without them, and in pieces: every second piece is what was in brackets.
const noBrackets = say => say.replace(/[[\]]/g, "");
const inPieces = say => say.split(/[[\]]/);
const pinkIn = say => inPieces(say).map((text, i) => (i % 2 ? el("span", { class: "little" }, text) : text));
const sentenceOf = (lesson, q) => q.say ? noBrackets(q.say) : sentenceWith(q.who ? { ...q, before: q.who + q.by } : q, littleWord(lesson, q.word));
// What can be said about yourself: words that go in the same sentence, or each with its own.
const mineOf = ({ words, means, ...q }) => words.map((w, i) => (w.means ? w : { ...q, word: w, means: means[i] }));
// Everything a lesson says or shows: whole sentences, and words with a picture.
const sentencesIn = lesson =>
  isChallenge(lesson) ? challengeLines(lesson).map(line => line.text) : lesson.steps.flatMap(s =>
    s.kind === "mine"
      ? mineOf(s).map(q => sentenceOf(lesson, q))
      : [...(s.sentences || []), ...(s.sentence ? [s.sentence] : []), ...(s.rows || []).flatMap(r => r.sentence || []), ...(s.word && s.kind !== "english" ? [s] : [])].map(q => sentenceOf(lesson, q)),
  );
// The same sentence with its first two words swapped, for a swap step.
const swappedOf = (lesson, { before, word, rest }) => `${word}${littleWord(lesson, word)} ${before} ${rest}`;
// Every sentence a lesson can play, with its meaning, for the word editor. The plain and swapped ones play only if they have a recording.
const playedIn = lesson => {
  if (isChallenge(lesson)) return challengeLines(lesson);
  const means = new Map(),
    add = (text, meaning) => means.set(text, means.get(text) || meaning || ""),
    of = q => add(sentenceOf(lesson, q), q.means);
  for (const s of lesson.steps) {
    if (s.kind === "mine") mineOf(s).forEach(of);
    else if (s.word && s.kind !== "english") of(s);
    s.sentences?.forEach(of);
    if (s.sentence) of(s.sentence);
    if (s.kind === "swap") add(swappedOf(lesson, s.sentence));
    for (const { sentence, plain, means: meaning } of s.rows || []) add(sentence ? sentenceOf(lesson, sentence) : noBrackets(plain), sentence?.means || meaning);
  }
  return [...means].map(([text, meaning]) => ({ text, means: meaning }));
};
const wordsShownIn = lesson => isChallenge(lesson) ? challengeWords(lesson) : [
  ...new Set(
    lesson.steps
      .flatMap(s => [...(s.sentences || []), ...(s.kind === "mine" ? mineOf(s) : s.words || []), { word: s.who }, { word: s.other }, s])
      .map(q => q.pic || q.word)
      .filter(Boolean),
  ),
];
// Why a word needs the form it does.
function whyLittle(lesson, { word, why }) {
  if (why) return why;
  const last = [...word].pop(),
    bottom = bottomOf(word);
  return `${last} ${bottom ? `has a bottom letter, ${bottom}` : "has no bottom letter"}, so it's ${word}${littleWord(lesson, word)}.`;
}
// The English, which shows only while it's on in Help.
const inEnglish = text => (text ? el("span", { class: "english", lang: "en" }, text) : "");
const meaningOf = word => inEnglish(clean(lessonWord(word).english || ""));
function lessonHelp(lesson) {
  const word = wordsShownIn(lesson).find(w => clean(lessonWord(w).english || "")),
    show = () => app.classList.toggle("english-off", !showEnglish);
  show();
  return helpWith(null, word && lessonWord(word), show);
}
// A sentence's own picture, or one of what it's about, then the two with its meaning.
const pictureOf = ({ say, word, pic }) => (say && lessonPicture(noBrackets(say))) || lessonPicture(pic || word);
const picturedWith = q => [pictureOf(q), inEnglish(q.means)].filter(Boolean);
// A sentence, with its little word in pink.
const inPink = (lesson, q, little = !q.say && littleWord(lesson, q.word)) => q.say ? pinkIn(q.say) : [
  [q.who ? q.who + q.by : q.before, q.word].filter(Boolean).join(" "),
  el("span", { class: "little" }, little),
  q.rest ? " " + q.rest : ".",
];
function sentenceButton(lesson, q) {
  const text = sentenceOf(lesson, q),
    b = el("button", { class: "said-line sentence-line", lang: "ko", onclick: () => speak(text) });
  b.innerHTML = I.on;
  b.prepend(el("b", {}, ...inPink(lesson, q)));
  return b;
}
// The rule as two boxes. A small one stays in sight while students try it.
const littleRule = (lesson, examples) =>
  el(
    "div",
    { class: "when-cards little-rule" + (examples ? "" : " small") + (lesson.pair.length > 2 ? " three" : "") },
    ...lesson.pair.map((little, i) =>
      el(
        "div",
        { class: "when-card pink" },
        el("span", {}, (lesson.labels || ["Bottom letter", "No bottom letter"])[i]),
        el("b", { lang: "ko" }, little),
        ...(examples ? [el("span", { class: "example", lang: "ko" }, ...pinkIn(lesson.labels ? examples[i] : `${examples[i]} → ${examples[i]}[${little}]`))] : []),
      ),
    ),
  );

function hearSentences(box, { text, sentences, ask }, { lesson }) {
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "hear-words hear-sentences", style: "--n: 2" },
      ...sentences.map(q => {
        const b = el("button", { onclick: () => (speak(sentenceOf(lesson, q)), replay(b, "bounce")) }, el("b", { lang: "ko" }, sentenceOf(lesson, q)));
        b.prepend(...[pictureOf(q)].filter(Boolean));
        if (sentenceOf(lesson, q).length > 11) b.classList.add("long");
        b.append(inEnglish(q.means));
        return b;
      }),
    ),
    el("p", { class: "lesson-text lesson-ask" }, "Tap each one to hear it."),
    el("div", { class: "lesson-friend" }, readyArt(friendPicture(), "beside"), el("p", { class: "bubble" }, ask)),
  );
}
function englishScreen(box, { title, text, sentence, english, korean, note }, { lesson }) {
  const row = (name, pieces, lang) =>
    el(
      "div",
      { class: "pieces" },
      el("span", {}, name),
      ...pieces.map(([words, is, meaning]) => {
        const little = meaning && is === "thing" && !sentence.say ? littleWord(lesson, sentence.word) : "",
          shown = little ? [words.slice(0, -little.length)] : pinkIn(words);
        return el(
          "div",
          { class: `piece ${is}` },
          el("b", { lang, class: is === "link" ? "little" : "" }, ...shown, ...(little ? [el("span", { class: "little" }, little)] : [])),
          ...(meaning ? [el("small", {}, meaning)] : []),
        );
      }),
    );
  box.append(
    ...lessonTitle(title, text),
    row("English", english, "en"),
    row("Korean", korean, "ko"),
    el("p", { class: "lesson-text lesson-ask" }, note),
    sentenceButton(lesson, sentence),
  );
}
const speaker = () => svgEl(I.on, "speaker");
// Swapping two words, in English and in Korean. The swapped Korean plays only if it has a recording, as no word set has it.
function swapScreen(box, { title, text, english, englishNote, sentence, koreanNote }, { lesson }) {
  const little = littleWord(lesson, sentence.word),
    [thing, tag] = [sentence.word, el("span", { class: "little" }, little)],
    swapped = swappedOf(lesson, sentence),
    card = (name, one, other, note) =>
      el("div", { class: "swap-card" }, el("span", {}, name), one, el("i", { "aria-label": "swapped" }, "⇅"), other, el("p", {}, note)),
    line = el(CLIPS[swapped] ? "button" : "p", { class: "swap-line", lang: "ko" }, thing, tag, ` ${sentence.before} ${sentence.rest}`),
    first = el("button", { class: "swap-line", lang: "ko", onclick: () => speak(sentenceOf(lesson, sentence)) }, ...inPink(lesson, sentence));
  if (CLIPS[swapped]) {
    line.onclick = () => speak(swapped);
    line.append(speaker());
  }
  first.append(speaker());
  box.append(
    ...lessonTitle(title, text),
    el("div", { class: "swap-pictures" }, ...[lessonPicture("원숭이"), lessonPicture(thing)].filter(Boolean)),
    el(
      "div",
      { class: "swap-cards" },
      card("English", ...english.map(e => el("p", { class: "swap-line" }, e)), englishNote),
      card("Korean", first, line, koreanNote),
    ),
  );
}
function whenNeeded(box, { title, text, rows, note }, { lesson }) {
  box.append(
    ...lessonTitle(title, text),
    el(
      "div",
      { class: "needs" },
      ...rows.map(({ asks, answer, sentence, plain, means }) => {
        const says = sentence ? sentenceOf(lesson, sentence) : noBrackets(plain),
          heard = sentence || CLIPS[says],
          shown = el(heard ? "button" : "b", { class: "needs-line", lang: "ko" }, ...(sentence ? inPink(lesson, sentence) : pinkIn(plain)));
        const card = el("div", { class: "need" }, el("p", {}, el("b", {}, asks), " ", answer), shown, inEnglish(means));
        if (heard) {
          // The whole box plays it. The button inside is for keyboards and screen readers, and its taps reach the box too.
          shown.append(speaker());
          card.classList.add("heard");
          card.onclick = () => (speak(says), replay(card, "bounce"));
        }
        return card;
      }),
    ),
    ...(note ? [el("p", { class: "lesson-text" }, note)] : []),
  );
}
// Which word is the action done to? Each has its picture, so the sentence can be understood.
function tagScreen(box, { means, wrong, why, scored, ...q }, { lesson, first, wait, done }) {
  const reason = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    line = sentenceButton(lesson, q);
  let open = true;
  wait();
  const tiles = shuffle([q.who || q.other, q.word]).map(word => {
    const b = el("button", { class: "twin" }, ...[lessonPicture(word)].filter(Boolean), el("b", { lang: "ko" }, word), meaningOf(word));
    b.onclick = () => {
      if (!open) return;
      const right = word === q.word;
      if (scored) first[q.word] ??= right;
      reason.textContent = right ? why : wrong;
      if (!right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      $("b", b).append(el("span", { class: "little" }, q.say ? inPieces(q.say)[1] : littleWord(lesson, word)));
      worked(box, line, sentenceOf(lesson, q), done);
    };
    return b;
  });
  line.style.visibility = "hidden";
  box.append(
    ...lessonTitle(lesson.tagTitle || (lesson.tag ? `Which word gets ${lesson.name}?` : "Which word gets the tag?"), `“${means}” ${lesson.tag || "Tap the one the action is done to."}`),
    el("div", { class: "compare lesson-heard tags" }, ...tiles),
    line,
    reason,
  );
}
function littleRuleScreen(box, { title, text, examples, note }, { lesson }) {
  box.append(...lessonTitle(title, text), littleRule(lesson, examples), el("p", { class: "lesson-text" }, note));
}
// The word in boxes, and an empty place for the little word. light() shows its bottom letter in blue: students find it themselves
// before they answer.
function joinRow(lesson, word) {
  const parts = [...word],
    long = lesson.pair[0].length > 1, // it needs the room of two
    seat = el("div", { class: "sound-box empty-seat" + (long ? " wide" : "") }),
    boxes = parts.map(s => el("div", { class: "sound-box" }, el("b", {}, s))),
    row = el("div", { class: "sound-boxes", lang: "ko" }, ...boxes, seat);
  row.style.setProperty("--n", parts.length + (long ? 2 : 1));
  const light = () => {
    if (!bottomOf(word)) return;
    const { rest, letter } = inColour(parts.at(-1), true, BLUE_INK);
    boxes.at(-1).append(rest, letter);
  };
  const fill = little => {
    seat.replaceChildren(el("b", { class: "little" }, little));
    row.classList.add("sat");
    replay(seat, "land");
  };
  return { row, seat, fill, light };
}
function watchJoin(box, { text, ...q }, { lesson }) {
  const place = el("div", { class: "watch-word" }),
    again = el("button", { class: "btn", onclick: () => start(150) }, "Watch again");
  let turn = 0;
  async function start(after) {
    const mine = ++turn,
      { row, fill, light } = joinRow(lesson, q.word),
      line = sentenceButton(lesson, q);
    hush();
    line.style.visibility = again.style.visibility = "hidden";
    light();
    place.replaceChildren(row, line);
    await new Promise(r => setTimeout(r, after));
    if (mine !== turn || !box.isConnected) return;
    snd.drop();
    fill(littleWord(lesson, q.word));
    await new Promise(r => setTimeout(r, calm() ? 1 : 500));
    if (mine !== turn || !box.isConnected) return;
    line.style.visibility = again.style.visibility = "";
    speak(sentenceOf(lesson, q));
  }
  box.append(...lessonTitle("Watch it join", text), ...picturedWith(q), place, again);
  start(1800); // time to read the sentence first
}
function joinScreen(box, q, { lesson, wait, done }) {
  const { row, seat, fill, light } = joinRow(lesson, q.word),
    line = sentenceButton(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    right = littleWord(lesson, q.word);
  let free = true;
  wait();
  const tiles = lesson.pair.map(little => {
    const b = el("button", { class: "choice carry" + (little.length > 1 ? " ending" : ""), lang: "ko" }, little),
      pick = () => {
        if (!free || b.disabled) return;
        why.textContent = whyLittle(lesson, q);
        if (little !== right) {
          b.disabled = true;
          shake(b);
          return snd.no();
        }
        free = false;
        tray.style.display = "none"; // the whole sentence takes its place
        line.style.display = "";
        light();
        fill(little);
        worked(box, line, sentenceOf(lesson, q), done);
      };
    draggable(b, { free: () => free && !b.disabled, target: (x, y) => (isOver(seat, x, y) ? seat : null), drop: pick, tap: pick });
    return b;
  });
  const tray = el("div", { class: "choices" }, ...tiles);
  line.style.display = "none";
  box.append(
    ...lessonTitle("Your turn!", `Which one goes after ${q.word}?`),
    ...picturedWith(q),
    littleRule(lesson),
    row,
    el("div", { class: "lesson-tray" }, tray, line),
    why,
  );
}
// The sentence, with a space to fill. The answers stay in the same order, so that they match the rule.
function fillScreen(box, { because, scored, ...q }, { lesson, first, wait, done }) {
  const [before, right, after] = inPieces(q.say),
    gap = el("span", { class: "gap" }),
    line = sentenceButton(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    choices = q.choices || lesson.choices;
  let open = true;
  wait();
  const tiles = choices.map(text => {
    const b = el("button", { class: "choice ending", lang: "ko" }, text);
    b.onclick = () => {
      if (!open) return;
      if (scored) first[q.word] ??= text === right;
      why.textContent = text === right || !q.wrong ? q.why : q.wrong;
      if (text !== right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      sentence.style.display = tray.style.display = "none"; // the whole sentence takes their place
      line.style.display = "";
      worked(box, line, sentenceOf(lesson, q), done);
    };
    return b;
  });
  const tray = el("div", { class: "choices" }, ...tiles),
    sentence = el("p", { class: "gap-line", lang: "ko" }, before, gap, after);
  line.style.display = "none";
  box.append(
    ...lessonTitle(scored ? "Which one is right?" : "Your turn!", because || "What goes in the space?"),
    ...picturedWith(q),
    ...(scored ? [] : [littleRule(lesson)]),
    el("div", { class: "lesson-tray fill" }, sentence, tray, line),
    why,
  );
}
// Tapping the pieces of a sentence in order.
function orderScreen(box, { text, ...q }, { lesson, wait, done }) {
  const pieces = sentenceOf(lesson, q).replace(".", "").split(" "),
    line = sentenceButton(lesson, q),
    lots = pieces.length > 3 ? " lots" : "", // smaller, so that they're all on one line
    places = pieces.map(() => el("span", { class: "order-place" })),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" });
  let at = 0,
    mixed;
  wait();
  do mixed = shuffle(pieces);
  while (mixed.join() === pieces.join());
  const tray = el(
    "div",
    { class: "order-pieces" + lots },
    ...mixed.map(piece => {
      const b = el("button", { class: "order-piece", lang: "ko" }, piece);
      b.onclick = () => {
        if (piece !== pieces[at]) {
          why.textContent = piece === pieces.at(-1) ? `${piece} ${q.say || q.rest ? "is the action" : "ends the sentence"}, so it goes last.` : `${piece} doesn't go there.`;
          shake(b);
          return snd.no();
        }
        why.textContent = "";
        places[at].textContent = piece;
        places[at].classList.add("filled");
        b.style.visibility = "hidden";
        if (++at < pieces.length) return snd.drop();
        tray.style.display = "none";
        line.style.display = "";
        worked(box, line, sentenceOf(lesson, q), done);
      };
      return b;
    }),
  );
  line.style.display = "none";
  box.append(
    ...lessonTitle("Put it in order", text),
    ...picturedWith(q),
    el("div", { class: "order-places" + lots, lang: "ko" }, ...places),
    el("div", { class: "lesson-tray" }, tray, line),
    why,
  );
}
function askSentence(box, q, { lesson, first, wait, done }) {
  const right = sentenceOf(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" });
  let open = true;
  wait();
  const buttons = shuffle(q.not ? [right, q.not] : lesson.pair.map(little => sentenceWith(q, little))).map(text => {
    const b = el("button", { class: "btn", lang: "ko" }, text);
    b.onclick = () => {
      if (!open) return speak(right);
      first[q.word] ??= text === right;
      why.textContent = whyLittle(lesson, q);
      if (text !== right) {
        b.disabled = true;
        shake(b);
        return snd.no();
      }
      open = false;
      b.classList.add("right");
      b.append(mark(true));
      for (const other of buttons) if (other !== b) other.disabled = true;
      snd.ok();
      setTimeout(() => box.isConnected && speak(right), EFFECT * 1000);
      done();
    };
    return b;
  });
  box.append(
    ...lessonTitle("Which one is right?"),
    ...picturedWith(q),
    el("div", { class: "ways-said sentences-said" }, ...buttons),
    why,
  );
}
function mineScreen(box, { title, text, ...rest }, { lesson, wait, done }) {
  const place = el("div", { class: "lesson-tray" }),
    all = mineOf(rest);
  wait();
  box.append(
    ...lessonTitle(title, text),
    el(
      "div",
      { class: "mine-words" + (all.length === 4 ? " four" : "") },
      ...all.map(q => {
        const b = el("button", { "aria-label": q.word || q.label, lang: "ko" }, q.label ? el("b", {}, q.label) : lessonPicture(q.pic || q.word));
        b.onclick = () => {
          for (const other of b.parentNode.children) other.classList.toggle("right", other === b);
          place.replaceChildren(sentenceButton(lesson, q), inEnglish(q.means));
          speak(sentenceOf(lesson, q));
          done();
        };
        return b;
      }),
    ),
    place,
  );
}
const SENTENCE_SCREENS = {
  hear: hearSentences,
  english: englishScreen,
  swap: swapScreen,
  when: whenNeeded,
  tag: tagScreen,
  rule: littleRuleScreen,
  watch: watchJoin,
  sort: (...given) => sortScreen(...given), // from learn.js
  join: joinScreen,
  fill: fillScreen,
  order: orderScreen,
  ask: askSentence,
  mine: mineScreen,
};
