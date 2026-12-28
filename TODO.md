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

### One sentence to record

| Sentence | Lesson | Where |
|---|---|---|
| 바나나를 원숭이가 먹어요. | 을 or 를, on the Sentences tab | "Why does Korean need it?" |

It shows that a sentence still means the same when its words are swapped. Students can read it now, but not hear it. No word set should have it, so `sets/lessons.json` first needs a place for whole sentences, as its `sounds` are split at each space. Once it has a recording, the lesson plays it by itself. It needs no picture.

Delete this file, and the mention of it in `CLAUDE.md`, when it's all done.
