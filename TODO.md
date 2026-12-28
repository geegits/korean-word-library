# To do

## Words for the lessons

The lessons in **Learn** use the nine words that need recordings in their explanations, but only as writing. Students can't see or hear them yet. Do this on the Mac that has ChatGPT and the Google voice key.

### Six pictures to draw

| Word | Lesson | Idea for the picture | Temporary picture? |
|---|---|---|---|
| 못해요 | ㅎ makes a puff | A child on tiptoe who can't reach a ball on a high shelf | Yes |
| 받아요 | The 이 trick | A small child is given a present by a taller one, with an arrow towards the small child | Yes |
| 회의 | Lazy ㅢ | Three grown-ups at a table with paper, one talking with a speech bubble | Yes |
| 닫히다 | The 이 trick | A door swinging shut by itself, with nobody there. The arrow must point the way it closes | Yes |
| 독립 | ㄹ turns into ㄴ | A young grown-up in the doorway of a tiny house, holding up a big key. The owner chose this over a bird leaving its nest | Yes |
| 앉자 | Power up again! | "Let's sit": a child patting the empty place beside them on a bench, inviting a friend. It has a recording, but shares its picture with 앉다 for now | No |

- **The temporary pictures aren't final.** Gemini drew them, and their outlines were thickened afterwards. They aren't in the project or on the website, only on the MacBook they were made on, in `Pictures/korean-lesson-pictures`. Draw all six with ChatGPT, following section 3 of `.claude/skills/word-sets/SKILL.md`, and show the owner.
- **Forms of the same word can share a picture**, unless the meaning changes, as in 앉자. The owner decided this, so 넓다, 넓어요, 넓고 and 넓습니다 stay as they are, and so do 앉다 and 앉아요, 짧다 and 짧아요, and 읽다 and 읽어요.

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

1. Add each word to `sets/lessons.json` with its picture, then run `python3 speech.py`. 앉자 is there already, so it only needs its new picture.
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

### Eight sentence pictures to draw again

These are in the lessons and homework now, but they're **temporary**. Gemini drew them, and their outlines were thickened afterwards. Draw them again with ChatGPT, following section 3 of `.claude/skills/word-sets/SKILL.md`, and show the owner. Then save each one in `sets/pictures/` under a new name, and change its `asset` in `sets/lessons.json`.

| Picture for | What it shows | File now |
|---|---|---|
| 아이 세 명이 있어요 | Three different children side by side | `c819250793bd75d4126787d5ed32a96a.jpg` |
| 저는 오이를 안 먹어요 | A child who calmly says no to cucumber. The owner didn't want a child refusing Korean food, so not kimchi | `5be5d8987bbfe33ecbafd5ebb5f6f7e3.jpg` |
| 저는 땅콩을 못 먹어요 | A child with red spots, pushing away peanuts. They're allergic | `f86ffc4aa69265b8c6616160bd8a5dc6.jpg` |
| 고양이가 안 자요 | A cat sitting up in its bed, wide awake | `6ec6d0de7a1370f73ee9d0c9ae1671c9.jpg` |
| 아기는 책을 못 읽어요 | A baby puzzled by a book | `1603bb3a1f6e2ca8f340902fec38ed5a.jpg` |
| 저는 자전거를 못 타요 | A worried child wobbling on a bike | `12b320b072341570a64b189fb9b5f66b.jpg` |
| 저는 케이크를 안 먹어요 | A child politely saying no to cake | `5aa5a98407f2493ebdae2f4805cc20f8.jpg` |
| 돼지는 못 날아요 | A sad pig looking up at a flying bird | `0c68b3d345672e0bd98a11dd23c7128b.jpg` |

Delete this file, and the mention of it in `CLAUDE.md`, when it's all done.
