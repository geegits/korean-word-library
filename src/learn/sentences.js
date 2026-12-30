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
//   without: a bottom letter that takes the second form, as if it weren't there: ㄹ, for 로
//   hides: true keeps the meaning of a fill step back until students have answered, as it would give the answer away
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
//     With listen, students hear the sentence first and choose what they heard. Its meaning waits until then, as it gives the answer away.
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
        rest: "책을 읽으세요.",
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
          { asks: "Sleep what?", answer: "You don't sleep a thing, so there's no tag.", plain: "자요.", means: "I sleep." },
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
          { word: "자요", why: "You don't sleep a thing, so it doesn't need 을 or 를. You may also see 잠을 자요: 잠 means “sleep”." },
          { word: "웃어요", why: "You don't laugh a thing, so it doesn't need 을 or 를." },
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
        rest: "읽으세요.",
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
  asking: {
    name: "Telling or asking?",
    letter: "?",
    colour: "#ffb8d2",
    group: "First sentences",
    about: "사과예요?",
    pair: ["↘", "↗"],
    labels: ["Telling", "Asking"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One tells you, and one asks you. The words are the same!",
        sentences: [
          { say: "사과예요.", word: "사과", means: "It's an apple." },
          { say: "사과예요[?]", word: "사과", means: "Is it an apple?" },
        ],
        ask: "Which one goes up at the end?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "You ask a question to find something out. In Korean, the words can stay just the same.",
        sentence: { say: "아기가 자요[?]", word: "아기", pic: "아기가 자요" },
        english: [
          ["Is", "link"],
          ["the baby", "person"],
          ["sleeping?", "action"],
        ],
        korean: [
          ["아기가", "person", "the baby"],
          ["자요[?]", "action", "is sleeping?"],
        ],
        note: "To ask, English moves “is” to the front. Korean doesn't move anything.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does your voice matter?",
        text: "The words are the same, so your voice helps people hear that you're asking.",
        rows: [
          { asks: "Telling", answer: "Your voice usually goes down.", sentence: { say: "아기가 자요." }, means: "The baby is sleeping." },
          { asks: "Asking", answer: "Your voice usually goes up.", sentence: { say: "아기가 자요[?]" }, means: "Is the baby sleeping?" },
        ],
        note: "When you write, the question mark shows it.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you ask like this?",
        text: "Ask like this when the answer is yes or no. 네 is “yes”, and 아니요 is “no”.",
        rows: [
          { asks: "Is it a rabbit?", answer: "네!", sentence: { say: "토끼예요[?]" }, means: "Is it a rabbit?" },
          { asks: "Is it big?", answer: "네!", sentence: { say: "커요[?]" }, means: "Is it big?" },
          { asks: "Is it a cat?", answer: "아니요!", sentence: { say: "고양이예요[?]" }, means: "Is it a cat?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When isn't that enough?",
        text: "Sometimes the answer isn't yes or no. Then you need a question word too.",
        rows: [
          { asks: "Do you want a name?", answer: "누구 is “who”.", plain: "누구예요?", means: "Who is it?" },
          { asks: "Do you want to know what it is?", answer: "뭐 is “what”.", plain: "뭐예요?", means: "What is it?" },
        ],
        note: "These have their own lesson, next. With a question word, your voice can go down too.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So how do you ask?",
        text: "Say the same words in the same order. Let your voice go up at the end.",
        examples: ["커요. [↘]", "커요? [↗]"],
        note: "Try it! Say 커요 like you're telling, then like you're asking.",
      },
      { part: 2, kind: "fill", listen: true, say: "나비[예요?]", choices: ["예요.", "예요?"], word: "나비", means: "Is it a butterfly?", why: "The voice goes up at the end, so it's asking." },
      { part: 2, kind: "fill", listen: true, say: "기차가 [가요.]", choices: ["가요.", "가요?"], word: "기차", means: "The train is going.", why: "The voice goes down at the end, so it's telling." },
      { part: 2, kind: "order", text: "You're asking. Start with 아기가, and put the action last.", say: "아기가 우유를 마셔요[?]", word: "우유", means: "Is the baby drinking milk?" },
      { part: 3, kind: "fill", scored: true, listen: true, say: "포도[예요?]", choices: ["예요.", "예요?"], word: "포도", means: "Are they grapes?", why: "The voice goes up at the end, so it's asking." },
      { part: 3, kind: "fill", scored: true, listen: true, say: "버스가 [와요.]", choices: ["와요.", "와요?"], word: "버스", means: "The bus is coming.", why: "The voice goes down at the end, so it's telling." },
      { part: 3, kind: "fill", scored: true, because: "Your friend has a present. You think it could be a hat, so you ask.", say: "모자[예요?]", choices: ["예요.", "예요?"], word: "모자", means: "Is it a hat?", why: "You don't know yet, so you ask: 모자예요?" },
      { part: 3, kind: "fill", scored: true, because: "You look outside and see rain. You tell your friend.", say: "비가 [와요.]", choices: ["와요.", "와요?"], word: "비", means: "It's raining.", why: "You can see it, so you're telling: 비가 와요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "A friend is thinking of one of these. Tap one to ask. Do they say 네 or 아니요?",
        words: [
          { word: "딸기", say: "딸기예요[?]", means: "Is it a strawberry?" },
          { word: "나비", say: "나비예요[?]", means: "Is it a butterfly?" },
          { word: "고양이", say: "고양이예요[?]", means: "Is it a cat?" },
          { word: "피자", say: "피자예요[?]", means: "Is it a pizza?" },
          { word: "사과", say: "사과예요[?]", means: "Is it an apple?" },
          { word: "바나나", say: "바나나예요[?]", means: "Is it a banana?" },
        ],
      },
    ],
  },
  who: {
    name: "누구, 뭐 or 어디",
    letter: "뭐",
    colour: "#ffd166",
    group: "First sentences",
    about: "누구예요?",
    pair: ["누구", "뭐", "어디"],
    hides: true,
    labels: ["A person", "A thing, or an action", "A place"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One asks about a person, and one asks about a thing.",
        sentences: [
          { say: "[누구]예요?", word: "누구예요?", means: "Who is it?" },
          { say: "[뭐]예요?", word: "뭐예요?", means: "What is it?" },
        ],
        ask: "Can you hear 누구 and 뭐?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "누구 is “who”, 뭐 is “what” and 어디 is “where”.",
        sentence: { say: "아빠는 [어디]에 가요?", word: "아빠" },
        english: [
          ["Where", "link"],
          ["is Dad", "person"],
          ["going?", "action"],
        ],
        korean: [
          ["아빠는", "person", "Dad"],
          ["[어디]에", "thing", "to where"],
          ["가요?", "action", "is going?"],
        ],
        note: "English puts “where” at the front. In Korean, it goes where the answer will go. 에 is like “to”.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "The question word saves a place for the answer. The rest of the sentence doesn't move.",
        rows: [
          { asks: "The question", answer: "", sentence: { say: "아빠는 [어디]에 가요?" }, means: "Where is Dad going?" },
          { asks: "The answer", answer: "", sentence: { say: "아빠는 [바다]에 가요." }, means: "Dad is going to the sea." },
        ],
        note: "People say 어디 가요? too. Both are right.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Think about what the answer will be.",
        rows: [
          { asks: "A person?", answer: "“Grandma!”", sentence: { say: "[누구]예요?" }, means: "Who is it?" },
          { asks: "A thing?", answer: "“A hat!”", sentence: { say: "[뭐]예요?" }, means: "What is it?" },
          { asks: "A place?", answer: "“To the shop!”", sentence: { say: "[어디]에 가요?" }, means: "Where are you going?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Asking about actions",
        text: "You can ask who is doing something, or what they're doing.",
        rows: [
          { asks: "Who is doing it?", answer: "누구 and 가 turn into 누가.", sentence: { say: "[누가] 자요?" }, means: "Who is sleeping?" },
          { asks: "Doing what?", answer: "Use 뭐 again.", sentence: { say: "[뭐] 해요?" }, means: "What are you doing?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you need it?",
        text: "If the answer is only yes or no, you don't need a question word.",
        rows: [
          { asks: "Is it Grandma?", answer: "네!", sentence: { say: "할머니예요?" }, means: "Is it Grandma?" },
          { asks: "Is it a hat?", answer: "아니요!", sentence: { say: "모자예요?" }, means: "Is it a hat?" },
        ],
        note: "Korean has more question words: 언제 is “when”, and 왜 is “why”.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones answer 누구?",
        text: "Someone asks 누구예요? Find the two that could be the answer.",
        words: [
          { word: "가위", why: "가위 is a thing, so it answers 뭐예요?" },
          { word: "누나", yes: true, why: "Yes! 누나 is a person, so she answers 누구예요?" },
          { word: "아기", yes: true, why: "Yes! A baby is a person, so 아기 answers 누구예요?" },
          { word: "가게", why: "가게 is a place. It answers 어디에 가요?" },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So which one is it?",
        text: "What will the answer be?",
        examples: ["[누구]예요?", "[뭐]예요?", "[어디]에 가요?"],
        note: "The question word goes where the answer will go.",
      },
      { part: 2, kind: "fill", because: "The answer is 우리 오빠예요. What was the question?", say: "[누구]예요?", choices: ["누구", "뭐", "어디"], word: "오빠", means: "Who is it?", why: "오빠 is a person, so it's 누구." },
      { part: 2, kind: "fill", because: "The answer is 피아노예요. What was the question?", say: "[뭐]예요?", choices: ["누구", "뭐", "어디"], word: "피아노", means: "What is it?", why: "피아노 is a thing, so it's 뭐." },
      { part: 2, kind: "fill", because: "The answer is 가게에 가요. What was the question?", say: "[어디]에 가요?", choices: ["누구", "뭐", "어디"], word: "가게", means: "Where are you going?", why: "가게 is a place, so it's 어디." },
      { part: 2, kind: "order", text: "Start with who it's about. The action still goes last.", say: "엄마는 [어디]에 가요?", word: "엄마", means: "Where is Mum going?" },
      { part: 3, kind: "fill", scored: true, because: "The answer is 바나나예요. What was the question?", say: "[뭐]예요?", choices: ["누구", "뭐", "어디"], word: "바나나", means: "What is it?", why: "바나나 is a thing, so it's 뭐." },
      { part: 3, kind: "fill", scored: true, because: "The answer is 우리 할머니예요. What was the question?", say: "[누구]예요?", choices: ["누구", "뭐", "어디"], word: "할머니", means: "Who is it?", why: "할머니 is a person, so it's 누구." },
      { part: 3, kind: "fill", scored: true, because: "The answer is 바다에 가요. What was the question?", say: "[어디]에 가요?", choices: ["누구", "뭐", "어디"], word: "바다", means: "Where are you going?", why: "바다 is a place, so it's 어디." },
      { part: 3, kind: "fill", scored: true, because: "The answer is 아기가 자요. What was the question?", say: "[누가] 자요?", choices: ["누가", "뭐", "어디"], word: "아기", means: "Who is sleeping?", why: "아기 is a person, and is doing the sleeping. So it's 누가." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Draw someone taking a toy to a shop. A friend asks you these.",
        words: [
          { word: "누구예요?", say: "[누구]예요?", means: "Who is it?" },
          { word: "그려요", say: "[뭐] 해요?", means: "What are they doing?" },
          { word: "뭐예요?", say: "[뭐]예요?", means: "What is it?" },
          { word: "어디에 가요?", say: "[어디]에 가요?", means: "Where are they going?" },
        ],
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
  have: {
    name: "있어요 or 없어요",
    letter: "있",
    colour: "#8fe0d0",
    group: "Adding details",
    about: "강아지가 있어요",
    pair: ["있어요", "없어요"],
    labels: ["There is, or have", "There isn't, or don't have"],
    choices: ["있어요", "없어요"],
    hides: true,
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Look at the glasses. Only one has water in it.",
        sentences: [
          { say: "컵에 물이 [있어요].", word: "컵", means: "There's water in the glass." },
          { say: "컵에 물이 [없어요].", word: "컵", means: "There's no water in the glass." },
        ],
        ask: "Can you hear 있어요 and 없어요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "있어요 says there is something, or that you have it. 없어요 says the opposite.",
        sentence: { say: "저는 강아지가 [있어요].", word: "강아지" },
        english: [
          ["I", "person"],
          ["have", "link"],
          ["a puppy", "thing"],
        ],
        korean: [
          ["저는", "person", "I"],
          ["강아지가", "thing", "a puppy"],
          ["[있어요]", "link", "have"],
        ],
        note: "있어요 goes last. The thing you have gets 이 or 가, not 을 or 를.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "English has different words for these. Korean uses 있어요 for all of them.",
        rows: [
          { asks: "there is", answer: "a book", sentence: { say: "책이 [있어요]." } },
          { asks: "I have", answer: "a puppy", sentence: { say: "저는 강아지가 [있어요]." } },
          { asks: "it is in", answer: "the room", sentence: { say: "컴퓨터는 방에 [있어요]." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you use 없어요?",
        text: "Ask “is it there?” or “do you have it?”. If the answer is no, it's 없어요.",
        rows: [
          { asks: "Is there any rice?", answer: "No, it's all gone.", sentence: { say: "그릇에 밥이 [없어요]." }, means: "There's no rice in the bowl." },
          { asks: "Do you have a bike?", answer: "No, not yet.", sentence: { say: "저는 자전거가 [없어요]." }, means: "I don't have a bike." },
          { asks: "Does it have legs?", answer: "No, it's a snake!", sentence: { say: "뱀은 다리가 [없어요]." }, means: "Snakes have no legs." },
        ],
        note: "없어요 is already the opposite of 있어요, so it never needs 안.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use them?",
        text: "These need something else.",
        rows: [
          { asks: "Saying what it is?", answer: "Use 이에요 or 예요.", plain: "책이에요.", means: "It's a book." },
          { asks: "Saying it isn't like that?", answer: "Use 안.", plain: "안 커요", means: "It isn't big." },
          { asks: "Saying where Grandma is?", answer: "To show respect, it's 계세요.", plain: "할머니는 방에 계세요.", means: "Grandma is in the room." },
        ],
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "What doesn't a goldfish have?",
        text: "Find the two that need 없어요.",
        words: [
          { word: "팔", yes: true, why: "Yes! Goldfish have no arms: 팔이 없어요." },
          { word: "입", why: "Goldfish have a mouth, so it's 입이 있어요." },
          { word: "눈", why: "Goldfish have eyes, so it's 눈이 있어요." },
          { word: "다리", yes: true, why: "Yes! Goldfish have no legs: 다리가 없어요." },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 있어요 or 없어요?",
        text: "Ask “is it there?” or “do they have it?”.",
        examples: ["물이 [있어요]", "물이 [없어요]"],
        note: "Put 이 or 가 on the thing first: 물이, 의자가.",
      },
      { part: 2, kind: "fill", because: "You drank it all.", say: "컵에 물이 [없어요].", word: "컵", means: "There's no water in the glass.", why: "The glass is empty, so it's 없어요." },
      { part: 2, kind: "fill", because: "You look in the room. There's a bed by the window!", say: "방에 침대가 [있어요].", word: "침대", means: "There's a bed in the room.", why: "The bed is there, so it's 있어요." },
      { part: 2, kind: "order", text: "Start with 저는. 있어요 goes last.", say: "저는 강아지가 [있어요].", word: "강아지", means: "I have a puppy." },
      { part: 3, kind: "fill", scored: true, because: "The bowl is empty.", say: "그릇에 밥이 [없어요].", word: "그릇", means: "There's no rice in the bowl.", why: "The rice is all gone, so it's 없어요." },
      { part: 3, kind: "fill", scored: true, because: "You open the pencil case. You see a pencil!", say: "필통에 연필이 [있어요].", word: "필통", means: "There's a pencil in the pencil case.", why: "The pencil is there, so it's 있어요." },
      { part: 3, kind: "fill", scored: true, because: "Look at the snake. Can you see any legs?", say: "뱀은 다리가 [없어요].", word: "뱀", means: "Snakes have no legs.", why: "Snakes don't have legs, so it's 없어요." },
      { part: 3, kind: "fill", scored: true, because: "Look at the rabbit's tail.", say: "토끼는 꼬리가 [있어요].", word: "토끼", means: "Rabbits have a tail.", why: "Rabbits do have a tail, so it's 있어요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Tap one you have, or pretend to have. Then try saying it with 없어요.",
        words: [
          { word: "강아지", say: "저는 강아지가 [있어요].", means: "I have a puppy." },
          { word: "고양이", say: "저는 고양이가 [있어요].", means: "I have a cat." },
          { word: "자전거", say: "저는 자전거가 [있어요].", means: "I have a bike." },
          { word: "퍼즐", say: "저는 퍼즐이 [있어요].", means: "I have a puzzle." },
          { word: "로봇", say: "저는 로봇이 [있어요].", means: "I have a robot." },
          { word: "인형", say: "저는 인형이 [있어요].", means: "I have a soft toy." },
        ],
      },
    ],
  },
  isnt: {
    name: "아니에요, for “it isn't”",
    letter: "아",
    colour: "#ffb3a7",
    group: "Adding details",
    about: "곰이 아니에요",
    pair: ["이", "가"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One says what it is. The other says what it isn't.",
        sentences: [
          { say: "토끼예요.", word: "토끼", means: "It's a rabbit." },
          { word: "곰", pic: "토끼", rest: "아니에요.", means: "It isn't a bear." },
        ],
        ask: "Can you hear 아니에요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "아니에요 says who or what something isn't.",
        sentence: { word: "곰", pic: "토끼", rest: "아니에요." },
        english: [
          ["It", "person"],
          ["isn't", "link"],
          ["a bear", "thing"],
        ],
        korean: [
          ["곰이", "thing", "a bear"],
          ["아니에요", "action", "isn't"],
        ],
        note: "곰 gets 이, and 아니에요 is a word by itself.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "English only adds “not”. Korean changes the whole ending, and puts 이 or 가 on the word before it.",
        rows: [
          { asks: "It is", answer: "a rabbit.", sentence: { say: "토끼[예요]." } },
          { asks: "It isn't", answer: "a rabbit.", sentence: { say: "토끼[가 아니에요]." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Use it when someone gets it wrong, and you want to put it right.",
        rows: [
          { asks: "“Is it a puppy?”", answer: "No, it's a cat!", sentence: { word: "강아지", rest: "아니에요." }, means: "It isn't a puppy." },
          { asks: "“Are you a teacher?”", answer: "No, I'm a student!", sentence: { before: "저는", word: "선생님", rest: "아니에요." }, means: "I'm not a teacher." },
          { asks: "“Happy birthday!”", answer: "No, that's tomorrow!", sentence: { before: "오늘은 제", word: "생일", rest: "아니에요." }, means: "Today isn't my birthday." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "English says “isn't” here too, but Korean has other words.",
        rows: [
          { asks: "Isn't there one?", answer: "Use 없어요.", plain: "책이 없어요.", means: "There isn't a book." },
          { asks: "Isn't it big?", answer: "Use 안.", plain: "안 커요", means: "It isn't big." },
          { asks: "Isn't it doing that?", answer: "Use 안 here too.", plain: "고양이가 안 자요.", means: "The cat isn't sleeping." },
        ],
        note: "아니요 looks almost the same, but it means “no”.",
      },
      {
        part: 1,
        kind: "sort",
        plain: true,
        title: "Which ones can have 아니에요?",
        text: "Find the two that say what something is.",
        words: [
          { word: "작아요", why: "작아요 says what it's like, so it's 안 작아요." },
          { word: "의자", yes: true, why: "Yes! It's a thing: 의자가 아니에요, “It isn't a chair.”" },
          { word: "먹어요", why: "먹어요 is an action, so it's 안 먹어요." },
          { word: "선생님", yes: true, why: "Yes! It's a person: 선생님이 아니에요, “It isn't a teacher.”" },
        ],
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 이 or 가?",
        text: "Look at the last syllable. Does it have a bottom letter?",
        examples: ["곰", "토끼"],
        note: "Then add 아니에요. Write 아니에요, with 에 in the middle, not 예.",
      },
      { part: 2, kind: "watch", word: "곰", pic: "토끼", rest: "아니에요.", means: "It isn't a bear.", text: "곰 has a bottom letter, ㅁ. So it needs 이." },
      { part: 2, kind: "watch", word: "사과", pic: "딸기", rest: "아니에요.", means: "It isn't an apple.", text: "The last syllable is 과. It has no bottom letter, so it needs 가." },
      { part: 2, kind: "join", word: "공", pic: "달", rest: "아니에요.", means: "It isn't a ball." },
      { part: 2, kind: "join", word: "기차", pic: "버스", rest: "아니에요.", means: "It isn't a train." },
      { part: 2, kind: "join", word: "수박", pic: "공", rest: "아니에요.", means: "It isn't a watermelon." },
      { part: 2, kind: "order", text: "Start with 저는. 아니에요 goes last.", before: "저는", word: "선생님", pic: "학생", rest: "아니에요.", means: "I'm not a teacher." },
      { part: 3, kind: "ask", word: "말", pic: "소", rest: "아니에요.", means: "It isn't a horse." },
      { part: 3, kind: "ask", word: "나비", pic: "벌", rest: "아니에요.", means: "It isn't a butterfly." },
      { part: 3, kind: "ask", word: "코끼리", pic: "쥐", rest: "아니에요.", means: "It isn't an elephant." },
      { part: 3, kind: "ask", word: "연필", pic: "붓", rest: "아니에요.", means: "It isn't a pencil." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "What aren't you? Tap one, then tell a friend.",
        words: [
          { before: "저는", word: "곰", rest: "아니에요.", means: "I'm not a bear." },
          { before: "저는", word: "로봇", rest: "아니에요.", means: "I'm not a robot." },
          { before: "저는", word: "아기", rest: "아니에요.", means: "I'm not a baby." },
          { before: "저는", word: "요리사", rest: "아니에요.", means: "I'm not a chef." },
          { before: "저는", word: "토끼", rest: "아니에요.", means: "I'm not a rabbit." },
          { before: "저는", word: "용", rest: "아니에요.", means: "I'm not a dragon." },
        ],
      },
    ],
  },
  too: {
    name: "도, for “too”",
    letter: "도",
    colour: "#c9e265",
    group: "Adding details",
    about: "저도 가요",
    pair: ["도", "에도"],
    labels: ["Most words", "After 에"],
    tagTitle: "Which word gets 도?",
    tag: "Tap the one that's added.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "The puppy is sleeping. Then someone else joins in!",
        sentences: [
          { say: "강아지가 자요.", word: "강아지", means: "The puppy is sleeping." },
          { say: "고양이[도] 자요.", word: "고양이", means: "The cat is sleeping too." },
        ],
        ask: "Can you hear 도?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "도 adds someone or something to what was already said. It's like “too”.",
        sentence: { say: "저[도] 딸기를 좋아해요.", word: "딸기" },
        english: [
          ["I", "person"],
          ["like", "action"],
          ["strawberries", "thing"],
          ["too", "link"],
        ],
        korean: [
          ["저[도]", "person", "I, too"],
          ["딸기를", "thing", "strawberries"],
          ["좋아해요", "action", "like"],
        ],
        note: "English often says “too” at the end. In Korean, 도 joins the word that you're adding.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "It shows which one you're adding. Move 도, and the sentence means something new.",
        rows: [
          { asks: "You like them.", answer: "And so do I!", sentence: { say: "저[도] 딸기를 좋아해요." }, means: "I like strawberries too." },
          { asks: "I like apples.", answer: "And strawberries!", sentence: { say: "저는 딸기[도] 좋아해요." }, means: "I like strawberries too." },
        ],
        note: "In English, these look the same. In Korean, you can tell them apart.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “am I adding one more?”. That word gets 도.",
        rows: [
          { asks: "One more person?", answer: "Me!", sentence: { say: "저[도] 학교에 가요." }, means: "I go to school too." },
          { asks: "One more thing?", answer: "Milk!", sentence: { say: "우유[도] 마셔요." }, means: "I drink milk too." },
          { asks: "One more place?", answer: "The room!", sentence: { say: "방에[도] 시계가 있어요." }, means: "There's a clock in the room too." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "Leave it out if nothing is being added.",
        rows: [
          { asks: "Is it the first one?", answer: "Nothing came before it.", sentence: { say: "강아지가 자요." }, means: "The puppy is sleeping." },
          { asks: "Saying two things together?", answer: "You can use 와 or 과. You'll learn those soon.", plain: "사과와 포도를 먹어요.", means: "I eat apples and grapes." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "It takes their place",
        text: "도 pushes some little words out. But 에 stays.",
        rows: [
          { asks: "저는, 고양이가, 우유를", answer: "→ 는, 가 and 를 go", plain: "저[도], 고양이[도], 우유[도]", means: "me too, the cat too, milk too" },
          { asks: "방에", answer: "→ keep 에, then add 도", plain: "방에[도]", means: "in the room too" },
          { asks: "집에서", answer: "→ 에서 stays too (it has its own lesson)", plain: "집에서[도]", means: "at home too" },
        ],
      },
      {
        part: 2,
        kind: "tag",
        because: "My older brother rides a bike.",
        means: "My younger sister rides one too.",
        say: "여동생[도] 자전거를 타요.",
        word: "여동생",
        other: "형",
        wrong: "He was first. Who is being added?",
        why: "My younger sister is being added. So 여동생 gets 도.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So where does 도 go?",
        text: "Find the word you're adding. It doesn't matter if it has a bottom letter.",
        examples: ["고양이[도]", "방에[도]"],
        note: "도 takes the place of 은, 는, 이, 가, 을 and 를. But 에 stays, and 도 goes after it.",
      },
      { part: 2, kind: "fill", because: "I eat apples. And I eat bananas!", say: "바나나[도] 먹어요.", choices: ["를도", "도"], word: "바나나", means: "I eat bananas too.", why: "도 takes the place of 를, so it's 바나나도." },
      { part: 2, kind: "fill", because: "There's a clock at school. And there's one in the room!", say: "방[에도] 시계가 있어요.", choices: ["에도", "도에"], word: "시계", means: "There's a clock in the room too.", why: "에 stays, and 도 goes after it: 방에도." },
      { part: 2, kind: "order", text: "You're adding yourself, so start with 저도.", say: "저[도] 축구를 해요.", word: "축구", means: "I play soccer too." },
      {
        part: 3,
        kind: "tag",
        scored: true,
        because: "I draw a flower.",
        means: "I draw a tree too.",
        say: "나무[도] 그려요.",
        word: "나무",
        other: "꽃",
        wrong: "The flower was first. What is being added?",
        why: "The tree is being added. So 나무 gets 도.",
      },
      { part: 3, kind: "fill", scored: true, because: "Mum drinks coffee. And so does Dad!", say: "아빠[도] 커피를 마셔요.", choices: ["는도", "도"], word: "아빠", means: "Dad drinks coffee too.", why: "도 takes the place of 는, so it's 아빠도." },
      { part: 3, kind: "fill", scored: true, because: "There are trees at the park. And there are some at school!", say: "학교[에도] 나무가 있어요.", choices: ["도에", "에도"], word: "학교", means: "There are trees at school too.", why: "에 stays, and 도 goes after it: 학교에도." },
      { part: 3, kind: "fill", scored: true, because: "I buy grapes. And I buy a watermelon!", say: "수박[도] 사요.", choices: ["도", "을도"], word: "수박", means: "I buy a watermelon too.", why: "도 takes the place of 을, so it's 수박도." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Ask a friend what they like. Do you like it too? Tap it, then tell them.",
        words: [
          { word: "딸기", say: "저[도] 딸기를 좋아해요.", means: "I like strawberries too." },
          { word: "축구", say: "저[도] 축구를 좋아해요.", means: "I like soccer too." },
          { word: "고양이", say: "저[도] 고양이를 좋아해요.", means: "I like cats too." },
          { word: "피자", say: "저[도] 피자를 좋아해요.", means: "I like pizza too." },
          { word: "책", say: "저[도] 책을 좋아해요.", means: "I like books too." },
          { word: "바다", say: "저[도] 바다를 좋아해요.", means: "I like the sea too." },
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
  with: {
    name: "와 or 과",
    letter: "와",
    colour: "#d9c2ff",
    group: "Adding details",
    about: "친구와 놀아요",
    pair: ["과", "와"],
    tag: "Tap the one that gets the little word.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Who is playing with you? Listen to the end of the first word.",
        sentences: [
          { word: "친구", rest: "놀아요.", means: "I play with my friend." },
          { word: "남동생", rest: "놀아요.", means: "I play with my younger brother." },
        ],
        ask: "Can you hear 와 and 과?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "와 or 과 says who is with you. It also joins two things, like “and”.",
        sentence: { word: "친구", rest: "놀아요." },
        english: [
          ["I play", "action"],
          ["with", "link"],
          ["my friend", "thing"],
        ],
        korean: [
          ["친구와", "thing", "with my friend"],
          ["놀아요", "action", "I play"],
        ],
        note: "English says “with” before the person. In Korean, 와 joins the end.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "English has two words, “with” and “and”. Korean uses the same little word for both.",
        rows: [
          { asks: "with", answer: "my friend", sentence: { word: "친구", rest: "학교에 가요." } },
          { asks: "and", answer: "an apple and grapes", sentence: { word: "사과", rest: "포도를 먹어요." } },
        ],
        note: "It goes on the first of the two things: 사과와 포도.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask one of these questions.",
        rows: [
          { asks: "Who are you with?", answer: "My older brother!", sentence: { word: "형", rest: "축구를 해요." }, means: "I play soccer with my older brother." },
          { asks: "Are there two things?", answer: "Bread and milk!", sentence: { word: "빵", rest: "우유를 사요." }, means: "I buy bread and milk." },
        ],
        note: "When people chat, they often say 하고. It never changes: 친구하고, 형하고.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "It joins people and things. It doesn't do these jobs.",
        rows: [
          { asks: "“And” between two sentences?", answer: "Use 그리고.", plain: "밥을 먹어요. 그리고 물을 마셔요.", means: "I eat rice. And I drink water." },
          { asks: "“With” a spoon?", answer: "That's 로 or 으로, in the next lesson.", plain: "숟가락으로 국을 먹어요.", means: "I eat soup with a spoon." },
        ],
      },
      {
        part: 1,
        kind: "tag",
        means: "I go to the sea with Grandma.",
        word: "할머니",
        rest: "바다에 가요.",
        other: "바다",
        wrong: "The sea is where you go. Who is with you?",
        why: "Grandma is with you. So 할머니 gets 와.",
      },
      {
        part: 1,
        kind: "tag",
        because: "You say the bread first.",
        means: "I buy bread and milk.",
        word: "빵",
        rest: "우유를 사요.",
        other: "우유",
        wrong: "You say the bread first. The little word goes on the first one.",
        why: "Bread is first, so 빵 gets 과.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 와 or 과?",
        text: "Look at the last syllable. Does it have a bottom letter?",
        examples: ["남동생", "친구"],
        note: "Be careful! For 은 and 는, the one that starts with ㅇ goes after a bottom letter. Here it's the other way round.",
      },
      { part: 2, kind: "watch", word: "친구", rest: "놀아요.", means: "I play with my friend.", text: "The last syllable is 구. It has no bottom letter, so it needs 와." },
      { part: 2, kind: "watch", word: "남동생", rest: "놀아요.", means: "I play with my younger brother.", text: "The last syllable is 생. It has a bottom letter, ㅇ. So it needs 과." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 과?",
        text: "Find the two words with a bottom letter at the end.",
        words: [
          { word: "강아지", why: "강 has a bottom letter, but it isn't the last syllable. 지 has none, so it's 강아지와." },
          { word: "가방", yes: true, why: "Yes! 방 has a bottom letter, ㅇ, so it's 가방과." },
          { word: "언니", why: "니 has no bottom letter, so it's 언니와." },
          { word: "연필", yes: true, why: "Yes! 필 has a bottom letter, ㄹ, so it's 연필과." },
        ],
      },
      { part: 2, kind: "join", word: "엄마", rest: "시장에 가요.", means: "I go to the market with Mum." },
      { part: 2, kind: "join", word: "형", rest: "축구를 해요.", means: "I play soccer with my older brother." },
      { part: 2, kind: "join", word: "사과", rest: "포도를 먹어요.", means: "I eat apples and grapes." },
      { part: 2, kind: "order", text: "Start with who is with you. The action goes last.", word: "아빠", rest: "공원에 가요.", means: "I go to the park with Dad." },
      { part: 3, kind: "ask", word: "여동생", rest: "그림을 그려요.", means: "I draw with my younger sister." },
      { part: 3, kind: "ask", word: "누나", rest: "노래를 해요.", means: "I sing with my older sister." },
      { part: 3, kind: "ask", word: "책", rest: "공책을 사요.", means: "I buy a book and an exercise book." },
      { part: 3, kind: "ask", word: "딸기", rest: "바나나를 먹어요.", means: "I eat strawberries and a banana." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Who do you play with? Tap one, then tell a friend.",
        words: [
          { word: "친구", rest: "놀아요.", means: "I play with my friend." },
          { word: "남동생", rest: "놀아요.", means: "I play with my younger brother." },
          { word: "여동생", rest: "놀아요.", means: "I play with my younger sister." },
          { word: "강아지", rest: "놀아요.", means: "I play with my puppy." },
          { word: "고양이", rest: "놀아요.", means: "I play with my cat." },
          { word: "아빠", rest: "놀아요.", means: "I play with Dad." },
        ],
      },
    ],
  },
  by: {
    name: "로 or 으로",
    letter: "로",
    colour: "#a9dcff",
    group: "Adding details",
    about: "기차로 가요",
    pair: ["으로", "로"],
    without: "ㄹ",
    tagTitle: "Which word gets 로 or 으로?",
    tag: "Tap the one that says how.",
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One says how you go, and one says what you use.",
        sentences: [
          { word: "기차", rest: "가요.", means: "I go by train." },
          { word: "숟가락", rest: "국을 먹어요.", means: "I eat soup with a spoon." },
        ],
        ask: "Can you hear 로 and 으로?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "로 or 으로 says how you do something, or what you use to do it.",
        sentence: { word: "기차", rest: "가요." },
        english: [
          ["I go", "action"],
          ["by", "link"],
          ["train", "thing"],
        ],
        korean: [
          ["기차로", "thing", "by train"],
          ["가요", "action", "I go"],
        ],
        note: "English says “by” before the train. In Korean, 로 joins the end.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "English has “by”, “with” and “in” for this. Korean uses 로 or 으로 for all of them.",
        rows: [
          { asks: "by", answer: "bus", sentence: { before: "지수는", word: "버스", rest: "가요." } },
          { asks: "with", answer: "a pencil", sentence: { word: "연필", rest: "그림을 그려요." } },
          { asks: "in", answer: "Korean", sentence: { before: "저는", word: "한국어", rest: "말해요." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "You can use 로 or 으로 to answer these.",
        rows: [
          { asks: "How do you get there?", answer: "By plane!", sentence: { before: "지수는", word: "비행기", rest: "가요." }, means: "Jisu goes by plane." },
          { asks: "What do you use?", answer: "Blocks!", sentence: { word: "블록", rest: "집을 만들어요." }, means: "I make a house with blocks." },
          { asks: "Which way?", answer: "Up!", sentence: { say: "위[로] 올라가요." }, means: "I go up." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These need something else.",
        rows: [
          { asks: "“With” a person?", answer: "Use 와 or 과.", plain: "친구와 놀아요.", means: "I play with my friend." },
          { asks: "Do you walk there?", answer: "걸어서 already means “on foot”.", sentence: { say: "걸어서 학교에 가요." }, means: "I walk to school." },
          { asks: "Saying where something is?", answer: "Use 에.", plain: "컴퓨터는 방에 있어요.", means: "The computer is in the room." },
        ],
        note: "To go somewhere, both can be right: 집에 가요, 집으로 가요.",
      },
      {
        part: 1,
        kind: "tag",
        means: "I go to school by bike.",
        word: "자전거",
        rest: "학교에 가요.",
        other: "학교",
        wrong: "School is where you go. How do you get there?",
        why: "How? By bike! So 자전거 gets 로.",
      },
      {
        part: 1,
        kind: "tag",
        means: "I eat instant noodles with chopsticks.",
        word: "젓가락",
        rest: "라면을 먹어요.",
        other: "라면",
        wrong: "The noodles are what you eat. What do you use?",
        why: "What do you use? Chopsticks! So 젓가락 gets 으로.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 로 or 으로?",
        text: "Look at the last syllable. Does it have a bottom letter? Watch out for ㄹ!",
        examples: ["숟가락", "기차"],
        note: "If the bottom letter is ㄹ, it takes 로, like a word with no bottom letter: 연필로.",
      },
      { part: 2, kind: "watch", word: "손", rest: "만들어요.", means: "I make it with my hands.", text: "손 has a bottom letter, ㄴ. So it needs 으로." },
      { part: 2, kind: "watch", word: "연필", rest: "그림을 그려요.", means: "I draw a picture with a pencil.", text: "필 has a bottom letter, but it's ㄹ. So it needs 로." },
      {
        part: 2,
        kind: "sort",
        title: "Which ones need 으로?",
        text: "Find two words with a bottom letter that isn't ㄹ.",
        words: [
          { word: "택시", why: "시 has no bottom letter, so it's 택시로." },
          { word: "붓", yes: true, why: "Yes! 붓 has a bottom letter, ㅅ, so it's 붓으로." },
          { word: "풀", why: "풀 has a bottom letter, but it's ㄹ. So it's 풀로." },
          { word: "젓가락", yes: true, why: "Yes! 락 has a bottom letter, ㄱ, so it's 젓가락으로." },
        ],
      },
      { part: 2, kind: "join", before: "지수는", word: "버스", rest: "가요.", means: "Jisu goes by bus." },
      { part: 2, kind: "join", word: "숟가락", rest: "국을 먹어요.", means: "I eat soup with a spoon." },
      { part: 2, kind: "join", word: "풀", rest: "종이를 붙여요.", means: "I stick paper with glue.", why: "The bottom letter is ㄹ, so it's 풀로." },
      { part: 2, kind: "order", text: "Start with who goes. The action goes last.", before: "지수는", word: "기차", rest: "가요.", means: "Jisu goes by train." },
      { part: 3, kind: "ask", before: "지수는", word: "비행기", rest: "가요.", means: "Jisu goes by plane." },
      { part: 3, kind: "ask", word: "블록", rest: "집을 만들어요.", means: "I make a house with blocks." },
      { part: 3, kind: "ask", word: "색연필", rest: "그림을 그려요.", means: "I draw a picture with coloured pencils.", why: "The bottom letter is ㄹ, which takes 로. So it's 색연필로." },
      { part: 3, kind: "ask", word: "포크", rest: "케이크를 먹어요.", means: "I eat cake with a fork." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "How do you get to school? Tap one, then tell a friend.",
        words: [
          { word: "버스", rest: "학교에 가요.", means: "I go to school by bus." },
          { word: "기차", rest: "학교에 가요.", means: "I go to school by train." },
          { word: "자동차", rest: "학교에 가요.", means: "I go to school by car." },
          { word: "자전거", rest: "학교에 가요.", means: "I go to school by bike." },
          { word: "킥보드", rest: "학교에 가요.", means: "I go to school by scooter." },
          { word: "걷다", say: "걸어서 학교에 가요.", means: "I walk to school." },
        ],
      },
    ],
  },
  how: {
    name: "How? How much?",
    letter: "빨",
    colour: "#ffcf5c",
    group: "Adding details",
    about: "토끼가 빨리 뛰어요",
    pair: ["빨리, 천천히", "아주, 조금", "많이"],
    hides: true,
    labels: ["How fast?", "How big? How cute?", "How much?"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One animal is fast, and one is slow. Listen to the word in the middle.",
        sentences: [
          { say: "토끼가 [빨리] 뛰어요.", word: "토끼", means: "The rabbit runs fast." },
          { say: "거북이가 [천천히] 걸어요.", word: "거북이", means: "The turtle walks slowly." },
        ],
        ask: "Which one means “slowly”?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "These words say how something happens, or how much.",
        sentence: { say: "거북이가 [천천히] 걸어요.", word: "거북이" },
        english: [
          ["The turtle", "thing"],
          ["walks", "action"],
          ["slowly", "link"],
        ],
        korean: [
          ["거북이가", "thing", "the turtle"],
          ["[천천히]", "link", "slowly"],
          ["걸어요", "action", "walks"],
        ],
        note: "In Korean, 천천히 goes before the action. The action still goes last.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why use one?",
        text: "The sentence is right without it. But one extra word says a lot more!",
        rows: [
          { asks: "Do you like them?", answer: "Yes!", sentence: { say: "저는 딸기를 좋아해요." }, means: "I like strawberries." },
          { asks: "How much?", answer: "So much!", sentence: { say: "저는 딸기를 [아주] 좋아해요." }, means: "I really like strawberries." },
          { asks: "How much?", answer: "Only a bit.", sentence: { say: "당근은 [조금] 좋아해요." }, means: "I like carrots a little." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you use each one?",
        text: "빨리 is “fast”, and 천천히 is “slowly”. 아주 is “very”, 조금 is “a little” and 많이 is “a lot”.",
        rows: [
          { asks: "How fast?", answer: "빨리 or 천천히", sentence: { say: "저는 학교에 [빨리] 가요." }, means: "I go to school quickly." },
          { asks: "How big, or how cute?", answer: "아주 or 조금", sentence: { say: "코끼리는 [아주] 커요." }, means: "Elephants are very big." },
          { asks: "How much?", answer: "많이 or 조금", sentence: { say: "눈이 [많이] 와요." }, means: "It's snowing a lot." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Is it 아주 or 많이?",
        text: "아주 is like “very”, and 많이 is like “a lot”. Think about what you mean.",
        rows: [
          { asks: "Very small?", answer: "Use 아주 here.", sentence: { say: "개미는 [아주] 작아요." }, means: "Ants are very small." },
          { asks: "Sleep a lot?", answer: "Use 많이 here.", sentence: { say: "아기는 [많이] 자요." }, means: "Babies sleep a lot." },
        ],
        note: "Sometimes both work: 아주 좋아해요, 많이 좋아해요. You can even say 아주 많이!",
      },
      {
        part: 2,
        kind: "rule",
        title: "So where does it go?",
        text: "Put it just before the action, or what something's like.",
        examples: ["[빨리] 가요", "[아주] 커요", "[많이] 자요"],
        note: "These words never change, and they don't need a little word.",
      },
      { part: 2, kind: "fill", because: "It takes a whole minute to take one step.", say: "거북이가 [천천히] 걸어요.", choices: ["빨리", "천천히"], word: "거북이", means: "The turtle walks slowly.", why: "One step takes a long time, so it's 천천히." },
      { part: 2, kind: "fill", because: "Look how big it is!", say: "코끼리는 [아주] 커요.", choices: ["아주", "조금"], word: "코끼리", means: "Elephants are very big.", why: "Elephants are really big, so it's 아주." },
      { part: 2, kind: "fill", because: "So much snow is falling that you can hardly see!", say: "눈이 [많이] 와요.", choices: ["많이", "조금"], word: "눈이 와요", means: "It's snowing a lot.", why: "Lots of snow is falling, so it's 많이." },
      { part: 2, kind: "order", text: "Start with who it is. The action goes last.", say: "토끼가 [빨리] 뛰어요.", word: "토끼", means: "The rabbit runs fast." },
      { part: 3, kind: "fill", scored: true, because: "Three, two, one… whoosh!", say: "로켓이 [빨리] 날아요.", choices: ["빨리", "천천히"], word: "로켓", means: "The rocket flies fast.", why: "Rockets are fast, so it's 빨리." },
      { part: 3, kind: "fill", scored: true, because: "It's smaller than a crumb!", say: "개미는 [아주] 작아요.", choices: ["조금", "아주"], word: "개미", means: "Ants are very small.", why: "Ants are really small, so it's 아주." },
      { part: 3, kind: "fill", scored: true, because: "You only have one little sip.", say: "물을 [조금] 마셔요.", choices: ["많이", "조금"], word: "물", means: "I drink a little water.", why: "It's only one sip, so it's 조금." },
      { part: 3, kind: "fill", scored: true, because: "It takes all day to cross the garden.", say: "달팽이가 [천천히] 가요.", choices: ["빨리", "천천히"], word: "달팽이", means: "The snail goes slowly.", why: "Snails are slow, so it's 천천히." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which animal can you act out? Tap one, then say it and do it!",
        words: [
          { word: "토끼", say: "토끼가 [빨리] 뛰어요.", means: "The rabbit runs fast." },
          { word: "거북이", say: "거북이가 [천천히] 걸어요.", means: "The turtle walks slowly." },
          { word: "곰", say: "곰이 [많이] 먹어요.", means: "The bear eats a lot." },
          { word: "코끼리", say: "코끼리는 [아주] 커요.", means: "Elephants are very big." },
          { word: "개미", say: "개미는 [아주] 작아요.", means: "Ants are very small." },
          { word: "달팽이", say: "달팽이가 [천천히] 가요.", means: "The snail goes slowly." },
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
  please: {
    name: "세요 or 으세요",
    letter: "세",
    colour: "#c9f2ab",
    group: "Adding details",
    about: "앉으세요",
    pair: ["으세요", "세요"],
    labels: ["Bottom letter, not ㄹ", "No bottom letter, or ㄹ"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Your teacher says these a lot! Listen to how they end.",
        sentences: [
          { say: "앉[으세요]", word: "앉으세요", means: "Sit down, please" },
          { say: "보[세요]", word: "보세요", means: "Look, please" },
        ],
        ask: "Can you hear 으세요 and 세요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "세요 or 으세요 tells someone what to do, politely.",
        sentence: { say: "문을 닫[으세요].", word: "닫다" },
        english: [
          ["Please", "link"],
          ["close", "action"],
          ["the door", "thing"],
        ],
        korean: [
          ["문을", "thing", "the door"],
          ["닫[으세요]", "action", "please close"],
        ],
        note: "English adds “please”. In Korean, the end of the action changes.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "닫아요 usually says what someone does. 닫으세요 politely asks them to do it.",
        rows: [
          { asks: "Saying what you do", answer: "", sentence: { say: "문을 닫아요." }, means: "I close the door." },
          { asks: "Telling someone to do it", answer: "", sentence: { say: "문을 닫[으세요]." }, means: "Please close the door." },
        ],
        note: "You'll also hear 세요 when people talk about someone they respect, like Grandma.",
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Use it to be polite when you tell or invite someone to do something.",
        rows: [
          { asks: "A teacher, to the class", answer: "", sentence: { say: "책을 읽[으세요]." }, means: "Please read the book." },
          { asks: "You, to a visitor", answer: "", sentence: { say: "여기 앉[으세요]." }, means: "Please sit here." },
        ],
        note: "You also hear it in 안녕히 가세요, “Goodbye”, to someone who's leaving.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "These need something else.",
        rows: [
          { asks: "Talking about yourself?", answer: "Never use 세요 for yourself.", plain: "저는 책을 읽어요.", means: "I read a book." },
          { asks: "Telling a friend?", answer: "Start with 앉아요, and take off 요.", plain: "여기 앉아.", means: "Sit here." },
          { asks: "Asking for something?", answer: "That's 주세요, in the next lesson.", plain: "물 주세요.", means: "Water, please." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it?",
        text: "Take 다 off the dictionary word. Does it have a bottom letter?",
        rows: [
          { asks: "Yes: 앉다", answer: "→ add 으세요", plain: "앉[으세요]", means: "please sit" },
          { asks: "No: 보다", answer: "→ add 세요", plain: "보[세요]", means: "please look" },
          { asks: "It's ㄹ: 만들다", answer: "→ take ㄹ off, then add 세요", plain: "만드[세요]", means: "please make" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Some change a bit more",
        text: "You can't tell by looking, so learn them one at a time.",
        rows: [
          { asks: "듣다, 걷다", answer: "→ ㄷ turns into ㄹ", plain: "들[으세요], 걸[으세요]", means: "please listen, please walk" },
          { asks: "돕다, 줍다", answer: "→ ㅂ turns into 우", plain: "도우[세요], 주우[세요]", means: "please help, please pick it up" },
          { asks: "짓다", answer: "→ ㅅ goes away", plain: "지[으세요]", means: "please build" },
        ],
        note: "Many ㄷ, ㅂ and ㅅ stay: 닫으세요, 입으세요, 씻으세요.",
      },
      {
        part: 1,
        kind: "when",
        title: "Eating and sleeping",
        text: "Some actions have a respectful word of their own. Here are two.",
        rows: [
          { asks: "먹다 (to eat)", answer: "→ 드세요", sentence: { say: "많이 [드세요]." }, means: "Please eat a lot." },
          { asks: "자다 (to sleep)", answer: "→ 주무세요", sentence: { say: "안녕히 [주무세요]" }, means: "Good night" },
        ],
        note: "손 드세요 isn't about eating! It comes from 들다, “to raise”, and the ㄹ goes away.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 세요 or 으세요?",
        text: "Take off 다, then look for a bottom letter.",
        examples: ["앉다 → 앉[으세요]", "보다 → 보[세요]"],
        note: "If it's ㄹ, take it off first: 만들다 → 만드세요.",
      },
      { part: 2, kind: "fill", because: "앉다 is “to sit”. A visitor needs a chair.", say: "여기 [앉으세요].", choices: ["앉으세요", "앉세요"], word: "앉다", means: "Please sit here.", why: "앉 has a bottom letter, so it's 앉으세요." },
      { part: 2, kind: "fill", because: "보다 is “to look”. You want them to see the picture.", say: "그림을 [보세요].", choices: ["보으세요", "보세요"], word: "그림", means: "Please look at the picture.", why: "보 has no bottom letter, so it's 보세요." },
      { part: 2, kind: "fill", because: "만들다 is “to make”. Without 다, it ends in ㄹ.", say: "쿠키를 [만드세요].", choices: ["만들으세요", "만드세요"], word: "쿠키", means: "Please make biscuits.", why: "Take ㄹ off, then add 세요: 만드세요." },
      { part: 2, kind: "order", text: "Say who you're talking to first. The action goes last.", say: "선생님, 여기 앉[으세요].", word: "선생님", means: "Teacher, please sit here." },
      { part: 3, kind: "fill", scored: true, because: "입다 is “to wear” or “to put on”.", say: "코트를 [입으세요].", choices: ["입으세요", "입세요"], word: "코트", means: "Please put on a coat.", why: "입 has a bottom letter, so it's 입으세요." },
      { part: 3, kind: "fill", scored: true, because: "쓰다 is “to write”.", say: "이름을 [쓰세요].", choices: ["쓰으세요", "쓰세요"], word: "이름", means: "Please write your name.", why: "쓰 has no bottom letter, so it's 쓰세요." },
      { part: 3, kind: "fill", scored: true, because: "신다 is “to put on” shoes.", say: "신발을 [신으세요].", choices: ["신세요", "신으세요"], word: "신어요", means: "Please put on your shoes.", why: "신 has a bottom letter, so it's 신으세요." },
      { part: 3, kind: "fill", scored: true, because: "타다 is “to get on”.", say: "버스를 [타세요].", choices: ["타세요", "타으세요"], word: "버스", means: "Please get on the bus.", why: "타 has no bottom letter, so it's 타세요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "You're the teacher! Tap one and say it. Does your friend do it?",
        words: [
          { word: "일어나세요", say: "일어나[세요]", means: "Stand up, please" },
          { word: "앉으세요", say: "앉[으세요]", means: "Sit down, please" },
          { word: "들으세요", say: "들[으세요]", means: "Listen, please" },
          { word: "보세요", say: "보[세요]", means: "Look, please" },
          { word: "줄 서세요", say: "줄 서[세요]", means: "Line up, please" },
          { word: "손 드세요", say: "손 드[세요]", means: "Put your hand up, please" },
        ],
      },
    ],
  },
  give: {
    name: "주세요, to ask for something",
    letter: "주",
    colour: "#ffb8d2",
    group: "Adding details",
    about: "물 주세요",
    pair: ["물 주세요", "열어 주세요"],
    labels: ["A thing", "Some help"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Listen to how they both end.",
        sentences: [
          { say: "물 [주세요].", word: "물", means: "Water, please." },
          { say: "문을 열어 [주세요].", word: "문", means: "Please open the door." },
        ],
        ask: "Can you hear 주세요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "주세요 asks someone to give you something, or to do something for you.",
        sentence: { say: "문을 열어 [주세요].", word: "문" },
        english: [
          ["Please", "link"],
          ["open", "action"],
          ["the door", "thing"],
        ],
        korean: [
          ["문을", "thing", "the door"],
          ["열어", "action", "open"],
          ["[주세요]", "link", "please, for me"],
        ],
        note: "주세요 comes from 주다, “to give”. When someone helps you, it's like they're giving you help.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "Both are polite. But adding 주세요 shows that you want them to do it for you.",
        rows: [
          { asks: "Telling", answer: "", sentence: { say: "책을 읽으세요." }, means: "Please read the book." },
          { asks: "Asking for help", answer: "", sentence: { say: "책을 읽어 [주세요]." }, means: "Please read the book to me." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “do I want something from them?”.",
        rows: [
          { asks: "Do you want a thing?", answer: "Say what it is.", sentence: { say: "빵 [주세요]." }, means: "Bread, please." },
          { asks: "How many?", answer: "Say that next.", sentence: { say: "만두 두 개 [주세요]." }, means: "Two dumplings, please." },
          { asks: "Do you want help?", answer: "Say what they can do.", sentence: { say: "다시 말해 [주세요]" }, means: "Please say it again" },
        ],
        note: "You can say 물 주세요 or 물을 주세요. Both are right.",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "Leave it out if you aren't asking for anything.",
        rows: [
          { asks: "Only saying what you do?", answer: "", plain: "물을 마셔요.", means: "I drink water." },
          { asks: "Talking to a friend?", answer: "You can say 줘.", sentence: { say: "물 [줘]." }, means: "Give me some water." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you ask for help?",
        text: "Start with a word like 읽어요. Take 요 off, then add 주세요.",
        rows: [
          { asks: "읽어요", answer: "→ 읽어 + 주세요", plain: "읽어 [주세요]", means: "please read it for me" },
          { asks: "그려요", answer: "→ 그려 + 주세요", plain: "그려 [주세요]", means: "please draw it for me" },
          { asks: "해요", answer: "→ 해 + 주세요", plain: "해 [주세요]", means: "please do it for me" },
        ],
        note: "도와주세요 (“please help me”) is one word, with no space.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So what goes before 주세요?",
        text: "Say what you want: a thing, or some help.",
        examples: ["빵 [주세요]", "읽어 [주세요]"],
        note: "For help, start with 읽어요, not 읽으세요. Take off 요: 읽어 주세요.",
      },
      { part: 2, kind: "fill", because: "You're thirsty. You ask for some water.", say: "물 [주세요].", choices: ["마셔요", "주세요"], word: "물", means: "Water, please.", why: "You want someone to give it to you, so it's 주세요." },
      { part: 2, kind: "fill", because: "Your hands are full! You ask for help.", say: "문을 [열어 주세요].", choices: ["열어요 주세요", "열어 주세요"], word: "문", means: "Please open the door for me.", why: "Take 요 off 열어요, then add 주세요." },
      { part: 2, kind: "fill", because: "You want to hear a story.", say: "책을 [읽어 주세요].", choices: ["읽어 주세요", "읽다 주세요"], word: "책", means: "Please read the book to me.", why: "읽어요 loses 요, so it's 읽어 주세요." },
      { part: 2, kind: "order", text: "Say what you want, then the number, then 개.", say: "만두 두 개 [주세요].", word: "만두", means: "Two dumplings, please." },
      { part: 3, kind: "fill", scored: true, because: "You want your friend's mum to draw for you.", say: "그림을 [그려 주세요].", choices: ["그려요 주세요", "그려 주세요"], word: "그림", means: "Please draw a picture for me.", why: "Take 요 off 그려요, then add 주세요." },
      { part: 3, kind: "fill", scored: true, because: "You're at a bakery. You ask for some bread.", say: "빵 [주세요].", choices: ["주세요", "먹어요"], word: "빵", means: "Bread, please.", why: "You want them to give it to you, so it's 주세요." },
      { part: 3, kind: "fill", scored: true, because: "You want someone to take your photo.", say: "사진을 [찍어 주세요].", choices: ["찍어 주세요", "찍다 주세요"], word: "사진", means: "Please take a photo for me.", why: "찍어요 loses 요, so it's 찍어 주세요." },
      { part: 3, kind: "fill", scored: true, because: "Someone is speaking too fast!", say: "천천히 [말해 주세요].", choices: ["말해 주세요", "말해요 주세요"], word: "천천히 말해 주세요", means: "Please speak slowly.", why: "Take 요 off 말해요, then add 주세요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "A friend has a pretend shop. What would you like? Tap it, then ask them.",
        words: [
          { word: "아이스크림", say: "아이스크림 [주세요].", means: "Ice cream, please." },
          { word: "빵", say: "빵 [주세요].", means: "Bread, please." },
          { word: "우유", say: "우유 [주세요].", means: "Milk, please." },
          { word: "과자", say: "과자 [주세요].", means: "Biscuits, please." },
          { word: "떡국", say: "떡국 [주세요].", means: "Rice cake soup, please." },
          { word: "김치", say: "김치 [주세요].", means: "Kimchi, please." },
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
  want: {
    name: "고 싶어요, for “want to”",
    letter: "싶",
    colour: "#ffd166",
    group: "Saying more",
    about: "바다에 가고 싶어요",
    pair: ["고 싶어요", "고 싶어 해요"],
    labels: ["Me, or asking you", "Someone else"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "One says what I do. The other says what I want to do.",
        sentences: [
          { say: "저는 바다에 가요.", word: "바다", means: "I go to the sea." },
          { say: "저는 바다에 가[고 싶어요].", word: "바다", means: "I want to go to the sea." },
        ],
        ask: "Can you hear 고 싶어요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "고 싶어요 says what you want to do.",
        sentence: { say: "저는 바다에 가[고 싶어요].", word: "바다" },
        english: [
          ["I", "person"],
          ["want to go", "action"],
          ["to the sea", "thing"],
        ],
        korean: [
          ["저는", "person", "I"],
          ["바다에", "thing", "to the sea"],
          ["가[고 싶어요]", "action", "want to go"],
        ],
        note: "English says “want to” before the action. In Korean, it goes after the action.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "먹어요 says that you eat it. If you're only wishing, people need to know!",
        rows: [
          { asks: "Doing it", answer: "", sentence: { say: "빵을 먹어요." }, means: "I'm eating bread." },
          { asks: "Wishing for it", answer: "", sentence: { say: "빵을 먹[고 싶어요]." }, means: "I want to eat bread." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Use it for your own wishes, or to ask someone about theirs.",
        rows: [
          { asks: "What do you want to do?", answer: "Draw!", sentence: { say: "저는 그림을 그리[고 싶어요]." }, means: "I want to draw a picture." },
          { asks: "What do you want to be?", answer: "Put 이 or 가 on it, then 되고 싶어요.", sentence: { say: "저는 요리사가 되[고 싶어요]." }, means: "I want to be a chef." },
          { asks: "Asking a friend", answer: "뭐 is “what”.", sentence: { say: "뭐 하[고 싶어요]?" }, means: "What do you want to do?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "What if it's someone else?",
        text: "When you tell people what someone else wants to do, 싶어요 changes to 싶어 해요.",
        rows: [
          { asks: "Me", answer: "", sentence: { say: "저는 기타를 배우[고 싶어요]." }, means: "I want to learn the guitar." },
          { asks: "Jisu", answer: "", sentence: { say: "지수는 기타를 배우[고 싶어 해요]." }, means: "Jisu wants to learn the guitar." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "It goes on an action. These need something else.",
        rows: [
          { asks: "Do you want a thing?", answer: "Say what you'd do: buy it, or have it.", sentence: { say: "인형을 사[고 싶어요]." }, means: "I want to buy a soft toy." },
          { asks: "Are you asking for it?", answer: "Use 주세요.", plain: "물 주세요.", means: "Water, please." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it?",
        text: "Take 다 off the dictionary word, then add 고 싶어요.",
        rows: [
          { asks: "가다", answer: "→ 가 + 고 싶어요", plain: "가[고 싶어요]", means: "want to go" },
          { asks: "먹다", answer: "→ 먹 + 고 싶어요", plain: "먹[고 싶어요]", means: "want to eat" },
          { asks: "놀다", answer: "→ 놀 + 고 싶어요", plain: "놀[고 싶어요]", means: "want to play" },
        ],
        note: "The bottom letter doesn't matter, not even ㄹ.",
      },
      {
        part: 2,
        kind: "rule",
        title: "So which one is it?",
        text: "Ask “who wants it?”.",
        examples: ["저는 가[고 싶어요]", "지수는 가[고 싶어 해요]"],
        note: "Use the dictionary word without 다, not 가요 or 먹어요.",
      },
      { part: 2, kind: "fill", because: "타다 is “to ride”. You wish you could!", say: "저는 자전거를 [타고 싶어요].", choices: ["타요 싶어요", "타고 싶어요"], word: "자전거", means: "I want to ride a bike.", why: "Take 다 off 타다, then add 고 싶어요." },
      { part: 2, kind: "fill", because: "You're telling a friend what Jisu wants.", say: "지수는 춤을 [추고 싶어 해요].", choices: ["추고 싶어요", "추고 싶어 해요"], word: "춤", means: "Jisu wants to dance.", why: "It's Jisu's wish, not yours. So it's 싶어 해요." },
      { part: 2, kind: "order", text: "Start with 저는. 싶어요 goes last.", say: "저는 동물원에 가[고 싶어요].", word: "동물원", means: "I want to go to the zoo." },
      { part: 3, kind: "fill", scored: true, because: "보다 is “to watch”.", say: "저는 영화를 [보고 싶어요].", choices: ["봐요 싶어요", "보고 싶어요"], word: "영화를 봐요", means: "I want to watch a movie.", why: "Take 다 off 보다, then add 고 싶어요." },
      { part: 3, kind: "fill", scored: true, because: "You're telling a friend about your sister.", say: "언니는 반지를 [끼고 싶어 해요].", choices: ["끼고 싶어 해요", "끼고 싶어요"], word: "반지", means: "My older sister wants to wear a ring.", why: "It's her wish, not yours. So it's 싶어 해요." },
      { part: 3, kind: "fill", scored: true, because: "It's your own wish.", say: "저는 장구를 [치고 싶어요].", choices: ["치고 싶어 해요", "치고 싶어요"], word: "장구", means: "I want to play the janggu, a Korean drum.", why: "It's your wish, so it's 싶어요." },
      { part: 3, kind: "fill", scored: true, because: "읽다 is “to read”.", say: "저는 만화책을 [읽고 싶어요].", choices: ["읽고 싶어요", "읽어고 싶어요"], word: "만화책", means: "I want to read a comic book.", why: "Take 다 off 읽다, then add 고 싶어요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "What do you want to be? Tap one, then tell a friend.",
        words: [
          { word: "요리사", say: "저는 요리사가 되[고 싶어요].", means: "I want to be a chef." },
          { word: "의사", say: "저는 의사가 되[고 싶어요].", means: "I want to be a doctor." },
          { word: "가수", say: "저는 가수가 되[고 싶어요].", means: "I want to be a singer." },
          { word: "소방관", say: "저는 소방관이 되[고 싶어요].", means: "I want to be a firefighter." },
          { word: "과학자", say: "저는 과학자가 되[고 싶어요].", means: "I want to be a scientist." },
          { word: "선생님", say: "저는 선생님이 되[고 싶어요].", means: "I want to be a teacher." },
        ],
      },
    ],
  },
  shall: {
    name: "래요?, to invite someone",
    letter: "래",
    colour: "#ffb3a7",
    group: "Saying more",
    about: "같이 놀래요?",
    pair: ["을래요?", "ㄹ래요?"],
    labels: ["Bottom letter, not ㄹ", "No bottom letter, or ㄹ"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Listen to how they end.",
        sentences: [
          { say: "김밥을 먹[을래요]?", word: "김밥", means: "Want to eat gimbap?" },
          { say: "놀이공원에 같이 [갈래요]?", word: "놀이공원", means: "Want to go to the theme park together?" },
        ],
        ask: "Can you hear 래요?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "래요? invites someone, or offers something.",
        sentence: { say: "같이 [놀래요]?", word: "같이 놀아요" },
        english: [
          ["Do you want to", "link"],
          ["play", "action"],
          ["together?", "person"],
        ],
        korean: [
          ["같이", "person", "together"],
          ["[놀래요]?", "action", "do you want to play?"],
        ],
        note: "놀래요 comes from 놀다, “to play”.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does Korean need it?",
        text: "세요 tells someone what to do. 래요? lets them choose.",
        rows: [
          { asks: "Telling", answer: "", sentence: { say: "여기 앉으세요." }, means: "Please sit here." },
          { asks: "Asking what they'd like", answer: "", sentence: { say: "여기 앉[을래요]?" }, means: "Do you want to sit here?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “am I giving them a choice?”.",
        rows: [
          { asks: "Do something together?", answer: "Add 같이.", sentence: { say: "같이 축구를 [할래요]?" }, means: "Do you want to play soccer together?" },
          { asks: "Offer something?", answer: "Say what it is.", sentence: { say: "물 [마실래요]?" }, means: "Do you want some water?" },
          { asks: "Let them choose?", answer: "Start with 뭐.", sentence: { say: "뭐 먹[을래요]?" }, means: "What do you want to eat?" },
        ],
        note: "With a friend, you can leave out 요: 같이 놀래?",
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "Use it when they can choose. For someone you respect, it changes.",
        rows: [
          { asks: "Only finding something out?", answer: "Just ask.", plain: "축구를 좋아해요?", means: "Do you like soccer?" },
          { asks: "Asking a teacher or Grandpa?", answer: "Change 세요 to 실래요: 앉으세요 → 앉으실래요.", sentence: { say: "여기 앉[으실래요]?" }, means: "Would you like to sit here?" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you answer?",
        text: "You can say yes or no. Both can be friendly!",
        rows: [
          { asks: "Yes!", answer: "", sentence: { say: "네, 좋아요." }, means: "Yes, sounds good." },
          { asks: "No, thank you.", answer: "", sentence: { say: "아니요, 괜찮아요." }, means: "No, I'm okay." },
        ],
        note: "You can say what you choose too: 저는 물 마실래요, “I'll have water”.",
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it?",
        text: "Take 다 off the dictionary word. Does it have a bottom letter?",
        rows: [
          { asks: "Yes: 먹다", answer: "→ add 을래요?", plain: "먹[을래요]?", means: "do you want to eat?" },
          { asks: "No: 가다", answer: "→ put ㄹ under 가, then add 래요?", plain: "[갈래요]?", means: "do you want to go?" },
          { asks: "It's already ㄹ: 놀다", answer: "→ just add 래요?", plain: "놀[래요]?", means: "do you want to play?" },
        ],
        note: "Some change a bit more: 듣다 → 들을래요?, 돕다 → 도울래요?",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it 을래요 or ㄹ래요?",
        text: "Take off 다, then look for a bottom letter.",
        examples: ["먹다 → 먹[을래요]?", "가다 → [갈래요]?"],
        note: "If it's already ㄹ, just add 래요: 놀다 → 놀래요?",
      },
      { part: 2, kind: "fill", because: "읽다 is “to read”. You have a good book.", say: "이 책을 [읽을래요]?", choices: ["읽래요", "읽을래요"], word: "책", means: "Do you want to read this book?", why: "읽 has bottom letters, so it's 읽을래요." },
      { part: 2, kind: "fill", because: "그리다 is “to draw”. You have some paper.", say: "그림을 [그릴래요]?", choices: ["그릴래요", "그리을래요"], word: "그림", means: "Do you want to draw a picture?", why: "리 has no bottom letter, so ㄹ goes under it: 그릴래요." },
      { part: 2, kind: "fill", because: "놀다 is “to play”. Without 다, it ends in ㄹ.", say: "같이 [놀래요]?", choices: ["놀을래요", "놀래요"], word: "같이 놀아요", means: "Do you want to play together?", why: "It already has ㄹ, so just add 래요." },
      { part: 2, kind: "order", text: "Start with 우리 같이, “we together”. The action goes last.", say: "우리 같이 영화를 [볼래요]?", word: "영화를 봐요", means: "Do you want to watch a movie together?" },
      { part: 3, kind: "fill", scored: true, because: "먹다 is “to eat”. You offer some bread.", say: "빵을 [먹을래요]?", choices: ["먹래요", "먹을래요"], word: "빵", means: "Do you want to eat some bread?", why: "먹 has a bottom letter, so it's 먹을래요." },
      { part: 3, kind: "fill", scored: true, because: "타다 is “to ride”. You have two bikes!", say: "같이 자전거를 [탈래요]?", choices: ["탈래요", "타을래요"], word: "자전거", means: "Do you want to ride bikes together?", why: "타 has no bottom letter, so ㄹ goes under it: 탈래요." },
      { part: 3, kind: "fill", scored: true, because: "만들다 is “to make”. Without 다, it ends in ㄹ.", say: "같이 쿠키를 [만들래요]?", choices: ["만들을래요", "만들래요"], word: "쿠키", means: "Do you want to make biscuits together?", why: "It already has ㄹ, so just add 래요." },
      { part: 3, kind: "fill", scored: true, because: "앉다 is “to sit”. There's a free seat.", say: "여기 [앉을래요]?", choices: ["앉을래요", "앉래요"], word: "앉다", means: "Do you want to sit here?", why: "앉 has bottom letters, so it's 앉을래요." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Invite a friend! They can say 네, 좋아요 or 아니요, 괜찮아요.",
        words: [
          { word: "축구", say: "같이 축구를 [할래요]?", means: "Do you want to play soccer together?" },
          { word: "그림", say: "같이 그림을 [그릴래요]?", means: "Do you want to draw together?" },
          { word: "책", say: "같이 책을 [읽을래요]?", means: "Do you want to read a book together?" },
          { word: "퍼즐", say: "같이 퍼즐을 [맞출래요]?", means: "Do you want to do a puzzle together?" },
          { word: "피자", say: "같이 피자를 [먹을래요]?", means: "Do you want to eat pizza together?" },
          { word: "춤", say: "같이 춤을 [출래요]?", means: "Do you want to dance together?" },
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
        text: "Look at the action, and ask “do what there?”. If the place is where it all happens, it gets 에서.",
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
        text: "Use 에 for where you go, where something is, or a time.",
        rows: [
          { asks: "Do what there?", answer: "Nothing yet. You're going there.", sentence: { say: "지수는 집[에] 가요." }, means: "Jisu goes home." },
          { asks: "Do what there?", answer: "Nothing. It's just there.", sentence: { say: "방[에] 거울이 있어요." }, means: "There's a mirror in the room." },
          { asks: "Is it a time?", answer: "Clock times have 에. 어제, 오늘, 지금 and 내일 don't.", sentence: { say: "두 시[에] 책을 읽어요." }, means: "I read a book at two o'clock." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "Which actions use 에?",
        text: "Sitting and writing use 에. The place is where someone or something ends up.",
        rows: [
          { asks: "Where do you end up?", answer: "On the chair.", sentence: { say: "의자[에] 앉아요." }, means: "I sit on a chair." },
          { asks: "Where does the writing end up?", answer: "In the notebook.", sentence: { say: "공책[에] 이름을 써요." }, means: "I write my name in my notebook." },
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
  describe: {
    name: "큰 곰, for “a big bear”",
    letter: "큰",
    colour: "#a9dcff",
    group: "Saying more",
    about: "맛있는 사과",
    pair: ["ㄴ", "은", "는"],
    labels: ["No bottom letter, or ㄹ", "Bottom letter, not ㄹ", "있다 or 없다"],
    steps: [
      {
        part: 0,
        kind: "hear",
        text: "Both say the bear is big. But the word for “big” isn't the same.",
        sentences: [
          { say: "곰이 커요.", word: "곰", means: "The bear is big." },
          { say: "[큰] 곰이 자요.", word: "곰", means: "A big bear is sleeping." },
        ],
        ask: "Can you hear 커요 and 큰?",
      },
      {
        part: 1,
        kind: "english",
        title: "What is it for?",
        text: "It says what kind of thing you mean, like “big” in “a big bear”.",
        sentence: { say: "[맛있는] 사과를 먹어요.", word: "사과" },
        english: [
          ["I eat", "action"],
          ["a yummy", "link"],
          ["apple", "thing"],
        ],
        korean: [
          ["[맛있는]", "link", "yummy"],
          ["사과를", "thing", "an apple"],
          ["먹어요", "action", "I eat"],
        ],
        note: "Just like in English, it goes right before the thing.",
      },
      {
        part: 1,
        kind: "when",
        title: "Why does it change?",
        text: "English uses “big” in both places. In Korean, 커요 ends a sentence, so it can't go in front of 나무. It has to change to 큰.",
        rows: [
          { asks: "The tree is big.", answer: "", sentence: { say: "나무가 커요." } },
          { asks: "I draw a big tree.", answer: "", sentence: { say: "[큰] 나무를 그려요." } },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When do you need it?",
        text: "Ask “what kind?”. The answer goes right before the thing.",
        rows: [
          { asks: "What kind of bird?", answer: "A small one!", sentence: { say: "[작은] 새가 노래해요." }, means: "A small bird sings." },
          { asks: "What kind of book?", answer: "A fun one!", sentence: { say: "[재미있는] 책을 읽어요." }, means: "I read a fun book." },
          { asks: "What colour apple?", answer: "A red one!", sentence: { say: "[빨간] 사과가 있어요." }, means: "There's a red apple." },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "When don't you use it?",
        text: "If it ends the sentence, keep the usual word.",
        rows: [
          { asks: "Does it come last?", answer: "Use 커요, not 큰.", plain: "곰이 커요.", means: "The bear is big." },
          { asks: "Is it 새, “new”?", answer: "It never changes. It always goes before a thing.", plain: "새 책이 있어요.", means: "There's a new book." },
          { asks: "Is it an action?", answer: "Actions change in another way.", plain: "자는 고양이", means: "a sleeping cat" },
        ],
      },
      {
        part: 1,
        kind: "when",
        title: "How do you make it?",
        text: "Check for 있다 or 없다 first.",
        rows: [
          { asks: "있다 or 없다: 맛있다", answer: "→ add 는", plain: "맛있[는]", means: "yummy" },
          { asks: "No bottom letter: 크다", answer: "→ put ㄴ under it", plain: "[큰]", means: "big" },
          { asks: "Bottom letter: 작다", answer: "→ add 은", plain: "작[은]", means: "small" },
        ],
        note: "If the bottom letter is ㄹ, ㄴ takes its place: 길다 → 긴 (long).",
      },
      {
        part: 1,
        kind: "when",
        title: "Some change a bit more",
        text: "Learn these one at a time.",
        rows: [
          { asks: "귀엽다", answer: "→ ㅂ turns into 우, then ㄴ goes under it", plain: "귀여[운]", means: "cute" },
          { asks: "춥다", answer: "→ the same thing happens", plain: "추[운]", means: "cold" },
          { asks: "빨갛다", answer: "→ ㅎ goes, and ㄴ takes its place", plain: "빨[간]", means: "red" },
        ],
        note: "Not every ㅂ or ㅎ does this: 좁다 → 좁은 (narrow), 좋다 → 좋은 (good).",
      },
      {
        part: 2,
        kind: "rule",
        title: "So is it ㄴ, 은 or 는?",
        text: "Check for 있다 or 없다 first. Then take off 다 and look for a bottom letter.",
        examples: ["크다 → [큰]", "작다 → 작[은]", "맛있다 → 맛있[는]"],
        note: "Some change a bit more: 길다 → 긴, 귀엽다 → 귀여운, 빨갛다 → 빨간.",
      },
      { part: 2, kind: "fill", because: "크다 is “big”. What kind of tree?", say: "[큰] 나무를 그려요.", choices: ["커요", "큰"], word: "큰 나무", means: "I draw a big tree.", why: "It goes before 나무, and 크 has no bottom letter. So it's 큰." },
      { part: 2, kind: "fill", because: "작다 is “small”. What kind of bird?", say: "[작은] 새가 노래해요.", choices: ["작은", "작아요"], word: "작은 새", means: "A small bird sings.", why: "It goes before 새, and 작 has a bottom letter. So it's 작은." },
      { part: 2, kind: "fill", because: "맛있다 is “yummy”. What kind of bread?", say: "[맛있는] 빵을 사요.", choices: ["맛있은", "맛있는"], word: "맛있는 빵", means: "I buy yummy bread.", why: "맛있다 ends in 있다, so it's 맛있는." },
      { part: 2, kind: "order", text: "Start with 저는. The action goes last.", say: "저는 [재미있는] 책을 읽어요.", word: "재미있는 책", means: "I read a fun book." },
      { part: 3, kind: "fill", scored: true, because: "예쁘다 is “pretty”. What kind of flower?", say: "[예쁜] 꽃을 그려요.", choices: ["예쁜", "예뻐요"], word: "꽃", means: "I draw a pretty flower.", why: "It goes before 꽃, and 쁘 has no bottom letter. So it's 예쁜." },
      { part: 3, kind: "fill", scored: true, because: "높다 is “high”. What kind of mountain?", say: "[높은] 산에 가요.", choices: ["높아요", "높은"], word: "산", means: "I go to a high mountain.", why: "It goes before 산, and 높 has a bottom letter. So it's 높은." },
      { part: 3, kind: "fill", scored: true, because: "귀엽다 is “cute”. It's one that changes a bit more.", say: "[귀여운] 강아지가 자요.", choices: ["귀엽은", "귀여운"], word: "강아지", means: "A cute puppy is sleeping.", why: "ㅂ turns into 우, then ㄴ goes under it: 귀여운." },
      { part: 3, kind: "fill", scored: true, because: "재미있다 is “fun”. What kind of movie?", say: "[재미있는] 영화를 봐요.", choices: ["재미있는", "재미있은"], word: "영화를 봐요", means: "I watch a fun movie.", why: "재미있다 ends in 있다, so it's 재미있는." },
      {
        part: 3,
        kind: "mine",
        title: "Now you!",
        text: "Which one do you like? Tap it, then tell a friend.",
        words: [
          { word: "강아지", say: "저는 [귀여운] 강아지를 좋아해요.", means: "I like cute puppies." },
          { word: "재미있는 책", say: "저는 [재미있는] 책을 좋아해요.", means: "I like fun books." },
          { word: "맛있는 빵", say: "저는 [맛있는] 빵을 좋아해요.", means: "I like yummy bread." },
          { word: "꽃", say: "저는 [예쁜] 꽃을 좋아해요.", means: "I like pretty flowers." },
          { word: "빨간 사과", say: "저는 [빨간] 사과를 좋아해요.", means: "I like red apples." },
          { word: "큰 나무", say: "저는 [큰] 나무를 좋아해요.", means: "I like big trees." },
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
        note: "For a thing you do, 안 goes just before 해요: 축구를 안 해요, 공부 안 해요. But 좋아해요 stays in one piece: 안 좋아해요.",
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
const needsFirst = (lesson, word) => !!bottomOf(word) && bottomOf(word) !== lesson.without;
const littleWord = (lesson, word) => lesson.pair[needsFirst(lesson, word) ? 0 : 1];
const formLabels = ({ without }) => (without ? [`Bottom letter, not ${without}`, `No bottom letter, or ${without}`] : ["Bottom letter", "No bottom letter"]);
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
const littleRule = (lesson, examples) => {
  const labels = lesson.labels || formLabels(lesson),
    long = Math.max(...lesson.pair.map((little, i) => (little.length > 3 ? labels[i].length + little.length * 3 : 0))) > 22; // too much for one line of a phone
  return el(
    "div",
    { class: "when-cards little-rule" + (examples ? "" : " small") + (lesson.pair.length > 2 ? " three" : long ? " roomy" : "") + (lesson.without ? " tight" : "") },
    ...lesson.pair.map((little, i) =>
      el(
        "div",
        { class: "when-card pink" },
        el("span", {}, labels[i]),
        el("b", { lang: "ko" }, little),
        ...(examples ? [el("span", { class: "example", lang: "ko" }, ...pinkIn(lesson.labels ? examples[i] : `${examples[i]} → ${examples[i]}[${little}]`))] : []),
      ),
    ),
  );
};

function hearSentences(box, { text, sentences, ask }, { lesson }) {
  box.append(
    ...lessonTitle(lesson.name, text),
    el(
      "div",
      { class: "hear-words hear-sentences", style: "--n: 2" },
      ...sentences.map(q => {
        const b = el("button", { onclick: () => (speak(sentenceOf(lesson, q)), replay(b, "bounce")) }, el("b", { lang: "ko" }, sentenceOf(lesson, q)));
        b.prepend(...[pictureOf(q)].filter(Boolean));
        if (sentenceOf(lesson, q).length > 9) b.classList.add("long");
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
function tagScreen(box, { because, means, wrong, why, scored, ...q }, { lesson, first, wait, done }) {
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
    ...lessonTitle(lesson.tagTitle || (lesson.tag ? `Which word gets ${lesson.name}?` : "Which word gets the tag?"), `${because ? because + " " : ""}“${means}” ${lesson.tag || "Tap the one the action is done to."}`),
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
function fillScreen(box, { because, scored, listen, ...q }, { lesson, first, wait, done }) {
  const [before, right, after] = inPieces(q.say),
    gap = el("span", { class: "gap" }),
    line = sentenceButton(lesson, q),
    why = el("p", { class: "lesson-text little-why", "aria-live": "polite" }),
    choices = q.choices || lesson.choices,
    meaning = inEnglish(q.means),
    later = listen || lesson.hides, // the meaning would give the answer away
    hear = () => speak(sentenceOf(lesson, q));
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
      if (later) (listen ? again : hidden).replaceWith(meaning);
      line.style.display = "";
      worked(box, line, sentenceOf(lesson, q), done);
    };
    return b;
  });
  const tray = el("div", { class: "choices" }, ...tiles),
    sentence = el("p", { class: "gap-line", lang: "ko" }, before, gap, after),
    again = el("button", { class: "btn listen-again", onclick: hear }, "Listen again");
  const hidden = el("span");
  again.prepend(speaker());
  line.style.display = "none";
  box.append(
    ...lessonTitle(listen ? "What do you hear?" : scored ? "Which one is right?" : "Your turn!", because || (listen ? "Listen to the end. Then tap what you hear." : "What goes in the space?")),
    ...(later ? [pictureOf(q), listen ? again : hidden].filter(Boolean) : picturedWith(q)),
    ...(scored ? [] : [littleRule(lesson)]),
    el("div", { class: "lesson-tray fill" }, sentence, tray, line),
    why,
  );
  if (listen) hear();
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
          why.textContent = piece === pieces.at(-1) ? `${piece} ends the sentence, so it goes last.` : `Try another one first.`;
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
