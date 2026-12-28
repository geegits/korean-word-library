/* ---------- homework for the lessons about sentences ---------- */
// Two pages for each lesson in sentences.js, like the sound rules'. The first explains the little word, in the lesson's order:
//   what: what it's for, in one sentence
//   pieces: a sentence, a piece at a time, each with what it means. word is the one with the little word, which is added to it. The others
//     are written in full, with a picture, a label or neither. Then said, a list of lines about it.
//   when: how to tell if it's needed, then examples as [picture, question, answer, sentence], and except, for when it isn't used (a line, or a list of them)
//   which: how to choose the form, then a word for each form. If it isn't about the bottom letter, cards has [picture, label, words], or
//     how has a few lines instead. titles has the three headings, if they aren't the usual ones.
// The second has the questions, whose instructions are in asks, and a strip at the top to look things up in:
//   circle: some English, each with two words to choose from. With of, there's one picture, and those are the choices.
//   write: sentences with a space for the little word, room mm wide. The first is done as an example.
//   order: sentences to put in order. mixed is the order the words are shown in.
//   mine: words to choose from for a sentence about yourself, or [picture, how it's written]. In say, _ is a line to write on and [] a box.
// Sentences are written as they are in the lessons, with what's in brackets white on black, or left out if it has to be written. No word is in two of the questions, as one would give away the other's answer.
// The little word is white on black, as many teachers print without colour. tests/worksheets.js checks these.
const SENTENCE_HOMEWORK = {
  be: {
    what: "이에요 or 예요 says what someone or something is.",
    pieces: [
      { written: "오늘은", means: "today" },
      { word: "생일", means: "is a birthday" },
    ],
    said: [
      "In English, “is” is a word by itself. In Korean, it joins the end of 생일.",
      "생일 is only a word: “birthday”. 생일이에요 is a whole sentence.",
      "I am, we are, it is: Korean uses 이에요 or 예요 for all of them.",
      "오늘 has 은, another little word. It shows what you're talking about.",
    ],
    when: ["Ask “who is it?” or “what is it?”.", "The answer needs 이에요 or 예요."],
    examples: [
      ["할머니", "Who is it?", "Grandma!", { word: "할머니" }],
      ["강아지", "What is it?", "A puppy!", { word: "강아지" }],
      ["커요", "Is it big?", "커요 has “is” inside.", "커요."],
    ],
    except: "Actions, like 자요, don't need it. “There is” and “have” are 있어요.",
    which: "Look at the last syllable of the word.",
    forms: ["가족", "아기"],
    asks: {
      circle: "Circle the one that needs 이에요 or 예요.",
      order: "Write the words in order. 이에요 or 예요 goes last.",
      mine: "Who is in your family? Choose one. 우리 means “my” here.",
    },
    circle: [
      ["rabbit or big?", "토끼", "커요"],
      ["laugh or friend?", "웃어요", "친구"],
      ["book or small?", "책", "작아요"],
      ["read or chair?", "읽어요", "의자"],
    ],
    write: [
      { word: "곰", means: "It's a bear." },
      { word: "사과", means: "It's an apple." },
      { word: "고양이", means: "It's a cat." },
      { word: "선생님", means: "It's a teacher." },
      { word: "나무", means: "It's a tree." },
      { word: "가방", means: "It's a bag." },
    ],
    order: [
      { before: "여기는 우리", word: "집", means: "This (여기) is our home.", mixed: [2, 0, 1] },
      { before: "오늘은 엄마", word: "생일", means: "Today is Mum's birthday.", mixed: [1, 2, 0] },
    ],
    mine: { before: "우리", words: ["아빠", "할머니", "할아버지", "강아지"] },
  },
  topic: {
    what: "은 or 는 shows who or what you're talking about.",
    pieces: [
      { word: "곰", means: "bears" },
      { label: "what it's like", written: "커요", means: "are big" },
    ],
    said: [
      "It's like saying “Let's talk about bears. They're big.”",
      "English has no word for this, but Korean uses it a lot.",
      "It's good for comparing two things: 여름은 더워요. 겨울은 추워요.",
      "That means “Summer is hot, but winter is cold”.",
    ],
    when: ["Ask “who or what am I talking about?”.", "That word needs 은 or 는, and it usually goes first."],
    examples: [
      ["나", "About who?", "Me!", { word: "나", rest: "배고파요." }],
      ["나비", "About what?", "Butterflies!", { word: "나비", rest: "예뻐요." }],
      ["비", "Look, rain!", "New things use 이 or 가.", "비가 와요."],
    ],
    except: "What the action is done to usually has 을 or 를.",
    which: "Look at the last syllable of the word.",
    forms: ["여름", "누나"],
    asks: {
      circle: "Circle the one we're talking about.",
      order: "Write the words in order. Start with who it's about.",
      mine: "Who is cute in your family? 귀여워요 means “is cute”.",
    },
    circle: [
      ["My older brother rides a bus.", "형", "버스"],
      ["My younger brother drinks milk.", "우유", "남동생"],
      ["The baby likes bananas.", "아기", "바나나"],
      ["Grandma drinks coffee.", "커피", "할머니"],
    ],
    write: [
      { word: "가을", rest: "시원해요.", means: "Autumn is cool." },
      { word: "거북이", pic: "느려요", rest: "느려요.", means: "Turtles are slow." },
      { word: "토끼", rest: "귀여워요.", means: "Rabbits are cute." },
      { word: "돌", pic: "무거워요", rest: "무거워요.", means: "Rocks are heavy." },
      { word: "나무", rest: "커요.", means: "Trees are big." },
      { word: "달", rest: "예뻐요.", means: "The moon is pretty." },
    ],
    order: [
      { word: "오빠", rest: "모자를 써요.", means: "My older brother wears a hat.", mixed: [2, 0, 1] },
      { word: "언니", rest: "피아노를 쳐요.", means: "My older sister plays the piano.", mixed: [1, 2, 0] },
    ],
    mine: { say: "우리 _ [] 귀여워요.", words: ["엄마", "할아버지", "강아지", "고양이"] },
  },
  last: {
    what: "In Korean, the action goes last.",
    titles: ["Where does the action go?", "When does it go last?", "What else goes last?"],
    pieces: [
      { picture: "원숭이", written: "원숭이가", means: "the monkey" },
      { picture: "바나나", written: "바나나를", means: "the banana" },
      { label: "action", written: "[먹어요]", means: "eats" },
    ],
    said: [
      "In English, the action is in the middle: the monkey eats the banana.",
      "In Korean, it's at the end: the monkey, the banana, eats.",
      "So when you hear the action, the sentence is finished.",
      "가 and 를 are little words. They have their own lessons.",
    ],
    when: ["Always, when you write. Who, what, when and where come before it.", "Questions are the same. Only your voice goes up."],
    examples: [
      ["고양이", "Who?", "The cat sleeps.", "고양이가 [자요]."],
      ["책", "What?", "I read a book.", "책을 [읽어요]."],
      ["바다", "Where?", "I go to the sea.", "바다에 [가요]."],
    ],
    except: "When people chat, they sometimes add a word after the action.",
    which: "Words that say what something is like, or what it is, go last too.",
    cards: [
      ["산", "What it's like", "산이 [높아요]"],
      ["엄마", "What it is", "우리 [엄마예요]"],
    ],
    strip: "마셔요 drink    써요 write    그려요 draw    타요 ride    쳐요 play    열어요 open",
    asks: {
      circle: "Circle the action.",
      write: "Write the action at the end. They're in the grey box at the top.",
      order: "Write the words in order. The action goes last.",
      mine: "What do you play? Choose one, then write the action, 해요.",
    },
    circle: [
      ["school or sleep?", "학교", "자요"],
      ["laugh or friend?", "웃어요", "친구"],
      ["put on or hat?", "입어요", "모자"],
      ["apple or read?", "사과", "읽어요"],
    ],
    room: 28,
    write: [
      { say: "우유를 [마셔요].", word: "우유", means: "I drink milk." },
      { say: "카드를 [써요].", word: "카드", means: "I write a card." },
      { say: "그림을 [그려요].", word: "그림", means: "I draw a picture." },
      { say: "자전거를 [타요].", word: "자전거", means: "I ride a bike." },
      { say: "피아노를 [쳐요].", word: "피아노", means: "I play the piano." },
      { say: "문을 [열어요].", word: "문", means: "I open the door." },
    ],
    order: [
      { say: "엄마가 커피를 마셔요.", word: "커피", means: "Mum drinks coffee.", mixed: [2, 0, 1] },
      { say: "돼지가 밥을 먹어요.", word: "돼지", means: "The pig eats rice.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ [].", words: [["축구", "축구를"], ["농구", "농구를"], ["야구", "야구를"], ["태권도", "태권도를"]] },
  },
  subject: {
    what: "이 or 가 shows who or what does the action.",
    pieces: [
      { word: "고양이", means: "the cat" },
      { label: "action", written: "자요", means: "is sleeping" },
    ],
    said: [
      "Who is sleeping? The cat! So 고양이 gets 가.",
      "Korean words can swap places, so 이 or 가 shows who does the action.",
      "원숭이가 바나나를 먹어요. 바나나를 원숭이가 먹어요.",
      "Both mean the monkey eats the banana, because 원숭이 has 가.",
    ],
    when: ["Ask “who does it?”, “what is like that?” or “what is there?”.", "The answer needs 이 or 가."],
    examples: [
      ["강아지", "Who runs?", "The puppy!", { word: "강아지", rest: "달려요." }],
      ["꽃", "What is pretty?", "The flower!", { word: "꽃", rest: "예뻐요." }],
      ["책", "What is there?", "A book!", { word: "책", rest: "있어요." }],
    ],
    except: "What you're talking about can have 은 or 는. “I” is 제가 or 내가.",
    which: "Look at the last syllable of the word.",
    forms: ["바람", "비"],
    asks: {
      circle: "Circle the one that does the action.",
      order: "Write the words in order. Start with who does it.",
      mine: "What's in your classroom? 교실에 means “in the classroom”.",
    },
    circle: [
      ["The teacher makes a cake.", "선생님", "케이크"],
      ["The robot plays the piano.", "피아노", "로봇"],
      ["The singer drinks water.", "가수", "물"],
      ["The rabbit eats an apple.", "사과", "토끼"],
    ],
    write: [
      { word: "산", rest: "높아요.", means: "The mountain is high." },
      { word: "나무", rest: "커요.", means: "The tree is big." },
      { word: "해", rest: "떠요.", means: "The sun rises." },
      { word: "창문", rest: "있어요.", means: "There is a window." },
      { word: "옷", rest: "많아요.", means: "There are lots of clothes." },
      { word: "친구", rest: "웃어요.", means: "My friend laughs." },
    ],
    order: [
      { word: "아기", rest: "우유를 마셔요.", means: "The baby drinks milk.", mixed: [2, 0, 1] },
      { word: "엄마", rest: "커피를 마셔요.", means: "Mum drinks coffee.", mixed: [1, 2, 0] },
    ],
    mine: { say: "교실에 _ [] 있어요.", words: ["책상", "의자", "연필", "가위"] },
  },
  object: {
    what: "을 or 를 is like a tag. It shows what the action is done to.",
    pieces: [
      { picture: "돼지", written: "돼지가", means: "the pig" },
      { word: "밥", means: "rice" },
      { label: "action", written: "먹어요", means: "eats" },
    ],
    said: [
      "Eats what? Rice! So 밥 gets the tag.",
      "돼지 has 가, another little word. It shows who does the action.",
      "You can also say 밥을 돼지가 먹어요. It still means the pig eats the rice,",
      "because the tag shows what gets eaten.",
    ],
    when: ["Say the action, then ask “what?” or “who?”.", "If there's an answer, that word needs 을 or 를."],
    examples: [
      ["밥", "Eat what?", "Rice!", { word: "밥", rest: "먹어요." }],
      ["친구", "Meet who?", "A friend!", { word: "친구", rest: "만나요." }],
      ["자요", "Sleep what?", "No answer, so no tag.", "자요."],
    ],
    except: "Places and times use 에, and 있어요 uses 이 or 가.",
    which: "Look at the last syllable of the word.",
    forms: ["밥", "사과"],
    asks: {
      circle: "Circle the one that the action is done to.",
      order: "Write the words in order. The action goes last.",
      mine: "What do you like? Choose one, or think of your own.",
    },
    circle: [
      ["Mum drinks coffee.", "엄마", "커피"],
      ["The monkey eats a banana.", "바나나", "원숭이"],
      ["The teacher reads a book.", "책", "선생님"],
      ["Dad listens to the radio.", "아빠", "라디오"],
    ],
    write: [
      { word: "물", rest: "마셔요.", means: "I drink water." },
      { word: "우유", rest: "마셔요.", means: "I drink milk." },
      { word: "피아노", rest: "쳐요.", means: "I play the piano." },
      { word: "옷", rest: "입어요.", means: "I put on clothes." },
      { word: "문", rest: "열어요.", means: "I open the door." },
      { word: "모자", rest: "써요.", means: "I put on a hat." },
    ],
    order: [
      { before: "저는", word: "딸기", rest: "좋아해요.", means: "I like strawberries.", mixed: [2, 0, 1] },
      { before: "저는", word: "축구", rest: "해요.", means: "I play soccer.", mixed: [1, 2, 0] },
    ],
    mine: { before: "저는", rest: "좋아해요.", words: ["수박", "포도", "사탕", "빵"] },
  },
  place: {
    what: "에 shows where you're going, where something is, or when.",
    titles: ["What is it for?", "When do you need it?", "Does it ever change?"],
    pieces: [
      { picture: "바다", written: "바다[에]", means: "to the sea" },
      { label: "action", written: "가요", means: "I go" },
    ],
    said: [
      "In English, “to” comes before the place: to the sea.",
      "In Korean, 에 joins the end of it: 바다에.",
      "English has “to”, “in” and “at”. Korean uses 에 for all of them.",
    ],
    when: ["Ask “go where?”, “where is it?” or “when?”.", "The answer needs 에."],
    examples: [
      ["학교", "Go where?", "To school!", "학교[에] 가요."],
      ["침대", "Where is it?", "In the room!", "방[에] 있어요."],
      ["세 시", "When?", "At three o'clock!", "세 시[에] 놀아요."],
    ],
    except: "어제, 오늘, 지금 and 내일 don't need it. Doing something there uses 에서.",
    which: "No! It's always 에, with a bottom letter or without one.",
    cards: [
      ["집", "Bottom letter", "집[에]"],
      ["가게", "No bottom letter", "가게[에]"],
    ],
    strip: "Where or when → [에]",
    asks: {
      circle: "Circle the one that needs 에.",
      write: "Write the word with 에.",
      order: "Write the words in order. The action goes last.",
      mine: "Where do you go? Choose one, then add the little word.",
    },
    circle: [
      ["I read a book at two o'clock.", "책", "두 시"],
      ["There are trees in the forest.", "숲", "나무"],
      ["I go to the park with my friend.", "친구", "공원"],
      ["I eat rice at eight o'clock.", "여덟 시", "밥"],
    ],
    room: 34,
    write: [
      { say: "[병원에] 가요.", word: "병원", means: "I go to the hospital. (병원)" },
      { say: "[도서관에] 가요.", word: "도서관", means: "I go to the library. (도서관)" },
      { say: "[겨울에] 추워요.", word: "겨울", means: "It's cold in winter. (겨울)" },
      { say: "[산에] 가요.", word: "산", means: "I go to the mountains. (산)" },
      { say: "[다섯 시에] 와요.", word: "다섯 시", means: "I come at five o'clock. (다섯 시)" },
      { say: "[운동장에] 가요.", word: "운동장", means: "I go to the sports field. (운동장)" },
    ],
    order: [
      { say: "저는 식당에 가요.", word: "식당", means: "I go to a restaurant.", mixed: [2, 0, 1] },
      { say: "방에 시계가 있어요.", word: "시계", means: "There's a clock in the room.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ [] 가요.", words: ["학교", "가게", "바다", "집"] },
  },
  count: {
    what: "개, 마리 or 명 goes after a number, when you say how many.",
    titles: ["What is it for?", "When do you need it?", "Which one is it?"],
    pieces: [
      { picture: "곰", written: "곰", means: "bear" },
      { label: "3", written: "세", means: "three" },
      { label: "counting word", written: "[마리]", means: "for animals" },
    ],
    said: [
      "The order is the word, the number, then the counting word.",
      "English does this for some things: three slices of pizza.",
      "The word doesn't change. One bear or three, it's always 곰.",
      "Four numbers get shorter: 하나 → 한, 둘 → 두, 셋 → 세, 넷 → 네.",
    ],
    when: ["When you say how many there are.", "When you only say the numbers (하나, 둘, 셋), you don't need it."],
    examples: [
      ["공 네 개", "How many?", "Four balls!", "공 네 [개]"],
      ["새 두 마리", "How many?", "Two birds!", "새 두 [마리]"],
      ["가방", "No number?", "No counting word.", "가방이 있어요."],
    ],
    except: "Some things have their own, such as 잔 for a cup of a drink and 장 for a ticket.",
    which: "Ask what you're counting. To be polite about someone, say 분, not 명.",
    cards: [
      ["공", "Things", "[개]"],
      ["새", "Animals", "[마리]"],
      ["아이", "People", "[명]"],
    ],
    strip: ["Things → [개]", "Animals → [마리]", "People → [명]"],
    asks: {
      circle: "Circle the right counting word.",
      write: "Write 개, 마리 or 명 in each box.",
      order: "Write the words in order.",
      mine: "How many people are in your family? Write the number.",
    },
    circle: [
      { means: "two cats", word: "고양이", many: 2, of: ["개", "마리"] },
      { means: "three children", word: "아이 세 명이 있어요.", of: ["명", "마리"] },
      { means: "one apple", word: "사과 한 개", of: ["마리", "개"] },
      { means: "four rabbits", word: "토끼", many: 4, of: ["마리", "명"] },
    ],
    room: 22,
    write: [
      { say: "별 다섯 [개]", word: "별 다섯 개", means: "five stars" },
      { say: "개 여섯 [마리]", word: "개 여섯 마리", means: "six dogs" },
      { say: "가수 한 [명]", word: "가수", means: "one singer" },
      { say: "달걀 일곱 [개]", word: "달걀 일곱 개", means: "seven eggs" },
      { say: "오리 여덟 [마리]", word: "오리 여덟 마리", means: "eight ducks" },
      { say: "의사 한 [명]", word: "의사", means: "one doctor" },
    ],
    order: [
      { say: "침대 한 개가 있어요.", word: "침대", means: "There is one bed.", mixed: [2, 0, 3, 1] },
      { say: "곰 세 마리가 있어요.", word: "곰 세 마리", means: "There are three bears.", mixed: [1, 3, 0, 2] },
    ],
    mine: { say: "우리 가족은 _ 명이에요.", words: [[, "2 두"], [, "3 세"], [, "4 네"], [, "5 다섯"], [, "6 여섯"]] },
  },
  polite: {
    what: "요 at the end makes a sentence polite.",
    titles: ["What is it for?", "When do you use each one?", "How do you change it?"],
    pieces: [
      { picture: "사과", written: "사과를", means: "an apple" },
      { label: "action", written: "먹어", means: "I'm eating" },
      { written: "[요]", means: "polite" },
    ],
    said: [
      "Korean changes with who you're talking to. The meaning stays the same.",
      "Use 요 with a teacher, or a grown-up you don't know well.",
      "Leave it out with a friend your age, or a younger child.",
      "With your family, do what your family does. Not sure? Use 요.",
    ],
    when: ["Ask “who am I talking to?”."],
    examples: [
      ["선생님", "My teacher", "Polite", "학교에 가[요]."],
      ["친구", "My friend", "Casual", "학교에 가."],
      ["안녕히 주무세요", "Grandpa", "Respectful", "안녕히 주무세요."],
    ],
    except: [
      "A few words change completely to show respect to someone much older:",
      "Good night: 잘 자 → 잘 자요 → 안녕히 주무세요",
      "Happy birthday: 생일 축하해 → 생일 축하해요 → 생신 축하드려요",
    ],
    how: [
      "To be casual, take off 요.",
      "먹어요 → 먹어       가요 → 가       있어요 → 있어",
      "이에요 turns into 이야: 생일이에요 → 생일이야.",
      "예요 turns into 야: 뭐예요? → 뭐야?",
      "“I” changes too: 저는 is polite, and 나는 is casual.",
    ],
    strip: ["Polite → 먹어[요]", "Casual → 먹어"],
    asks: {
      circle: "Who are you talking to? Circle the right one.",
      write: "You're talking to a friend. Make the words in brackets casual.",
      order: "Write the words in order. You're talking to your teacher.",
      mine: "Tell a friend something you like. Choose one, or write your own.",
    },
    circle: [
      { means: "Your teacher: “I'm drinking milk.”", word: "우유", of: ["마셔", "마셔요"] },
      { means: "A friend: “What is this?”", word: "이게 뭐야?", of: ["뭐예요?", "뭐야?"] },
      { means: "Grandpa: “Good night.”", word: "할아버지", of: ["잘 자", "안녕히 주무세요"] },
      { means: "A friend: “Happy birthday!”", word: "케이크", of: ["생일 축하해", "생신 축하드려요"] },
    ],
    room: 22,
    write: [
      { say: "사과를 [먹어].", word: "사과", means: "I'm eating an apple. (먹어요)" },
      { say: "공원에 [가].", word: "공원", means: "I'm going to the park. (가요)" },
      { say: "책을 [읽어].", word: "책", means: "I'm reading a book. (읽어요)" },
      { say: "물이 [있어]?", word: "물", means: "Do you have water? (있어요)" },
      { say: "오늘은 생일[이야].", word: "생일", means: "Today is my birthday. (이에요)" },
      { say: "우리 엄마[야].", word: "엄마", means: "It's my mum. (예요)" },
    ],
    order: [
      { say: "오늘은 학교에 가요.", word: "학교", means: "I'm going to school today.", mixed: [2, 0, 1] },
      { say: "저는 딸기를 좋아해요.", word: "딸기", means: "I like strawberries.", mixed: [1, 2, 0] },
    ],
    mine: { say: "나는 _ 좋아[].", words: [["빵", "빵을"], ["수박", "수박을"], ["축구", "축구를"], ["고양이", "고양이를"]] },
  },
  time: {
    what: "The end of the action shows when it happens.",
    titles: ["What is it for?", "When do you use each one?", "How do you change it?"],
    pieces: [
      { written: "어제", means: "yesterday" },
      { picture: "먹었어요", written: "김밥을", means: "gimbap" },
      { label: "action", written: "먹[었어요]", means: "I ate" },
    ],
    said: [
      "In English, “eat” turns into “ate”. In Korean, the end of 먹어요 changes.",
      "어제 is “yesterday”, 지금 is “now” and 내일 is “tomorrow”.",
      "You can leave those out, as the ending already says when.",
    ],
    when: ["Ask “has it happened yet?”."],
    examples: [
      ["그렸어요", "Yes, it's finished.", "I drew.", "그[렸어요]."],
      ["그려요", "It's happening.", "I'm drawing.", "그[려요]."],
      ["그릴 거예요", "Not yet.", "I will draw.", "그[릴 거예요]."],
    ],
    except: "Use 그려요 for things you do every day too.",
    how: [
      "Finished: take off 요, put ㅆ under the last syllable, then add 어요.",
      "먹어요 → 먹었어요       가요 → 갔어요       해요 → 했어요",
      "Not yet: take 다 off the dictionary word, then add 을 거예요.",
      "먹다 → 먹을 거예요       읽다 → 읽을 거예요",
      "With no bottom letter, put ㄹ there: 가다 → 갈 거예요.",
      "If it's already ㄹ, just add 거예요: 만들다 → 만들 거예요.",
    ],
    strip: "Finished: take off 요, put ㅆ underneath, then add 어요. 먹어요 → 먹었어요",
    asks: {
      circle: "Circle the right one.",
      write: "Now it's finished! Change the action in brackets.",
      order: "Write the words in order. The action goes last.",
      mine: "What did you do yesterday? Choose one, or write your own.",
    },
    circle: [
      { means: "I made a snowman yesterday.", word: "만들었어요", of: ["만들었어요", "만들 거예요"] },
      { means: "I'm making a snowman now.", word: "만들어요", of: ["만들었어요", "만들어요"] },
      { means: "I will make one tomorrow.", word: "만들 거예요", of: ["만들어요", "만들 거예요"] },
      { means: "I will eat gimbap tomorrow.", word: "먹을 거예요", of: ["먹을 거예요", "먹었어요"] },
    ],
    room: 34,
    write: [
      { say: "책을 [읽었어요].", word: "책", means: "I read a book. (읽어요)" },
      { say: "우유를 [마셨어요].", word: "우유", means: "I drank milk. (마셔요)" },
      { say: "학교에 [갔어요].", word: "학교", means: "I went to school. (가요)" },
      { say: "축구를 [했어요].", word: "축구", means: "I played soccer. (해요)" },
      { say: "문을 [열었어요].", word: "문", means: "I opened the door. (열어요)" },
      { say: "옷을 [입었어요].", word: "옷", means: "I put on clothes. (입어요)" },
    ],
    order: [
      { say: "저는 어제 사과를 먹었어요.", word: "사과", means: "I ate an apple yesterday.", mixed: [3, 0, 2, 1] },
      { say: "내일 바다에 갈 거예요.", word: "바다", means: "I will go to the sea tomorrow.", mixed: [2, 1, 3, 0] },
    ],
    mine: { say: "저는 어제 _ _.", words: [["자전거", "자전거를 탔어요"], ["피아노", "피아노를 쳤어요"], ["케이크", "케이크를 먹었어요"]] },
  },
  doing: {
    what: "에서 shows where you do something.",
    titles: ["What is it for?", "When do you need it?", "Which one is it?"],
    pieces: [
      { picture: "도서관", written: "도서관[에서]", means: "in the library" },
      { picture: "책", written: "책을", means: "a book" },
      { label: "action", written: "읽어요", means: "I read" },
    ],
    said: [
      "Read where? In the library! 에서 joins the end of the place.",
      "에 is for going to a place, or for what is there.",
      "에서 is for doing something there.",
      "에서 can also mean “from”: 호주에서 왔어요 (I'm from Australia).",
    ],
    when: ["Look at the action, and ask “do what there?”.", "If there's an answer, the place needs 에서."],
    examples: [
      ["공부해요", "Do what there?", "Study!", "학교[에서] 공부해요."],
      ["집", "Do what there?", "Nothing yet. I go there.", "집[에] 가요."],
      ["침대", "Do what there?", "Nothing. It's just there.", "방[에] 있어요."],
    ],
    except: "Clock times have 에: 두 시에. But 어제, 오늘, 지금 and 내일 don't.",
    which: "Look at the action. The bottom letter doesn't matter.",
    cards: [
      ["병원", "Go, be, or a time", "병원[에] 가요"],
      ["운동장", "Do something", "운동장[에서] 놀아요"],
    ],
    strip: ["Go, be, or a time → [에]", "Do something → [에서]"],
    asks: {
      circle: "Circle the right one.",
      write: "Write 에 or 에서 in each box.",
      order: "Write the words in order. The action goes last.",
      mine: "Where do you play? Choose one, or write your own.",
    },
    circle: [
      { means: "I play in the park.", word: "공원", of: ["공원에", "공원에서"] },
      { means: "I go to the shop.", word: "가게", of: ["가게에", "가게에서"] },
      { means: "I cook in the kitchen.", word: "부엌", of: ["부엌에서", "부엌에"] },
      { means: "There's a clock in the room.", word: "시계", of: ["방에서", "방에"] },
    ],
    room: 22,
    write: [
      { say: "식당[에서] 먹어요.", word: "식당", means: "I eat at a restaurant." },
      { say: "공항[에] 가요.", word: "공항", means: "I go to the airport." },
      { say: "섬[에] 가요.", word: "섬", means: "I go to an island." },
      { say: "바다[에서] 놀아요.", word: "바다", means: "I play at the sea." },
      { say: "숲[에서] 걸어요.", word: "숲", means: "I walk in the forest." },
      { say: "동물원[에] 가요.", word: "동물원", means: "I go to the zoo." },
    ],
    order: [
      { say: "책상에서 숙제를 해요.", word: "책상", means: "I do homework at my desk.", mixed: [2, 0, 1] },
      { say: "저는 시장에 가요.", word: "시장", means: "I go to the market.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ [] 놀아요.", words: ["집", "학교", "운동장", "놀이공원"] },
  },
  not: {
    what: "안 means “don't” or “not”. 못 means “can't”.",
    titles: ["What is it for?", "When do you use each one?", "When don't you use them?"],
    pieces: [
      { picture: "오이", written: "오이를", means: "cucumber" },
      { written: "[안]", means: "don't" },
      { label: "action", written: "먹어요", means: "eat" },
    ],
    said: [
      "안 and 못 go just before the action. The action still goes last.",
      "안: you choose not to, or it just isn't happening.",
      "못: something stops you, or you don't know how.",
    ],
    when: ["Ask “is it that they don't, or that they can't?”."],
    examples: [
      ["커피", "Don't want it?", "I don't drink it.", "커피를 [안] 마셔요."],
      ["저는 땅콩을 못 먹어요.", "Allergic?", "I can't eat them.", "땅콩을 [못] 먹어요."],
      ["커요", "What is it like?", "It can only be 안.", "[안] 커요."],
    ],
    except: [
      "안 goes just before 해요: 축구를 안 해요.",
      "못 can do that too, if something stops you: 축구를 못 해요.",
      "If you don't know how, it's one word: 축구를 못해요. They sound the same.",
    ],
    how: [
      "Some words have an opposite of their own.",
      "있어요 (there is, have) → 없어요",
      "알아요 (know) → 몰라요",
      "이에요 or 예요 (is) → 이 or 가, then 아니에요: 곰이 아니에요.",
    ],
    strip: ["Don't, or isn't → [안]", "Can't → [못]"],
    asks: {
      circle: "Circle the right one.",
      write: "Write 안 or 못 in each box.",
      order: "Write the words in order. 안 or 못 goes before the action.",
      mine: "What don't you eat, or can't you eat? Write 안 or 못.",
    },
    circle: [
      { means: "Fish can't walk.", word: "물고기", of: ["안 걸어요", "못 걸어요"] },
      { means: "I don't wear a hat.", word: "모자", of: ["안 써요", "못 써요"] },
      { means: "The baby can't read.", word: "아기는 책을 못 읽어요.", of: ["못 읽어요", "안 읽어요"] },
      { means: "The cat isn't sleeping.", word: "고양이가 안 자요.", of: ["못 자요", "안 자요"] },
    ],
    room: 12,
    write: [
      { say: "치마를 [안] 입어요.", word: "치마", means: "I don't wear skirts." },
      { say: "자전거를 [못] 타요.", word: "저는 자전거를 못 타요.", means: "I can't ride a bike." },
      { say: "우유를 [못] 마셔요.", word: "우유", means: "I can't drink milk." },
      { say: "라면을 [안] 먹어요.", word: "라면", means: "I don't eat instant noodles." },
      { say: "피아노를 [못] 쳐요.", word: "피아노", means: "I can't play the piano." },
      { say: "라디오를 [안] 들어요.", word: "라디오", means: "I don't listen to the radio." },
    ],
    order: [
      { say: "저는 케이크를 안 먹어요.", word: "저는 케이크를 안 먹어요.", means: "I don't eat cake.", mixed: [3, 0, 2, 1] },
      { say: "돼지는 못 날아요.", word: "돼지는 못 날아요.", means: "Pigs can't fly.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ [] 먹어요.", words: [["버섯", "버섯을"], ["피자", "피자를"], ["치즈", "치즈를"], ["바나나", "바나나를"]] },
  },
  why: {
    what: "서 gives the reason. It's like “because” or “so”.",
    titles: ["What is it for?", "When do you need it?", "How do you make it?"],
    pieces: [
      { picture: "추워요", written: "추워[서]", means: "it's cold, so" },
      { picture: "코트", written: "코트를", means: "a coat" },
      { label: "action", written: "입어요", means: "I wear" },
    ],
    said: [
      "In a Korean sentence, the reason goes before the action.",
      "If someone asks 왜요? (why?), you can say only the reason.",
      "Then it ends the sentence, so it's 서요: 재미있어서요 (because it's fun).",
    ],
    when: ["Ask “why?”. The answer gets 서 or 서요."],
    examples: [
      ["아파요", "Why go to hospital?", "I'm sick.", "아파[서] 병원에 가요."],
      ["더워요", "Why drink water?", "It's hot.", "더워[서] 물을 마셔요."],
      ["고양이", "Why like cats?", "They're cute.", "귀여워[서요]."],
    ],
    except: [
      "Don't use 서 to tell someone to do something, or for “let's”. Use 니까:",
      "추우니까 코트를 입으세요. (It's cold, so put on a coat.)",
    ],
    how: [
      "Take off 요, then add 서.",
      "추워요 → 추워서       맛있어요 → 맛있어서       가요 → 가서",
      "이에요 turns into 이라서: 생일이에요 → 생일이라서.",
      "예요 turns into 라서: 친구예요 → 친구라서.",
      "If it already happened, change only the last action:",
      "어제 추워서 코트를 입었어요. (It was cold, so I wore a coat.)",
    ],
    strip: ["In the middle → 추워[서]", "At the end → 추워[서요]"],
    asks: {
      circle: "Circle the right one.",
      write: "Turn the words in brackets into the reason.",
      order: "Write the words in order. The reason goes first.",
      mine: "What do you like, and why? Choose one, or write your own.",
    },
    circle: [
      { means: "I'm hungry, so I eat bread.", word: "빵", of: ["배고파서", "배고파요"] },
      { means: "Tell a teacher: Because it's fun.", word: "축구", of: ["재미있어서요", "재미있어서"] },
      { means: "I'm sleepy, so I sleep.", word: "졸려요", of: ["졸려요", "졸려서"] },
      { means: "It was hot, so I swam.", word: "수영해요", of: ["더워서", "더웠어서"] },
    ],
    room: 28,
    write: [
      { say: "[추워서] 코트를 입어요.", word: "코트", means: "I wear a coat. (추워요)" },
      { say: "[아파서] 병원에 가요.", word: "병원", means: "I'm going to hospital. (아파요)" },
      { say: "[매워서] 물을 마셔요.", word: "물", means: "I'm drinking water. (매워요)" },
      { say: "[맛있어서] 많이 먹어요.", word: "딸기", means: "I eat lots. (맛있어요)" },
      { say: "[무서워서] 울어요.", word: "무서워요", means: "I'm crying. (무서워요)" },
      { say: "[재미있어서] 웃어요.", word: "만화책", means: "I'm laughing. (재미있어요)" },
    ],
    order: [
      { say: "눈이 와서 장갑을 껴요.", word: "장갑", means: "It's snowing, so I wear gloves.", mixed: [3, 1, 0, 2] },
      { say: "친구가 와서 기뻐요.", word: "친구", means: "My friend came, so I'm happy.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ 좋아해요. _ .", words: [["강아지", "강아지를, 귀여워서요"], ["케이크", "케이크를, 맛있어서요"]] },
  },
};
const sentenceHomeworkWords = work => [
  ...new Set([
    ...work.pieces.map(p => p.word || p.picture).filter(Boolean),
    ...work.examples.map(([word]) => word),
    ...(work.forms || []),
    ...(work.cards || []).map(([word]) => word),
    ...work.circle.flatMap(q => (q.of ? [q.word] : q.slice(1))),
    ...[...work.write, ...work.order].map(q => q.pic || q.word),
    ...work.mine.words.flatMap(w => (Array.isArray(w) ? (w[0] ? [w[0]] : []) : [w])),
  ]),
];

// pics: each word, with its picture as im. Returns a function for each page, like the other worksheets.
function sentenceHomeworkPages(id, pics) {
  const lesson = SENTENCE_LESSONS[id],
    work = SENTENCE_HOMEWORK[id],
    FORMS = ["Bottom letter", "No bottom letter"],
    [whatFor, whenNeeded, whichOne] = work.titles || ["What is it for?", "When do you need it?", "Which one is it?"];
  const tools = x => {
    const { rounded, heading } = homeworkTools(x);
    const widthOf = (text, size, weight = 700) => {
      x.font = `${weight} ${size}px ${KR}`;
      return x.measureText(text).width;
    };
    const tagWidth = (text, S) => Math.max(S, widthOf(text, S * 0.68) + S * 0.32);
    // These give where they end.
    const tag = (text, left, cy, S) => {
      const W = tagWidth(text, S);
      rounded(left, cy - S / 2, W, S, 1.6, "#222");
      x.mid(text, left + W / 2, cy, S * 0.68, { color: "#fff", weight: 700 });
      return left + W;
    };
    const words = (text, left, cy, size) => {
      x.put(text, left, cy + size * 0.36, size, { weight: 700 });
      return left + widthOf(text, size);
    };
    const tagged = (word, left, cy, size) => tag(littleWord(lesson, word), words(word, left, cy, size) + 0.8, cy, size * 1.3);
    const title = (text, y) => x.put(text, 14, y, 5.8, { weight: 700 }),
      say = (text, y) => x.put(text, 14, y, 5, { width: 182 }),
      // many: how many there are, as small copies of the same picture.
      drawing = (word, left, top, S, many = 1) => {
        const across = Math.ceil(Math.sqrt(many)),
          size = S / across;
        for (let i = 0; i < many; i++) x.pic(pics[word], left + (i % across) * size, top + ((i / across) | 0) * size, size);
      };
    // Words with some in brackets, which are white on black. They're drawn smaller if there isn't room.
    const marksWidth = (text, size) => inPieces(text).reduce((sum, t, i) => sum + (i % 2 ? tagWidth(t, size * 1.3) + 1.6 : widthOf(t, size)), 0);
    const marks = (text, left, cy, size, room = 182, middle = false) => {
      while (marksWidth(text, size) > room) size -= 0.1;
      let at = middle ? left - marksWidth(text, size) / 2 : left;
      inPieces(text).forEach((t, i) => (at = i % 2 ? tag(t, at + 0.8, cy, size * 1.3) + 0.8 : words(t, at, cy, size)));
    };
    return { marks, rounded, heading, widthOf, tagWidth, tag, words, tagged, title, say, drawing };
  };
  const explains = () => {
    const x = newPage(lesson.name, "", lessonLink(id), false),
      { rounded, marks, words, tagged, tag, widthOf, tagWidth, title, say, drawing } = tools(x);
    rounded(14, 28, 182, 13, 4, "#f0f0f0");
    x.mid(work.what, 105, 34.5, 5.6, { weight: 700, width: 174 });
    title(whatFor, 51);
    const W = 42;
    work.pieces.forEach(({ word, picture = word, label, written, means }, i) => {
      const left = 105 - (work.pieces.length * (W + 4) - 4) / 2 + i * (W + 4),
        middle = left + W / 2,
        up = picture || label ? 0 : 9; // with nothing above them, the words go in the middle
      rounded(left, 55, W, 37, 4, "#fff", "#222");
      if (label) x.mid(label, middle, 65.5, 5, { color: "#333" });
      if (picture) drawing(picture, middle - 9, 56.5, 18);
      if (word) {
        const size = lesson.pair[0].length > 1 ? 6.6 : 8;
        tagged(word, middle - (widthOf(word, size) + 0.8 + tagWidth(littleWord(lesson, word), size * 1.3)) / 2, 80, size);
      } else if (written.includes("[")) marks(written, middle, 80 - up, 7, W - 4, true);
      else x.mid(written, middle, 80 - up, 8, { weight: 700 });
      x.mid(means, middle, 88.5 - up, 5, { color: "#333" });
    });
    let y = 100;
    for (const line of work.said) {
      say(line, y);
      y += 7.5;
    }
    title(whenNeeded, (y += 4));
    for (const line of work.when) say(line, (y += 7.75));
    y += 3;
    for (const [word, asks, answer, sentence] of work.examples) {
      drawing(word, 16, y, 15);
      x.put(asks, 37, y + 9.4, 5.2, { weight: 700 });
      const from = Math.max(75, 40 + widthOf(asks, 5.2));
      x.put(answer, from, y + 9.4, 5, { width: 133 - from });
      if (sentence.word) {
        const end = tagged(sentence.word, 136, y + 7.5, 7);
        if (sentence.rest) words(sentence.rest, end + 2.6, y + 7.5, 7);
        else words(".", end + 0.8, y + 7.5, 7);
      }
      else marks(sentence, 136, y + 7.5, 7, 60);
      y += 15.5;
    }
    const notes = [work.except].flat();
    for (const [i, line] of notes.entries()) say(line, y + 4.5 + i * 7.3);
    title(whichOne, (y += 7.7 + notes.length * 7.3));
    for (const [i, line] of (work.how || [work.which]).entries()) say(line, y + 8 + i * 7.3);
    const across = 186 / work.cards?.length;
    work.cards?.forEach(([word, label, text], i) => {
      const left = 14 + i * across,
        top = y + 11;
      rounded(left, top, across - 4, 25, 4, "#fff", "#222");
      drawing(word, left + 3, top + 3.5, 18);
      x.put(label, left + 24, top + 9, 5, { weight: 700, width: across - 29 });
      marks(text, left + 24, top + 17.5, 7, across - 29);
    });
    work.forms?.forEach((word, i) => {
      const left = 14 + i * 93,
        top = y + 11;
      rounded(left, top, 89, 25, 4, "#fff", "#222");
      drawing(word, left + 4, top + 3.5, 18);
      x.put(FORMS[i], left + 27, top + 9, 5, { weight: 700 });
      tag(littleWord(lesson, word), words(`${word} +`, left + 27, top + 17.5, 7) + 3, top + 17.5, 9);
    });
    return x;
  };
  const asks = () => {
    const x = newPage(lesson.name, lesson.pair?.length === 2 && lesson.pair.every(form => /^[가-힣]+$/.test(form)) ? `The first page explains ${lesson.pair.join(" and ")}.` : "The first page explains it.", lessonLink(id)),
      { rounded, heading, marks, tag, widthOf, drawing } = tools(x);
    // Where the little word is written. A long one has no guides, as they'd show how many syllables it has.
    const room = work.room || (lesson.pair[0].length > 1 ? 31 : 12),
      space = (left, top) => (room > 12 ? x.box(left, top, room, 12) : x.square(left, top, 12));
    rounded(14, 33, 182, 12, 4, "#f0f0f0");
    if (work.strip) {
      const strip = [work.strip].flat();
      strip.forEach((text, i) => marks(text, 14 + (182 * (i + 0.5)) / strip.length, 39, 5.2, 176 / strip.length, true));
    } else lesson.pair.forEach((little, i) => {
      const text = `${FORMS[i]} →`,
        left = [27, 110][i];
      x.put(text, left, 40.8, 5.2, { weight: 700 });
      tag(little, left + widthOf(text, 5.2) + 3, 39, 8.5);
    });
    heading(work.asks.circle, 52);
    work.circle.forEach((q, i) => {
      const left = 14 + (i % 2) * 93,
        top = 58 + ((i / 2) | 0) * 35,
        [means, ...words] = q.of ? [q.means] : q;
      rounded(left, top, 89, 32.5, 4, "#fff", "#999");
      if (q.of) {
        drawing(q.word, left + 7, top + 9, 21, q.many);
        q.of.forEach((text, n) => x.mid(text, left + 59, top + 13.5 + n * 11.5, 7, { weight: 600 }));
      }
      x.mid(means, left + 44.5, top + 5, 5, { weight: 600, width: 84 });
      words.forEach((word, n) => {
        const middle = left + 23 + n * 43;
        drawing(word, middle - 8, top + 8.5, 16);
        x.mid(word, middle, top + 28.3, 6, { weight: 600 });
      });
    });
    heading(work.asks.write || `Write ${lesson.pair.join(" or ")} in each box.`, 133);
    work.write.forEach(({ say, word, pic, many, rest, means }, i) => {
      const [before, little, after] = say ? inPieces(say) : [word, littleWord(lesson, word), rest ? " " + rest : "."];
      let size = 7;
      while (widthOf(before + after, size, 600) + room > 65) size -= 0.1;
      const left = 14 + (i % 2) * 93,
        top = 139 + ((i / 2) | 0) * 18.5,
        at = left + 20 + (before ? widthOf(before.trim(), size, 600) + 1.5 : 0);
      drawing(pic || word, left, top, 16, many);
      x.put(before.trim(), left + 20, top + 8.3, size, { weight: 600 });
      space(at, top - 0.3);
      if (!i) x.mid(little, at + room / 2, top + 5.7, little.length > 3 ? 7 : 9, { color: "#777" });
      x.put(after.trim(), at + room + (after.startsWith(" ") ? 2.5 : 1), top + 8.3, size, { weight: 600 });
      x.put(means, left + 20, top + 16.6, 4.5, { color: "#333", width: 68 });
    });
    heading(work.asks.order, 201);
    work.order.forEach((q, i) => {
      const left = 14 + i * 93,
        words = sentenceOf(lesson, q).replace(".", "").split(" ");
      drawing(q.pic || q.word, left, 207, 14, q.many);
      let size = 5.4;
      while (words.reduce((sum, w) => sum + widthOf(w, size, 600) + 6, -2) > 72) size -= 0.1;
      x.put(q.means, left + 17, 212, 4.6, { color: "#333" });
      let at = left + 17;
      for (const n of q.mixed) {
        const W = widthOf(words[n], size, 600) + 4;
        rounded(at, 214, W, 8, 2, "#f0f0f0");
        x.mid(words[n], at + W / 2, 218, size, { weight: 600 });
        at += W + 2;
      }
      x.line(left, 234, left + 88, 234, "#777");
    });
    heading(work.asks.mine, 243);
    work.mine.words.forEach((w, i, all) => {
      const [word, written] = Array.isArray(w) ? w : [w, w],
        left = 14 + i * (all.length === 4 ? 40 : 160 / all.length);
      if (word) drawing(word, left, 249, 11);
      x.put(written, left + (word ? 13 : 0), 256.5, 5.6, { weight: 600 });
    });
    if (work.mine.say) {
      let at = 14;
      for (const part of work.mine.say.split(/(_|\[\])/)) {
        const text = part.trim(),
          wide = work.mine.space || room;
        if (part === "_") x.line(at, 273, (at += 33), 273, "#777"), (at += 2);
        else if (part === "[]") {
          wide > 12 ? x.box(at, 262, wide, 12) : x.square(at, 262, 12);
          at += wide + 1;
        } else if (text) {
          if (part.startsWith(" ")) at += 1.5;
          x.put(text, at, 272, 7, { weight: 600 });
          at += widthOf(text, 7, 600) + 3;
        }
      }
      return x;
    }
    x.put(work.mine.before, 14, 272, 7, { weight: 600 });
    x.line(31, 273, 62, 273, "#777");
    space(64, 262);
    x.put(work.mine.rest || ".", 64 + room + (work.mine.rest ? 3 : 1), 272, 7, { weight: 600 });
    return x;
  };
  return [explains, asks];
}
