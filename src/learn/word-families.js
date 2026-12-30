/* ---------- the word family lessons ---------- */
// The lessons on the Challenge tab about Chinese characters that many Korean words share, such as the 차 (車) in 자동차 and 소방차. Each
// character has its own lesson, all with the same steps, which familySteps makes. family-homework.js uses this list, too. Everything is
// [Korean, English], and the syllable the lesson is about is in [brackets].
//   root, hanja: the syllable, and the character it comes from. means: what that means. not: wrong guesses.
//   words: three words to start with. parts: what each one's parts say.
//   other: two words with the same sound that are different characters. as: how to explain each one. note: the difference.
//   sort: two words that have the character (yes) and two that sound the same but don't, with the reasons
//   work: three new words to work out. parts: what its parts mean, for the homework. hint: the same, in a sentence. not: wrong guesses.
//   gap: one of the new words in a sentence, with another word to choose from
// Check where every word comes from in a dictionary. Many words that sound the same don't share a character.
const WORD_FAMILIES = {
  "family-cha": {
    root: "차",
    hanja: "車",
    colour: "#ffd9a0",
    group: "Word families: everyday things",
    means: ["탈것", "vehicle"],
    not: [["마실 것", "a drink"], ["순서", "a turn"]],
    words: [
      { word: "자동[차]", means: "car", parts: ["스스로 움직이다 + [탈것]", "moves by itself + vehicle"] },
      { word: "소방[차]", means: "fire truck", parts: ["불을 끄다 + [탈것]", "put out fires + vehicle"] },
      { word: "기[차]", means: "train", parts: ["증기 + [탈것]", "steam + vehicle"] },
    ],
    note: ["옛날 기차는 증기의 힘으로 달렸어요.", "Long ago, trains ran on steam."],
    other: {
      rows: [
        ["자동[차]", "car", ["타고 다니는 차", "something to ride in"]],
        ["녹[차]", "green tea", ["마시는 차", "tea to drink"]],
      ],
      note: ["소리는 같지만 뜻이 달라요. 마시는 차에는 탈것이라는 뜻이 없어요.", "They sound the same, but tea has nothing to do with vehicles."],
    },
    sort: {
      yes: [
        { word: "경찰차", why: ["맞아요! 경찰이 타는 차예요.", "Yes! Police ride in it."] },
        { word: "기차", why: ["맞아요! 철길 위를 달리는 차예요.", "Yes! It runs on rails."] },
      ],
      no: [
        { word: "녹차", means: "green tea", why: ["녹차는 마시는 차예요.", "Green tea is a drink."] },
        { word: "차례", why: ["차례는 순서예요. 이 차(次)는 다음이라는 뜻이에요.", "A turn is about order. This 차 means next."] },
      ],
    },
    work: [
      {
        word: "세차",
        parts: ["세 씻다 + [차] 탈것", "wash + vehicle"],
        hint: ["세는 씻는다는 뜻이고, 차는 탈것이에요.", "세 means to wash, and 차 is a vehicle."],
        means: ["차를 씻는 일", "washing a car"],
        not: [["차를 마시는 일", "drinking tea"], ["손을 씻는 일", "washing your hands"]],
      },
      {
        word: "차고",
        parts: ["[차] 탈것 + 고 넣어 두는 곳", "vehicle + place to keep things"],
        hint: ["고는 물건을 넣어 두는 곳이에요.", "고 is a place to keep things."],
        means: ["차를 넣어 두는 곳", "a place to keep a car"],
        not: [["차를 마시는 곳", "a place to drink tea"], ["책을 넣어 두는 곳", "a place to keep books"]],
      },
      {
        word: "마차",
        parts: ["마 말 + [차] 탈것", "horse + vehicle"],
        hint: ["마는 말이라는 동물이에요.", "마 means horse."],
        means: ["말이 끄는 차", "a carriage pulled by a horse"],
        not: [["말이 사는 곳", "a place where horses live"], ["말이 마시는 물", "water for a horse"]],
      },
    ],
    gap: { say: "비가 와서 차를 [차고]에 넣었어요.", choices: ["차고", "차례"], means: "It was raining, so we put the car in the garage.", why: ["차고는 차를 넣어 두는 곳이에요.", "A 차고 is a place to keep a car."] },
  },
  "family-gu": {
    root: "구",
    hanja: "球",
    colour: "#c9e265",
    group: "Word families: everyday things",
    means: ["공", "ball"],
    not: [["입", "mouth"], ["아홉", "nine"]],
    words: [
      { word: "축[구]", means: "soccer", parts: ["차다 + [공]", "kick + ball"] },
      { word: "농[구]", means: "basketball", parts: ["바구니 + [공]", "basket + ball"] },
      { word: "야[구]", means: "baseball", parts: ["들판 + [공]", "field + ball"] },
    ],
    note: ["공처럼 둥근 것에도 이 글자를 써요. 우리가 사는 지구도 공처럼 둥글어요.", "Round things can have it too. The Earth is round like a ball."],
    other: {
      rows: [
        ["축[구]", "soccer", ["공으로 하는 운동", "a sport with a ball"]],
        ["입[구]", "entrance", ["들어가는 곳", "the way in"]],
      ],
      note: ["입구의 구(口)는 입이라는 뜻이에요. 드나드는 곳도 나타내요.", "The 구 in 입구 means mouth. It can also mean an opening."],
    },
    sort: {
      yes: [
        { word: "지구", why: ["맞아요! 지구는 공처럼 둥글어요.", "Yes! The Earth is round like a ball."] },
        { word: "야구", why: ["맞아요! 공을 던지고 치는 운동이에요.", "Yes! You throw and hit a ball."] },
      ],
      no: [
        { word: "입구", why: ["입구는 들어가는 곳이에요. 이 구는 공이 아니에요.", "It's the way in. This 구 isn't a ball."] },
        { word: "친구", why: ["친구의 구(舊)는 오래되었다는 뜻이에요.", "The 구 in 친구 means old, as in an old friend."] },
      ],
    },
    work: [
      {
        word: "피구",
        parts: ["피 피하다 + [구] 공", "dodge + ball"],
        hint: ["피는 피한다는 뜻이에요.", "피 means to dodge."],
        means: ["공을 피하는 경기", "a game where you dodge a ball"],
        not: [["공을 발로 차는 경기", "a game where you kick a ball"], ["물에서 하는 경기", "a game in the water"]],
      },
      {
        word: "전구",
        parts: ["전 전기 + [구] 공", "electricity + ball"],
        hint: ["전은 전기예요. 이것은 공처럼 둥글어요.", "전 means electricity. This is round like a ball."],
        means: ["전기로 빛을 내는 둥근 물건", "a round electric light"],
        not: [["전기로 움직이는 차", "a car that runs on electricity"], ["전기를 아끼는 친구", "a friend who saves electricity"]],
      },
      {
        word: "야구장",
        parts: ["야[구] + 장 곳", "baseball + place"],
        hint: ["장은 어떤 일을 하는 곳이에요.", "장 is a place for doing something."],
        means: ["야구를 하는 곳", "a place to play baseball"],
        not: [["야구를 하는 사람", "someone who plays baseball"], ["야구할 때 입는 옷", "clothes for baseball"]],
      },
    ],
    gap: { say: "방이 어두워서 [전구]를 바꿨어요.", choices: ["입구", "전구"], means: "The room was dark, so we changed the light bulb.", why: ["전구는 전기로 빛을 내요.", "A 전구 uses electricity to light up."] },
  },
  "family-su": {
    root: "수",
    hanja: "水",
    colour: "#a9dcff",
    group: "Word families: everyday things",
    means: ["물", "water"],
    not: [["숫자", "number"], ["손", "hand"]],
    words: [
      { word: "[수]영", means: "swimming", parts: ["[물] + 헤엄치다", "water + swim"] },
      { word: "[수]족관", means: "aquarium", parts: ["[물]에 사는 동물 + 건물", "water animals + building"] },
      { word: "생[수]", means: "spring water", parts: ["자연 그대로 + [물]", "natural + water"] },
    ],
    other: {
      rows: [
        ["[수]영", "swimming", ["물에서 하는 운동", "a sport in the water"]],
        ["[수]학", "maths", ["숫자를 배우는 과목", "learning about numbers"]],
      ],
      note: ["수학의 수(數)는 숫자라는 뜻이에요. 물과 상관이 없어요.", "The 수 in 수학 means number. It has nothing to do with water."],
    },
    sort: {
      yes: [
        { word: "수영복", why: ["맞아요! 물에서 헤엄칠 때 입어요.", "Yes! You wear it to swim in the water."] },
        { word: "생수", why: ["맞아요! 마실 수 있는 깨끗한 물이에요.", "Yes! It's clean water to drink."] },
      ],
      no: [
        { word: "수학", why: ["수학은 숫자를 배우는 과목이에요. 이 수는 숫자예요.", "Maths is about numbers. This 수 means number."] },
        { word: "수건", why: ["수건은 물에 젖기도 하지만, 이 수(手)는 손이라는 뜻이에요.", "Towels do get wet, but this 수 means hand."] },
      ],
    },
    work: [
      {
        word: "온수",
        parts: ["온 따뜻하다 + [수] 물", "warm + water"],
        hint: ["온은 따뜻하다는 뜻이에요.", "온 means warm."],
        means: ["따뜻한 물", "warm water"],
        not: [["차가운 물", "cold water"], ["따뜻한 손", "warm hands"]],
      },
      {
        word: "냉수",
        parts: ["냉 차갑다 + [수] 물", "cold + water"],
        hint: ["냉은 차갑다는 뜻이에요.", "냉 means cold."],
        means: ["차가운 물", "cold water"],
        not: [["따뜻한 물", "warm water"], ["차가운 손", "cold hands"]],
      },
      {
        word: "수온",
        parts: ["[수] 물 + 온 온도", "water + temperature"],
        hint: ["여기서 온은 온도예요.", "Here, 온 means temperature."],
        means: ["물의 온도", "how warm or cold water is"],
        not: [["물의 색", "the colour of water"], ["방의 온도", "how warm or cold a room is"]],
      },
    ],
    gap: { say: "바다에 들어가기 전에 [수온]을 확인해요.", choices: ["수온", "수학"], means: "We check how warm the water is before going into the sea.", why: ["수온은 물의 온도예요.", "수온 is how warm or cold water is."] },
  },
  "family-sik": {
    root: "식",
    hanja: "食",
    colour: "#ffc4cf",
    group: "Word families: everyday things",
    means: ["먹다", "to eat"],
    not: [["심다", "to plant"], ["행사", "an event"]],
    words: [
      { word: "[식]당", means: "restaurant", parts: ["[먹다] + 넓은 방", "eat + big room"] },
      { word: "[식]탁", means: "dining table", parts: ["[먹다] + 탁자", "eat + table"] },
      { word: "간[식]", means: "snack", parts: ["사이 + [먹다]", "between + eat"] },
    ],
    note: ["간식은 아침, 점심, 저녁 사이에 먹는 음식이에요.", "A snack is food you eat between meals."],
    other: {
      rows: [
        ["[식]탁", "dining table", ["음식을 먹는 탁자", "a table to eat at"]],
        ["[식]물", "plant", ["나무나 꽃, 풀", "trees, flowers and grass"]],
      ],
      note: ["식물의 식(植)은 심는다는 뜻이에요. 먹을 수 있는 식물도 마찬가지예요.", "The 식 in 식물 means to plant, even if you can eat the plant."],
    },
    sort: {
      yes: [
        { word: "급식", why: ["맞아요! 학교에서 주는 음식이에요.", "Yes! It's food the school gives you."] },
        { word: "간식", why: ["맞아요! 밥과 밥 사이에 먹어요.", "Yes! You eat it between meals."] },
      ],
      no: [
        { word: "식물", why: ["이 식은 심는다는 뜻이에요.", "This 식 means to plant."] },
        { word: "결혼식", why: ["결혼식에서 음식을 먹기도 하지만, 이 식(式)은 행사라는 뜻이에요.", "You may eat at a wedding, but this 식 means a special event."] },
      ],
    },
    work: [
      {
        word: "야식",
        parts: ["야 밤 + [식] 먹다", "night + eat"],
        hint: ["야는 밤이라는 뜻이에요.", "야 means night."],
        means: ["밤에 먹는 음식", "food you eat at night"],
        not: [["밤에 피는 꽃", "a flower that opens at night"], ["아침에 먹는 음식", "food you eat in the morning"]],
      },
      {
        word: "외식",
        parts: ["외 밖 + [식] 먹다", "outside + eat"],
        hint: ["외는 밖이라는 뜻이에요.", "외 means outside."],
        means: ["밖에서 음식을 사 먹는 일", "eating out"],
        not: [["밖에 나무를 심는 일", "planting a tree outside"], ["집에서 요리하는 일", "cooking at home"]],
      },
      {
        word: "후식",
        parts: ["후 뒤 + [식] 먹다", "after + eat"],
        hint: ["후는 뒤, 다음이라는 뜻이에요.", "후 means after."],
        means: ["밥을 먹은 뒤에 먹는 음식", "food you eat after a meal"],
        not: [["밥을 먹기 전에 먹는 음식", "food you eat before a meal"], ["결혼식 뒤에 찍는 사진", "photos after a wedding"]],
      },
    ],
    gap: { say: "저녁을 먹고 [후식]으로 수박을 먹었어요.", choices: ["식물", "후식"], means: "After dinner, we had watermelon for dessert.", why: ["저녁을 먹은 뒤에 먹었으니까 후식이에요.", "We ate it after dinner, so it's 후식."] },
  },
  "family-hak": {
    root: "학",
    hanja: "學",
    colour: "#c9e265",
    group: "Word families: school and places",
    means: ["배우다", "to learn"],
    not: [["놀다", "to play"], ["새", "bird"]],
    words: [
      { word: "[학]교", means: "school", parts: ["[배우는] 곳", "a place to learn"] },
      { word: "[학]생", means: "student", parts: ["[배우는] 사람", "a person who learns"] },
      { word: "수[학]", means: "maths", parts: ["수를 [배우는] 과목", "learning about numbers"] },
    ],
    other: {
      rows: [
        ["[학]교", "school", ["배우는 곳", "a place to learn"]],
        ["[학]", "crane", ["목과 다리가 긴 새", "a bird with a long neck and legs"]],
      ],
      note: ["새 이름인 학(鶴)은 다른 한자예요. 배우는 것과 상관이 없어요.", "The bird's name is a different character. It has nothing to do with learning."],
    },
    sort: {
      yes: [
        { word: "입학", why: ["맞아요! 학교에 들어가서 배우기 시작해요.", "Yes! You enter a school and start learning."] },
        { word: "학생", why: ["맞아요! 학교에서 배우는 사람이에요.", "Yes! It's someone who learns at school."] },
      ],
      no: [
        { word: "학", why: ["이 학은 새예요.", "This 학 is a bird."] },
        { word: "종이학", why: ["종이로 접은 학이에요. 새 이름에서 온 말이에요.", "It's a crane folded from paper, so it's about the bird."] },
      ],
    },
    work: [
      {
        word: "개학",
        parts: ["개 열다 + [학] 배우다", "open + learn"],
        hint: ["개는 연다는 뜻이에요. 방학이 끝나면 해요.", "개 means to open. It happens when the holidays end."],
        means: ["학교 수업을 다시 시작하는 일", "school starting again"],
        not: [["학교를 새로 짓는 일", "building a new school"], ["방학이 시작하는 일", "the holidays starting"]],
      },
      {
        word: "전학",
        parts: ["전 옮기다 + [학] 배우다", "move + learn"],
        hint: ["전은 옮긴다는 뜻이에요.", "전 means to move."],
        means: ["다른 학교로 옮기는 일", "moving to another school"],
        not: [["학교까지 걸어가는 일", "walking to school"], ["학교에서 전화하는 일", "phoning from school"]],
      },
      {
        word: "학년",
        parts: ["[학] 배우다 + 년 해", "learn + year"],
        hint: ["년은 한 해, 두 해 할 때의 해예요.", "년 means year."],
        means: ["학교에서 한 해씩 올라가는 단계", "a year level at school"],
        not: [["한 해 동안 쉬는 일", "resting for a year"], ["하루에 배우는 시간", "learning time in a day"]],
      },
    ],
    gap: { say: "이사를 가서 새 학교로 [전학]을 갔어요.", choices: ["전학", "개학"], means: "I moved house, so I changed to a new school.", why: ["다른 학교로 옮겼으니까 전학이에요.", "I moved to another school, so it's 전학."] },
  },
  "family-jang": {
    root: "장",
    hanja: "場",
    colour: "#ffd9a0",
    group: "Word families: school and places",
    means: ["곳", "place"],
    not: [["사람", "person"], ["공책", "notebook"]],
    words: [
      { word: "운동[장]", means: "sports field", parts: ["운동하는 [곳]", "a place for sport"] },
      { word: "시[장]", means: "market", parts: ["물건을 사고파는 [곳]", "a place to buy and sell"] },
      { word: "정류[장]", means: "bus stop", parts: ["버스가 멈추는 [곳]", "a place where buses stop"] },
    ],
    other: {
      rows: [
        ["운동[장]", "sports field", ["운동하는 곳", "a place for sport"]],
        ["[장]갑", "gloves", ["손에 끼는 것", "something for your hands"]],
      ],
      note: ["장갑의 장(掌)은 손바닥이라는 뜻이에요.", "The 장 in 장갑 means the palm of your hand."],
    },
    sort: {
      yes: [
        { word: "시장", why: ["맞아요! 물건을 사고파는 곳이에요.", "Yes! It's a place to buy and sell things."] },
        { word: "야구장", why: ["맞아요! 야구를 하는 곳이에요.", "Yes! It's a place to play baseball."] },
      ],
      no: [
        { word: "장갑", why: ["이 장은 손바닥이에요. 장갑은 손에 껴요.", "This 장 means palm. You wear gloves on your hands."] },
        { word: "일기장", why: ["일기장은 일기를 쓰는 공책이에요. 이 장(帳)은 공책이라는 뜻이에요.", "You write a diary in it. This 장 means a notebook."] },
      ],
    },
    work: [
      {
        word: "주차장",
        parts: ["주차 차를 세우다 + [장] 곳", "park a car + place"],
        hint: ["주차는 차를 세워 두는 일이에요.", "주차 means parking a car."],
        means: ["차를 세워 두는 곳", "a place to park cars"],
        not: [["차를 운전하는 사람", "someone who drives a car"], ["차를 그리는 공책", "a book for drawing cars"]],
      },
      {
        word: "야시장",
        parts: ["야 밤 + 시[장]", "night + market"],
        hint: ["야는 밤이라는 뜻이에요.", "야 means night."],
        means: ["밤에 여는 시장", "a market that opens at night"],
        not: [["아침에 여는 시장", "a market that opens in the morning"], ["밤에 쓰는 일기", "a diary you write at night"]],
      },
      {
        word: "공사장",
        parts: ["공사 짓거나 고치는 일 + [장] 곳", "building work + place"],
        hint: ["공사는 건물이나 길을 만들거나 고치는 일이에요.", "공사 means building or fixing buildings and roads."],
        means: ["공사를 하는 곳", "a place where people are building"],
        not: [["건물을 그리는 사람", "someone who draws buildings"], ["공을 파는 가게", "a shop that sells balls"]],
      },
    ],
    gap: { say: "식당 옆 [주차장]에 차를 세웠어요.", choices: ["일기장", "주차장"], means: "We left the car in the car park next to the restaurant.", why: ["차를 세워 두는 곳은 주차장이에요.", "A place to park cars is a 주차장."] },
  },
  "family-gwan": {
    root: "관",
    hanja: "館",
    colour: "#a9dcff",
    group: "Word families: school and places",
    means: ["건물", "building"],
    not: [["사람", "person"], ["물건", "thing"]],
    words: [
      { word: "도서[관]", means: "library", parts: ["책 + [건물]", "books + building"] },
      { word: "미술[관]", means: "art gallery", parts: ["미술 + [건물]", "art + building"] },
      { word: "수족[관]", means: "aquarium", parts: ["물에 사는 동물 + [건물]", "water animals + building"] },
    ],
    other: {
      rows: [
        ["도서[관]", "library", ["책이 많은 건물", "a building full of books"]],
        ["경찰[관]", "police officer", ["경찰 일을 하는 사람", "a person who does police work"]],
      ],
      note: ["경찰관의 관(官)은 나랏일을 하는 사람이에요. 건물인지 사람인지 생각해 보세요.", "The 관 in 경찰관 is a person who works for the public. Is it a building or a person?"],
    },
    sort: {
      yes: [
        { word: "미술관", why: ["맞아요! 그림을 보러 가는 건물이에요.", "Yes! It's a building where you see art."] },
        { word: "수족관", means: "aquarium", why: ["맞아요! 물에 사는 동물을 보러 가는 건물이에요.", "Yes! It's a building where you see water animals."] },
      ],
      no: [
        { word: "경찰관", why: ["경찰관은 사람이에요.", "A police officer is a person."] },
        { word: "소방관", why: ["불을 끄는 사람이에요. 경찰관의 관과 같아요.", "It's a person who puts out fires. It's the same 관 as in 경찰관."] },
      ],
    },
    work: [
      {
        word: "체육관",
        parts: ["체육 운동 + [관] 건물", "sport + building"],
        hint: ["체육은 몸을 움직이는 운동이에요.", "체육 means sport and exercise."],
        means: ["안에서 운동하는 건물", "a building for indoor sport"],
        not: [["운동을 가르치는 사람", "someone who teaches sport"], ["운동할 때 입는 옷", "clothes for sport"]],
      },
      {
        word: "영화관",
        parts: ["영화 + [관] 건물", "film + building"],
        hint: ["관은 건물이라는 뜻이에요.", "관 means building."],
        means: ["영화를 보는 건물", "a building where you see films"],
        not: [["영화를 만드는 사람", "someone who makes films"], ["영화에 나오는 노래", "a song in a film"]],
      },
      {
        word: "과학관",
        parts: ["과학 + [관] 건물", "science + building"],
        hint: ["관은 사람이 아니라 건물이에요.", "This 관 is a building, not a person."],
        means: ["과학을 보고 배우는 건물", "a building where you learn about science"],
        not: [["과학을 잘하는 사람", "someone who's good at science"], ["과학 시간에 쓰는 책", "a book for science lessons"]],
      },
    ],
    gap: { say: "비가 와서 [체육관]에서 농구를 했어요.", choices: ["소방관", "체육관"], means: "It was raining, so we played basketball in the gym.", why: ["체육관은 운동하는 건물이고, 소방관은 사람이에요.", "A 체육관 is a building for sport. A 소방관 is a person."] },
  },
  "family-won": {
    root: "원",
    hanja: "園",
    colour: "#bfe8c4",
    group: "Word families: school and places",
    means: ["동산", "garden"],
    not: [["건물", "building"], ["동그라미", "circle"]],
    words: [
      { word: "공[원]", means: "park", parts: ["모두 함께 + [동산]", "everyone + garden"] },
      { word: "동물[원]", means: "zoo", parts: ["동물 + [동산]", "animals + garden"] },
      { word: "유치[원]", means: "preschool", parts: ["어린아이 + [동산]", "young children + garden"] },
    ],
    note: ["영어 낱말 kindergarten도 아이들의 동산이라는 뜻이에요.", "The word “kindergarten” means “children's garden”, too."],
    other: {
      rows: [
        ["동물[원]", "zoo", ["동물이 사는 동산", "a garden with animals"]],
        ["병[원]", "hospital", ["아픈 사람을 치료하는 곳", "a place that treats sick people"]],
      ],
      note: ["병원의 원(院)은 어떤 일을 맡아서 하는 곳이에요.", "The 원 in 병원 is a place with a special job."],
    },
    sort: {
      yes: [
        { word: "공원", why: ["맞아요! 누구나 와서 쉬는 동산이에요.", "Yes! It's a garden that anyone can visit."] },
        { word: "유치원", why: ["맞아요! 어린아이들의 동산이라는 뜻이에요.", "Yes! It means a garden for young children."] },
      ],
      no: [
        { word: "병원", why: ["아픈 사람을 치료하는 곳이에요.", "It's a place that treats sick people."] },
        { word: "학원", why: ["병원의 원과 같아요. 배우는 일을 맡은 곳이에요.", "It's the 원 in 병원: a place with a job, teaching."] },
      ],
    },
    work: [
      {
        word: "과수원",
        parts: ["과수 과일나무 + [원] 동산", "fruit trees + garden"],
        hint: ["과수는 과일나무예요.", "과수 means fruit trees."],
        means: ["과일나무를 키우는 곳", "a place where fruit trees grow"],
        not: [["과일을 파는 가게", "a shop that sells fruit"], ["과일을 잘 먹는 사람", "someone who loves fruit"]],
      },
      {
        word: "식물원",
        parts: ["식물 + [원] 동산", "plants + garden"],
        hint: ["식물은 나무, 꽃, 풀이에요.", "식물 means trees, flowers and grass."],
        means: ["여러 식물을 볼 수 있는 곳", "a place to see lots of plants"],
        not: [["음식을 먹는 곳", "a place to eat"], ["식물을 그리는 사람", "someone who draws plants"]],
      },
      {
        word: "정원",
        parts: ["정 뜰 + [원] 동산", "yard + garden"],
        hint: ["정은 집에 있는 뜰이에요.", "정 means the yard of a house."],
        means: ["꽃과 나무를 가꾸는 뜰", "a yard with flowers and trees"],
        not: [["동물을 치료하는 병원", "a hospital for animals"], ["집을 짓는 사람", "someone who builds houses"]],
      },
    ],
    gap: { say: "할머니께서 [정원]에 꽃을 심으셨어요.", choices: ["정원", "병원"], means: "Grandma planted flowers in the garden.", why: ["꽃을 가꾸는 뜰은 정원이에요.", "A yard with flowers is a 정원."] },
  },
  "family-mun": {
    root: "문",
    hanja: "門",
    colour: "#ffd9a0",
    group: "Word families: more clues",
    means: ["여는 문", "door"],
    not: [["묻다", "to ask"], ["글", "writing"]],
    words: [
      { word: "[문]", means: "door", parts: ["열고 닫는 [문]", "a door that opens and closes"] },
      { word: "창[문]", means: "window", parts: ["창 + [문]", "window opening + door"] },
      { word: "교[문]", means: "school gate", parts: ["학교 + [문]", "school + gate"] },
    ],
    other: {
      rows: [
        ["교[문]", "school gate", ["학교에 드나드는 문", "the way in and out of a school"]],
        ["질[문]", "question", ["모르는 것을 묻는 일", "asking what you don't know"]],
      ],
      note: ["질문의 문(問)은 묻는다는 뜻이에요. 門 안에 입(口)이 있어요.", "The 문 in 질문 means to ask. It has a mouth (口) inside the gate."],
    },
    sort: {
      yes: [
        { word: "창문", why: ["맞아요! 열고 닫을 수 있어요.", "Yes! You can open and close it."] },
        { word: "교문", why: ["맞아요! 학교에 드나드는 문이에요.", "Yes! It's the way in and out of a school."] },
      ],
      no: [
        { word: "질문", why: ["이 문은 묻는다는 뜻이에요.", "This 문 means to ask."] },
        { word: "문어", why: ["바다에 사는 동물이에요. 이 문(文)은 다른 한자예요.", "It lives in the sea. This 문 is a different character."] },
      ],
    },
    work: [
      {
        word: "대문",
        parts: ["대 크다 + [문]", "big + gate"],
        hint: ["대는 크다는 뜻이에요.", "대 means big."],
        means: ["집으로 들어가는 큰 문", "the main gate of a house"],
        not: [["아주 어려운 질문", "a very hard question"], ["방에 있는 작은 창", "a small window in a room"]],
      },
      {
        word: "후문",
        parts: ["후 뒤 + [문]", "back + gate"],
        hint: ["후는 뒤라는 뜻이에요.", "후 means back or behind."],
        means: ["뒤쪽에 있는 문", "a gate at the back"],
        not: [["앞쪽에 있는 문", "a gate at the front"], ["나중에 하는 질문", "a question you ask later"]],
      },
      {
        word: "출입문",
        parts: ["출 나가다 + 입 들어가다 + [문]", "go out + go in + door"],
        hint: ["출은 나간다, 입은 들어간다는 뜻이에요.", "출 means to go out, and 입 means to go in."],
        means: ["나가고 들어오는 문", "a door for going in and out"],
        not: [["열 수 없는 문", "a door that won't open"], ["나가면서 하는 질문", "a question you ask as you leave"]],
      },
    ],
    gap: { say: "학교 뒤에 있는 [후문]으로 나갔어요.", choices: ["질문", "후문"], means: "We went out through the gate behind the school.", why: ["뒤쪽에 있는 문은 후문이에요.", "A gate at the back is a 후문."] },
  },
  "family-jeon": {
    root: "전",
    hanja: "電",
    colour: "#ffe27a",
    group: "Word families: more clues",
    means: ["전기", "electricity"],
    not: [["구르다", "to roll"], ["옛날", "long ago"]],
    words: [
      { word: "[전]화", means: "phone", parts: ["[전기] + 말", "electricity + talk"] },
      { word: "[전]등", means: "lamp", parts: ["[전기] + 등", "electricity + lamp"] },
      { word: "[전]구", means: "light bulb", parts: ["[전기] + 공", "electricity + ball"] },
    ],
    other: {
      rows: [
        ["[전]화", "phone", ["전기로 말을 주고받는 것", "talking by electricity"]],
        ["자[전]거", "bike", ["바퀴가 굴러가는 것", "something with rolling wheels"]],
      ],
      note: ["자전거의 전(轉)은 구른다는 뜻이에요. 전기가 없어도 달려요.", "The 전 in 자전거 means to roll. A bike goes without electricity."],
    },
    sort: {
      yes: [
        { word: "전기", why: ["맞아요! 전기로 불도 켜고 텔레비전도 봐요.", "Yes! It powers our lights and TVs."] },
        { word: "전등", why: ["맞아요! 전기로 켜는 등이에요.", "Yes! It's a lamp that uses electricity."] },
      ],
      no: [
        { word: "자전거", why: ["발로 바퀴를 굴려요. 이 전은 구른다는 뜻이에요.", "You make the wheels roll with your feet. This 전 means to roll."] },
        { word: "전통", why: ["전통은 옛날부터 전해 내려온 거예요. 이 전(傳)은 전한다는 뜻이에요.", "Traditions are passed down to us. This 전 means to pass on."] },
      ],
    },
    work: [
      {
        word: "충전",
        parts: ["충 채우다 + [전] 전기", "fill + electricity"],
        hint: ["충은 채운다는 뜻이에요.", "충 means to fill."],
        means: ["전기를 채우는 일", "filling something with electricity"],
        not: [["물을 채우는 일", "filling something with water"], ["자전거를 타는 일", "riding a bike"]],
      },
      {
        word: "정전",
        parts: ["정 멈추다 + [전] 전기", "stop + electricity"],
        hint: ["정은 멈춘다는 뜻이에요.", "정 means to stop."],
        means: ["전기가 끊기는 일", "the electricity going off"],
        not: [["전기를 만드는 일", "making electricity"], ["자전거가 멈추는 일", "a bike stopping"]],
      },
      {
        word: "절전",
        parts: ["절 아끼다 + [전] 전기", "save + electricity"],
        hint: ["절은 아낀다는 뜻이에요.", "절 means to save, or use less."],
        means: ["전기를 아끼는 일", "saving electricity"],
        not: [["전기를 많이 쓰는 일", "using lots of electricity"], ["전통을 지키는 일", "keeping up a tradition"]],
      },
    ],
    gap: { say: "갑자기 [정전]이 되어서 집이 깜깜해졌어요.", choices: ["정전", "전통"], means: "The electricity went off, and the house went dark.", why: ["전기가 끊겼으니까 정전이에요.", "The electricity stopped, so it's 정전."] },
  },
  "family-il": {
    root: "일",
    hanja: "日",
    colour: "#ffc4cf",
    group: "Word families: more clues",
    means: ["날", "day"],
    not: [["하나", "one"], ["달", "month"]],
    words: [
      { word: "생[일]", means: "birthday", parts: ["태어나다 + [날]", "be born + day"] },
      { word: "내[일]", means: "tomorrow", parts: ["오다 + [날]", "come + day"] },
      { word: "월요[일]", means: "Monday", parts: ["달 + 요[일]", "moon + day of the week"] },
    ],
    note: ["영어 낱말 Monday도 달의 날이라는 뜻이에요.", "The word “Monday” means “moon day”, too."],
    other: {
      rows: [
        ["생[일]", "birthday", ["태어난 날", "the day you were born"]],
        ["[일]", "one", ["숫자 1", "the number 1"]],
      ],
      note: ["숫자 일(一)은 하나라는 뜻이에요. 일하다의 일은 한자로 만든 말이 아니에요.", "The number 일 means one. The 일 in 일하다 (to work) doesn't come from Chinese characters."],
    },
    sort: {
      yes: [
        { word: "일기장", why: ["맞아요! 하루하루를 적는 공책이에요.", "Yes! It's a notebook for writing about each day."] },
        { word: "내일", why: ["맞아요! 오늘 다음에 오는 날이에요.", "Yes! It's the day after today."] },
      ],
      no: [
        { word: "일", why: ["이 일은 숫자예요.", "This 일 is a number."] },
        { word: "일월", why: ["일 년의 첫 번째 달이에요. 이 일은 숫자 1이에요.", "It's the first month of the year. This 일 is the number 1."] },
      ],
    },
    work: [
      {
        word: "휴일",
        parts: ["휴 쉬다 + [일] 날", "rest + day"],
        hint: ["휴는 쉰다는 뜻이에요.", "휴 means to rest."],
        means: ["쉬는 날", "a day off"],
        not: [["바쁘게 일하는 날", "a busy day at work"], ["한 달 동안 쉬는 일", "resting for a month"]],
      },
      {
        word: "매일",
        parts: ["매 모든 + [일] 날", "every + day"],
        hint: ["매는 하나하나 모두라는 뜻이에요.", "매 means every one."],
        means: ["하루도 빠짐없이", "every day"],
        not: [["일 년에 한 번", "once a year"], ["한 달에 한 번", "once a month"]],
      },
      {
        word: "식목일",
        parts: ["식 심다 + 목 나무 + [일] 날", "plant + tree + day"],
        hint: ["식은 심는다, 목은 나무라는 뜻이에요.", "식 means to plant, and 목 means tree."],
        means: ["나무를 심는 날", "a day for planting trees"],
        not: [["음식을 먹는 날", "a day for eating"], ["나무 한 그루", "one tree"]],
      },
    ],
    gap: { say: "저는 [매일] 이를 닦아요.", choices: ["일월", "매일"], means: "I brush my teeth every day.", why: ["하루도 빠짐없이 하니까 매일이에요.", "It's done every single day, so it's 매일."] },
  },
  "family-guk": {
    root: "국",
    hanja: "國",
    colour: "#d9c8ff",
    group: "Word families: more clues",
    means: ["나라", "country"],
    not: [["국물", "soup"], ["사무실", "office"]],
    words: [
      { word: "[국]기", means: "national flag", parts: ["[나라]의 깃발", "a country's flag"] },
      { word: "한[국]어", means: "Korean", parts: ["한국이라는 [나라]의 말", "the language of Korea"] },
      { word: "외[국]", means: "foreign country", parts: ["다른 [나라]", "another country"] },
    ],
    other: {
      rows: [
        ["[국]기", "national flag", ["나라를 나타내는 깃발", "a flag that stands for a country"]],
        ["떡[국]", "rice cake soup", ["떡을 넣고 끓인 국", "soup with rice cakes"]],
      ],
      note: ["먹는 국은 한자로 만든 말이 아니에요. 나라와 상관이 없어요.", "The 국 you eat doesn't come from a Chinese character. It has nothing to do with countries."],
    },
    sort: {
      yes: [
        { word: "외국", why: ["맞아요! 다른 나라예요.", "Yes! It's another country."] },
        { word: "한국어", why: ["맞아요! 한국이라는 나라의 말이에요.", "Yes! It's the language of a country, Korea."] },
      ],
      no: [
        { word: "떡국", why: ["떡국은 먹는 국이에요.", "It's a soup you eat."] },
        { word: "우체국", why: ["우체국은 편지와 소포를 보내는 곳이에요. 이 국(局)은 일하는 곳이에요.", "You send letters and parcels there. This 국 means an office."] },
      ],
    },
    work: [
      {
        word: "출국",
        parts: ["출 나가다 + [국] 나라", "go out + country"],
        hint: ["출은 나간다는 뜻이에요.", "출 means to go out."],
        means: ["나라 밖으로 나가는 일", "leaving a country"],
        not: [["나라 안으로 들어오는 일", "coming into a country"], ["국을 끓이는 일", "making soup"]],
      },
      {
        word: "입국",
        parts: ["입 들어가다 + [국] 나라", "go in + country"],
        hint: ["입은 들어간다는 뜻이에요.", "입 means to go in."],
        means: ["나라 안으로 들어가는 일", "going into a country"],
        not: [["나라 밖으로 나가는 일", "leaving a country"], ["입으로 국을 먹는 일", "eating soup with your mouth"]],
      },
      {
        word: "국경",
        parts: ["[국] 나라 + 경 경계", "country + dividing line"],
        hint: ["경은 이쪽과 저쪽을 나누는 선이에요.", "경 means a line that divides two areas."],
        means: ["나라와 나라가 만나는 곳", "the line where two countries meet"],
        not: [["나라를 나타내는 깃발", "a flag that stands for a country"], ["나라에서 가장 높은 산", "the highest mountain in a country"]],
      },
    ],
    gap: { say: "비행기에서 내려서 한국에 [입국]했어요.", choices: ["출국", "입국"], means: "We got off the plane and entered Korea.", why: ["한국 안으로 들어갔으니까 입국이에요.", "We entered Korea, so it's 입국."] },
  },
};
const familySteps = q => [
  {
    part: 0,
    kind: "cards",
    title: ["같은 글자를 찾아보세요", "Find the syllable they share"],
    cards: q.words.map(({ word, means }) => ({ say: word, means, pic: noBrackets(word) })),
    ask: [`모두 ‘${q.root}’${bottomOf(q.root) ? "이" : "가"} 들어 있어요. 무슨 뜻일까요?`, `They all have ${q.root}. What could it mean?`],
  },
  { part: 1, kind: "root", root: q.root, hanja: q.hanja, words: q.words.map(({ word, means }) => [word, means]), means: q.means, not: q.not },
  {
    part: 1,
    kind: "rule",
    title: ["낱말을 나누어 볼까요?", "Let's look at the parts"],
    text: ["한자에는 저마다 뜻이 있어요. 뜻을 알면 새 낱말도 짐작할 수 있어요.", "Every Chinese character has a meaning. Knowing it helps you work out new words."],
    rows: q.words.map(({ word, means, parts }) => [[word, means], parts]),
    note: q.note,
  },
  {
    part: 1,
    kind: "rule",
    title: ["한글로는 같아도 뜻이 달라요", "Same spelling, different meaning"],
    rows: q.other.rows.map(([word, means, as]) => [[word, means], as]),
    note: q.other.note,
  },
  {
    part: 2,
    kind: "sort",
    title: [`${q.root}(${q.hanja})${bottomOf(q.root) ? "이" : "가"} 들어 있는 낱말은?`, `Which ones have this ${q.root}?`],
    text: [`‘${q.means[0]}’${bottomOf(q.means[0]) ? "이라는" : "라는"} 뜻이 있는 두 낱말을 찾으세요.`, `Find the two where it means “${q.means[1]}”.`],
    // The right ones aren't side by side.
    words: [q.sort.yes[0], q.sort.no[0], q.sort.no[1], q.sort.yes[1]].map(w => (q.sort.yes.includes(w) ? { ...w, yes: true } : w)),
  },
  ...q.work.map(w => ({ part: 3, kind: "word", drawn: true, ...w })),
  { part: 3, kind: "gap", scored: true, pic: noBrackets(q.gap.say.match(/\[.*\]/)[0]), ...q.gap },
];
const FAMILY_LESSONS = Object.fromEntries(
  Object.entries(WORD_FAMILIES).map(([id, q]) => [
    id,
    { name: `The ${q.root} family`, letter: q.root, colour: q.colour, group: q.group, about: q.words.map(w => noBrackets(w.word)).join(", "), steps: familySteps(q) },
  ]),
);
// The one lesson there was before these. Its homework has already been printed, with a QR code that opens it.
const OLD_LESSONS = { "word-families": "family-hak" };
