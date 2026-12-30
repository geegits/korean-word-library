# How the website works out pronunciation

Many Korean words aren't said exactly the way they're spelt. In the three games for learning words, students can turn on **Pronunciation** in the **Help** menu to see how a word is said, in Hangul and in brackets under it, as Korean dictionaries write it: 국물 [궁물].

A word that's said the way it's spelt, such as 바나나, has nothing under it.

The website works this out from the spelling. It follows the [Standard Pronunciation rules](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002) from the National Institute of Korean Language.

## The rules

| Change | Example |
|---|---|
| Final consonants are said as one of seven sounds: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ or ㅇ | 꽃 [꼳], 부엌 [부억] |
| With two final letters, only one is said | 닭 [닥], 여덟 [여덜] |
| ㄺ is said ㄹ before ㄱ, but only in action and describing words | 읽고 [일꼬], but 닭고기 [닥꼬기] |
| A final letter moves to an empty ㅇ | 한국어 [한구거], 읽어요 [일거요] |
| ㅎ before an empty ㅇ is silent | 괜찮아요 [괜차나요] |
| ㅎ joins a ㄱ, ㄷ or ㅈ after it | 좋다 [조타] |
| ㅎ joins a ㄱ, ㄷ, ㅂ or ㅈ before it | 축하 [추카], 입학 [이팍] |
| ㄱ, ㄷ, ㅂ, ㅅ and ㅈ get stronger after a final ㄱ, ㄷ or ㅂ sound | 학교 [학꾜], 떡볶이 [떡뽀끼] |
| They also get stronger after ㄵ, ㄻ, ㄼ and ㄾ | 앉다 [안따], 넓다 [널따] |
| Final ㄱ, ㄷ and ㅂ sounds become ㅇ, ㄴ and ㅁ before ㄴ or ㅁ | 국물 [궁물], 앞문 [암문] |
| ㄴ and ㄹ together become ㄹㄹ | 설날 [설랄] |
| ㄹ becomes ㄴ after ㅁ or ㅇ, and after a ㄱ or ㅂ sound, which then becomes ㅇ or ㅁ | 종로 [종노], 독립 [동닙] |
| ㄷ and ㅌ become ㅈ and ㅊ before 이 or 여, and ㄷ becomes ㅊ before 히 | 같이 [가치], 붙여요 [부처요], 닫히다 [다치다] |
| ㅎ before ㅅ is silent, and the ㅅ gets stronger | 좋습니다 [조씀니다] |
| ㅢ after a consonant is said ㅣ | 무늬 [무니] |
| 져, 쪄 and 쳐 are said 저, 쩌 and 처 | 가르쳐요 [가르처요] |

**Words with a space between them** are treated as if they're said separately, apart from two kinds that run together:

- 다섯, 여섯, 일곱, 여덟 and 아홉 with what they count: 다섯 시 [다섣 씨], 여덟 시 [여덜 씨], 여섯 마리 [여선 마리]. For 여덟 시, the standard doesn't set one way, so this is the usual one
- ㄹ before 거: 먹을 거예요 [머글 꺼예요]

Some things are left out to keep it simple:

- Long vowels aren't marked.
- When the standard allows two ways, only one is shown: 맛있는 is [마신는], though [마딘는] is right too.
- Everyday habits that aren't standard aren't shown, such as saying 버스 as "뻐스".

## Words that the rules get wrong

Some words get stronger, or gain a sound, for no reason that the spelling shows: 물고기 is [물꼬기], but 불고기 is just [불고기]. These have a pronunciation of their own in the word sets:

| Word | Said |
|---|---|
| 물고기 | 물꼬기 |
| 빨대 | 빨때 |
| 열쇠 | 열쐬 |
| 태권도 | 태꿘도 |
| 비빔밥 | 비빔빱 |
| 밟다 | 밥따 |
| 일기장 | 일기짱 |
| 여권 | 여꿘 |
| 색연필 | 생년필 |
| 맛없어요 | 마덥써요 |
| 제가 도와줄게요 | 제가 도와줄께요 |
| 몇 살이에요?, 몇 명이에요? | 멷 싸리에요, 면 명이에요 |
| 못 가요, 못 자요, 못 잡아요 | 몯 까요, 몯 짜요, 몯 짜바요 |
| 못 먹어요, 못 날아요, 못 열어요 | 몬 머거요, 몬 나라요, 몬 녀러요 |
| 열둘, 열셋, 열다섯 | 열뚤, 열쎋, 열따섣 |
| 열여섯, 열일곱, 열여덟 | 열려섣, 열릴곱, 열려덜 |
| 열 시, 열두 시 | 열 씨, 열뚜 시 |

On 26 December 2026, the words were compared with the pronunciations in Wiktionary. It had most of the nouns, but not most of the verbs ending in 요, or the phrases.

## Changing a word

In Word Studio, press **⋯** beside the word, then **Change pronunciation**, and type it the way it's said. It needs the same number of syllables and the same spaces as the word. It changes in every set that has the word now. If the word is added to another set later, or its spelling is edited, it needs changing again there. The same window can put back the website's own version.

Word Studio's first page has a list of every changed word, under **Changed pronunciations**. It also shows any set where the same word is still different.

It's saved in `sets/sets.json` as the word's `pronunciation`, such as `"물꼬기"`.

This only changes what students read. To change the recording, use **Try new takes**.

## Changing the rules

`src/core/pronounce.js` has all the rules, and both the website and Word Studio use it. After changing them, run the tests, as `SAID` in `tests/test_project.py` has words with the right answers. Then read through every word again, and update this page.
