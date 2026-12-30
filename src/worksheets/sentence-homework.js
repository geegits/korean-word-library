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
      ["자요", "Sleep what?", "You don't sleep a thing.", "자요."],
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
  asking: {
    what: "In Korean, you can ask a question with the same words.",
    titles: ["What is it for?", "When do you ask like this?", "How do you do it?"],
    pieces: [
      { picture: "아기가 자요", written: "아기가", means: "the baby" },
      { label: "action", written: "자요[?]", means: "is sleeping?" },
    ],
    said: [
      "To ask, English moves “is” to the front. Korean doesn't move anything.",
      "아기가 자요. (The baby is sleeping.)",
      "아기가 자요? (Is the baby sleeping?)",
    ],
    when: ["Ask like this when the answer is yes (네) or no (아니요)."],
    examples: [
      ["토끼", "Is it a rabbit?", "네! (yes)", "토끼예요[?]"],
      ["강아지", "Is it a cat?", "아니요! (no)", "고양이예요[?]"],
      ["누구예요?", "Who is it?", "Yes or no isn't enough.", "[누구]예요?"],
    ],
    except: "For “who”, “what” and “where”, you need a question word too.",
    how: [
      "When you say it, let your voice go up at the end.",
      "When you write it, put a question mark at the end.",
      "The words and their order stay the same.",
      "Read these aloud. Can someone tell which one is asking?",
      "커요. (It's big.)       커요? (Is it big?)",
    ],
    strip: ["Telling → 커요[.]", "Asking → 커요[?]"],
    asks: {
      circle: "Circle the right one.",
      write: "Is it telling or asking? Write . or ? in each box.",
      order: "Start with 아기가 or 오빠가. The action goes last.",
      mine: "Think of something. A friend writes a guess. Is it right?",
    },
    circle: [
      { means: "Is it a hat?", word: "모자", of: ["모자예요.", "모자예요?"] },
      { means: "The bus is coming.", word: "버스", of: ["버스가 와요.", "버스가 와요?"] },
      { means: "It's a butterfly.", word: "나비", of: ["나비예요?", "나비예요."] },
      { means: "Is it raining?", word: "비", of: ["비가 와요?", "비가 와요."] },
    ],
    write: [
      { say: "사자예요[?]", word: "사자", means: "Is it a lion?" },
      { say: "기차가 가요[.]", word: "기차", means: "The train is going." },
      { say: "포도예요[?]", word: "포도", means: "Are they grapes?" },
      { say: "아파요[?]", word: "아파요", means: "Are you sick?" },
      { say: "나무가 커요[.]", word: "나무", means: "The tree is big." },
      { say: "우리 누나예요[.]", word: "누나", means: "It's my older sister." },
    ],
    order: [
      { say: "아기가 우유를 마셔요?", word: "우유", means: "Is the baby drinking milk?", mixed: [2, 0, 1] },
      { say: "오빠가 피아노를 쳐요?", word: "피아노", means: "Does your brother play the piano?", mixed: [1, 2, 0] },
    ],
    mine: { say: "_예요 []", space: 12, words: ["딸기", "사과", "고양이", "피자"] },
  },
  who: {
    what: "누구 is “who”, 뭐 is “what” and 어디 is “where”.",
    titles: ["What is it for?", "When do you need it?", "Where does it go?"],
    pieces: [
      { picture: "아빠", written: "아빠는", means: "Dad" },
      { label: "place", written: "[어디]에", means: "to where" },
      { label: "action", written: "가요?", means: "is going?" },
    ],
    said: [
      "English puts “where” at the front of the sentence.",
      "In Korean, it goes where the answer will go.",
      "아빠는 어디에 가요?       아빠는 바다에 가요.",
    ],
    when: ["Think about what the answer will be."],
    examples: [
      ["할머니", "A person?", "Grandma!", "[누구]예요?"],
      ["모자", "A thing?", "A hat!", "[뭐]예요?"],
      ["시장", "A place?", "To the market!", "[어디]에 가요?"],
    ],
    except: "If the answer is yes or no, you don't need one: 모자예요?",
    how: [
      "Put the question word where the answer will go.",
      "The rest of the sentence stays in the same order.",
      "To ask who is doing something, 누구 and 가 turn into 누가:",
      "누가 자요? (Who is sleeping?)",
      "뭐 can ask about actions too: 뭐 해요? (What are you doing?)",
    ],
    strip: ["A person → [누구]", "A thing → [뭐]", "A place → [어디]"],
    asks: {
      circle: "Read the English. Circle the question.",
      write: "The picture is the answer. Write 누구, 뭐 or 어디.",
      order: "Start with 엄마는 or 우리 오빠는. The action goes last.",
      mine: "Ask about one of these. Use 뭐 or 어디.",
    },
    circle: [
      { means: "Who is it?", word: "아기", of: ["뭐예요?", "누구예요?"] },
      { means: "What is it?", word: "가위", of: ["뭐예요?", "누구예요?"] },
      { means: "Where are you going?", word: "공원", of: ["뭐 해요?", "어디에 가요?"] },
      { means: "Who is sleeping?", word: "자요", of: ["누가 자요?", "뭐 해요?"] },
    ],
    room: 20,
    write: [
      { say: "[누구]예요?", word: "형", means: "Who is it?" },
      { say: "[뭐]예요?", word: "피아노", means: "What is it?" },
      { say: "[어디]에 가요?", word: "가게", means: "Where are you going?" },
      { say: "[뭐]예요?", word: "바나나", means: "What is it?" },
      { say: "[누구]예요?", word: "언니", means: "Who is it?" },
      { say: "[어디]에 가요?", word: "바다", means: "Where are you going?" },
    ],
    order: [
      { say: "엄마는 어디에 가요?", word: "엄마", means: "Where is Mum going?", mixed: [1, 2, 0] },
      { say: "우리 오빠는 뭐 해요?", word: "오빠", means: "What is my older brother doing?", mixed: [2, 0, 3, 1] },
    ],
    mine: { say: "_ _ _?", words: [["친구", "친구는"], ["선생님", "선생님은"], ["강아지", "강아지는"]] },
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
      order: "Write the words in order. Start with 저는, then 방에.",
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
  have: {
    what: "있어요 is “there is” or “have”. 없어요 is the opposite.",
    titles: ["What is it for?", "When do you use each one?", "How do you use them?"],
    pieces: [
      { written: "저는", means: "I" },
      { picture: "강아지", written: "강아지가", means: "a puppy" },
      { label: "goes last", written: "[있어요]", means: "have" },
    ],
    said: [
      "English says “there is”, “I have” or “it is in”.",
      "Korean uses 있어요 for all of them.",
      "없어요 means there isn't one, or you don't have one.",
    ],
    when: ["Ask “is it there?” or “do they have it?”."],
    examples: [
      ["책", "Is it there?", "Yes!", "책이 [있어요]."],
      ["컵에 물이 없어요.", "Any water?", "No, it's empty.", "물이 [없어요]."],
      ["뱀", "Any legs?", "Not on a snake!", "다리가 [없어요]."],
    ],
    except: ["To say what something is, use 이에요 or 예요: 책이에요.", "To say it isn't like that, use 안: 안 커요 (It isn't big)."],
    how: [
      "The thing gets 이 or 가, not 을 or 를.",
      "With a bottom letter, it's 이: 책이 있어요.",
      "With no bottom letter, it's 가: 의자가 있어요.",
      "The place gets 에, and it can go first: 방에 침대가 있어요.",
      "없어요 is already the opposite, so it never needs 안.",
    ],
    strip: ["Yes, it's there → [있어요]", "No → [없어요]"],
    asks: {
      circle: "Circle the right one.",
      write: "Write 있어요 or 없어요 in each box.",
      order: "Start with 방에 or 저는. 있어요 or 없어요 goes last.",
      mine: "Do you have one? Choose one, and write 있어요 or 없어요.",
    },
    circle: [
      { means: "Rabbits have a tail.", word: "토끼", of: ["꼬리가 있어요", "꼬리가 없어요"] },
      { means: "There isn't any rice.", word: "그릇에 밥이 없어요.", of: ["밥이 있어요", "밥이 없어요"] },
      { means: "Fish don't have legs.", word: "물고기", of: ["다리가 없어요", "다리가 있어요"] },
      { means: "I have a hat.", word: "모자", of: ["모자가 없어요", "모자가 있어요"] },
    ],
    room: 28,
    write: [
      { say: "문이 [있어요].", word: "문", means: "There is a door." },
      { say: "빵이 [없어요].", word: "빵", means: "There isn't any bread." },
      { say: "눈이 [있어요].", word: "눈", means: "It has eyes." },
      { say: "가방이 [없어요].", word: "가방", means: "I don't have a bag." },
      { say: "연필이 [있어요].", word: "연필", means: "I have a pencil." },
      { say: "우유가 [없어요].", word: "우유", means: "There isn't any milk." },
    ],
    order: [
      { say: "방에 침대가 있어요.", word: "침대", means: "There's a bed in the room.", mixed: [2, 0, 1] },
      { say: "저는 자전거가 없어요.", word: "자전거", means: "I don't have a bike.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저는 _ [].", words: [["고양이", "고양이가"], ["공", "공이"], ["로봇", "로봇이"], ["퍼즐", "퍼즐이"]] },
  },
  isnt: {
    what: "이 or 가, then 아니에요, says what something isn't.",
    pieces: [
      { word: "곰", picture: "토끼", means: "a bear" },
      { label: "goes last", written: "아니에요", means: "it isn't" },
    ],
    said: [
      "English only adds “not”. Korean changes the whole ending:",
      "토끼예요. (It's a rabbit.)       곰이 아니에요. (It isn't a bear.)",
      "Write 아니에요, with 에 in the middle, not 예.",
      "아니요 looks almost the same, but it means “no”.",
    ],
    when: ["Use it to say someone has the wrong person or thing."],
    examples: [
      ["고양이", "A puppy?", "No, it's a cat!", { word: "강아지", rest: "아니에요." }],
      ["학생", "A teacher?", "No, a student!", { word: "선생님", rest: "아니에요." }],
      ["커요", "Is it small?", "Not a thing: use 안.", "[안] 작아요."],
    ],
    except: ["To say there isn't one, use 없어요: 책이 없어요.", "For actions, and what things are like, use 안: 안 자요, 안 커요."],
    which: "Look at the last syllable of the word before 아니에요.",
    forms: ["수박", "사과"],
    asks: {
      circle: "Circle the one that can have 아니에요.",
      write: "Write 이 or 가 in each box.",
      order: "Start with 저는 or 오늘은 제. 아니에요 goes last.",
      mine: "What aren't you? Choose one, or write your own.",
    },
    circle: [
      ["chair or eat?", "의자", "먹어요"],
      ["small or bus?", "작아요", "버스"],
      ["read or door?", "읽어요", "문"],
      ["doctor or sad?", "의사", "슬퍼요"],
    ],
    write: [
      { word: "공", pic: "달", rest: "아니에요.", means: "It isn't a ball." },
      { word: "나비", pic: "벌", rest: "아니에요.", means: "It isn't a butterfly." },
      { word: "말", pic: "소", rest: "아니에요.", means: "It isn't a horse." },
      { word: "포도", pic: "딸기", rest: "아니에요.", means: "It isn't grapes." },
      { word: "연필", pic: "붓", rest: "아니에요.", means: "It isn't a pencil." },
      { word: "코끼리", pic: "쥐", rest: "아니에요.", means: "It isn't an elephant." },
    ],
    order: [
      { before: "저는", word: "요리사", rest: "아니에요.", means: "I'm not a chef.", mixed: [1, 2, 0] },
      { before: "오늘은 제", word: "생일", rest: "아니에요.", means: "Today isn't my birthday.", mixed: [2, 0, 3, 1] },
    ],
    mine: { before: "저는", rest: "아니에요.", words: ["로봇", "아기", "용", "호랑이"] },
  },
  too: {
    what: "도 adds one more. It's like “too”.",
    titles: ["What is it for?", "When do you need it?", "Where does it go?"],
    pieces: [
      { written: "저[도]", means: "I, too" },
      { picture: "딸기", written: "딸기를", means: "strawberries" },
      { label: "goes last", written: "좋아해요", means: "like" },
    ],
    said: [
      "도 joins the word that you're adding. Move it, and the meaning changes.",
      "저도 딸기를 좋아해요: you like them, and so do I.",
      "저는 딸기도 좋아해요: I like apples, and strawberries too.",
    ],
    when: ["Ask “am I adding one more?”. That word gets 도."],
    examples: [
      ["고양이", "One more animal?", "The cat!", "고양이[도] 자요."],
      ["우유", "One more thing?", "Milk!", "우유[도] 마셔요."],
      ["시계", "One more place?", "The room!", "방에[도] 있어요."],
    ],
    except: "If nothing came before it, you don't need 도.",
    how: [
      "도 never changes. The bottom letter doesn't matter.",
      "It takes the place of 은, 는, 이, 가, 을 and 를:",
      "저는 → 저도       고양이가 → 고양이도       우유를 → 우유도",
      "It goes after 에 and 에서, which stay:",
      "방에 → 방에도       집에서 → 집에서도",
    ],
    strip: ["저는 → 저[도]", "우유를 → 우유[도]", "방에 → 방에[도]"],
    asks: {
      circle: "Which one is added? Circle the word that gets 도.",
      write: "Write the word in brackets with 도. Remember to keep 에.",
      order: "Write the words in order. Start with the one that's added.",
      mine: "A friend likes these. Do you like one too?",
    },
    circle: [
      ["Puppies sleep. Bears do too.", "강아지", "곰"],
      ["I draw a flower. I draw a tree too.", "나무", "꽃"],
      ["Mum sings. Dad sings too.", "엄마", "아빠"],
      ["I eat bread. I eat biscuits too.", "과자", "빵"],
    ],
    room: 26,
    write: [
      { say: "[수박도] 사요.", word: "수박", means: "I buy that too. (수박을)" },
      { say: "[아기도] 웃어요.", word: "아기", means: "The baby laughs too. (아기가)" },
      { say: "[형도] 걸어요.", word: "형", means: "My brother walks too. (형은)" },
      { say: "[물도] 마셔요.", word: "물", means: "I drink water too. (물을)" },
      { say: "[학교에도] 가요.", word: "학교", means: "I go to school too. (학교에)" },
      { say: "[나비도] 날아요.", word: "나비", means: "The butterfly flies too. (나비가)" },
    ],
    order: [
      { say: "저도 축구를 해요.", word: "축구", means: "I play soccer too.", mixed: [2, 0, 1] },
      { say: "누나도 책을 읽어요.", word: "누나", means: "My older sister reads a book too.", mixed: [1, 2, 0] },
    ],
    mine: { say: "저[] _ 좋아해요.", space: 12, words: [["피자", "피자를"], ["바다", "바다를"], ["토끼", "토끼를"], ["포도", "포도를"]] },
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
  with: {
    what: "와 or 과 is like “with”, or like “and” between two things.",
    pieces: [
      { word: "친구", means: "with my friend" },
      { label: "action", written: "놀아요", means: "I play" },
    ],
    said: [
      "English says “with” before the person. In Korean, 와 joins the end.",
      "It joins two things too. It goes on the first one:",
      "사과와 포도를 먹어요. (I eat apples and grapes.)",
      "When people chat, they often say 하고 for both: 친구하고 놀아요.",
    ],
    when: ["Ask “who are you with?” or “are there two things?”."],
    examples: [
      ["형", "Who with?", "My older brother!", { word: "형", rest: "놀아요." }],
      ["사과", "Two things?", "Apples and grapes!", "사과[와] 포도"],
      ["숟가락", "With a spoon?", "It's a tool: 으로.", "숟가락[으로]"],
    ],
    except: "To join two sentences, use 그리고, not 와 or 과.",
    which: "Look at the last syllable. It's the other way round from 은 and 는.",
    forms: ["남동생", "강아지"],
    asks: {
      circle: "Who is with you, or what comes first? Circle it.",
      order: "Start with 아빠와 or 여동생과. The action goes last.",
      mine: "Who do you play with? Choose one, or write your own.",
    },
    circle: [
      ["I go to the sea with Grandma.", "할머니", "바다"],
      ["I buy bread and milk.", "우유", "빵"],
      ["I go to school with my older sister.", "언니", "학교"],
      ["I eat strawberries and watermelon.", "수박", "딸기"],
    ],
    write: [
      { word: "엄마", rest: "가요.", means: "I go with Mum." },
      { word: "선생님", rest: "노래해요.", means: "I sing with my teacher." },
      { word: "책", rest: "공책", means: "a book and an exercise book" },
      { word: "커피", rest: "물", means: "coffee and water" },
      { word: "연필", rest: "지우개", means: "a pencil and an eraser" },
      { word: "모자", rest: "가방", means: "a hat and a bag" },
    ],
    order: [
      { word: "아빠", rest: "공원에 가요.", means: "I go to the park with Dad.", mixed: [2, 0, 1] },
      { word: "여동생", rest: "그림을 그려요.", means: "I draw with my younger sister.", mixed: [1, 2, 0] },
    ],
    mine: { before: "저는", rest: "놀아요.", words: ["친구", "고양이", "할아버지", "누나"] },
  },
  by: {
    what: "로 or 으로 says how you do something, or what you use.",
    pieces: [
      { word: "기차", means: "by train" },
      { label: "action", written: "가요", means: "I go" },
    ],
    said: [
      "English has “by”, “with” and “in” for this. Korean uses 로 or 으로:",
      "버스로 가요. (I go by bus.)",
      "연필로 그려요. (I draw with a pencil.)",
      "한국어로 말해요. (I speak in Korean.)",
    ],
    when: ["You can use 로 or 으로 to answer “how?” or “what do you use?”."],
    examples: [
      ["비행기", "How do you go?", "By plane!", { word: "비행기", rest: "가요." }],
      ["젓가락", "What do you use?", "Chopsticks!", { word: "젓가락", rest: "먹어요." }],
      ["친구", "With a person?", "Use 와 or 과.", "친구[와] 가요."],
    ],
    except: "If you walk, say 걸어서: 걸어서 학교에 가요.",
    which: "Look at the bottom letter. ㄹ is special. It takes 로: 연필로.",
    forms: ["붓", "택시"],
    asks: {
      circle: "Circle the one that says how.",
      order: "Start with 지수는 or 카메라로. The action goes last.",
      mine: "How do you get to school? If you walk, write 걸어서.",
    },
    circle: [
      ["I eat soup with a spoon.", "숟가락", "국"],
      ["I eat cake with a fork.", "케이크", "포크"],
      ["I go to the park by bus.", "버스", "공원"],
      ["I draw a flower with a pencil.", "꽃", "연필"],
    ],
    write: [
      { word: "손", rest: "만들어요.", means: "I make it with my hands." },
      { word: "배", rest: "가요.", means: "I go by boat." },
      { word: "색연필", rest: "그려요.", means: "I draw with coloured pencils." },
      { word: "블록", rest: "놀아요.", means: "I play with blocks." },
      { word: "풀", rest: "붙여요.", means: "I stick it with glue." },
      { word: "영어", rest: "말해요.", means: "I speak in English." },
    ],
    order: [
      { before: "지수는", word: "헬리콥터", rest: "가요.", means: "Jisu goes by helicopter.", mixed: [1, 2, 0] },
      { word: "카메라", rest: "사진을 찍어요.", means: "I take photos with a camera.", mixed: [2, 0, 1] },
    ],
    mine: { rest: "학교에 가요.", before: "", words: ["자동차", "자전거", "킥보드"] },
  },
  how: {
    what: "These words say how something happens, or how much.",
    titles: ["What is it for?", "When do you use each one?", "Where does it go?"],
    pieces: [
      { picture: "거북이", written: "거북이가", means: "the turtle" },
      { written: "[천천히]", means: "slowly" },
      { label: "action", written: "걸어요", means: "walks" },
    ],
    said: [
      "빨리 is “fast”, and 천천히 is “slowly”.",
      "아주 is “very”, 조금 is “a little” and 많이 is “a lot”.",
      "In Korean, they go before the action. The action still goes last.",
    ],
    when: ["Ask “how fast?”, “how big?” or “how much?”."],
    examples: [
      ["토끼가 빨리 뛰어요.", "How fast?", "빨리 or 천천히", "[빨리] 뛰어요."],
      ["코끼리는 아주 커요.", "How big?", "아주 or 조금", "[아주] 커요."],
      ["눈이 많이 와요.", "How much?", "많이 or 조금", "[많이] 와요."],
    ],
    except: "Sometimes 아주 and 많이 both work: 아주 좋아해요, 많이 좋아해요.",
    how: [
      "Put it just before the action, or what something's like.",
      "It never changes, and it doesn't need a little word.",
      "딸기를 아주 좋아해요. (I really like strawberries.)",
      "You can put two together: 아주 많이 먹어요.",
    ],
    strip: ["빨리: fast", "천천히: slowly", "아주: very", "조금: a little", "많이: a lot"],
    asks: {
      circle: "Circle the right one.",
      write: "Match the English. Write a word from the grey box.",
      order: "Start with 저는 학교에 or 곰이. The action goes last.",
      mine: "Choose an animal. Write what it's like, or how it moves.",
    },
    circle: [
      { means: "The rocket flies fast.", word: "로켓", of: ["빨리 날아요", "천천히 날아요"] },
      { means: "Ants are very small.", word: "개미", of: ["조금 작아요", "아주 작아요"] },
      { means: "I drink a little water.", word: "물을 조금 마셔요.", of: ["조금 마셔요", "많이 마셔요"] },
      { means: "The snail goes slowly.", word: "달팽이", of: ["빨리 가요", "천천히 가요"] },
    ],
    room: 24,
    write: [
      { say: "[많이] 자요.", word: "아기", means: "The baby sleeps a lot." },
      { say: "[빨리] 달려요.", word: "말", means: "The horse runs fast." },
      { say: "[아주] 예뻐요.", word: "꽃", means: "The flower is very pretty." },
      { say: "[조금] 먹어요.", word: "치즈", means: "I eat a little." },
      { say: "[천천히] 읽어요.", word: "책", means: "I read slowly." },
      { say: "[아주] 길어요.", word: "뱀", means: "The snake is very long." },
    ],
    order: [
      { say: "저는 학교에 빨리 가요.", word: "학교", means: "I go to school quickly.", mixed: [3, 1, 0, 2] },
      { say: "곰이 많이 먹어요.", word: "곰", means: "The bear eats a lot.", mixed: [1, 2, 0] },
    ],
    mine: { say: "_ _ _.", words: [["기린", "기린은"], ["돼지", "돼지는"], ["고양이", "고양이는"], ["나비", "나비는"]] },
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
  please: {
    what: "세요 or 으세요 tells someone what to do, politely.",
    titles: ["What is it for?", "When do you need it?", "How do you make it?"],
    pieces: [
      { picture: "문", written: "문을", means: "the door" },
      { picture: "닫다", written: "닫[으세요]", means: "please close" },
    ],
    said: [
      "English adds “please”. In Korean, the end of the action changes.",
      "문을 닫아요 is “I close the door”.",
      "문을 닫으세요 is “Please close the door”.",
    ],
    when: ["Use it to be polite when you tell or invite someone."],
    examples: [
      ["읽어요", "A teacher?", "To the class", "책을 읽[으세요]."],
      ["선생님, 여기 앉으세요.", "You?", "To a visitor", "여기 앉[으세요]."],
      ["친구", "To a friend?", "앉아요 → 앉아", "여기 앉아."],
    ],
    except: ["Never use it about yourself: 저는 책을 읽어요.", "Eating and sleeping have their own: 드세요, 주무세요."],
    how: [
      "Take 다 off the dictionary word, then look for a bottom letter.",
      "With a bottom letter, add 으세요: 앉다 → 앉으세요.",
      "With no bottom letter, add 세요: 보다 → 보세요.",
      "If it's ㄹ, take it off, then add 세요: 만들다 → 만드세요.",
      "A few are different: 듣다 → 들으세요, 걷다 → 걸으세요.",
    ],
    strip: ["앉다 → 앉[으세요]", "보다 → 보[세요]", "만들다 → 만드[세요]"],
    asks: {
      circle: "Circle the right one.",
      write: "Be polite! Change the word in brackets.",
      order: "Start with 모두 or 그림을. The action goes last.",
      mine: "You're the teacher! What do you say? Write one, or your own.",
    },
    circle: [
      { means: "Please sit. (앉다)", word: "앉다", of: ["앉으세요", "앉세요"] },
      { means: "Please look. (보다)", word: "보세요", of: ["보으세요", "보세요"] },
      { means: "Please wash them. (씻다)", word: "손", of: ["씻으세요", "씻세요"] },
      { means: "Please make it. (만들다)", word: "쿠키", of: ["만들으세요", "만드세요"] },
    ],
    room: 28,
    write: [
      { say: "코트를 [입으세요].", word: "코트", means: "Please put on a coat. (입다)" },
      { say: "버스를 [타세요].", word: "버스", means: "Please get on the bus. (타다)" },
      { say: "신발을 [신으세요].", word: "신어요", means: "Please put on shoes. (신다)" },
      { say: "이름을 [쓰세요].", word: "이름", means: "Please write your name. (쓰다)" },
      { say: "공을 [잡으세요].", word: "공", means: "Please catch the ball. (잡다)" },
      { say: "창문을 [여세요].", word: "창문", means: "Please open it. (열다)" },
    ],
    order: [
      { say: "모두 줄을 서세요.", word: "줄 서세요", means: "Everyone, please line up.", mixed: [2, 0, 1] },
      { say: "그림을 크게 그리세요.", word: "그림", means: "Please draw a big picture.", mixed: [1, 2, 0] },
    ],
    mine: { say: "_ _.", words: [["손 드세요", "손 드세요"], ["일어나세요", "일어나세요"], ["들으세요", "잘 들으세요"]] },
  },
  give: {
    what: "주세요 asks for a thing, or for some help.",
    titles: ["What is it for?", "When do you need it?", "How do you ask?"],
    pieces: [
      { picture: "문을 열어 주세요.", written: "문을", means: "the door" },
      { label: "action", written: "열어", means: "open" },
      { label: "goes last", written: "[주세요]", means: "please, for me" },
    ],
    said: [
      "주세요 comes from 주다, “to give”.",
      "문을 여세요 tells someone: “Please open the door.”",
      "문을 열어 주세요 asks them to help: “Please open it for me.”",
    ],
    when: ["Ask “do I want something from them?”."],
    examples: [
      ["물", "A thing?", "Some water!", "물 [주세요]."],
      ["책", "Some help?", "Read it to me!", "읽어 [주세요]."],
      ["우유", "Only saying it?", "No 주세요.", "우유를 마셔요."],
    ],
    except: "To a close friend, you can say 줘: 물 줘.",
    how: [
      "For a thing, say what it is, then 주세요: 빵 주세요.",
      "If you say how many, that goes in the middle: 만두 두 개 주세요.",
      "For help, start with a word like 읽어요. Take off 요:",
      "그려요 → 그려 주세요       읽어요 → 읽어 주세요",
      "도와주세요 (“please help me”) is one word.",
    ],
    strip: ["A thing → 빵 [주세요]", "Help: 읽어요 → 읽어 [주세요]"],
    asks: {
      circle: "Circle the right one.",
      write: "Ask for help! Change the word in brackets.",
      order: "Start with 만두 or 이 가방을. 주세요 goes last.",
      mine: "You're at a shop. What do you ask for? Write it with 주세요.",
    },
    circle: [
      { means: "You want some bread.", word: "빵", of: ["빵 주세요", "빵 먹어요"] },
      { means: "Please speak.", word: "천천히 말해 주세요", of: ["말해 주세요", "말해요 주세요"] },
      { means: "Please draw it for me.", word: "그려요", of: ["그려 주세요", "그리다 주세요"] },
      { means: "You're only eating it.", word: "떡국", of: ["떡국을 먹어요", "떡국 주세요"] },
    ],
    room: 38,
    write: [
      { say: "문을 [닫아 주세요].", word: "닫다", means: "Please close it. (닫아요)" },
      { say: "창문을 [열어 주세요].", word: "창문", means: "Please open it. (열어요)" },
      { say: "사진을 [찍어 주세요].", word: "사진", means: "Please take a photo. (찍어요)" },
      { say: "편지를 [써 주세요].", word: "써요", means: "Please write a letter. (써요)" },
      { say: "공을 [잡아 주세요].", word: "공", means: "Please catch the ball. (잡아요)" },
      { say: "카드를 [읽어 주세요].", word: "카드", means: "Please read the card. (읽어요)" },
    ],
    order: [
      { say: "만두 두 개 주세요.", word: "만두 두 개 주세요.", means: "Two dumplings, please.", mixed: [3, 1, 0, 2] },
      { say: "이 가방을 들어 주세요.", word: "가방", means: "Please hold this bag for me.", mixed: [2, 0, 3, 1] },
    ],
    mine: { say: "_ _.", words: ["아이스크림", "과자", "사과", "딸기"] },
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
      order: "Write the words in order. Start with 저는, then 내일.",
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
  want: {
    what: "고 싶어요 says what you want to do.",
    titles: ["What is it for?", "When do you use each one?", "How do you make it?"],
    pieces: [
      { written: "저는", means: "I" },
      { picture: "바다", written: "바다에", means: "to the sea" },
      { label: "action", written: "가[고 싶어요]", means: "want to go" },
    ],
    said: [
      "English says “want to” before the action.",
      "In Korean, 고 싶어요 goes after the action.",
      "For someone else's wish, it changes to 고 싶어 해요.",
    ],
    when: ["Ask “who wants it?”."],
    examples: [
      ["그려요", "Me?", "I want to draw.", "그리[고 싶어요]."],
      ["지수는 춤을 추고 싶어 해요.", "Someone else?", "Jisu wants to dance.", "추[고 싶어 해요]."],
      ["물", "Asking for it?", "Use 주세요.", "물 [주세요]."],
    ],
    except: ["It goes on an action. If you want a thing, say what you'd do:", "인형을 사고 싶어요. (I want to buy a soft toy.)"],
    how: [
      "Take 다 off the dictionary word, then add 고 싶어요.",
      "가다 → 가고 싶어요       먹다 → 먹고 싶어요",
      "The bottom letter doesn't matter, not even ㄹ:",
      "놀다 → 놀고 싶어요       만들다 → 만들고 싶어요",
      "To say what you want to be, use 되고 싶어요.",
    ],
    strip: ["Me → 가[고 싶어요]", "Someone else → 가[고 싶어 해요]"],
    asks: {
      circle: "Circle the right one.",
      write: "What do you want to do? Change the word in brackets.",
      order: "Start with 저는. 싶어요 goes last.",
      mine: "What do you want to be? Choose one, or write your own.",
    },
    circle: [
      { means: "I want to ride a bike.", word: "자전거", of: ["타고 싶어요", "타요 싶어요"] },
      { means: "Jisu wants to eat bread.", word: "빵", of: ["먹고 싶어요", "먹고 싶어 해요"] },
      { means: "I want to watch. (보다)", word: "영화를 봐요", of: ["봐고 싶어요", "보고 싶어요"] },
      { means: "My sister wants to wear it.", word: "반지", of: ["끼고 싶어 해요", "끼고 싶어요"] },
    ],
    room: 38,
    write: [
      { say: "책을 [읽고 싶어요].", word: "책", means: "I want to read. (읽다)" },
      { say: "우유를 [마시고 싶어요].", word: "우유", means: "I want to drink milk. (마시다)" },
      { say: "한복을 [입고 싶어요].", word: "한복", means: "I want to wear a hanbok. (입다)" },
      { say: "산에 [가고 싶어요].", word: "산", means: "I want to go. (가다)" },
      { say: "쿠키를 [만들고 싶어요].", word: "쿠키", means: "I want to make them. (만들다)" },
      { say: "장구를 [치고 싶어요].", word: "장구", means: "I want to play it. (치다)" },
    ],
    order: [
      { say: "저는 동물원에 가고 싶어요.", word: "동물원", means: "I want to go to the zoo.", mixed: [3, 1, 0, 2] },
      { say: "저는 친구와 놀고 싶어요.", word: "친구", means: "I want to play with my friend.", mixed: [2, 0, 3, 1] },
    ],
    mine: { say: "저는 _ 되고 [].", space: 24, words: [["요리사", "요리사가"], ["의사", "의사가"], ["소방관", "소방관이"]] },
  },
  shall: {
    what: "래요? invites someone, or offers them something.",
    titles: ["What is it for?", "When do you need it?", "How do you make it?"],
    pieces: [
      { picture: "같이 놀아요", written: "같이", means: "together" },
      { label: "action", written: "[놀래요]?", means: "want to play?" },
    ],
    said: [
      "세요 tells someone what to do. 래요? lets them choose.",
      "To say yes, you can say 네, 좋아요 (Yes, sounds good).",
      "To say no, you can say 아니요, 괜찮아요 (No, I'm okay).",
    ],
    when: ["Ask “am I giving them a choice?”."],
    examples: [
      ["같이 축구를 할래요?", "Together?", "Soccer!", "축구를 [할래요]?"],
      ["물", "Offering?", "Some water!", "물 [마실래요]?"],
      ["딸기", "Finding out?", "Just ask.", "딸기를 좋아해요?"],
    ],
    except: ["With a friend, you can leave out 요: 같이 놀래?", "To show respect, change 세요 to 실래요: 여기 앉으실래요?"],
    how: [
      "Take 다 off the dictionary word, then look for a bottom letter.",
      "With a bottom letter, add 을래요: 먹다 → 먹을래요?",
      "With no bottom letter, put ㄹ there: 가다 → 갈래요?",
      "If it's already ㄹ, just add 래요: 놀다 → 놀래요?",
      "A few are different: 듣다 → 들을래요?",
    ],
    strip: ["먹다 → 먹[을래요]?", "가다 → [갈래요]?", "놀다 → 놀[래요]?"],
    asks: {
      circle: "Circle the right one.",
      write: "Invite a friend! Change the word in brackets.",
      order: "Start with 우리 같이 or 이. The action goes last.",
      mine: "Invite a friend to do something. Choose one, or your own.",
    },
    circle: [
      { means: "Want to sit here? (앉다)", word: "앉다", of: ["앉래요?", "앉을래요?"] },
      { means: "Want to ride bikes? (타다)", word: "자전거", of: ["탈래요?", "타을래요?"] },
      { means: "Want to make some? (만들다)", word: "쿠키", of: ["만들을래요?", "만들래요?"] },
      { means: "Want to buy one? (사다)", word: "인형", of: ["살래요?", "사래요?"] },
    ],
    room: 30,
    write: [
      { say: "빵을 [먹을래요]?", word: "빵", means: "Want some bread? (먹다)" },
      { say: "그림을 [그릴래요]?", word: "그림", means: "Want to draw? (그리다)" },
      { say: "한복을 [입을래요]?", word: "한복", means: "Want to wear it? (입다)" },
      { say: "영화를 [볼래요]?", word: "영화를 봐요", means: "Want to watch a movie? (보다)" },
      { say: "사진을 [찍을래요]?", word: "사진", means: "Want to take a photo? (찍다)" },
      { say: "춤을 [출래요]?", word: "춤", means: "Want to dance? (추다)" },
    ],
    order: [
      { say: "우리 같이 공원에 갈래요?", word: "공원", means: "Want to go to the park together?", mixed: [3, 1, 0, 2] },
      { say: "이 책을 읽을래요?", word: "책", means: "Do you want to read this book?", mixed: [2, 0, 1] },
    ],
    mine: { say: "같이 _ _?", words: [["피아노", "피아노를 치다"], ["수영해요", "수영하다"], ["게임", "게임을 하다"]] },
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
      "에서 is for doing something there. But 앉아요 (sit) uses 에: 의자에 앉아요.",
      "에서 can also mean “from”: 호주에서 왔어요 (I'm from Australia).",
    ],
    when: ["Look at the action, and ask “do what there?”.", "If the place is where it all happens, it needs 에서."],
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
      order: "Write the words in order. Start with 책상에서, then 저는.",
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
  describe: {
    what: "It says what kind of thing you mean, like “a big bear”.",
    titles: ["What is it for?", "When do you need it?", "How do you make it?"],
    pieces: [
      { written: "맛있[는]", means: "yummy" },
      { picture: "사과", written: "사과를", means: "an apple" },
      { label: "action", written: "먹어요", means: "I eat" },
    ],
    said: [
      "Just like in English, it goes right before the thing.",
      "English uses “big” in both places. In Korean, it changes:",
      "곰이 커요. (The bear is big.)       큰 곰 (a big bear)",
    ],
    when: ["Ask “which one?” or “what kind?”."],
    examples: [
      ["작은 새", "What kind of bird?", "Small!", "작[은] 새"],
      ["재미있는 책", "What kind of book?", "Fun!", "재미있[는] 책"],
      ["나무", "Does it come last?", "No change!", "나무가 커요."],
    ],
    except: "새, “new”, never changes: 새 책 (a new book).",
    how: [
      "Check for 있다 or 없다 first. Then take off 다.",
      "있다 or 없다: add 는. 맛있다 → 맛있는",
      "No bottom letter: put ㄴ there. 크다 → 큰, 예쁘다 → 예쁜",
      "Bottom letter: add 은. 작다 → 작은, 좋다 → 좋은",
      "Some change a bit more: 귀엽다 → 귀여운, 춥다 → 추운,",
      "빨갛다 → 빨간, 길다 → 긴.",
    ],
    strip: ["크다 → [큰]", "작다 → 작[은]", "맛있다 → 맛있[는]"],
    asks: {
      circle: "Circle the right one.",
      write: "What kind is it? Change the word in brackets.",
      order: "Start with 귀여운 or 저는. The action goes last.",
      mine: "Choose one. Write what kind you like.",
    },
    circle: [
      { means: "a big tree", word: "큰 나무", of: ["커요 나무", "큰 나무"] },
      { means: "yummy bread", word: "맛있는 빵", of: ["맛있는 빵", "맛있은 빵"] },
      { means: "The bag is small.", word: "가방", of: ["가방이 작아요", "가방이 작은"] },
      { means: "a red apple", word: "빨간 사과", of: ["빨개요 사과", "빨간 사과"] },
    ],
    room: 24,
    write: [
      { say: "[예쁜] 꽃", word: "꽃", means: "a pretty flower (예쁘다)" },
      { say: "[높은] 산", word: "산", means: "a high mountain (높다)" },
      { say: "[재미있는] 게임", word: "게임", means: "a fun game (재미있다)" },
      { say: "[작은] 게", word: "게", means: "a small crab (작다)" },
      { say: "[큰] 곰", word: "곰", means: "a big bear (크다)" },
      { say: "[맛있는] 과자", word: "과자", means: "yummy biscuits (맛있다)" },
    ],
    order: [
      { say: "귀여운 강아지가 자요.", word: "강아지", means: "A cute puppy is sleeping.", mixed: [2, 0, 1] },
      { say: "저는 재미있는 영화를 봐요.", word: "영화를 봐요", means: "I watch a fun movie.", mixed: [3, 1, 0, 2] },
    ],
    mine: { say: "저는 _ _ 좋아해요.", words: [["고양이", "고양이를"], ["모자", "모자를"], ["자동차", "자동차를"], ["딸기", "딸기를"]] },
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
      "안 goes just before 해요: 축구를 안 해요. But 좋아해요 stays in one piece: 안 좋아해요.",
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
    ...work.pieces.map(p => p.picture || p.word).filter(Boolean),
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
    FORMS = formLabels(lesson),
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
