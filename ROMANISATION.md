# How words are romanised

In the four games for learning words, students can turn on **Romanisation** in the **Help** menu to see the sound of each syllable under it. The website works these out from the Hangul.

It follows Revised Romanisation, South Korea's official system: [the rules, from the National Institute of Korean Language](https://www.korean.go.kr/front_eng/roman/roman_01.do).

## The letters

| Vowels | | | | | | | | | | |
|---|---|---|---|---|---|---|---|---|---|---|
| ㅏ a | ㅐ ae | ㅑ ya | ㅒ yae | ㅓ eo | ㅔ e | ㅕ yeo | ㅖ ye | ㅗ o | ㅘ wa | ㅙ wae |
| ㅚ oe | ㅛ yo | ㅜ u | ㅝ wo | ㅞ we | ㅟ wi | ㅠ yu | ㅡ eu | ㅢ ui | ㅣ i | |

| Consonants | ㄱ | ㄲ | ㄴ | ㄷ | ㄸ | ㄹ | ㅁ | ㅂ | ㅃ | ㅅ | ㅆ | ㅇ | ㅈ | ㅉ | ㅊ | ㅋ | ㅌ | ㅍ | ㅎ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Before a vowel | g | kk | n | d | tt | r | m | b | pp | s | ss | – | j | jj | ch | k | t | p | h |
| At the end | k | k | n | t | – | l | m | p | – | t | t | ng | t | – | t | k | t | p | t |

ㅢ is always "ui", even when it's said ㅣ.

## The sound changes

The system follows how a word is said, not how it's spelt.

| Change | Example |
|---|---|
| A final sound moves to an empty ㅇ | 한국어 → han gu geo |
| With two final letters, the second one moves | 읽어요 → il geo yo |
| ㅎ before an empty ㅇ is silent | 괜찮아요 → gwaen cha na yo |
| Final ㄱ, ㄷ and ㅂ sounds become ng, n and m before ㄴ or ㅁ | 국물 → gung mul |
| ㄴ and ㄹ together become "ll" | 설날 → seol lal |
| ㄹ becomes "n" after ㅁ or ㅇ | 종로 → jong no |
| ㄷ and ㅌ become "j" and "ch" before 이 | 같이 → ga chi |
| ㅎ joins ㄱ, ㄷ, ㅂ or ㅈ | 좋다 → jo ta |

- Sounds that only become tense aren't shown: 떡볶이 is "tteok bo kki".
- Words with a space between them don't change each other.
- The official system joins a word up, as in "hangugeo". The website uses the same letters, but puts each sound under its own syllable.

## Words that the rules get wrong

- **An extra sound that isn't written.** 열여섯 is said 열려섯, so it's "yeol lyeo seot". So are 열여덟 (yeol lyeo deol) and 열일곱 (yeol lil gop).
- **밟다** is said 밥다: "bap da".
- **Nouns keep their "h"** after ㄱ, ㄷ or ㅂ: 축하 is "chuk ha". 목욕해요 (mo gyok hae yo) and 약해요 (yak hae yo) are treated the same way, as Wiktionary does. The official rule only mentions nouns, so 약해요 could be argued either way.

These have their own romanisation in the word sets, so they're in Word Studio's list of changed words. There are seven: 열여섯, 열일곱, 열여덟, 밟다, 목욕해요, 약해요 and 생신 축하드려요. If one is added to another set, it needs its romanisation there too.

## Changing a word

In Word Studio, press **⋯** beside the word, then **Change romanisation**. There's a box for each syllable. It changes in every set that has the word now. If the word is added to another set later, or its spelling is edited, it needs changing again there. The same window can put back the website's own version.

Word Studio's first page has a list of every word you've changed, under **Changed romanisations**. It also shows any set where the same word is still different.

It's saved in `sets/sets.json` as the word's `romanisation`, with a space between syllables, such as `"yak hae yo"`.

## Changing the system

`src/core/romanise.js` has all the rules, and both the website and Word Studio use it. `ROMAN` has the letters, and `joinSounds` has the sound changes. After changing them:

1. Change the expected answers, in `ROMANISED` in `tests/test_project.py`, and run the tests.
2. Read through every word again.
3. Redo any that were changed by hand in Word Studio, as they stay as they were typed.
4. Update this page.
