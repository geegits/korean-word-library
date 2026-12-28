# To do

## Words for the lessons

The lessons in **Learn** use the nine words below in their explanations, but only as writing. Students can't see or hear them yet. Do this on the Mac that has the Google voice key.

All the pictures are done. ChatGPT drew them, so none are temporary any more. Forms of the same word can share a picture, unless the meaning changes, as in 앉자 ("let's sit"). The owner decided this.

### Nine words to record

| Word | Said | Lesson | Picture |
|---|---|---|---|
| 못해요 | 모태요 | ㅎ makes a puff | Its own |
| 받아요 | 바다요 | The 이 trick | Its own |
| 회의 | 회의 or 회이 | Lazy ㅢ | Its own |
| 닫히다 | 다치다 | The 이 trick | Its own |
| 독립 | 동닙 | ㄹ turns into ㄴ | Its own |
| 붙여요 | 부처요 | The 이 trick | The one for 붙이다 |
| 없어요 | 업써요 | The empty seat | The one for 없다 |
| 읽고 | 일꼬 | Two letters, one sound | The one for 읽다 |
| 좋습니다 | 조씀니다 | ㅎ makes a puff | The one for 좋다 |

1. The five with their own picture are in `sets/lessons.json` already. Add the other four there, with the picture named in the table. Then run `python3 speech.py`.
2. Ask the owner to listen to each recording, as it should match the "Said" column.
3. Use the words in the lessons, in `src/learn/lessons.js`, and in the homework, in `src/worksheets/homework.js`. 닫히다 is only there as a formula so far (ㄷ + 히 → 치).

### 32 sentences to record

These are for the **Sentences** tab. They're already in `sets/lessons.json`, so `python3 speech.py` makes them all, and the lessons then play them by themselves. Until then, students hear the device's own Korean voice, if it has one. Ask the owner to listen to each recording. Then take it out of this list, as a test checks that the list is right.

| Sentence | Lesson |
|---|---|
| 바나나를 원숭이가 먹어요. | 이 or 가, and 을 or 를 |
| 아이 세 명이 있어요. | 개, 마리 or 명 |
| 친구 두 명이 있어요. | 개, 마리 or 명 |
| 우리 가족은 두 명이에요. | 개, 마리 or 명 |
| 우리 가족은 세 명이에요. | 개, 마리 or 명 |
| 우리 가족은 네 명이에요. | 개, 마리 or 명 |
| 우리 가족은 다섯 명이에요. | 개, 마리 or 명 |
| 우리 가족은 여섯 명이에요. | 개, 마리 or 명 |
| 우리 가족은 일곱 명이에요. | 개, 마리 or 명 |
| 저는 호주에서 왔어요. | 에 or 에서 |
| 공원에서 놀아요. | 에 or 에서 |
| 저는 피자를 안 먹어요. | 안 or 못 |
| 저는 땅콩을 못 먹어요. | 안 or 못 |
| 저는 커피를 안 마셔요. | 안 or 못 |
| 고양이가 안 자요. | 안 or 못 |
| 아기는 책을 못 읽어요. | 안 or 못 |
| 개미는 안 커요. | 안 or 못 |
| 책이 없어요. | 안 or 못 |
| 곰이 아니에요. | 안 or 못 |
| 저는 몰라요. | 안 or 못 |
| 오늘은 학교에 안 가요. | 안 or 못 |
| 물고기는 못 걸어요. | 안 or 못 |
| 저는 축구를 안 해요. | 안 or 못 |
| 저는 자전거를 못 타요. | 안 or 못 |
| 저는 케이크를 안 먹어요. | 안 or 못 |
| 돼지는 못 날아요. | 안 or 못 |
| 오늘은 안 추워요. | 안 or 못 |
| 저는 버섯을 안 먹어요. | 안 or 못 |
| 저는 오이를 안 먹어요. | 안 or 못 |
| 저는 치즈를 안 먹어요. | 안 or 못 |
| 저는 바나나를 안 먹어요. | 안 or 못 |
| 저는 땅콩을 안 먹어요. | 안 or 못 |

Delete this file, and the mention of it in `CLAUDE.md`, when it's all done.
