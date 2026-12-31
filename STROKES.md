# Where the stroke order comes from

In **Write the word**, students write each letter with its strokes in order. This says where that order comes from, for anyone who asks or wants to check it.

## There's no official order

The National Institute of Korean Language, which sets the rules for spelling and pronunciation, [says that no rule sets the stroke order](https://x.com/urimal365/status/479865891211841537). It adds that primary schools do teach one.

## The chart the game follows

The order comes from *기초 문자 교육 방법론* ("Methods for teaching basic letters"), by 임성규 of the Korean language education department at Gwangju National University of Education, which trains primary school teachers. [The course notes are a PDF, in Korean](http://contents2.kocw.or.kr/KOCW/document/2016/gnue/limsonggyu/1.pdf): the rules and the number of strokes in each consonant are on page 4, and practice sheets showing the order are on pages 6 and 7.

Its general rules are:

1. Write from top to bottom, and from left to right.
2. Write the top part first, then the middle, then the bottom.
3. When two parts are a pair, such as the two sides of ㅂ, write the left one first.

| Strokes | Letters |
|---|---|
| 1 | ㄱ ㄴ ㅇ |
| 2 | ㄷ ㅅ ㅈ ㅋ |
| 3 | ㄹ ㅁ ㅊ ㅌ ㅎ |
| 4 | ㅂ ㅍ |

## Where sources disagree: ㅈ and ㅊ

| Way to write ㅈ | Strokes | Who says so |
|---|---|---|
| The bar bends at its end and runs down to the left | 2 | The chart above, which says that writing the bar on its own is wrong |
| The bar on its own, then ㅅ below it | 3 | [Typography Seoul](https://typographyseoul.com/%ED%83%80%EC%9E%85%ED%99%95%EB%8C%80%EA%B2%BDtype-loupe-23-%EA%B0%88%EB%9E%98%C2%B7%EA%BA%BE%EC%9E%84%EC%A7%80%EC%9D%92/), which says that primary school writing textbooks use it |

The game accepts both, and shows them side by side. ㅊ is the same, with one more stroke on top.

## Changing it

Each letter's strokes are in `src/core/strokes.js`. If they change, change the chart at the top of `tests/strokes.js` too, which is a separate copy so that mistakes are noticed. Then run the tests, which write every syllable in the word sets, and keep this page up to date.
