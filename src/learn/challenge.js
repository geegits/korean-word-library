/* ---------- challenge lessons ---------- */
// The Challenge tab in Learn, for students who already speak Korean well, and anyone else who'd like to try. The explanations are in
// Korean, with the English under them, which Help shows or hides. So everything is written as [Korean, English]. Words in [brackets]
// inside a sentence are pink. challenge-screens.js shows it all.
// A lesson about idioms or proverbs has:
//   idioms: each has
//     word: how it's listed, such as 발이 넓다. It's in sets/lessons.json, with a silly picture of what its words say.
//     says: what its words say, in English
//     means: what it really means. That's in sets/lessons.json too, with a picture of it. not: wrong guesses.
//     when: who or what it's said about
//     talk: a short conversation
//   real: the same words used twice, once as an idiom (yes) and once meaning just what they say. Their English shows only afterwards, as it
//     would give the answer away.
//   finish: a proverb with a word left out. choices: what to choose from.
//   which: something that happens, and which idiom fits it. These give the stars. answers: how each idiom is written there, in the order of idioms.
//   mine: something true, for each idiom. There's no wrong answer.
//   long: they're too long to go side by side
// The others have steps, each with a part (which of the four dots it's under) and a kind:
//   cards: sentences to tap and compare. Each has a picture of its own in sets/lessons.json (drawn), another word's picture (pic), or none.
//   rule: rows of [on the left, on the right], each [Korean, English]
//   gap: choosing what goes in the space. because: what's happening, if the sentence doesn't say. why: the reason, once they've answered.
//     scored: it counts for the stars.
//   sort: finding the words that fit (yes), with the reason. Each word has a picture, and its English comes from its set, or is means.
//   root: words that share a syllable, and what it means. hanja: the character it comes from. Only the word families in word-families.js have it.
//   word: working out what a new word means. These give the stars.
//   mine: something to say or act out. There's no wrong answer.
//   drawn: it has a picture of its own in sets/lessons.json, under the same words without the full stop
// Everything that can be tapped and heard is in a set or in sets/lessons.json, so that it has a recording.
const CHALLENGE_LESSONS = {
  "body-idioms": {
    name: "Body idioms",
    letter: "발",
    colour: "#ffd9a0",
    group: "Idioms and proverbs",
    about: "발이 넓다",
    hear: {
      text: ["관용어는 낱말의 뜻과 다른 뜻으로 쓰는 말이에요.", "An idiom means something different from what its words say."],
      ask: ["정말 발이 넓다는 뜻일까요?", "Does it really mean wide feet?"],
    },
    idioms: [
      {
        word: "발이 넓다",
        says: "“feet are wide”",
        means: ["아는 사람이 많아요.", "Knows lots of people."],
        not: [
          ["달리기를 잘해요.", "Is good at running."],
          ["신발이 많아요.", "Has lots of shoes."],
        ],
        when: ["어디를 가도 아는 사람을 만나는 사람에게 써요.", "Say it about someone who meets people they know wherever they go."],
        talk: [
          ["지수는 모르는 사람이 없어!", "There's nobody Jisu doesn't know!"],
          ["맞아, 지수는 정말 [발이 넓어].", "That's right, Jisu knows so many people."],
        ],
      },
      {
        word: "손이 크다",
        says: "“hands are big”",
        means: ["음식이나 선물을 넉넉하게 준비해요.", "Makes plenty of food, or gives generous presents."],
        not: [
          ["글씨를 잘 써요.", "Has neat handwriting."],
          ["힘이 세요.", "Is strong."],
        ],
        when: ["음식을 많이 만들거나 남에게 아낌없이 주는 사람에게 써요.", "Say it about someone who makes lots of food, or gives generously."],
        talk: [
          ["할머니가 만두를 백 개나 만드셨어!", "Grandma made a hundred dumplings!"],
          ["와, 할머니는 정말 [손이 크셔].", "Wow, Grandma always makes plenty."],
        ],
      },
      {
        word: "귀가 얇다",
        says: "“ears are thin”",
        means: ["남의 말을 쉽게 믿어요.", "Easily believes what others say."],
        not: [
          ["작은 소리도 잘 들어요.", "Can hear quiet sounds."],
          ["음악을 좋아해요.", "Likes music."],
        ],
        when: ["다른 사람의 말을 듣고 금방 마음을 바꾸는 사람에게 써요.", "Say it about someone who quickly changes their mind because of what others say."],
        talk: [
          ["친구가 좋다고 해서 모자를 또 샀어.", "My friend said it was good, so I bought another hat."],
          ["나도! 우리 둘 다 [귀가 얇은가] 봐.", "Me too! I think we're both easily talked into things."],
        ],
      },
      {
        word: "입이 무겁다",
        says: "“mouth is heavy”",
        means: ["비밀을 잘 지켜요.", "Is good at keeping secrets."],
        homework: ["걱정되는 일은 어른에게 꼭 말하세요.", "If something worries you, always tell an adult."], // for the printed page
        not: [
          ["밥을 많이 먹어요.", "Eats a lot."],
          ["노래를 못해요.", "Can't sing."],
        ],
        when: ["깜짝 선물 같은 비밀을 잘 지키는 사람에게 써요. 하지만 걱정되는 일은 어른에게 꼭 말하세요.", "Say it about someone who can keep a secret, like a surprise present. But if something worries you, always tell an adult."],
        talk: [
          ["엄마 생일 선물은 아직 비밀이야.", "Mum's birthday present is still a secret."],
          ["걱정 마. 나는 [입이 무거워].", "Don't worry. I can keep a secret."],
        ],
      },
    ],
    real: [
      {
        word: "손이 크다",
        ask: ["어느 쪽이 관용어일까요?", "Which one is the idiom?"],
        lines: [
          { say: ["아빠는 [손이 커서] 장갑이 작아요.", "Dad has big hands, so the gloves are too small."], why: ["장갑 이야기니까 진짜 손이 큰 거예요.", "It's about gloves, so his hands really are big."] },
          { say: ["이모는 [손이 커서] 김밥을 서른 줄이나 쌌어요.", "My aunt always makes plenty, so she made thirty rolls of gimbap."], yes: true, why: ["맞아요! 음식을 아주 많이 준비했어요.", "Yes! She made lots and lots of food."] },
        ],
      },
      {
        word: "발이 넓다",
        ask: ["어느 쪽이 관용어일까요?", "Which one is the idiom?"],
        lines: [
          { say: ["민호는 [발이 넓어서] 동네 사람을 다 알아요.", "Minho knows people everywhere, so he knows the whole neighbourhood."], yes: true, why: ["맞아요! 아는 사람이 많다는 뜻이에요.", "Yes! It means he knows lots of people."] },
          { say: ["민호는 [발이 넓어서] 운동화가 꽉 껴요.", "Minho has wide feet, so his sneakers are tight."], why: ["운동화 이야기니까 진짜 발이 넓은 거예요.", "It's about sneakers, so his feet really are wide."] },
        ],
      },
    ],
    answers: ["발이 넓어요", "손이 커요", "귀가 얇아요", "입이 무거워요"],
    which: [
      { word: "귀가 얇다", say: ["유나는 친구들이 다른 모자가 예쁘다고 할 때마다 고른 모자를 바꿔요.", "Every time her friends say another hat looks nice, Yuna changes her mind."] },
      { word: "입이 무겁다", say: ["준호는 깜짝 생일 파티를 아무에게도 말하지 않았어요.", "Junho didn't tell anyone about the surprise birthday party."] },
      { word: "손이 크다", say: ["삼촌은 둘이 먹을 떡볶이를 열 그릇이나 만들었어요.", "My uncle made ten bowls of tteokbokki for two people."] },
      { word: "발이 넓다", say: ["하나는 어디를 가도 아는 사람을 여러 명 만나요.", "Wherever Hana goes, she runs into lots of people she knows."] },
    ],
    mine: {
      title: ["내 주변에는?", "Who do you know?"],
      text: ["누가 생각나요? 하나를 고르고 친구에게 말해 보세요.", "Who does it make you think of? Choose one, then tell a friend."],
      words: [
        { word: "발이 넓다", say: "제 친구는 [발이 넓어요].", means: "My friend knows lots of people." },
        { word: "손이 크다", say: "우리 할머니는 [손이 크세요].", means: "My grandma always makes plenty." },
        { word: "귀가 얇다", say: "저는 [귀가 얇아요].", means: "I'm easily talked into things." },
        { word: "입이 무겁다", say: "제 동생은 [입이 무거워요].", means: "My little sister is good at keeping secrets." },
      ],
    },
  },
  "food-idioms": {
    name: "Food idioms",
    letter: "떡",
    colour: "#ffc4cf",
    group: "Idioms and proverbs",
    about: "그림의 떡",
    hear: {
      text: ["음식 이름이 나오지만, 음식 이야기가 아니에요.", "They have food in them, but they aren't about food."],
      ask: ["무슨 뜻인지 맞혀 볼까요?", "Can you guess what they mean?"],
    },
    idioms: [
      {
        word: "식은 죽 먹기",
        says: "“eating cooled porridge”",
        means: ["아주 쉬운 일이에요.", "It's something very easy."],
        not: [
          ["아주 어려운 일이에요.", "It's something very hard."],
          ["맛없는 음식이에요.", "It's food that isn't tasty."],
        ],
        when: ["힘들이지 않고 쉽게 할 수 있는 일을 말할 때 써요.", "Say it about something you can do easily, without trying hard."],
        talk: [
          ["이 퍼즐 다 맞출 수 있어?", "Can you finish this puzzle?"],
          ["그럼! 나한테는 [식은 죽 먹기]야.", "Of course! It's a piece of cake for me."],
        ],
      },
      {
        word: "그림의 떡",
        says: "“a rice cake in a picture”",
        means: ["마음에 들어도 가질 수 없어요.", "You like it, but you can't have it."],
        not: [
          ["그림을 아주 잘 그려요.", "Is very good at drawing."],
          ["떡을 많이 만들어요.", "Makes lots of rice cakes."],
        ],
        when: ["갖고 싶거나 하고 싶지만 그럴 수 없을 때 써요.", "Say it when you want to have or do something, but can't."],
        talk: [
          ["저 자전거 정말 멋지다!", "That bike is so cool!"],
          ["응, 그런데 너무 비싸서 [그림의 떡]이야.", "Yes, but it's too expensive. We can only look."],
        ],
      },
      {
        word: "김칫국부터 마시다",
        says: "“drinking the kimchi soup first”",
        means: ["아직 모르는데 벌써 될 거라고 생각해요.", "Is sure it will happen, before anyone knows."],
        not: [
          ["김치를 아주 좋아해요.", "Loves kimchi."],
          ["목이 많이 말라요.", "Is very thirsty."],
        ],
        when: ["아직 받지도 않은 것을 받은 것처럼 생각할 때 써요.", "Say it when someone acts as if they already have what they're hoping for."],
        talk: [
          ["내가 상을 받을 거야! 어디에 둘까?", "I'm going to win a prize! Where shall I put it?"],
          ["[김칫국부터 마시지] 마. 아직 모르잖아.", "Don't get ahead of yourself. We don't know yet."],
        ],
      },
      {
        word: "파김치가 되다",
        says: "“turning into spring onion kimchi”",
        means: ["아주 지쳐서 힘이 없어요.", "Is worn out."],
        not: [
          ["매운 음식을 잘 먹어요.", "Is good at eating spicy food."],
          ["요리를 잘해요.", "Is good at cooking."],
        ],
        when: ["많이 움직이거나 일해서 아주 피곤할 때 써요.", "Say it when someone is very tired from moving or working a lot."],
        talk: [
          ["오늘 운동회 어땠어?", "How was sports day?"],
          ["재미있었어! 그런데 [파김치가 됐어].", "It was fun! But I'm worn out."],
        ],
      },
    ],
    real: [
      {
        word: "그림의 떡",
        ask: ["어느 쪽이 관용어일까요?", "Which one is the idiom?"],
        lines: [
          { say: ["두 그림 중에서 미나가 그린 [그림의 떡]이 더 맛있어 보여요.", "Out of the two pictures, the rice cakes in Mina's look yummier."], why: ["정말로 그림 속에 있는 떡 이야기예요.", "It really is about rice cakes in a picture."] },
          { say: ["저 비싼 로봇은 저한테 [그림의 떡]이에요.", "I'd love that expensive robot, but I can't have it."], yes: true, why: ["맞아요! 갖고 싶어도 가질 수 없다는 뜻이에요.", "Yes! It means you can't have it, even though you want it."] },
        ],
      },
      {
        word: "김칫국부터 마시다",
        ask: ["어느 쪽이 관용어일까요?", "Which one is the idiom?"],
        lines: [
          { say: ["민호는 대회에 나가기도 전에 [김칫국부터 마셨어요].", "Minho was celebrating before he'd even entered the competition."], yes: true, why: ["맞아요! 결과도 모르는데 벌써 이겼다고 생각했어요.", "Yes! He thought he'd won before he knew the result."] },
          { say: ["저는 밥을 먹기 전에 [김칫국부터 마셨어요].", "I had some kimchi soup before my rice."], why: ["밥 먹는 이야기니까 진짜 김칫국이에요.", "It's about a meal, so it's real kimchi soup."] },
        ],
      },
    ],
    answers: ["식은 죽 먹기예요", "그림의 떡이에요", "김칫국부터 마셔요", "파김치가 됐어요"],
    which: [
      { word: "파김치가 되다", say: ["삼촌은 하루 종일 이삿짐을 날라서 일어날 힘도 없어요.", "My uncle carried boxes all day to move house, and can't even get up."] },
      { word: "그림의 떡", say: ["유나는 갖고 싶은 자전거가 있지만 너무 비싸서 살 수 없어요.", "There's a bike Yuna wants, but it's too expensive to buy."] },
      { word: "식은 죽 먹기", say: ["준호는 날마다 줄넘기를 해서 백 번도 힘들지 않아요.", "Junho skips every day, so even a hundred skips isn't hard for him."] },
      { word: "김칫국부터 마시다", say: ["하나는 그림 대회 전날 벌써 상을 놓을 자리를 만들었어요.", "The day before the art competition, Hana had already made a place for her prize."] },
    ],
    mine: {
      title: ["나는 어때요?", "What about you?"],
      text: ["하나를 고르고 친구에게 말해 보세요.", "Choose one, then tell a friend."],
      words: [
        { word: "식은 죽 먹기", say: "저한테 구구단은 [식은 죽 먹기]예요.", means: "Times tables are a piece of cake for me." },
        { word: "그림의 떡", say: "저한테 우주여행은 [그림의 떡]이에요.", means: "I'd love a trip to space, but I can't have one." },
        { word: "김칫국부터 마시다", say: "저는 가끔 [김칫국부터 마셔요].", means: "I sometimes get ahead of myself." },
        { word: "파김치가 되다", say: "저는 수영을 하고 나면 [파김치가 돼요].", means: "I'm worn out after swimming." },
      ],
    },
  },
  proverbs: {
    name: "Proverbs",
    letter: "말",
    colour: "#ffe27a",
    group: "Idioms and proverbs",
    about: "티끌 모아 태산",
    long: true,
    hear: {
      text: ["속담은 옛날부터 전해 오는 지혜로운 말이에요.", "Proverbs are wise sayings from long ago."],
      ask: ["정말 원숭이 이야기일까요?", "Is it really about monkeys?"],
    },
    idioms: [
      {
        word: "원숭이도 나무에서 떨어진다",
        says: "“even monkeys fall from trees”",
        means: ["잘하는 사람도 실수할 때가 있어요.", "Even people who are good at something make mistakes."],
        not: [
          ["원숭이는 나무를 못 타요.", "Monkeys can't climb trees."],
          ["높은 곳에 올라가면 안 돼요.", "You mustn't climb high places."],
        ],
        when: ["잘하던 사람이 실수했을 때 써요.", "Say it when someone who's usually good at something makes a mistake."],
        talk: [
          ["받아쓰기를 잘하는 지수가 하나 틀렸어.", "Jisu's great at spelling, but got one wrong."],
          ["괜찮아. [원숭이도 나무에서 떨어진다]잖아.", "That's OK. Everyone makes mistakes."],
        ],
      },
      {
        word: "티끌 모아 태산",
        says: "“specks of dust make a great mountain”",
        means: ["작은 것도 모이면 커져요.", "Little things add up."],
        not: [
          ["산에 자주 가요.", "Often goes to the mountains."],
          ["방에 먼지가 많아요.", "The room is dusty."],
        ],
        when: ["조금씩 모아서 많아졌을 때 써요.", "Say it when small amounts have added up to a lot."],
        talk: [
          ["동전을 모아서 책을 샀어!", "I saved up my coins and bought a book!"],
          ["와, [티끌 모아 태산]이네!", "Wow, little things really do add up!"],
        ],
      },
      {
        word: "백지장도 맞들면 낫다",
        says: "“even a sheet of paper is easier to lift together”",
        means: ["쉬운 일도 함께하면 더 쉬워요.", "Even an easy job is easier together."],
        not: [
          ["종이는 아주 가벼워요.", "Paper is very light."],
          ["혼자 하면 더 빨라요.", "It's faster to do it alone."],
        ],
        when: ["서로 도와서 일이 더 쉬워질 때 써요.", "Say it when helping each other makes a job easier."],
        talk: [
          ["색연필은 내가 정리할게.", "I'll put the coloured pencils away."],
          ["나도 도울게. [백지장도 맞들면 낫다]잖아.", "I'll help too. It's easier together."],
        ],
      },
      {
        word: "가는 말이 고와야 오는 말이 곱다",
        says: "“kind words go out, then kind words come back”",
        means: ["고운 말을 들으려면 먼저 고운 말을 해요.", "To hear kind words, say kind words first."],
        not: [
          ["큰 소리로 말해야 해요.", "You have to speak loudly."],
          ["말을 빨리 해야 해요.", "You have to speak quickly."],
        ],
        when: ["서로 고운 말을 쓰자고 할 때 써요.", "Say it to remind people to speak kindly to each other."],
        talk: [
          ["내가 칭찬했더니 친구도 나를 칭찬해 줬어.", "I said something nice to my friend, and got something nice back."],
          ["역시 [가는 말이 고와야 오는 말이 곱다]니까!", "See? Kind words bring kind words!"],
        ],
      },
    ],
    finish: [
      { say: "원숭이도 [나무에서] 떨어진다", choices: ["지붕에서", "나무에서", "침대에서"] },
      { say: "티끌 모아 [태산]", choices: ["태산", "바다", "먼지"] },
      { say: "백지장도 [맞들면] 낫다", choices: ["접으면", "만들면", "맞들면"] },
      { say: "가는 말이 고와야 오는 말이 [곱다]", choices: ["크다", "곱다", "빠르다"] },
    ],
    answers: ["원숭이도 나무에서 떨어진다", "티끌 모아 태산", "백지장도 맞들면 낫다", "가는 말이 고와야 오는 말이 곱다"],
    which: [
      { word: "백지장도 맞들면 낫다", say: ["혼자 교실을 치우는데 친구가 도와줘서 금방 끝났어요.", "I was tidying the classroom alone, but a friend helped and we finished quickly."] },
      { word: "원숭이도 나무에서 떨어진다", say: ["요리사인 이모가 오늘은 밥을 태웠어요.", "My aunt is a chef, but today she burnt the rice."] },
      { word: "가는 말이 고와야 오는 말이 곱다", say: ["제가 먼저 다정하게 인사했더니 친구도 다정하게 인사했어요.", "I said a warm hello first, and my friend said a warm hello back."] },
      { word: "티끌 모아 태산", say: ["매주 하나씩 모은 스티커가 공책을 가득 채웠어요.", "I collected one sticker a week, and now they fill my notebook."] },
    ],
    mine: {
      title: ["언제 말하고 싶어요?", "When would you say it?"],
      text: ["하나를 골라 보세요.", "Choose one."],
      words: [
        { word: "원숭이도 나무에서 떨어진다", say: "잘하던 친구가 실수하면 “[원숭이도 나무에서 떨어진다]”라고 말할래요.", means: "I'll say it if a friend slips up at something they're good at." },
        { word: "티끌 모아 태산", say: "용돈을 모을 때 “[티끌 모아 태산]”이라고 말할래요.", means: "I'll say it when I'm saving my pocket money." },
        { word: "백지장도 맞들면 낫다", say: "친구를 도울 때 “[백지장도 맞들면 낫다]”라고 말할래요.", means: "I'll say it when I help a friend." },
        { word: "가는 말이 고와야 오는 말이 곱다", say: "친구들이 다툴 때 “[가는 말이 고와야 오는 말이 곱다]”라고 말할래요.", means: "I'll say it when my friends argue." },
      ],
    },
  },
  "big-small-sounds": {
    name: "Big and small sounds",
    letter: "퐁",
    colour: "#a9dcff",
    group: "Word power",
    about: "퐁당, 풍덩",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["비슷하지만 달라요", "Alike, but different"],
        cards: [
          { say: "토끼가 [깡충깡충] 뛰어요.", means: "The rabbit goes hop, hop.", drawn: true },
          { say: "캥거루가 [껑충껑충] 뛰어요.", means: "The kangaroo goes boing, boing.", drawn: true },
        ],
        ask: ["누가 더 크게 뛰나요? 깡과 껑은 어떤 모음이 달라요?", "Who takes bigger jumps? Which vowel changes from 깡 to 껑?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["모음을 보세요", "Look at the vowels"],
        text: ["소리나 움직임을 흉내 내는 말은 모음이 바뀌면 느낌도 바뀌어요.", "In words that copy a sound or a movement, changing the vowel changes the feeling."],
        rows: [
          [["[ㅏ, ㅗ]"], ["작고 가볍고 밝은 느낌", "small, light and bright"]],
          [["[ㅓ, ㅜ]"], ["크고 무겁고 어두운 느낌", "big, heavy and dark"]],
        ],
        note: ["자주 그렇지만, 늘 그런 것은 아니에요.", "This is often true, but not always."],
      },
      {
        part: 1,
        kind: "cards",
        title: ["퐁당과 풍덩", "Into the water"],
        text: ["퐁당은 작은 것이, 풍덩은 큰 것이 물에 빠지는 소리예요.", "퐁당 is something small falling into water, and 풍덩 is something big."],
        cards: [
          { say: "조약돌이 [퐁당] 빠져요.", means: "The pebble goes plop.", drawn: true },
          { say: "큰 바위가 [풍덩] 빠져요.", means: "The big rock goes splash.", drawn: true },
        ],
      },
      {
        part: 1,
        kind: "cards",
        title: ["반짝반짝과 번쩍번쩍", "Shining and flashing"],
        text: ["반짝반짝은 작은 빛, 번쩍번쩍은 아주 센 빛이에요.", "반짝반짝 is for little twinkles, and 번쩍번쩍 is for very bright flashes."],
        cards: [
          { say: "작은 별이 [반짝반짝] 빛나요.", means: "The little star twinkles.", drawn: true },
          { say: "번개가 [번쩍번쩍] 쳐요.", means: "The lightning flashes.", drawn: true },
        ],
      },
      {
        part: 1,
        kind: "cards",
        title: ["졸졸과 줄줄", "Trickling and pouring"],
        text: ["졸졸은 가는 물줄기, 줄줄은 굵은 물줄기가 흐르는 소리예요.", "졸졸 is a thin flow of water, and 줄줄 is a thick one."],
        cards: [
          { say: "시냇물이 [졸졸] 흘러요.", means: "The stream trickles along.", drawn: true },
          { say: "수도꼭지에서 물이 [줄줄] 새요.", means: "Water is pouring out of the tap.", drawn: true },
        ],
      },
      {
        part: 2,
        kind: "gap",
        because: ["공룡은 아주 크고 무거워요.", "A dinosaur is very big and heavy."],
        say: "공룡이 [쿵쿵] 걸어요.",
        choices: ["콩콩", "쿵쿵"],
        means: "The dinosaur stomps along.",
        drawn: true,
        why: ["크고 무거우니까 ㅜ, 쿵쿵이에요.", "It's big and heavy, so it's ㅜ: 쿵쿵."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["작은 아이가 가볍게 뛰어요.", "A small child jumps lightly."],
        say: "아이가 [콩콩] 뛰어요.",
        choices: ["콩콩", "쿵쿵"],
        means: "The child jumps up and down.",
        drawn: true,
        why: ["작고 가벼우니까 ㅗ, 콩콩이에요.", "It's small and light, so it's ㅗ: 콩콩."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        because: ["밝고 높은 웃음소리예요.", "It's a bright, high laugh."],
        say: "아이들이 [깔깔] 웃어요.",
        choices: ["깔깔", "껄껄"],
        means: "The children giggle.",
        drawn: true,
        why: ["밝은 소리니까 ㅏ, 깔깔이에요.", "It's a bright sound, so it's ㅏ: 깔깔."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        because: ["아주 커다란 북이에요.", "It's a very big drum."],
        say: "큰북을 [둥둥] 쳐요.",
        choices: ["동동", "둥둥"],
        means: "He bangs the big drum.",
        drawn: true,
        why: ["큰 소리니까 ㅜ, 둥둥이에요.", "It's a big sound, so it's ㅜ: 둥둥."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        because: ["작은 냄비에서 작은 거품이 올라와요.", "Little bubbles are coming up in a small pot."],
        say: "찌개가 [보글보글] 끓어요.",
        choices: ["보글보글", "부글부글"],
        means: "The stew is bubbling.",
        drawn: true,
        why: ["작은 거품이니까 ㅗ, 보글보글이에요.", "The bubbles are little, so it's ㅗ: 보글보글."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        because: ["크고 시원하게 웃는 소리예요.", "It's a big, hearty laugh."],
        say: "할아버지께서 [껄껄] 웃으세요.",
        choices: ["깔깔", "껄껄"],
        means: "Grandpa laughs heartily.",
        drawn: true,
        why: ["큰 웃음소리니까 ㅓ, 껄껄이에요.", "It's a big laugh, so it's ㅓ: 껄껄."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["몸으로 해 보세요!", "Act it out!"],
        text: ["하나를 고르고, 말하면서 움직여 보세요.", "Choose one. Say it as you move."],
        words: [
          { pic: "토끼가 깡충깡충 뛰어요", say: "저는 토끼처럼 [깡충깡충] 뛰어요.", means: "I hop like a rabbit." },
          { pic: "캥거루가 껑충껑충 뛰어요", say: "저는 캥거루처럼 [껑충껑충] 뛰어요.", means: "I bound like a kangaroo." },
          { pic: "공룡이 쿵쿵 걸어요", say: "저는 공룡처럼 [쿵쿵] 걸어요.", means: "I stomp like a dinosaur." },
          { pic: "작은 별이 반짝반짝 빛나요", say: "저는 별처럼 [반짝반짝] 빛나요.", means: "I twinkle like a star." },
        ],
      },
    ],
  },
  respect: {
    name: "Words for respect",
    letter: "께",
    colour: "#d9c8ff",
    group: "Polite Korean",
    about: "드세요, 주무세요",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["누가 먹어요?", "Who's eating?"],
        cards: [
          { say: "동생이 밥을 [먹어요].", means: "My little brother is eating.", drawn: true },
          { say: "할머니께서 밥을 [드세요].", means: "Grandma is eating.", drawn: true },
        ],
        ask: ["왜 말이 다를까요?", "Why are the words different?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["누구를 높일까요?", "Who are you showing respect to?"],
        text: ["요는 듣는 사람에게 공손한 말이에요. 드셔는 할머니를 높이는 말이에요. 드세요는 둘 다예요.", "요 is polite to the listener. 드셔 shows respect to Grandma. 드세요 does both."],
        rows: [
          [["친구에게", "to a friend"], ["할머니가 밥을 [드셔].", "Grandma is eating."]],
          [["선생님께", "to a teacher"], ["할머니가 밥을 [드세]요.", "Grandma is eating."]],
        ],
        note: ["친구와 말할 때도 할머니 이야기는 높여서 말해요.", "Even with a friend, use these words when you talk about Grandma."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["말이 바뀌어요", "The words change"],
        text: ["할머니나 선생님처럼 높여야 하는 어른 이야기를 할 때 써요.", "Use them to talk about an adult you respect, such as a grandparent or teacher."],
        rows: [
          [["먹어요", "eats"], ["[드세요]"]],
          [["자요", "sleeps"], ["[주무세요]"]],
          [["있어요", "is somewhere"], ["[계세요]"]],
        ],
        note: ["다른 말에는 보통 시나 으시를 넣어요. 가다는 가세요, 읽다는 읽으세요가 돼요.", "Most other words add 시 or 으시: 가다 becomes 가세요, and 읽다 becomes 읽으세요."],
      },
      {
        part: 1,
        kind: "cards",
        title: ["자요와 주무세요", "Sleeping"],
        text: ["아기에게는 자요, 할아버지께는 주무세요를 써요.", "Use 자요 for a baby, and 주무세요 for Grandpa."],
        cards: [
          { say: "아기가 [자요].", means: "The baby is asleep.", drawn: true },
          { say: "할아버지께서 [주무세요].", means: "Grandpa is asleep.", drawn: true },
        ],
      },
      {
        part: 1,
        kind: "cards",
        title: ["있어요와 계세요", "Being somewhere"],
        text: ["높여야 하는 어른이 어디에 있는지 말할 때는 계세요를 써요.", "Use 계세요 to say where an adult you respect is."],
        cards: [
          { say: "고양이가 방에 [있어요].", means: "The cat is in the room.", drawn: true },
          { say: "할머니께서 방에 [계세요].", means: "Grandma is in the room.", drawn: true },
        ],
      },
      {
        part: 1,
        kind: "cards",
        title: ["줘요와 드려요", "Giving"],
        text: ["내가 어른께 드릴 때는 께와 드려요를 써서 받는 분을 높여요.", "When you give something to an adult you respect, use 께 and 드려요."],
        cards: [
          { say: "동생[에게] 선물을 [줘요].", means: "I give my little brother a present.", drawn: true },
          { say: "할머니[께] 선물을 [드려요].", means: "I give Grandma a present.", drawn: true },
        ],
      },
      {
        part: 1,
        kind: "rule",
        title: ["이와 가 대신 께서", "께서 instead of 이 or 가"],
        text: ["높여야 하는 어른 뒤에는 이나 가 대신 께서를 쓸 수 있어요.", "After an adult you respect, you can use 께서 instead of 이 or 가."],
        rows: [
          [["할머니[가] 드세요.", "everyday"], ["할머니[께서] 드세요.", "more respectful"]],
          [["선생님[이] 오세요.", "everyday"], ["선생님[께서] 오세요.", "more respectful"]],
        ],
        note: ["둘 다 맞아요. 집에서는 할머니가 드세요라고 많이 말해요.", "Both are right. At home, lots of people say 할머니가 드세요."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["이럴 때는 쓰지 않아요", "When not to use them"],
        text: ["내가 먹거나 자는 이야기를 할 때나 물건이 어디에 있는지 말할 때는 쓰지 않아요.", "Don't use them when you eat or sleep yourself, or to say where a thing is."],
        rows: [
          [["나", "me"], ["제가 [먹어요].", "not 제가 드세요"]],
          [["물건", "a thing"], ["책이 [있어요].", "not 책이 계세요"]],
        ],
      },
      {
        part: 2,
        kind: "gap",
        say: "할아버지께서 사과를 [드세요].",
        choices: ["먹어요", "드세요"],
        means: "Grandpa is eating an apple.",
        pic: "할아버지",
        why: ["할아버지 이야기니까 드세요예요.", "It's about Grandpa, so it's 드세요."],
      },
      {
        part: 2,
        kind: "gap",
        say: "저는 사과를 [먹어요].",
        choices: ["먹어요", "드세요"],
        means: "I'm eating an apple.",
        pic: "사과",
        why: ["제 이야기니까 먹어요예요. 내가 먹을 때는 드세요를 쓰지 않아요.", "It's about you, so it's 먹어요. Don't use 드세요 about yourself."],
      },
      {
        part: 2,
        kind: "gap",
        say: "선생님께 편지를 [드려요].",
        choices: ["줘요", "드려요"],
        means: "I give my teacher a letter.",
        pic: "선생님",
        why: ["선생님이 받으시니까 드려요예요.", "The teacher gets it, so it's 드려요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "할머니께서 거실에서 [주무세요].",
        choices: ["자요", "주무세요"],
        means: "Grandma is asleep in the living room.",
        pic: "할머니",
        why: ["할머니 이야기니까 주무세요예요.", "It's about Grandma, so it's 주무세요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "가방이 교실에 [있어요].",
        choices: ["있어요", "계세요"],
        means: "The bag is in the classroom.",
        pic: "가방",
        why: ["가방은 물건이니까 있어요예요.", "A bag is a thing, so it's 있어요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "선생님께서 교실에 [계세요].",
        choices: ["있어요", "계세요"],
        means: "The teacher is in the classroom.",
        pic: "선생님",
        why: ["선생님 이야기니까 계세요예요.", "It's about a teacher, so it's 계세요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "할아버지께 꽃을 [드려요].",
        choices: ["줘요", "드려요"],
        means: "I give Grandpa some flowers.",
        pic: "꽃",
        why: ["할아버지께서 받으시니까 드려요예요.", "Grandpa gets them, so it's 드려요."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["오늘 말해 보세요!", "Say it today!"],
        text: ["하나를 골라서 어른께 말해 보세요.", "Choose one to say to an adult."],
        words: [
          { pic: "할머니", say: "할머니, 많이 [드세요].", means: "Grandma, please eat lots." },
          { pic: "할아버지", say: "할아버지, 안녕히 [주무세요].", means: "Good night, Grandpa." },
          { pic: "선생님", say: "선생님, 이거 [드릴게요].", means: "Here you go. This is for you." },
          { pic: "아빠", say: "아빠, 제가 물을 [드릴게요].", means: "Dad, I'll get you some water." },
        ],
      },
    ],
  },
  dwae: {
    name: "돼 or 되",
    letter: "돼",
    colour: "#ffc4cf",
    group: "Tricky spelling",
    about: "가도 돼요?",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["소리가 거의 똑같아요!", "They sound almost the same!"],
        cards: [
          { say: "지금 가도 [돼]요?", means: "Can I go now?" },
          { say: "화가가 [되]고 싶어요.", means: "I want to be an artist." },
        ],
        ask: ["언제 돼를 쓰고, 언제 되를 쓸까요?", "When is it 돼, and when is it 되?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["하와 해를 넣어 보세요", "Swap in 하 or 해"],
        text: ["그 낱말만 보세요. 되 자리에 하를, 돼 자리에 해를 넣어 보세요. 어느 쪽이 맞는지 보세요.", "Look at just that word. Try 하 for 되, and 해 for 돼. See which one fits."],
        rows: [
          [["[해]가 맞으면", "if 해 sounds right"], ["[돼]"]],
          [["[하]가 맞으면", "if 하 sounds right"], ["[되]"]],
        ],
        note: ["돼는 되어를 줄인 말이에요. 헷갈리면 되어로 바꿔 보세요. 말이 되면 돼예요.", "돼 is short for 되어. If you're not sure, try 되어. If that works, it's 돼."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["이렇게 해 봐요", "Try it like this"],
        rows: [
          [["해요 ⭕ 하요 ❌"], ["[돼]요"]],
          [["했어요 ⭕ 핬어요 ❌"], ["[됐]어요"]],
          [["하고 ⭕ 해고 ❌"], ["[되]고"]],
          [["하면 ⭕ 해면 ❌"], ["[되]면"]],
        ],
        note: ["됬이라는 글자는 쓰지 않아요. 언제나 됐이에요.", "됬 is never right. It's always 됐."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["문장 끝에는 돼", "돼 ends a sentence"],
        text: ["되다로 문장을 끝낼 때, 되와 돼 중에서는 돼가 맞아요.", "When 되다 ends a sentence and you have to choose, it's 돼, never 되."],
        rows: [[["이제 해. ⭕ 이제 하. ❌"], ["뛰면 안 [돼].", "You mustn't run."]]],
        note: ["돼지의 돼는 이 규칙과 관계가 없어요. 그냥 외우세요.", "The 돼 in 돼지 (pig) has nothing to do with this. Just remember it."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["해요와 하요 중 어느 쪽이 맞아요?", "Which is right, 해요 or 하요?"],
        say: "여기 앉아도 [돼]요?",
        choices: ["되", "돼"],
        means: "Can I sit here?",
        why: ["해요가 맞으니까 돼요예요.", "해요 sounds right, so it's 돼요."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["하면과 해면 중 어느 쪽이 맞아요?", "Which is right, 하면 or 해면?"],
        say: "봄이 [되]면 꽃이 피어요.",
        choices: ["되", "돼"],
        means: "Flowers bloom when spring comes.",
        why: ["하면이 맞으니까 되면이에요.", "하면 sounds right, so it's 되면."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["했어요와 핬어요 중 어느 쪽이 맞아요?", "Which is right, 했어요 or 핬어요?"],
        say: "밥이 다 [됐]어요!",
        choices: ["됬", "됐"],
        means: "The rice is ready!",
        why: ["했어요가 맞으니까 됐어요예요.", "했어요 sounds right, so it's 됐어요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "사진을 찍어도 [돼]요?",
        choices: ["되", "돼"],
        means: "Can I take a photo?",
        why: ["해요가 맞으니까 돼요예요.", "해요 sounds right, so it's 돼요."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "저는 가수가 [되]고 싶어요.",
        choices: ["되", "돼"],
        means: "I want to be a singer.",
        why: ["하고가 맞으니까 되고예요.", "하고 sounds right, so it's 되고."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "복도에서 뛰면 안 [돼].",
        choices: ["되", "돼"],
        means: "You mustn't run in the corridor.",
        why: ["문장 끝이니까 돼예요.", "It ends the sentence, so it's 돼."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "벌써 여덟 시가 [됐]어요.",
        choices: ["됬", "됐"],
        means: "It's eight o'clock already.",
        why: ["했어요가 맞으니까 됐어요예요.", "했어요 sounds right, so it's 됐어요."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["뭐가 되고 싶어요?", "What do you want to be?"],
        text: ["하나를 고르고, 공책에 써 보세요.", "Choose one, then write it in your book."],
        words: [
          { pic: "의사", say: "저는 의사가 [되]고 싶어요.", means: "I want to be a doctor." },
          { pic: "요리사", say: "저는 요리사가 [되]고 싶어요.", means: "I want to be a chef." },
          { pic: "소방관", say: "저는 소방관이 [되]고 싶어요.", means: "I want to be a firefighter." },
          { pic: "과학자", say: "저는 과학자가 [되]고 싶어요.", means: "I want to be a scientist." },
        ],
      },
    ],
  },
  an: {
    name: "안 or 않",
    letter: "않",
    colour: "#ffd9a0",
    group: "Tricky spelling",
    about: "안 가요, 가지 않아요",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["뜻이 같아요", "They mean the same"],
        cards: [
          { say: "오늘은 학교에 [안] 가요.", means: "I'm not going to school today." },
          { say: "오늘은 학교에 가지 [않]아요.", means: "I'm not going to school today." },
        ],
        ask: ["안과 않, 어떻게 다를까요?", "How are 안 and 않 different?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["빼고 읽어 보세요", "Read it without 안 or 않"],
        text: ["보통 빼도 말이 되면 안이고, 빼서 말이 안 되면 않이에요.", "If it still makes sense without it, it's usually 안. If it doesn't, it's 않."],
        rows: [
          [["학교에 (　) 가요 ⭕", "“학교에 가요” makes sense"], ["[안]"]],
          [["가지 (　)아요 ❌", "“가지 아요” doesn't"], ["[않]"]],
        ],
        note: ["안은 아니를, 않다는 아니하다를 줄인 말이에요.", "안 is short for 아니, and 않다 is short for 아니하다."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["어디에 있어요?", "Where does it go?"],
        text: ["헷갈리면 자리를 보세요. 안은 앞에 띄어 쓰고, 않은 지 뒤에 써요.", "If you're not sure, look at where it goes. 안 is a word by itself, in front. 않 comes after 지."],
        rows: [
          [["[안] 추워요", "안, a space, then the word"], ["춥지 [않]아요", "the word with 지, then 않"]],
          [["[안] 먹어요", "I don't eat"], ["먹지 [않]아요", "I don't eat"]],
        ],
        note: ["안녕과 안경의 안은 아니라는 뜻이 아니에요. 그냥 그 낱말의 글자예요.", "The 안 in 안녕 and 안경 doesn't mean “not”. It's just part of the word."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["“저는 졸려요”는 말이 돼요.", "“저는 졸려요” makes sense."],
        say: "저는 [안] 졸려요.",
        choices: ["안", "않"],
        means: "I'm not sleepy.",
        pic: "졸려요",
        why: ["빼도 말이 되니까 안이에요.", "It makes sense without it, so it's 안."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["“비가 오지 아요”는 말이 안 돼요.", "“비가 오지 아요” doesn't make sense."],
        say: "비가 오지 [않]아요.",
        choices: ["안", "않"],
        means: "It isn't raining.",
        why: ["빼면 말이 안 되니까 않이에요.", "It doesn't make sense without it, so it's 않."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "교실에서는 뛰지 [않]아요.",
        choices: ["안", "않"],
        means: "We don't run in the classroom.",
        why: ["“뛰지 아요”는 말이 안 되니까 않이에요.", "“뛰지 아요” doesn't make sense, so it's 않."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "어제는 숙제를 [안] 했어요.",
        choices: ["안", "않"],
        means: "I didn't do my homework yesterday.",
        why: ["“숙제를 했어요”는 말이 되니까 안이에요.", "“숙제를 했어요” makes sense, so it's 안."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "이 가방은 무겁지 [않]아요.",
        choices: ["안", "않"],
        means: "This bag isn't heavy.",
        pic: "가방",
        why: ["“무겁지 아요”는 말이 안 되니까 않이에요.", "“무겁지 아요” doesn't make sense, so it's 않."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "이 떡볶이는 [안] 매워요.",
        choices: ["안", "않"],
        means: "This tteokbokki isn't spicy.",
        pic: "떡볶이",
        why: ["“떡볶이는 매워요”는 말이 되니까 안이에요.", "“떡볶이는 매워요” makes sense, so it's 안."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["골라서 써 보세요!", "Choose and write!"],
        text: ["연습하고 싶은 문장을 하나 골라서 공책에 써 보세요.", "Choose a sentence to practise, then write it in your book."],
        words: [
          { label: "안 추워요", say: "저는 [안] 추워요.", means: "I'm not cold." },
          { label: "춥지 않아요", say: "저는 춥지 [않]아요.", means: "I'm not cold." },
          { label: "안 졸려요", say: "저는 [안] 졸려요.", means: "I'm not sleepy." },
          { label: "졸리지 않아요", say: "저는 졸리지 [않]아요.", means: "I'm not sleepy." },
        ],
      },
    ],
  },
  eotteokhae: {
    name: "어떻게 or 어떡해",
    letter: "떡",
    colour: "#a9dcff",
    group: "Tricky spelling",
    about: "어떻게 해요? 어떡해요?",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["귀로는 구별하기 어려워요!", "They're hard to tell apart by ear!"],
        cards: [
          { say: "종이비행기를 [어떻게] 접어요?", means: "How do you fold a paper plane?", drawn: true },
          { say: "종이비행기가 나무에 걸렸어요. [어떡해]요?", means: "My paper plane is stuck in a tree. What do I do?", drawn: true },
        ],
        ask: ["언제 어떻게를 쓰고, 언제 어떡해를 쓸까요?", "When is it 어떻게, and when is it 어떡해?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["어떡해는 짧게 줄인 말이에요", "어떡해 is a short form"],
        text: ["어떻게 해를 줄이면 어떡해가 돼요. 어떻게 해야 할지 모를 때 자주 써요.", "어떡해 is short for 어떻게 해. People often say it when they don't know what to do."],
        rows: [
          [["[어떻게 해]요?"], ["[어떡해]요?", "What do I do?"]],
          [["[어떻게 해]야 돼요?"], ["[어떡해]야 돼요?", "What should I do?"]],
        ],
        note: ["둘 다 맞아요. 길게 쓰면 띄어 쓰고, 짧게 쓰면 붙여 써요.", "Both are right. The long one has a space, and the short one doesn't."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["어떻게는 이럴 때 써요", "When to use 어떻게"],
        text: ["방법이나 모습을 물을 때 써요. 보통 뒤에 다른 말이 와요.", "Use it to ask how something is done, or what it's like. Another word usually comes next."],
        rows: [
          [["[어떻게] 만들어요?", "How do you make it?"], ["만드는 방법", "how to make it"]],
          [["[어떻게] 생겼어요?", "What does it look like?"], ["생긴 모습", "how it looks"]],
        ],
        note: ["말할 때는 “어떻게?” 하고 끝내기도 해요. 그러니까 자리만 보고 고르지 마세요.", "People sometimes just ask “어떻게?”, so don't choose only by where it goes."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["길게 바꿔 보세요", "Try the long form"],
        text: ["그 자리에 어떻게 해를 넣어 보세요. 말이 되면 어떡해, 안 되면 어떻게예요.", "Put 어떻게 해 in its place. If it makes sense, write 어떡해. If it doesn't, write 어떻게."],
        rows: [
          [["이제 어떻게 해요? ⭕"], ["이제 [어떡해]요?", "What do I do now?"]],
          [["집에 어떻게 해 가요? ❌"], ["집에 [어떻게] 가요?", "How do you get home?"]],
        ],
        note: ["어떻해와 어떡게는 틀린 글자예요. 어떻과 게, 어떡과 해가 짝이에요.", "어떻해 and 어떡게 are never right. 어떻 goes with 게, and 어떡 goes with 해."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["“어떻게 해 만들어요?”는 말이 안 돼요.", "“어떻게 해 만들어요?” doesn't make sense."],
        say: "김밥은 [어떻게] 만들어요?",
        choices: ["어떡해", "어떻게"],
        means: "How do you make gimbap?",
        pic: "김밥",
        why: ["만드는 방법을 물으니까 어떻게예요.", "It asks how to make it, so it's 어떻게."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["“어떻게 해야 돼요?”는 말이 돼요.", "“어떻게 해야 돼요?” makes sense."],
        say: "우산이 없어요. [어떡해]야 돼요?",
        choices: ["어떻게", "어떡해"],
        means: "I don't have an umbrella. What should I do?",
        drawn: true,
        why: ["어떻게 해야를 줄여서 어떡해야예요.", "It's short for 어떻게 해야, so it's 어떡해야."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["해 앞에는 어떻과 어떡 중 무엇이 올까요?", "Which goes before 해, 어떻 or 어떡?"],
        say: "버스를 놓쳤어요. 이제 [어떡해]요?",
        choices: ["어떡해", "어떻해"],
        means: "I missed the bus. What do I do now?",
        drawn: true,
        why: ["어떡과 해가 짝이니까 어떡해예요.", "어떡 goes with 해, so it's 어떡해."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "이 단어는 [어떻게] 읽어요?",
        choices: ["어떻게", "어떡해"],
        means: "How do you read this word?",
        pic: "읽어요",
        why: ["읽는 방법을 물으니까 어떻게예요.", "It asks how to read it, so it's 어떻게."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "숙제를 집에 두고 왔어요. [어떡해]야 돼요?",
        choices: ["어떻게", "어떡해"],
        means: "I left my homework at home. What should I do?",
        drawn: true,
        why: ["“어떻게 해야 돼요?”가 말이 되니까 어떡해예요.", "“어떻게 해야 돼요?” makes sense, so it's 어떡해."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "문어는 [어떻게] 헤엄쳐요?",
        choices: ["어떡해", "어떻게"],
        means: "How does an octopus swim?",
        pic: "문어",
        why: ["헤엄치는 방법을 물으니까 어떻게예요.", "It asks how it swims, so it's 어떻게."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "컵이 깨졌어. [어떡해]!",
        choices: ["어떻해", "어떡해"],
        means: "The cup broke. Oh no!",
        pic: "쨍그랑",
        why: ["어떡과 해가 짝이니까 어떡해예요.", "어떡 goes with 해, so it's 어떡해."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["친구에게 물어보세요!", "Ask a friend!"],
        text: ["하나를 골라 친구에게 묻고, 공책에 써 보세요.", "Choose one to ask a friend, then write it in your book."],
        words: [
          { pic: "김치", say: "김치는 [어떻게] 만들어요?", means: "How do you make kimchi?" },
          { pic: "자전거", say: "자전거는 [어떻게] 타요?", means: "How do you ride a bike?" },
          { pic: "코알라", say: "코알라는 [어떻게] 그려요?", means: "How do you draw a koala?" },
          { pic: "기타", say: "기타는 [어떻게] 쳐요?", means: "How do you play the guitar?" },
        ],
      },
    ],
  },
  "hidden-letters": {
    name: "Hidden bottom letters",
    letter: "빛",
    colour: "#ffe27a",
    group: "Tricky spelling",
    about: "빗과 빛, 입과 잎",
    steps: [
      {
        part: 0,
        kind: "cards",
        title: ["눈을 감고 들어 보세요", "Close your eyes and listen"],
        cards: [
          { say: "[빗]", means: "comb", pic: "빗" },
          { say: "[빛]", means: "light", drawn: true },
          { say: "[입]", means: "mouth", pic: "입" },
          { say: "[잎]", means: "leaf", drawn: true },
        ],
        ask: ["어느 낱말끼리 소리가 같아요?", "Which words sound the same?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["받침이 숨었어요", "The bottom letter is hiding"],
        text: ["받침은 달라도 소리가 같을 때가 있어요. 그래서 듣기만 해서는 받침을 알 수 없어요.", "Different bottom letters can sound the same. So you can't tell which one it is just by listening."],
        rows: [
          [["빗, 빛"], ["둘 다 “빋”으로 들려요", "both sound like 빋"]],
          [["입, 잎"], ["둘 다 “입”으로 들려요", "both sound like 입"]],
        ],
        note: ["먼저 무슨 뜻인지 생각하세요.", "Think about what it means first."],
      },
      {
        part: 1,
        kind: "cards",
        title: ["뒤에 이를 붙여 보세요", "Add 이 after it"],
        text: ["이가 오면 보통 받침이 뒤로 넘어가요.", "When 이 comes next, the bottom letter usually moves over."],
        cards: [
          { say: "[빗이] 있어요.", means: "There's a comb. (비시)", pic: "빗" },
          { say: "[빛이] 밝아요.", means: "The light is bright. (비치)", pic: "빛" },
          { say: "[입이] 커요.", means: "The mouth is big. (이비)", pic: "입" },
          { say: "[잎이] 작아요.", means: "The leaf is small. (이피)", pic: "잎" },
        ],
        ask: ["받침이 제 소리로 들려요?", "Can you hear its own sound?"],
      },
      {
        part: 1,
        kind: "rule",
        title: ["들리는 소리로 받침을 찾아요", "The sound shows the letter"],
        rows: [
          [["비[시]"], ["빗이", "so it's ㅅ"]],
          [["비[치]"], ["빛이", "so it's ㅊ"]],
          [["이[비]"], ["입이", "so it's ㅂ"]],
          [["이[피]"], ["잎이", "so it's ㅍ"]],
        ],
        note: ["소리 나는 대로 쓰지 마세요. 받침은 제자리에 쓰고, 이는 그대로 써요.", "Don't write it the way it sounds. Keep the letter at the bottom, and 이 as it is."],
      },
      {
        part: 1,
        kind: "rule",
        title: ["에를 붙여도 돼요", "에 works, too"],
        text: ["곳이나 때를 나타내는 말에는 에가 잘 어울려요.", "에 goes well with words for places and times."],
        rows: [
          [["앞에", "in front"], ["아[페], 그래서 ㅍ", "so it's ㅍ"]],
          [["밖에", "outside"], ["바[께], 그래서 ㄲ", "so it's ㄲ"]],
          [["낮에", "in the daytime"], ["나[제], 그래서 ㅈ", "so it's ㅈ"]],
        ],
      },
      {
        part: 1,
        kind: "rule",
        title: ["이럴 때는 조심하세요", "When to be careful"],
        rows: [
          [["빗도, 빛도"], ["도가 오면 받침이 또 숨어요.", "The letter hides again before 도."]],
          [["밭이 → 바치"], ["ㄷ과 ㅌ은 이를 만나면 소리가 바뀌어요. 에를 붙여 보세요. 밭에 → 바테", "ㄷ and ㅌ change their sound before 이. Use 에 instead."]],
        ],
        note: ["빛이를 “비시”라고 말하는 사람도 있지만, 표준 발음은 “비치”예요. 헷갈리면 사전을 찾아보세요.", "Some people say 빛이 as “비시”, but the standard way is “비치”. If you're not sure, look it up."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["이를 붙이면 “이피”로 들려요.", "With 이, it sounds like “이피”."],
        say: "나무에서 [잎]이 떨어져요.",
        choices: ["입", "잎"],
        means: "A leaf falls from the tree.",
        pic: "잎",
        why: ["ㅍ 소리가 나니까 잎이에요.", "You can hear ㅍ, so it's 잎."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["에를 붙이면 “아페”로 들려요.", "With 에, it sounds like “아페”."],
        say: "학교 [앞]에 나무가 있어요.",
        choices: ["앞", "압"],
        means: "There's a tree in front of the school.",
        pic: "학교",
        why: ["ㅍ 소리가 나니까 앞이에요.", "You can hear ㅍ, so it's 앞."],
      },
      {
        part: 2,
        kind: "gap",
        because: ["에를 붙이면 “나제”로 들려요.", "With 에, it sounds like “나제”."],
        say: "[낮]도 밤도 좋아요.",
        choices: ["낫", "낮"],
        means: "I like both day and night.",
        pic: "낮",
        why: ["에를 붙이면 ㅈ 소리가 나니까 낮이에요.", "With 에, you can hear ㅈ, so it's 낮."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "손전등에서 밝은 [빛]이 나와요.",
        choices: ["빗", "빛"],
        means: "A bright light comes from the torch.",
        drawn: true,
        why: ["밝은 것은 빛이에요. 이를 붙이면 “비치”예요.", "It's light. With 이, it's “비치”."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "강아지가 제 [옆]에 앉아요.",
        choices: ["옆", "엽"],
        means: "The puppy sits next to me.",
        drawn: true,
        why: ["에를 붙이면 “여페”니까 ㅍ이에요.", "With 에, it's “여페”, so it's ㅍ."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "눈이 와서 [밖]에 나가 놀아요.",
        choices: ["박", "밖"],
        means: "It's snowing, so we go outside to play.",
        drawn: true,
        why: ["에를 붙이면 “바께”니까 ㄲ이에요.", "With 에, it's “바께”, so it's ㄲ."],
      },
      {
        part: 3,
        kind: "gap",
        scored: true,
        say: "치과에서 [입]을 크게 벌렸어요.",
        choices: ["입", "잎"],
        means: "I opened my mouth wide at the dentist's.",
        pic: "입",
        why: ["벌리는 것은 입이에요. 이를 붙이면 “이비”예요.", "It's your mouth. With 이, it's “이비”."],
      },
      {
        part: 3,
        kind: "mine",
        title: ["골라서 써 보세요!", "Choose and write!"],
        text: ["문장을 하나 고르고, 받침을 생각하며 공책에 써 보세요.", "Choose a sentence and write it in your book. Think about the bottom letter."],
        words: [
          { label: "빗", say: "가방에 [빗]이 있어요.", means: "There's a comb in my bag." },
          { label: "빛", say: "창문으로 [빛]이 들어와요.", means: "Light comes in through the window." },
          { label: "입", say: "하마는 [입]이 커요.", means: "A hippo has a big mouth." },
          { label: "잎", say: "이 나무는 [잎]이 많아요.", means: "This tree has lots of leaves." },
        ],
      },
    ],
  },
  ...FAMILY_LESSONS, // from word-families.js
};

const idiomSteps = ({ idioms, hear, real = [], finish = [], which, mine }) => [
  { part: 0, kind: "idioms", ...hear },
  ...idioms.flatMap(q => [
    { part: 1, kind: "guess", ...q },
    { part: 1, kind: "idiom", ...q },
    { part: 1, kind: "talk", ...q },
  ]),
  ...real.map(q => ({ part: 2, kind: "real", ...q })),
  ...finish.map(q => ({ part: 2, kind: "finish", ...q })),
  ...which.map(q => ({ part: 3, kind: "which", scored: true, ...q })),
  { part: 3, kind: "people", ...mine },
];
for (const lesson of Object.values(CHALLENGE_LESSONS)) {
  if (lesson.idioms) lesson.steps = idiomSteps(lesson);
  // The first answers are kept by word, so a sentence with a space to fill counts as one.
  for (const s of lesson.steps) {
    if (s.kind === "gap") s.word = noBrackets(s.say);
    if (s.kind === "word") s.scored = true;
  }
}
// Lessons made of steps listed one by one, on either tab.
const STEP_LESSONS = { ...SENTENCE_LESSONS, ...CHALLENGE_LESSONS };

// What a lesson's sentence is called in sets/lessons.json if it has a picture of its own.
const noStop = text => text.replace(/\.$/, "");
const drawnAs = q => noStop(noBrackets(q.say));
// What's played for it. One with a picture has just one recording, under that name.
const heardAs = q => (q.drawn ? drawnAs(q) : noBrackets(q.say));
// Everything with a picture in a challenge lesson. What an idiom means is one, too.
const challengeWords = ({ idioms, steps }) =>
  idioms
    ? idioms.flatMap(q => [q.word, noStop(q.means[0])])
    : [
        ...new Set(
          steps.flatMap(s =>
            s.kind === "word"
              ? s.drawn ? [s.word] : []
              : s.kind === "sort"
                ? s.words.map(q => q.word)
                : [...(s.cards || []), ...(s.kind === "mine" ? s.words : []), ...(s.kind === "gap" ? [s] : [])].flatMap(q => (q.drawn ? [drawnAs(q)] : q.pic || [])),
          ),
        ),
      ];
// Everything else it plays, as { text, means }.
const challengeLines = ({ idioms, real = [], which, mine, steps }) =>
  (idioms
    ? [
        ...idioms.flatMap(q => [q.when, ...q.talk]),
        ...real.flatMap(q => q.lines.map(line => line.say)),
        ...which.map(q => q.say),
        ...mine.words.map(q => [q.say, q.means]),
      ]
    : steps.flatMap(s =>
        s.kind === "word"
          ? [...(s.drawn ? [] : [[s.word, s.means[1]]]), s.means]
          : s.kind === "root"
            ? [...s.words, s.means]
            : [...(s.cards || []), ...(s.kind === "mine" ? s.words : []), ...(s.kind === "gap" ? [s] : [])].filter(q => !q.drawn && noBrackets(q.say) !== q.pic).map(q => [q.say, q.means]),
      )
  ).map(([say, means]) => ({ text: noBrackets(say), means }));
