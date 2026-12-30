/* ---------- homework for the challenge lessons ---------- */
// Two pages for each lesson in challenge.js. The first explains it and the second has the questions. Everything is [Korean, English], and
// the English can't give an answer away, as paper has no Help.
//   what: what the lesson is about, in one sentence
//   page1: blocks that explain it. A lesson about idioms or proverbs starts with each of them, from challenge.js, and needs none.
//     rows: what goes with what, from left to right. pairs: two things to compare, with pictures.
//   page2: blocks of questions
//     join: things to join with a line. They're written here in pairs. order: which one's right side goes in each row, which no two
//       lessons share.
//     choose: a sentence with a few words to choose from. The right one is in [brackets].
//     fill: a sentence with a space. What goes in it is in [brackets]. bank: a list to choose from, if there is one. Each is used once.
//     own: lines to write on. start: how each one begins.
// Page 2 has new sentences, not the lesson's or page 1's. tests/worksheets.js checks these.
const CHALLENGE_HOMEWORK = {
  "body-idioms": {
    what: ["몸을 나타내는 말이 들어간 관용어 네 가지를 배워요.", "Learn four idioms that use words for parts of the body."],
    page1: [],
    page2: [
      {
        kind: "join",
        asks: ["어울리는 이야기를 선으로 이으세요.", "Join each one to the story it fits."],
        pairs: [
          [["발이 넓다"], ["축구팀마다 아는 선수가 있어요.", "I know someone on every soccer team."]],
          [["손이 크다"], ["손님이 세 명인데 빵을 스무 개나 구웠어요.", "I baked twenty rolls for three guests."]],
          [["귀가 얇다"], ["누가 재미있다고 하면 그 책을 바로 사고 싶어요.", "If someone says a book is good, I want it."]],
          [["입이 무겁다"], ["연극이 어떻게 끝나는지 알지만 말하지 않아요.", "I know how the play ends, but I'm not telling."]],
        ],
        order: [2, 0, 3, 1],
      },
      {
        kind: "fill",
        asks: ["알맞은 말을 골라 빈칸에 쓰세요. 하나는 남아요.", "Write the phrase that fits each story. One is left over."],
        bank: ["입이 무거워요", "귀가 얇아요", "손이 커요", "발이 넓어요"],
        items: [
          { say: "곰은 친구 한 명에게 쿠키 세 상자를 줬어요. 곰은 [손이 커요].", means: "Bear gave one friend three boxes of biscuits.", pic: "쿠키" },
          { say: "토끼는 숲속 동물을 거의 다 알아요. 토끼는 [발이 넓어요].", means: "Rabbit knows nearly every animal in the forest.", pic: "토끼" },
          {
            say: "용은 친구들 말을 듣고 방 색을 또 바꿔요. 용은 [귀가 얇아요].",
            means: "Dragon keeps changing the colour of the room because of what friends say.",
            pic: "용",
          },
        ],
      },
      {
        kind: "own",
        asks: ["남은 관용어를 넣어 동물이 나오는 짧은 이야기를 써 보세요.", "Write a short story about an animal. Use the idiom that's left."],
        start: ["어느 날, "],
        lines: 3,
      },
    ],
  },
  "food-idioms": {
    what: ["음식 이름이 들어간 관용어 네 가지의 뜻과 쓰임을 배워요.", "Learn what four food idioms mean and when to use them."],
    page1: [],
    page2: [
      {
        kind: "join",
        asks: ["어울리는 이야기를 선으로 이으세요.", "Join each one to the story it fits."],
        pairs: [
          [["식은 죽 먹기"], ["눈을 감고도 내 이름을 쓸 수 있어요.", "I can write my name even with my eyes shut."]],
          [["그림의 떡"], ["저 인형을 갖고 싶은데 파는 것이 아니래요.", "I'd love that doll, but it isn't for sale."]],
          [["김칫국부터 마시다"], ["아직 안 뽑혔는데 벌써 주인공 옷을 골랐어요.", "I've picked my costume before getting the part."]],
          [["파김치가 되다"], ["온종일 산을 걸어서 더 걷기 힘들어요.", "I've walked in the hills all day and can hardly go on."]],
        ],
        order: [1, 3, 0, 2],
      },
      {
        kind: "fill",
        asks: ["알맞은 말을 골라 빈칸에 쓰세요. 하나는 남아요.", "Write the phrase that fits each story. One is left over."],
        bank: ["그림의 떡이에요", "파김치가 됐어요", "식은 죽 먹기예요", "김칫국부터 마셨어요"],
        items: [
          { say: "여행을 갈지 아직 몰라요. 그런데 가방을 쌌어요. [김칫국부터 마셨어요].", means: "We don't know if we're going away yet, but I've packed my bag.", pic: "여행 가방" },
          { say: "종이배 접기는 이제 [식은 죽 먹기예요]. 금방 접어요.", means: "I can fold a paper boat in no time.", pic: "종이접기" },
          { say: "하루 종일 풀을 뽑아서 힘이 없어요. [파김치가 됐어요].", means: "I've been pulling out weeds all day and have no energy left." },
        ],
      },
      {
        kind: "own",
        asks: ["남은 관용어를 넣어 요정이 나오는 짧은 이야기를 써 보세요.", "Write a short story about a fairy. Use the idiom that's left."],
        start: ["요정이 "],
        lines: 2,
      },
    ],
  },
  proverbs: {
    what: ["옛날부터 전해 오는 속담 네 가지를 배우고 언제 쓰는지 알아봐요.", "Learn four traditional sayings and when to use them."],
    page1: [],
    page2: [
      {
        kind: "join",
        asks: ["어울리는 이야기를 선으로 이으세요.", "Join each one to the story it fits."],
        pairs: [
          [["원숭이도 나무에서 떨어진다"], ["춤을 아주 잘 추는 무용수가 넘어졌어요.", "A wonderful dancer fell over."]],
          [["티끌 모아 태산"], ["매일 한 줄씩 썼더니 벌써 책 한 권이 됐어요.", "I wrote one line a day, and now it's a whole book."]],
          [["백지장도 맞들면 낫다"], ["둘이서 빨래를 개니까 훨씬 편해요.", "Folding the washing is much easier with two of us."]],
          [["가는 말이 고와야 오는 말이 곱다"], ["“천천히 해.”라고 했더니 “고마워.”라고 했어요.", "I said “Take your time”, and they said “Thank you”."]],
        ],
        order: [3, 2, 1, 0],
      },
      {
        kind: "fill",
        asks: ["위에서 알맞은 속담을 찾아 쓰세요. 하나는 남아요.", "Write the saying from above that fits. One is left over."],
        items: [
          { say: "내가 봉투를 열게. 너는 카드를 넣어 줘. [백지장도 맞들면 낫다]잖아.", means: "I'll open the envelopes and you put the cards in." },
          { say: "남은 털실을 모아서 목도리를 떴어. [티끌 모아 태산]이야!", means: "I saved little bits of wool and made a scarf." },
          { say: "유명한 피아니스트가 한 음을 잘못 쳤어. [원숭이도 나무에서 떨어진다]더니!", means: "A famous pianist played a wrong note!" },
        ],
      },
      { kind: "own", asks: ["남은 속담에 어울리는 짧은 이야기를 써 보세요.", "Write a short story that fits the saying that's left."], start: [], lines: 2 },
    ],
  },
  "big-small-sounds": {
    what: ["모음에 따라 소리나 움직임의 느낌이 달라져요.", "A vowel can change how a sound or movement feels."],
    page1: [
      {
        kind: "rows",
        title: ["모음을 바꿔 봐요", "Try changing the vowel"],
        rows: [[["[ㅏ, ㅗ] 작고 가볍거나 밝은 느낌", "Small, light or bright"], ["[ㅓ, ㅜ] 크고 무겁거나 어두운 느낌", "Big, heavy or dark"]]],
        note: ["이런 짝이 많지만 늘 그런 것은 아니에요.", "Many pairs work this way, but not all."],
      },
      {
        kind: "pairs",
        title: ["작고 가볍게, 크고 힘차게", "Small and light, big and strong"],
        pairs: [
          [
            { pic: "토끼가 깡충깡충 뛰어요", say: "토끼가 [깡충깡충] 뛰어요.", means: "The rabbit takes little hops." },
            { pic: "캥거루가 껑충껑충 뛰어요", say: "캥거루가 [껑충껑충] 뛰어요.", means: "The kangaroo takes big bounds." },
          ],
          [
            { pic: "조약돌이 퐁당 빠져요", say: "조약돌이 물에 [퐁당] 빠져요.", means: "A pebble goes plop." },
            { pic: "큰 바위가 풍덩 빠져요", say: "큰 바위가 물에 [풍덩] 빠져요.", means: "A big rock goes splash." },
          ],
          [
            { pic: "작은 별이 반짝반짝 빛나요", say: "별빛이 [반짝반짝] 빛나요.", means: "Starlight twinkles." },
            { pic: "번개가 번쩍번쩍 쳐요", say: "번개가 [번쩍번쩍] 쳐요.", means: "Lightning flashes brightly." },
          ],
          [
            { pic: "시냇물이 졸졸 흘러요", say: "가는 물줄기가 [졸졸] 흘러요.", means: "A little stream trickles." },
            { pic: "수도꼭지에서 물이 줄줄 새요", say: "물이 굵은 줄기로 [줄줄] 나와요.", means: "Water pours out." },
          ],
        ],
      },
      {
        kind: "rows",
        title: ["더 찾아볼까요?", "More pairs"],
        rows: [
          [["[콩콩] 가벼운 발소리", "light steps"], ["[쿵쿵] 무거운 발소리", "heavy steps"]],
          [["[깔깔] 높은 웃음소리", "high laughter"], ["[껄껄] 크고 힘찬 웃음소리", "hearty laughter"]],
          [["[동동] 작은 북", "small drum"], ["[둥둥] 큰 북", "big drum"]],
          [["[보글보글] 작은 거품", "small bubbles"], ["[부글부글] 큰 거품", "big bubbles"]],
        ],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["느낌에 맞는 말에 동그라미 하세요.", "Circle the word that gives the right feeling."],
        items: [
          { say: "아주 작은 도토리 하나가 연못에 [퐁당] 빠져요.", choices: ["풍덩", "퐁당"], means: "One tiny acorn falls into a pond.", pic: "도토리" },
          { say: "코끼리가 무거운 발로 땅을 [쿵쿵] 울려요.", choices: ["콩콩", "쿵쿵"], means: "An elephant's heavy feet make the ground shake.", pic: "코끼리" },
          { say: "큰 솥에서 국이 큰 거품을 내며 [부글부글] 끓어요.", choices: ["보글보글", "부글부글"], means: "Soup boils in a big pot with large bubbles.", pic: "국" },
          { say: "요정이 높고 맑은 목소리로 [깔깔] 웃어요.", choices: ["깔깔", "껄껄"], means: "A fairy laughs in a high, clear voice.", pic: "요정" },
        ],
      },
      {
        kind: "fill",
        asks: ["소리나 움직임에 어울리는 말을 골라 쓰세요.", "Choose a word for each sound or movement."],
        bank: ["둥둥", "졸졸", "껑충껑충", "콩콩"],
        items: [
          { say: "쥐가 작은 발로 가볍게 [콩콩] 뛰어요.", means: "A mouse jumps lightly on its tiny feet.", pic: "쥐" },
          { say: "물병에 난 작은 구멍에서 물이 가늘게 [졸졸] 흘러요.", means: "A thin stream of water runs from a little hole in a bottle." },
          { say: "말이 높은 울타리를 하나씩 크게 [껑충껑충] 뛰어넘어요.", means: "A horse takes big leaps over the high fences.", pic: "말" },
          { say: "멀리서 크고 낮은 북소리가 [둥둥] 들려요.", means: "A loud, low drumbeat comes from far away." },
        ],
      },
      { kind: "own", asks: ["배운 말 한 쌍을 골라 한 문장씩 써 보세요.", "Choose a pair of words. Write a sentence with each."], start: [], lines: 3 },
    ],
  },
  respect: {
    what: ["선생님이나 할머니처럼 높여야 하는 어른 이야기를 할 때 써요.", "Use these to talk about an adult you respect."],
    page1: [
      {
        kind: "rows",
        title: ["누구에게 말하나요?", "Who are you talking to?"],
        rows: [[["친구에게", "to a friend"], ["선생님이 빵을 [드셔]."]], [["다른 선생님께", "to another teacher"], ["선생님이 빵을 [드세요]."]]],
        note: ["드셔와 드세요는 모두 선생님을 높여요. 드세요는 듣는 사람에게도 공손해요.", "Both show respect to the teacher. 드세요 is also polite to the listener."],
      },
      {
        kind: "rows",
        title: ["누가 하는 일인가요?", "Who's doing it?"],
        rows: [
          [["먹어요", "eats"], ["[드세요]"]],
          [["자요", "sleeps"], ["[주무세요]"]],
          [["있어요", "is somewhere"], ["[계세요]"]],
          [["가요, 읽어요", "goes, reads"], ["가[세]요, 읽[으세]요"]],
          [["선생님[이] 오세요."], ["선생님[께서] 오세요."]],
        ],
        note: ["다른 말에는 보통 세요나 으세요를 붙여요. 이나 가도 맞지만, 께서가 더 높이는 말이에요.", "Most other words end in 세요 or 으세요. 이 and 가 are right too, but 께서 is more respectful."],
      },
      {
        kind: "rows",
        title: ["누가 받나요?", "Who receives it?"],
        text: ["내가 어른께 드릴 때는 께와 드려요로 받는 분을 높여요.", "When you give something to an adult you respect, use 께 and 드려요."],
        rows: [[["친구[에게] 그림을 [줘요]."], ["선생님[께] 그림을 [드려요]."]]],
      },
      {
        kind: "rows",
        title: ["이럴 때는 쓰지 않아요", "When not to use them"],
        rows: [[["내가 먹거나 잘 때", "when you eat or sleep"], ["저는 밥을 [먹어요]."]], [["물건이 있는 곳", "where a thing is"], ["연필이 여기 [있어요]."]]],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["맞는 말에 동그라미 하세요. 누구 이야기인지 살펴보세요.", "Circle the right word. Look at who or what it's about."],
        items: [
          { say: "선생님께서 점심으로 김밥을 [드세요].", choices: ["먹어요", "드세요"], means: "The teacher is eating gimbap for lunch.", pic: "김밥" },
          { say: "제 모자가 의자 밑에 [있어요].", choices: ["계세요", "있어요"], means: "My hat is under the chair.", pic: "모자" },
          { say: "캠핑을 간 선생님께서 텐트에서 [주무세요].", choices: ["주무세요", "자요"], means: "The teacher is sleeping in a tent at camp.", pic: "캠핑" },
          { say: "저는 선생님께 공책을 [드려요].", choices: ["줘요", "드려요"], means: "I give my exercise book to the teacher.", pic: "공책" },
        ],
      },
      {
        kind: "fill",
        asks: ["알맞은 말을 골라 빈칸에 쓰세요.", "Choose a word for each space."],
        bank: ["께", "읽으세요", "께서", "계세요"],
        items: [
          { say: "선생님[께서] 운동장으로 가세요.", means: "The teacher is going to the school oval.", pic: "운동장" },
          { say: "선생님께서 도서관에 [계세요].", means: "The teacher is in the library.", pic: "도서관" },
          { say: "제가 선생님[께] 생일 카드를 드렸어요.", means: "I gave the teacher a birthday card.", pic: "카드" },
          { say: "선생님께서 재미있는 동화책을 [읽으세요].", means: "The teacher is reading a fun storybook.", pic: "책" },
        ],
      },
      {
        kind: "own",
        asks: ["선생님이 무엇을 하세요? 높여서 두 문장을 써 보세요.", "What is a teacher doing? Write two respectful sentences."],
        start: ["선생님께서 "],
        lines: 3,
      },
    ],
  },
  dwae: {
    what: ["되와 돼는 소리가 비슷해서 헷갈리기 쉬워요.", "되 and 돼 sound alike, so they're easy to mix up."],
    page1: [
      {
        kind: "rows",
        title: ["돼는 되어를 줄인 말이에요", "돼 is short for 되어"],
        text: ["되어로 바꿔서 말이 되면 돼예요.", "If it works with 되어, write 돼."],
        rows: [
          [["이제 가도 [되어]요. ⭕"], ["이제 가도 [돼]요.", "You can go now."]],
          [["물이 얼음이 [되었]어요. ⭕"], ["물이 얼음이 [됐]어요.", "The water turned to ice."]],
          [["어른이 [되어]면 ❌"], ["어른이 [되]면", "when I grow up"]],
        ],
        note: ["되었을 줄이면 됐이에요. 됬은 쓰지 않아요.", "되었 is shortened to 됐. 됬 is never right."],
      },
      {
        kind: "rows",
        title: ["하와 해로 바꿔 봐요", "Try 하 and 해"],
        text: ["그 글자만 바꿔 보세요. 하가 맞으면 되, 해가 맞으면 돼예요.", "Change just that syllable. If 하 is right, it's 되. If 해 is right, it's 돼."],
        rows: [[["[해]요, [해]서, [했]어요"], ["[돼]요, [돼]서, [됐]어요"]], [["[하]고, [하]면, [하]지, [하]는"], ["[되]고, [되]면, [되]지, [되]는"]]],
      },
      {
        kind: "rows",
        title: ["말끝에서는?", "At the very end"],
        text: ["되다로 문장을 끝낼 때, 되와 돼 중에서는 돼가 맞아요.", "When 되다 ends a sentence, choose 돼, not 되."],
        rows: [[["이제 [해]. ⭕ 이제 [하]. ❌"], ["이제 먹어도 [돼].", "You can eat now."]]],
        note: ["돼지의 돼는 이 규칙과 관계가 없어요. 그냥 외우세요.", "The 돼 in 돼지 (pig) isn't part of this. Just remember it."],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["맞는 글자에 동그라미 하세요.", "Circle the right spelling."],
        items: [
          { say: "창문을 열어도 [돼]요?", choices: ["되", "돼"], means: "Can I open the window?", pic: "창문" },
          { say: "여름이 [되]면 바다에 갈 거예요.", choices: ["되", "돼"], means: "We'll go to the beach when summer comes.", pic: "바다" },
          { say: "애벌레가 나비가 [됐]어요.", choices: ["됐", "됬"], means: "The caterpillar became a butterfly.", pic: "나비" },
          { say: "제 꿈은 동물을 돌보는 사람이 [되]는 거예요.", choices: ["돼", "되"], means: "My dream is to look after animals.", pic: "강아지" },
          { say: "이 색연필은 같이 써도 [돼].", choices: ["돼", "되"], means: "We can share these coloured pencils.", pic: "색연필" },
        ],
      },
      {
        kind: "fill",
        asks: ["되, 돼, 됐 중에서 골라 쓰세요. 두 번 쓰는 글자도 있어요.", "Write 되, 돼 or 됐. One of them is used twice."],
        items: [
          { say: "길이 미끄러워서 빨리 걸으면 안 [돼]요.", means: "The path is slippery, so we mustn't walk fast.", pic: "길" },
          { say: "연극에서 저는 왕이 [되]고 친구는 용이 돼요.", means: "In the play, I'm the king and my friend is a dragon.", pic: "왕" },
          { say: "어제 드디어 새 다리가 완성[됐]어요.", means: "The new bridge was finally finished yesterday." },
          { say: "비가 그쳐서 밖에서 놀 수 있게 [돼]서 기뻐요.", means: "I'm happy the rain stopped and we can play outside.", pic: "기뻐요" },
        ],
      },
      {
        kind: "own",
        asks: ["되나 돼를 써서, 해도 괜찮은지 묻는 말과 장래 희망을 써 보세요.", "Use 되 or 돼. Ask if you can do something, then write your dream job."],
        start: [],
        lines: 3,
      },
    ],
  },
  an: {
    what: ["안과 않은 모두 아니라는 뜻이에요. 자리가 달라요.", "안 and 않 both mean “not”. They go in different places."],
    page1: [
      {
        kind: "rows",
        title: ["같은 뜻을 두 가지로 말해요", "Two ways to say the same thing"],
        rows: [
          [["문을 [안] 열어요.", "I don't open the door."], ["문을 열지 [않]아요."]],
          [["물이 [안] 뜨거워요.", "The water isn't hot."], ["물이 뜨겁지 [않]아요."]],
          [["어제는 [안] 울었어요.", "I didn't cry yesterday."], ["어제는 울지 [않]았어요."]],
        ],
        note: ["안은 아니를, 않다는 아니하다를 줄인 말이에요.", "안 is short for 아니, and 않다 is short for 아니하다."],
      },
      {
        kind: "rows",
        title: ["자리를 살펴봐요", "Look at the position"],
        text: ["안은 앞에 띄어 써요. 않은 지 뒤에 한 칸 띄고 써요.", "안 is a word by itself, in front. 않 comes after 지 and a space."],
        rows: [
          [["[안] 봐요", "I don't watch"], ["보지 [않]아요"]],
          [["[안] 커요", "It isn't big"], ["크지 [않]아요"]],
          [["운동을 [안] 해요", "I don't exercise"], ["운동을 하지 [않]아요"]],
        ],
        note: ["운동해요 같은 말은 안을 해요 바로 앞에 써요.", "With words like 운동해요, 안 goes just before 해요."],
      },
      {
        kind: "rows",
        title: ["한 글자를 빼고 읽어 봐요", "Take out one syllable"],
        text: ["보통 빼도 말이 되면 안이고, 빼서 말이 안 되면 않이에요.", "If it still makes sense without it, it's usually 안. If not, it's 않."],
        rows: [[["불을 [안] 켜요.", "I don't turn on the light."], ["불을 켜요. ⭕"]], [["불을 켜지 [않]아요.", "I don't turn on the light."], ["불을 켜지 아요. ❌"]]],
        note: ["안경과 안녕의 안은 그 낱말의 글자예요. 아니라는 뜻이 없어요.", "The 안 in 안경 and 안녕 is just part of the word. It doesn't mean “not”."],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["안과 않 중 맞는 글자에 동그라미 하세요.", "Circle 안 or 않."],
        items: [
          { say: "오늘은 바람이 불지 [않]아요.", choices: ["안", "않"], means: "It isn't windy today." },
          { say: "이 연필은 [안] 짧아요.", choices: ["않", "안"], means: "This pencil isn't short.", pic: "연필" },
          { say: "거북이는 빨리 달리지 [않]아요.", choices: ["않", "안"], means: "The turtle doesn't run fast.", pic: "거북이" },
          { say: "어젯밤에는 텔레비전을 [안] 봤어요.", choices: ["안", "않"], means: "I didn't watch TV last night.", pic: "텔레비전" },
          { say: "이 신발은 발이 아프지 [않]아요.", choices: ["안", "않"], means: "These shoes don't hurt my feet.", pic: "운동화" },
        ],
      },
      {
        kind: "fill",
        asks: ["뜻이 같아지도록 안이나 않아요를 쓰세요.", "Write 안 or 않아요 to keep the meaning the same."],
        items: [
          { say: "달이 안 보여요. → 달이 보이지 [않아요].", means: "I can't see the moon.", pic: "달" },
          { say: "저는 모자를 쓰지 않아요. → 저는 모자를 [안] 써요.", means: "I don't wear a hat.", pic: "모자" },
          { say: "이 방은 안 더워요. → 이 방은 덥지 [않아요].", means: "This room isn't hot.", pic: "방" },
          { say: "오늘은 그림을 그리지 않아요. → 오늘은 그림을 [안] 그려요.", means: "I'm not drawing today.", pic: "그림" },
        ],
      },
      {
        kind: "own",
        asks: ["상상 속 동물이 하지 않는 일을 안과 않아요로 한 번씩 써 보세요.", "What doesn't your imaginary animal do? Write it with 안, then with 않아요."],
        start: [],
        lines: 3,
      },
    ],
  },
  eotteokhae: {
    what: ["어떻게와 어떡해는 소리가 비슷하지만 쓰임이 달라요.", "어떻게 and 어떡해 sound alike, but they do different jobs."],
    page1: [
      {
        kind: "rows",
        title: ["어떡해는 어떻게 해를 줄인 말이에요", "어떡해 is short for 어떻게 해"],
        text: ["어떻게 해야 할지 모를 때 자주 써요.", "People often say it when they don't know what to do."],
        rows: [
          [["길을 잃었어요. [어떻게 해]요?", "I'm lost. What do I do?"], ["길을 잃었어요. [어떡해]요?"]],
          [["우리 [어떻게 해]야 돼요?", "What should we do?"], ["우리 [어떡해]야 돼요?"]],
        ],
        note: ["둘 다 맞아요. 길게 쓰면 띄어 쓰고, 짧게 쓰면 붙여 써요.", "Both are right. The long one has a space, and the short one doesn't."],
      },
      {
        kind: "rows",
        title: ["어떻게는 방법이나 모습을 물어요", "어떻게 asks how, or what it's like"],
        rows: [
          [["종이배는 [어떻게] 접어요?", "How do you fold a paper boat?"], ["접는 방법", "how to fold it"]],
          [["그 공룡은 [어떻게] 생겼어요?", "What does that dinosaur look like?"], ["생긴 모습", "how it looks"]],
        ],
      },
      {
        kind: "rows",
        title: ["어떻게 해를 넣어 봐요", "Try 어떻게 해"],
        text: ["말이 되면 어떡해, 안 되면 어떻게예요.", "If it makes sense, write 어떡해. If it doesn't, write 어떻게."],
        rows: [
          [["불이 꺼졌어요. 어떻게 해요? ⭕"], ["불이 꺼졌어요. [어떡해]요?", "The light went out. What do I do?"]],
          [["공원에 어떻게 해 가요? ❌"], ["공원에 [어떻게] 가요?", "How do you get to the park?"]],
        ],
        note: ["어떻해와 어떡게는 틀린 글자예요. 어떻과 게, 어떡과 해가 짝이에요.", "어떻해 and 어떡게 are never right. 어떻 goes with 게, and 어떡 with 해."],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["맞는 말에 동그라미 하세요.", "Circle the right spelling."],
        items: [
          { say: "이 게임은 [어떻게] 시작해요?", choices: ["어떡해", "어떻게"], means: "How do you start this game?", pic: "게임" },
          { say: "열쇠를 잃어버렸어요. [어떡해]요?", choices: ["어떡해", "어떻해"], means: "I lost my key. What do I do?", pic: "열쇠" },
          { say: "기린은 잠을 [어떻게] 자요?", choices: ["어떻게", "어떡해"], means: "How does a giraffe sleep?", pic: "기린" },
          { say: "아이스크림이 녹아. [어떡해]!", choices: ["어떻해", "어떡해"], means: "The ice cream is melting. Oh no!", pic: "아이스크림" },
          { say: "연필이 없어요. [어떡해]야 돼요?", choices: ["어떻게", "어떡해"], means: "I don't have a pencil. What should I do?", pic: "연필" },
        ],
      },
      {
        kind: "fill",
        asks: ["긴 것은 짧게, 짧은 것은 길게 바꿔 쓰세요.", "Make the long ones short, and the short ones long."],
        items: [
          { say: "이제 어떻게 해요? → 이제 [어떡해요]?", means: "What do I do now?" },
          { say: "우리 어떡해? → 우리 [어떻게 해]?", means: "What do we do?" },
          { say: "비가 오면 어떻게 해야 돼요? → 비가 오면 [어떡해야] 돼요?", means: "What should I do if it rains?", pic: "비" },
          { say: "시계가 멈췄어요. 어떡해요? → 시계가 멈췄어요. [어떻게 해요]?", means: "The clock stopped. What do I do?", pic: "시계" },
        ],
      },
      {
        kind: "own",
        asks: ["어떻게로 친구에게 질문을 쓰고, 곤란한 일을 떠올려 어떡해도 써 보세요.", "Ask a friend something with 어떻게. Then imagine something went wrong and use 어떡해."],
        start: [],
        lines: 2,
      },
    ],
  },
  "hidden-letters": {
    what: ["받침이 달라도 소리가 같을 때, 맞는 받침을 찾는 방법을 배워요.", "Learn how to find the right bottom letter when words sound the same."],
    page1: [
      {
        kind: "pairs",
        title: ["소리는 같고 받침은 달라요", "Same sound, different bottom letter"],
        pairs: [
          [
            { pic: "빗", say: "[빗] 머리를 빗는 물건이에요.", means: "comb: for your hair" },
            { pic: "빛", say: "[빛] 해나 전등에서 나와요.", means: "light: from the sun or a lamp" },
          ],
          [
            { pic: "입", say: "[입] 먹고 말할 때 써요.", means: "mouth: for eating and talking" },
            { pic: "잎", say: "[잎] 나무나 풀에 달려 있어요.", means: "leaf: on a tree or plant" },
          ],
        ],
      },
      {
        kind: "rows",
        title: ["이나 에를 붙여 말해 봐요", "Say it with 이 or 에"],
        text: ["보통 받침이 뒤로 넘어가서 제 소리가 나요.", "The bottom letter usually moves over, and you hear its own sound."],
        rows: [
          [["빗이 → 비시"], ["ㅅ이 들려요. [빗]"]],
          [["빛이 → 비치"], ["ㅊ이 들려요. [빛]"]],
          [["앞에 → 아페"], ["ㅍ이 들려요. [앞]"]],
          [["밖에 → 바께"], ["ㄲ이 들려요. [밖]"]],
        ],
        note: ["소리만 그래요. 쓸 때는 빗이, 빛이, 앞에, 밖에라고 써요.", "That's only the sound. You still write 빗이, 빛이, 앞에 and 밖에."],
      },
      {
        kind: "rows",
        title: ["이럴 때는 조심하세요", "When to be careful"],
        rows: [
          [["빗도, 빛도"], ["도가 오면 받침이 또 숨어요.", "The letter hides again."]],
          [["밭이 → 바치"], ["ㄷ과 ㅌ은 이를 만나면 소리가 바뀌어요. 에를 붙여요. 밭에 → 바테", "ㄷ and ㅌ change before 이, so use 에."]],
        ],
        note: ["빛이를 “비시”라고 말하는 사람도 있지만, 표준 발음은 “비치”예요.", "Some people say 빛이 as “비시”, but the standard way is “비치”."],
      },
    ],
    page2: [
      {
        kind: "choose",
        asks: ["이나 에를 붙여 말해 보고, 맞는 글자에 동그라미 하세요.", "Say it with 이 or 에. Then circle the right spelling."],
        items: [
          { say: "봄에는 [꽃]이 피어요.", choices: ["꽃", "꼿"], means: "Flowers bloom in spring.", pic: "꽃" },
          { say: "별에서 나오는 [빛]도 아름다워요.", choices: ["빗", "빛"], means: "The light from the stars is beautiful, too." },
          { say: "나뭇가지에 새 [잎]이 났어요.", choices: ["입", "잎"], means: "There are new leaves on the branch.", pic: "나무" },
          { say: "컵 [옆]에 숟가락을 놓아요.", choices: ["옆", "엽"], means: "I put the spoon next to the cup.", pic: "숟가락" },
          { say: "비를 맞아서 [옷]이 젖었어요.", choices: ["옷", "옺"], means: "My clothes got wet in the rain.", pic: "옷" },
        ],
      },
      {
        kind: "fill",
        asks: ["소리를 보고, 빈칸에 알맞은 글자를 쓰세요.", "Look at how it sounds, then write it the right way."],
        items: [
          { say: "거울 앞에 [빗]이 있어요. (비시)", means: "There's a comb in front of the mirror.", pic: "거울" },
          { say: "악어는 [입]이 길어요. (이비)", means: "A crocodile has a long mouth." },
          { say: "오늘은 [밖]에 비가 와요. (바께)", means: "It's raining outside today.", pic: "비" },
          { say: "감자가 [밭]에 있어요. (바테)", means: "The potatoes are in the field.", pic: "밭" },
        ],
      },
      {
        kind: "own",
        asks: ["빗, 빛, 입, 잎 중에서 두 개를 골라 문장을 하나씩 쓰세요.", "Choose two of 빗, 빛, 입 and 잎. Write a sentence for each."],
        start: [],
        lines: 2,
      },
    ],
  },
  ...FAMILY_HOMEWORK, // from family-homework.js
};

// The pictures it needs.
const challengeHomeworkWords = id => {
  const { page1, page2 } = CHALLENGE_HOMEWORK[id],
    asked = [...page1, ...page2].flatMap(b => [...(b.kind === "pairs" ? b.pairs.flat() : []), ...(b.items || [])]);
  return [...new Set([...(CHALLENGE_LESSONS[id].idioms || []).map(q => q.word), ...asked.flatMap(q => q.pic || [])])];
};

// pics: each word, with its picture as im. Returns a function for each page, like the other worksheets.
function challengeHomeworkPages(id, pics) {
  const lesson = CHALLENGE_LESSONS[id],
    work = CHALLENGE_HOMEWORK[id],
    // Rows across the whole page have to end above the QR code.
    end = block => (block?.kind === "rows" && !block.note ? 260 : 275);
  // Draws the blocks from the top down, with more room between them if there's some left. It has to draw them once to find that out.
  const page = (draw, bottom, note) => () => {
    const make = gap => {
      const x = newPage(lesson.name, note, lessonLink(id), !!note),
        tools = challengeTools(x, pics, gap);
      return [x, ...draw(tools)];
    };
    const [tried, y, gaps] = make(0);
    tried.canvasEl.width = tried.canvasEl.height = 0;
    return make(Math.max(0, Math.min(7, (bottom - y) / gaps)))[0];
  };
  const explains = page(t => {
    let y = t.banner(work.what, 28);
    const idioms = lesson.idioms || [];
    for (const q of idioms) y = t.idiom(q, y);
    for (const block of work.page1) y = t[block.kind](block, y);
    return [y, t.gaps()];
  }, end(work.page1.at(-1)));
  const asks = page(t => {
    let y = 34;
    for (const block of work.page2) y = t[block.kind](block, y);
    return [y, t.gaps()];
  }, end(), "첫 장에 설명이 있어요. The first page explains it.");
  return [explains, asks];
}
function challengeTools(x, pics, gap) {
  const { rounded, heading } = homeworkTools(x),
    KO = 5.2,
    EN = 4.4,
    GREY = "#333";
  let gaps = 0,
    middleOfFirst; // of the first line that was drawn last, for a dot beside it
  const space = (n = 0) => (gaps++, n + gap);
  const widthOf = (text, size, weight) => {
    x.font = `${weight} ${size}px ${KR}`;
    return x.measureText(text).width;
  };
  // Text on as many lines as it needs, from y down. What's in [brackets] is white on black, or gap draws it instead: gap(text) gives its
  // width, how high it is, and what draws it. middle: it's centred on left. Gives where it ends.
  const flow = (text, left, y, size, width, { weight = 600, color = "#222", middle, gap } = {}) => {
    const words = [[]];
    inPieces(text).forEach((piece, i) => {
      if (i % 2 && gap) return words.at(-1).push(gap(piece));
      piece.split(" ").forEach((part, n, all) => {
        if (n) words.push([]);
        // A dark box has a little room at each end of the phrase.
        const before = i % 2 && !n ? 1 : 0,
          after = i % 2 && n === all.length - 1 ? 1 : 0;
        if (part) words.at(-1).push({ text: part, dark: i % 2, before, w: before + widthOf(part, size, i % 2 ? 700 : weight) + after });
      });
    });
    const between = size * 0.3,
      lines = [];
    let line;
    for (const word of words.filter(w => w.length)) {
      const w = word.reduce((sum, p) => sum + p.w, 0);
      if (!line || line.w + between + w > width) lines.push((line = { words: [], w: -between }));
      line.words.push(word);
      line.w += between + w;
    }
    let first;
    for (const { words, w } of lines) {
      const high = Math.max(size * 1.36, ...words.flat().map(p => p.high || 0)),
        base = y + high / 2 + size * 0.36;
      const from = middle ? left - w / 2 : left;
      // All the boxes first, so that a phrase has one, and nothing covers a letter.
      for (const boxes of [true, false]) {
        let at = from,
          dark; // where the last dark word ended
        for (const word of words) {
          for (const p of word) {
            if (p.draw) boxes || p.draw(at, y, high);
            else if (boxes && p.dark) {
              const start = p.before || dark === undefined ? at : dark - 1.5;
              rounded(start, y + high / 2 - size * 0.62, at + p.w - start, size * 1.24, 1, "#222");
            } else if (!boxes) x.put(p.text, at + (p.before || 0), base, size, p.dark ? { weight: 700, color: "#fff" } : { weight, color });
            at += p.w;
            dark = p.dark ? at : undefined;
          }
          at += between;
        }
      }
      first ??= y + high / 2;
      y += high;
    }
    middleOfFirst = first;
    return y;
  };
  // The Korean, with its English under it.
  const both = ([korean, english], left, y, width, more = {}) => {
    y = flow(korean, left, y, more.size || KO, width, more);
    return english ? flow(english, left, y, EN, width, { weight: 500, color: GREY, middle: more.middle }) : y;
  };
  // The same, on one line if they fit.
  const beside = ([korean, english], cx, y, width) => {
    const wide = inPieces(korean).reduce((sum, text, i) => sum + widthOf(text, KO, i % 2 ? 700 : 600) + (i % 2) * 2, 0),
      more = english ? widthOf(english, EN, 500) + 3 : 0;
    if (!english || wide + more > width) return both([korean, english], cx, y, width, { middle: true });
    const left = cx - (wide + more) / 2;
    x.put(english, left + wide + 3, y + KO * 1.36 / 2 + KO * 0.36, EN, { color: GREY });
    return flow(korean, left, y, KO, width + 9);
  };
  // The heading of a part of the page, with its English beside it.
  const title = ([korean, english], y) => {
      const end = 14 + widthOf(korean, 6, 700) + 4;
      x.put(korean, 14, y + 6, 6, { weight: 700 });
      x.put(english, end, y + 6, EN, { color: GREY, width: 196 - end });
      return y + 9.5;
    },
    question = (text, y) => {
      heading("", y + 4);
      return both(text, 23.5, y + 0.4, 172) + 2;
    },
    drawing = (word, left, top, S) => x.pic(pics[word], left, top, S);
  // Draws something in a box as high as it needs, which has to be drawn first, so it's measured with nothing showing.
  const heightOf = draw => {
    const { put, pic, fill, line } = x,
      was = [put, pic, fill, line];
    x.put = x.pic = x.fill = x.line = () => {};
    const y = draw(0);
    [x.put, x.pic, x.fill, x.line] = was;
    return y;
  };
  const boxed = (left, y, w, h, edge = "#999") => rounded(left, y, w, h, 3, "#fff", edge);
  return {
    gaps: () => gaps,
    banner(text, y) {
      const draw = y => both(text, 105, y, 172, { middle: true, weight: 700 }),
        h = heightOf(draw) + 5;
      rounded(14, y, 182, h, 4, "#f0f0f0");
      draw(y + 2.5);
      return y + h + space(4);
    },
    // An idiom: its picture, what it says, what it means and how people use it.
    idiom({ word, says, means, talk, homework }, y) {
      drawing(word, 14, y, 30);
      const after = 49 + widthOf(word, 6.6, 700) + 7,
        beside = widthOf(says, EN, 500) < 196 - after;
      let end = flow(`[${word}]`, 49, y, 6.6, 147);
      if (beside) x.put(says, after, y + 6, EN, { color: GREY });
      else end = flow(says, 49, end + 0.3, EN, 147, { weight: 500, color: GREY });
      end = both([`뜻: ${means[0]}`, means[1]], 49, end + 0.8, 147, { weight: 700 });
      for (const [i, line] of talk.entries()) end = both([`${"가나"[i]}: ${line[0]}`, line[1]], 49, end + 0.8, y > 200 ? 125 : 147, { size: 5 });
      if (homework) end = both(homework, 49, end + 0.8, 147, { weight: 700 });
      return Math.max(y + 30, end) + space(1);
    },
    rows({ title: name, text, rows, note }, y) {
      y = title(name, y);
      if (text) y = both(text, 14, y, 182, { weight: 500 }) + 2;
      for (const [left, right] of rows) {
        const draws = [y => beside(left, 58, y, 83), y => beside(right, 152, y, 83)],
          highs = draws.map(heightOf),
          h = Math.max(...highs) + 2.4;
        boxed(14, y, 182, h);
        x.mid("→", 105, y + h / 2, 6);
        draws.forEach((draw, i) => draw(y + (h - highs[i]) / 2));
        y += h + 1.2;
      }
      if (note) y = both(note, 14, y + 1, y > 240 ? 158 : 182, { weight: 500 });
      return y + space(3);
    },
    pairs({ title: name, text, pairs }, y) {
      y = title(name, y);
      if (text) y = both(text, 14, y, 182, { weight: 500 }) + 2;
      for (const pair of pairs) {
        const draws = pair.map(({ pic, say, means }, i) => y => both([say, means], (pic ? 37 : 18) + i * 92.5, y, pic ? 64 : 82)),
          highs = draws.map(heightOf),
          h = Math.max(pair.some(q => q.pic) ? 20 : 0, ...highs) + 3;
        pair.forEach(({ pic }, i) => {
          boxed(14 + i * 92.5, y, 89.5, h);
          if (pic) drawing(pic, 15.5 + i * 92.5, y + (h - 19) / 2, 19);
          draws[i](y + (h - highs[i]) / 2);
        });
        y += h + 1.8;
      }
      return y + space(3);
    },
    join({ asks, pairs, order }, y) {
      y = question(asks, y);
      pairs.forEach(([left], i) => {
        const draws = [left, pairs[order[i]][1]].map((text, n) => y => both(text, [44, 143][n], y, [58, 103][n], { middle: true, size: 5 })),
          highs = draws.map(heightOf),
          h = Math.max(...highs) + 2.4;
        draws.forEach((draw, n) => {
          boxed([14, 90][n], y, [60, 106][n], h);
          draw(y + (h - highs[n]) / 2);
          x.beginPath();
          x.arc(n ? 87 : 77, y + h / 2, 1.1, 0, 7);
          x.fillStyle = "#222";
          x.fill();
        });
        y += h + 1.4;
      });
      return y + space(2);
    },
    // Both words are in the sentence, to circle one.
    choose({ asks, items }, y) {
      y = question(asks, y);
      for (const { say, choices, means, pic } of items) {
        const gap = () => {
          const wide = choices.map(text => widthOf(text, 6, 700) + 6);
          return {
            w: wide.reduce((a, b) => a + b) + 3,
            high: 10,
            draw(at, y, high) {
              rounded(at + 0.5, y + high / 2 - 4.4, this.w - 2, 8.8, 4.4, "#f0f0f0");
              choices.forEach((text, i) => {
                x.mid(text, at + 0.5 + wide[i] / 2, y + high / 2, 6, { weight: 700 });
                at += wide[i] + 1;
              });
            },
          };
        };
        const draw = y => both([say, means], 32, y, 164, { gap }),
          high = heightOf(draw),
          h = Math.max(pic ? 15 : 0, high);
        if (pic) drawing(pic, 14, y + (h - 15) / 2, 15);
        else x.mid("•", 26, y + 5, 6);
        draw(y + (h - high) / 2);
        y += h + 1.2 + gap3();
      }
      return y + space(1.5);
    },
    fill({ asks, bank, items }, y) {
      y = question(asks, y);
      if (bank) {
        const draw = y => flow(bank.join("   ·   ").replace(/(\S) (?=[^\s·])/g, "$1\u00a0"), 105, y, 5.6, 172, { middle: true, weight: 700 }),
          h = heightOf(draw) + 3;
        rounded(14, y, 182, h, 3, "#f0f0f0");
        draw(y + 1.5);
        y += h + 2;
      }
      // Every space is as wide as the longest answer needs, so that its length gives nothing away.
      const wide = Math.max(20, ...items.map(q => [...inPieces(q.say)[1]].length).map(n => n * (n > 3 ? 8 : 9.5)));
      for (const { say, means, pic } of items) {
        const width = y > 235 ? 142 : 164;
        let dot;
        const gap = () => ({
          w: wide + 2,
          high: 11,
          draw(at, y, high) {
            x.line(at + 1, y + high - 1, at + this.w - 1, y + high - 1, "#555", 0.4);
          },
        });
        const draw = y => {
          const korean = flow(say, 32, y, KO, width, { gap });
          dot = middleOfFirst;
          return flow(means, 32, korean, EN, width, { weight: 500, color: GREY });
        },
          high = heightOf(draw),
          h = Math.max(pic ? 15 : 0, high);
        if (pic) drawing(pic, 14, y + (h - 15) / 2, 15);
        draw(y + (h - high) / 2);
        if (!pic) x.mid("•", 26, dot, 6);
        y += h + 1.2 + gap3();
      }
      return y + space(1.5);
    },
    // Lines for sentences of their own.
    own({ asks, start = [], lines = 2 }, y) {
      y = question(asks, y);
      for (let i = 0; i < lines; i++) {
        y += 9.5;
        const first = start[i] ? widthOf(start[i], 6, 600) + 2 : 0;
        if (first) x.put(start[i], 14, y - 1, 6, { weight: 600 });
        x.line(14 + first, y, y > 255 ? 172 : 196, y, "#777");
        y += 1.5;
      }
      return y + space(1);
    },
  };
  // A little of the room that's left goes between the questions, too.
  function gap3() {
    gaps += 0.35;
    return gap * 0.35;
  }
}
