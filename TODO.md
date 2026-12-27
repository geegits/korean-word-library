# To do

## Pictures and recordings for nine lesson words

The lessons in **Learn** use these words in their explanations, but only as writing. They need a picture and a recording before students can see and hear them. Do this on the Mac that has ChatGPT and the Google voice key.

| Word | Said | Lesson | Idea for the picture | Temporary picture? |
|---|---|---|---|---|
| 못해요 | 모태요 | ㅎ makes a puff | A child on tiptoe who can't reach a ball on a high shelf | Yes |
| 받아요 | 바다요 | The 이 trick | A small child is given a present by a taller one, with an arrow towards the small child | Yes |
| 회의 | 회이 (often) | Lazy ㅢ | Three grown-ups at a table with paper, one talking with a speech bubble | Yes |
| 닫히다 | 다치다 | The 이 trick | A door swinging shut by itself, with nobody there. The arrow must point the way it closes | Yes |
| 독립 | 동닙 | ㄹ turns into ㄴ | A young grown-up in the doorway of a tiny house, holding up a big key. The owner chose this over a bird leaving its nest | Yes |
| 붙여요 | 부처요 | The 이 trick | A child sticking a picture of the sun on a wall, holding a glue stick. Not like the one for 붙이다 | Yes |
| 없어요 | 업써요 | The empty seat | A surprised child lifting the lid of an empty jar. In the temporary one, you can't see that the jar is empty, so use a glass one. Not like the one for 없다 | Yes |
| 읽고 | 일꼬 | Two letters, one sound | A child lying on their tummy, reading. Not like the one for 읽다 | Yes |
| 좋습니다 | 조씀니다 | ㅎ makes a puff | A grown-up in a smart jacket, making a big circle above their head with both arms. Not like the ones for 좋다 and 좋아요 | Yes |

- **The temporary pictures aren't final.** Gemini drew them, and their outlines were thickened afterwards. They aren't in the project or on the website. They're only on the MacBook they were made on, in `Pictures/korean-lesson-pictures`. Draw all nine again with ChatGPT, following section 3 of `.claude/skills/word-sets/SKILL.md`.
- **Don't reuse another word's picture**, even for a form of the same word, such as 읽다 for 읽고. The owner decided this, as it could confuse students.
- **Recordings:** add each word to `sets/lessons.json` with its picture, then run `python3 speech.py`. The voice should say each word as in the "Said" column, so ask the owner to listen to them. 회의 can be said either way.
- **Then use them in the lessons,** in `src/learn/lessons.js`, and in the homework, in `src/worksheets/homework.js`. 닫히다 is only there as a formula so far (ㄷ + 히 → 치).

Take this section out when it's done.
