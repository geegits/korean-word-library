/* ---------- homework for the word family lessons ---------- */
// Two pages for each lesson in word-families.js. The first explains it, from the words listed there. The second has questions, with more
// words that aren't in the lesson. challenge-homework.js explains the blocks. The English leaves a gap (…) for the word that's missing.
//   choose: what the syllable means in another word, or which word has the same one. The sentence says enough to work it out.
//   bank, fill: the lesson's words, in new sentences
const FAMILY_QUESTIONS = {
  "family-cha": {
    choose: [
      { say: "버스에서 내리는 일은 하차예요. 여기서 차의 뜻은? [탈것]", choices: ["마실 것", "탈것"], means: "하차 is getting off a bus. What does 차 mean here?" },
      { say: "홍차를 컵에 따라 마셔요. 여기서 차의 뜻은? [마실 것]", choices: ["마실 것", "탈것"], means: "You pour 홍차 into a cup and drink it. What does 차 mean here?" },
      { say: "제설차가 길에 쌓인 눈을 치워요. 이 차는 [기차]의 차와 같아요.", choices: ["녹차", "기차"], means: "A 제설차 clears snow off the road. Which word has the same 차?" },
    ],
    bank: ["차례", "마차", "세차", "녹차", "차고"],
    fill: [
      { say: "자동차에 먼지가 많이 묻어서 [세차]를 했어요.", means: "The car was very dusty, so we gave it a … ." },
      { say: "공주님이 말이 끄는 [마차]를 탔어요.", means: "The princess rode in a … pulled by a horse." },
      { say: "그네를 타려고 줄을 서서 제 [차례]를 기다려요.", means: "I stand in line for the swings and wait for my … ." },
      { say: "아침에 [차고]에서 자동차를 꺼냈어요.", means: "In the morning, we took the car out of the … ." },
    ],
  },
  "family-gu": {
    choose: [
      { say: "탁구는 작은 공을 치는 운동이에요. 여기서 구의 뜻은? [공]", choices: ["공", "입"], means: "In 탁구, you hit a small ball. What does 구 mean here?" },
      { say: "출구는 밖으로 나가는 곳이에요. 이 구는 [입구]의 구와 같아요.", choices: ["야구", "입구"], means: "A 출구 is the way out. Which word has the same 구?" },
      { say: "배구는 손으로 공을 넘기는 운동이에요. 이 구는 [농구]의 구와 같아요.", choices: ["농구", "친구"], means: "In 배구, you hit a ball over a net. Which word has the same 구?" },
    ],
    bank: ["야구장", "입구", "전구", "지구", "피구"],
    fill: [
      { say: "저는 공을 잘 피해서 [피구]가 재미있어요.", means: "I'm good at getting out of the way, so I enjoy … ." },
      { say: "우리는 모두 [지구]에 살아요.", means: "We all live on … ." },
      { say: "박물관 [입구]로 들어가요.", means: "We go into the museum through the … ." },
      { say: "주말에 [야구장]에서 경기를 봤어요.", means: "At the weekend, we watched a game at the … ." },
    ],
  },
  "family-su": {
    choose: [
      { say: "정수기는 물을 깨끗하게 해요. 여기서 수의 뜻은? [물]", choices: ["손", "물"], means: "A 정수기 is a machine that cleans water. What does 수 mean here?" },
      { say: "박수는 손뼉을 치는 일이에요. 여기서 수의 뜻은? [손]", choices: ["손", "물"], means: "박수 is clapping your hands. What does 수 mean here?" },
      { say: "우리 팀 점수는 3점이에요. 이 수는 [수학]의 수와 같아요.", choices: ["수영", "수학"], means: "Our team's 점수 (score) is 3. Which word has the same 수?" },
    ],
    bank: ["수건", "온수", "냉수", "수족관", "수온"],
    fill: [
      { say: "너무 더워서 시원한 [냉수]를 마셨어요.", means: "It was so hot that I drank some … ." },
      { say: "추운 날에는 따뜻한 [온수]로 손을 씻어요.", means: "On cold days, I wash my hands in … ." },
      { say: "손을 씻고 [수건]으로 닦아요.", means: "I wash my hands and dry them with a … ." },
      { say: "[수족관]에서 상어를 봤어요.", means: "We saw a shark at the … ." },
    ],
  },
  "family-sik": {
    choose: [
      { say: "시식은 조금 먹어 보는 일이에요. 여기서 식의 뜻은? [먹다]", choices: ["먹다", "심다"], means: "시식 is tasting a little bit. What does 식 mean here?" },
      { say: "졸업식에 온 가족이 왔어요. 이 식은 [결혼식]의 식과 같아요.", choices: ["간식", "결혼식"], means: "The whole family came to the 졸업식 (graduation). Which word has the same 식?" },
      { say: "편식은 좋아하는 것만 먹는 일이에요. 이 식은 [급식]의 식과 같아요.", choices: ["급식", "식물"], means: "편식 is eating only what you like. Which word has the same 식?" },
    ],
    bank: ["식탁", "외식", "후식", "식물", "야식"],
    fill: [
      { say: "밤늦게 배가 고파서 [야식]을 먹었어요.", means: "I was hungry late at night, so I had a … ." },
      { say: "오늘은 요리하지 않고 식당에서 [외식]을 해요.", means: "We aren't cooking today. We're … at a restaurant." },
      { say: "[식물]은 햇빛과 물이 있어야 잘 자라요.", means: "A … needs sunlight and water to grow well." },
      { say: "밥을 다 먹고 [후식]으로 과일을 먹어요.", means: "When we finish our meal, we have fruit for … ." },
    ],
  },
  "family-hak": {
    choose: [
      { say: "방학에는 학교 공부를 쉬어요. 여기서 학의 뜻은? [배우다]", choices: ["새", "배우다"], means: "In the 방학 (holidays), we have a break from lessons. What does 학 mean here?" },
      { say: "홍학은 다리가 긴 분홍색 새예요. 이 학은 [종이학]의 학과 같아요.", choices: ["종이학", "수학"], means: "A 홍학 (flamingo) is pink with long legs. Which word has the same 학?" },
      { say: "유학은 외국에 가서 공부하는 일이에요. 이 학은 [입학]의 학과 같아요.", choices: ["종이학", "입학"], means: "유학 is going to another country to study. Which word has the same 학?" },
    ],
    bank: ["전학", "종이학", "학년", "개학", "입학"],
    fill: [
      { say: "방학이 끝나고 내일 [개학]을 해요.", means: "The holidays are over, and tomorrow we … ." },
      { say: "제 동생은 저보다 한 [학년] 아래예요.", means: "My little brother is one … below me." },
      { say: "색종이로 [종이학]을 접었어요.", means: "I folded a … ." },
      { say: "다른 학교에 다니던 친구가 우리 학교로 [전학]을 왔어요.", means: "A friend from another school … to ours." },
    ],
  },
  "family-jang": {
    choose: [
      { say: "스키장에서 눈썰매도 타요. 여기서 장의 뜻은? [곳]", choices: ["공책", "곳"], means: "You can go tobogganing at a 스키장, too. What does 장 mean here?" },
      { say: "단어장은 새 낱말을 적는 공책이에요. 여기서 장의 뜻은? [공책]", choices: ["공책", "곳"], means: "A 단어장 is a notebook for new words. What does 장 mean here?" },
      { say: "수영장에서 친구들과 놀아요. 이 장은 [운동장]의 장과 같아요.", choices: ["장갑", "운동장"], means: "I play with friends at the 수영장. Which word has the same 장?" },
    ],
    bank: ["야시장", "일기장", "공사장", "정류장", "주차장"],
    fill: [
      { say: "버스가 서는 곳을 [정류장]이라고 해요.", means: "The place where a bus stops is called a … ." },
      { say: "자동차가 많아서 [주차장]에 자리가 없어요.", means: "There are so many cars that there's no space in the … ." },
      { say: "[공사장]에서는 안전모를 써야 해요.", means: "You have to wear a hard hat at a … ." },
      { say: "밤에 [야시장]에서 떡볶이를 사 먹었어요.", means: "At night, we bought tteokbokki at the … ." },
    ],
  },
  "family-gwan": {
    choose: [
      { say: "박물관에는 옛날 물건이 많아요. 여기서 관의 뜻은? [건물]", choices: ["건물", "사람"], means: "A 박물관 has lots of old things in it. What does 관 mean here?" },
      { say: "외교관은 다른 나라에서 우리나라를 위해 일해요. 여기서 관의 뜻은? [사람]", choices: ["건물", "사람"], means: "A 외교관 works for our country in another one. What does 관 mean here?" },
      { say: "사진관에 가서 가족사진을 찍었어요. 이 관은 [도서관]의 관과 같아요.", choices: ["도서관", "경찰관"], means: "We went to a 사진관 for a family photo. Which word has the same 관?" },
    ],
    bank: ["소방관", "과학관", "도서관", "체육관", "영화관"],
    fill: [
      { say: "[영화관]에서 영화를 보면서 팝콘을 먹었어요.", means: "We ate popcorn while we watched a film at the … ." },
      { say: "[소방관]이 불을 껐어요.", means: "The … put out the fire." },
      { say: "[도서관]에서 책을 두 권 빌렸어요.", means: "I borrowed two books from the … ." },
      { say: "[과학관]에서 로봇을 보고 과학 실험도 했어요.", means: "We saw a robot and did science experiments at the … ." },
    ],
  },
  "family-won": {
    choose: [
      { say: "수목원에는 여러 가지 나무가 있어요. 이 원은 [식물원]의 원과 같아요.", choices: ["식물원", "병원"], means: "A 수목원 has many kinds of trees. Which word has the same 원?" },
      { say: "놀이공원에서 회전목마를 탔어요. 이 원은 [동물원]의 원과 같아요.", choices: ["학원", "동물원"], means: "We rode a merry-go-round at the 놀이공원. Which word has the same 원?" },
      { say: "법원은 재판을 하는 곳이에요. 이 원은 [병원]의 원과 같아요.", choices: ["공원", "병원"], means: "A 법원 is where a judge works. Which word has the same 원?" },
    ],
    bank: ["정원", "병원", "과수원", "동물원", "유치원"],
    fill: [
      { say: "과일을 키워서 파는 [과수원]에 갔어요.", means: "We went to an …, which grows fruit to sell." },
      { say: "다리를 다쳐서 [병원]에 갔어요.", means: "I hurt my leg, so I went to the … ." },
      { say: "제 동생은 네 살이라서 [유치원]에 다녀요.", means: "My little sister is four, so she goes to … ." },
      { say: "[동물원]에서 기린을 봤어요.", means: "We saw a giraffe at the … ." },
    ],
  },
  "family-mun": {
    choose: [
      { say: "자동문은 저절로 열려요. 여기서 문의 뜻은? [여는 문]", choices: ["묻다", "여는 문"], means: "A 자동문 opens by itself. What does 문 mean here?" },
      { say: "문제를 읽고 답을 써요. 이 문은 [질문]의 문과 같아요.", choices: ["질문", "창문"], means: "I read the 문제 and write the answer. Which word has the same 문?" },
      { say: "정문은 건물 앞쪽에 있어요. 이 문은 [교문]의 문과 같아요.", choices: ["문어", "교문"], means: "The 정문 is at the front of a building. Which word has the same 문?" },
    ],
    bank: ["창문", "대문", "문어", "질문", "출입문"],
    fill: [
      { say: "궁금한 것이 있어서 선생님께 [질문]을 했어요.", means: "I wondered about something, so I asked my teacher a … ." },
      { say: "[문어]는 다리가 여덟 개예요.", means: "An … has eight arms." },
      { say: "교실 [창문]으로 밖을 내다봤어요.", means: "I looked out through the classroom … ." },
      { say: "버스 [출입문] 앞에 서 있지 마세요.", means: "Don't stand in front of the … on the bus." },
    ],
  },
  "family-jeon": {
    choose: [
      { say: "전철은 전기로 달려요. 여기서 전의 뜻은? [전기]", choices: ["전기", "구르다"], means: "A 전철 is a train that runs on electricity. What does 전 mean here?" },
      { say: "운전할 때는 바퀴를 굴려서 앞으로 가요. 이 전은 [자전거]의 전과 같아요.", choices: ["전구", "자전거"], means: "운전 is driving, which makes the wheels turn. Which word has the same 전?" },
      { say: "장난감에 건전지를 넣으니까 움직여요. 이 전은 [충전]의 전과 같아요.", choices: ["충전", "전통"], means: "The toy moves when I put in a 건전지 (battery). Which word has the same 전?" },
    ],
    bank: ["절전", "자전거", "전화", "정전", "충전"],
    fill: [
      { say: "휴대 전화 배터리가 다 닳아서 [충전]을 해야 해요.", means: "The phone's battery is flat, so it needs to be … ." },
      { say: "[정전]이 되어서 손전등을 켰어요.", means: "There was a …, so we turned on a torch." },
      { say: "안 쓰는 불을 끄면 [절전]이 돼요.", means: "Turning off lights you aren't using … ." },
      { say: "헬멧을 쓰고 [자전거]를 타요.", means: "I wear a helmet when I ride my … ." },
    ],
  },
  "family-il": {
    choose: [
      { say: "평일에는 학교에 가요. 여기서 일의 뜻은? [날]", choices: ["하나", "날"], means: "We go to school on a 평일. What does 일 mean here?" },
      { say: "달리기에서 일등을 했어요. 여기서 일의 뜻은? [하나]", choices: ["하나", "날"], means: "I came 일등 in the race. What does 일 mean here?" },
      { say: "기념일은 해마다 축하하는 특별한 날이에요. 이 일은 [생일]의 일과 같아요.", choices: ["일월", "생일"], means: "A 기념일 is a special day we celebrate every year. Which word has the same 일?" },
    ],
    bank: ["휴일", "일기장", "내일", "식목일", "일월"],
    fill: [
      { say: "나무를 심는 날인 [식목일]에 작은 나무를 심었어요.", means: "We planted a small tree on …, a day for planting trees." },
      { say: "오늘은 금요일이고 [내일]은 토요일이에요.", means: "Today is Friday, and … is Saturday." },
      { say: "[일월]은 한 해의 첫 번째 달이에요.", means: "… is the first month of the year." },
      { say: "[휴일]이라서 온 가족이 집에서 쉬어요.", means: "It's a …, so the whole family is resting at home." },
    ],
  },
  "family-guk": {
    choose: [
      { say: "전국은 온 나라라는 뜻이에요. 이 국은 [외국]의 국과 같아요.", choices: ["떡국", "외국"], means: "전국 means all over the country. Which word has the same 국?" },
      { say: "미역국은 미역을 넣고 끓여요. 이 국은 [떡국]의 국과 같아요.", choices: ["떡국", "한국어"], means: "You boil seaweed to make 미역국. Which word has the same 국?" },
      { say: "약국은 약을 파는 곳이에요. 이 국은 [우체국]의 국과 같아요.", choices: ["국기", "우체국"], means: "A 약국 is a place that sells medicine. Which word has the same 국?" },
    ],
    bank: ["출국", "우체국", "국경", "입국", "국기"],
    fill: [
      { say: "[우체국]에서 할머니께 소포를 보냈어요.", means: "We sent Grandma a parcel from the … ." },
      { say: "호주 [국기]에는 별이 여섯 개 있어요.", means: "The Australian … has six stars." },
      { say: "기차를 타고 [국경]을 넘어서 옆 나라에 갔어요.", means: "We took a train over the … to the country next door." },
      { say: "한국을 떠나려고 공항에서 [출국] 준비를 해요.", means: "We're at the airport, getting ready to … Korea." },
    ],
  },
};
const familyHomework = (q, { choose, bank, fill }) => {
  // Words that are spelt the same, side by side, with their pictures. The second pair is from sorting, without its first word, 맞아요.
  const beside = q.other.rows.map(([word, means, as]) => ({ pic: noBrackets(word), say: `${word} ${as[0]}`, means: `${means}: ${as[1]}` })),
    sorted = [q.sort.yes, q.sort.no].map(words => {
      const { word, why } = words.find(w => !beside.some(b => b.pic === w.word) && !q.words.some(b => noBrackets(b.word) === w.word)) || words.find(w => !beside.some(b => b.pic === w.word));
      return { pic: word, say: `[${word}] ${why[0].replace("맞아요! ", "")}`, means: why[1].replace("Yes! ", "") };
    });
  return {
    what: [
      `${q.root}(${q.hanja})${bottomOf(q.root) ? "은" : "는"} ‘${q.means[0]}’${bottomOf(q.means[0]) ? "이라는" : "라는"} 뜻이에요. 여러 낱말에 들어 있어요.`,
      `${q.root} (${q.hanja}) means “${q.means[1]}”. It's in lots of words.`,
    ],
    page1: [
      { kind: "rows", title: ["낱말을 나누어 봐요", "Look at the parts"], rows: q.words.map(({ word, means, parts }) => [[word, means], parts]) },
      { kind: "pairs", title: ["한글로는 같아도 뜻이 달라요", "Same spelling, different meaning"], text: q.other.note, pairs: [beside, sorted] },
      {
        kind: "rows",
        title: ["뜻을 모아 봐요", "Put the parts together"],
        rows: q.work.map(({ word, parts, means }) => [parts, [`[${word}] ${means[0]}`, means[1]]]),
        note: ["글자의 뜻은 힌트예요. 낱말 전체와 문장도 살펴보세요.", "The parts are clues. Check the whole word and the sentence, too."],
      },
    ],
    page2: [
      { kind: "choose", asks: ["알맞은 것에 동그라미 하세요.", "Circle the right one."], items: choose },
      { kind: "fill", asks: ["알맞은 낱말을 골라 빈칸에 쓰세요. 하나는 남아요.", "Write the word that fits each sentence. One is left over."], bank, items: fill },
      {
        kind: "own",
        asks: [`${q.root}(${q.hanja})${bottomOf(q.root) ? "이" : "가"} 들어 있는 낱말 두 개를 골라 문장을 하나씩 쓰세요.`, `Choose two words with this ${q.root}. Write a sentence for each.`],
        lines: 2,
      },
    ],
  };
};
const FAMILY_HOMEWORK = Object.fromEntries(Object.entries(WORD_FAMILIES).map(([id, q]) => [id, familyHomework(q, FAMILY_QUESTIONS[id])]));
