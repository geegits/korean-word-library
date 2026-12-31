"""Makes every printable worksheet, and checks that each keeps its rules, which are in worksheets.js.

The word sets come from the project itself, so new ones are checked without changing anything here. Made-up sets check
that the rules hold for any words. Run from the project folder: python3 -m unittest discover tests
"""
import json
import pathlib
import random
import re
import shutil
import subprocess
import sys
import unittest

PROJECT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT))
sys.dont_write_bytecode = True
import build as builder  # noqa: E402

# Every Mac has this, for running JavaScript without a browser.
JSC = pathlib.Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc")

AWKWARD = {
    "Two words": "개, 고양이",
    "Five words": "사과, 포도, 딸기, 수박, 바나나",
    "Six words": "사과, 포도, 딸기, 수박, 바나나, 복숭아",
    "Seven words": "사과, 포도, 딸기, 수박, 바나나, 복숭아, 레몬",
    "One syllable each": "눈, 코, 입, 귀, 손, 발, 팔, 배",
    "Half one syllable": "눈, 코, 입, 귀, 손, 사과, 포도, 딸기, 수박, 바나나",
    "Long phrases": "화장실에 다녀와도 될까요?, 다시 말해 주세요, 생신 축하드려요, 안녕히 주무세요, 네, 물",
    "Very long phrases": "저는 어제 친구하고 같이 도서관에서 한국어 책을 읽었어요, 물, 우리 가족은 모두 일곱 명이에요",
    "Read the same both ways": "요요, 똑딱똑딱, 기러기, 토마토, 스위스, 별똥별",
    "Words inside words": "나무, 꽃나무, 나무꾼, 무지개, 지개, 개나리, 나리",
    "Backwards words": "가나, 나가, 다라, 라다, 마바, 바마, 사아, 아사",
    "The same word twice": "사과, 사과, 포도, 딸기, 수박, 바나나, 복숭아",
    "Could spell something rude": "바다, 보물, 시소, 발가락, 지우개, 새우, 토끼, 신발, 병원, 자전거, 지하철, 불꽃",
    "Holds a word to avoid": "젖소, 바보온달, 소주잔, 방구석, 미개봉, 고아원, 거지꼴",
    "Marks, numbers and English": "얼마예요?, 안녕!, 3시, TV, K-pop, 케이팝, 아이스크림, 한국어",
    "Very long words": "크리스마스트리, 바이올리니스트, 아이스크림가게, 초등학교운동장, 어린이도서관, 놀이공원입구",
    "Useful things to say when you meet someone new": "사과, 포도, 딸기, 수박, 바나나, 복숭아, 레몬, 배",
}


LONGEST = 13  # squares


def split(words):
    return words.split(", ")


def length(word):
    """How many squares a word needs. A space between words is half a square."""
    return sum(0.5 if ch.isspace() else 1 for ch in word)


@unittest.skipUnless(JSC.exists(), "needs a Mac")
class WorksheetTest(unittest.TestCase):
    maxDiff = None

    def run_rules(self, files, call, given):
        """Runs worksheets.js with the website's own code, and fails with anything that breaks a rule."""
        page = (PROJECT / "src" / "page.html").read_text(encoding="utf-8")
        code = "\n".join((PROJECT / "src" / file).read_text(encoding="utf-8") for file in re.findall(r"\{\{(" + files + r")\}\}", page))
        run = f"{code}\nprint(JSON.stringify({call}))"
        result = subprocess.run(
            [JSC, PROJECT / "tests" / "worksheets.js", "-e", run], input=json.dumps(given), capture_output=True, encoding="utf-8", timeout=60
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        report = json.loads(result.stdout)
        problems = ["\n    ".join([f"\n{rule}. Not true for:", *where[:5]]) for rule, *where in report["broken"]]
        if problems:
            self.fail("\n".join(problems))
        return report

    def make(self, sets, times):
        """Makes each sheet for these sets and checks the rules. Returns the sheets that each set is offered."""
        files = r"core/(?:helpers|hangul)\.js|learn/(?:sentences|word-families|challenge)\.js|worksheets/[\w-]+\.js"
        given = [{"title": title, "words": words} for title, words in sets]
        report = self.run_rules(files, f"checkSheets(JSON.parse(readline()), {times})", given)
        self.assertGreater(len(sets), 0)
        self.assertEqual(report["made"], times * sum(map(len, report["offered"].values())))
        return report["offered"]

    @classmethod
    def setUpClass(cls):
        sets = builder.finished(json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8")))
        cls.sets = [(s["title"], [p["word"] for p in s["pairs"]]) for s in sets]

    def test_every_set_in_the_project(self):
        self.make(self.sets, 10)

    @unittest.skipUnless(shutil.which("swift"), "needs Apple's command line tools")
    def test_every_qr_code_opens_its_set(self):
        """Reads the code for every set with the Mac's own QR reader."""
        ids = [s["id"] for s in builder.finished(json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8")))]
        code = (PROJECT / "src" / "worksheets" / "qr-code.js").read_text(encoding="utf-8")
        run = f"{code}\nprint(JSON.stringify({json.dumps(ids)}.map(id => qrCode(setLink({{ id }})))))"
        codes = subprocess.run([JSC, "-e", run], capture_output=True, encoding="utf-8", timeout=60)
        self.assertEqual(codes.returncode, 0, codes.stdout + codes.stderr)
        reader = PROJECT / "tests" / "read_codes.swift"
        read = subprocess.run(["swift", reader], input=codes.stdout, capture_output=True, encoding="utf-8", timeout=120)
        self.assertEqual(read.returncode, 0, read.stderr)
        self.assertEqual(json.loads(read.stdout), [f"https://www.missleesgames.com/?set={id}" for id in ids])

    def test_the_homework_for_every_lesson(self):
        sets = builder.finished(json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8")))
        extra = json.loads((PROJECT / "sets" / "lessons.json").read_text(encoding="utf-8"))["words"]
        words = [{"word": p["word"].strip(), "pronunciation": p.get("pronunciation")} for p in [*(p for s in sets for p in s["pairs"]), *extra] if p.get("asset")]
        files = r"core/(?:helpers|hangul|pronounce|strokes)\.js|learn/(?:lessons|sentences|word-families|challenge)\.js|worksheets/[\w-]+\.js"
        report = self.run_rules(files, "checkHomework(JSON.parse(readline()))", words)
        tabs = json.loads((PROJECT / "src" / "learn" / "lesson-pages.json").read_text(encoding="utf-8"))
        self.assertEqual(report["made"], sum(len(group["lessons"]) for tab in tabs for group in tab["groups"]), "one for each lesson")

    def test_awkward_sets(self):
        self.make([(title, split(words)) for title, words in AWKWARD.items()], 10)

    def test_random_mixtures_of_words(self):
        pick = random.Random(1)
        lists = [words for _, words in self.sets] + [split(words) for words in AWKWARD.values()]
        real = sorted({word for words in lists for word in words if length(word) <= LONGEST})
        syllables = sorted({ch for word in real for ch in word if "가" <= ch <= "힣"})
        made_up = ["".join(pick.choices(syllables, k=pick.randint(1, 6))) for _ in range(400)]
        mixtures = [pick.sample(words, pick.randint(1, 40)) for words in [real, made_up] * 100]
        self.make([(f"Mixture {n}", words) for n, words in enumerate(mixtures)], 1)

    def test_a_word_search_is_only_offered_when_it_suits(self):
        long, short = split("사과, 포도, 딸기, 수박, 바나나"), split("눈, 코, 입, 귀, 손")
        phrases = split("한 시, 두 시, 세 시, 네 시, 다섯 시")
        sets = {
            "enough words": long,
            "too few words": long[:4] + short[:2],
            "mostly longer words": long + short[:4],
            "half short words": long + short,
            "mostly phrases": long[:4] + phrases,
            "the same words again": long[:4] + long[:4],
        }
        offered = self.make(sets.items(), 1)
        self.assertEqual([name for name in sets if "search" in offered[name]], ["enough words", "mostly longer words"])

    def test_every_phrase_is_short_enough_to_write(self):
        long = [word for _, words in self.sets for word in words if length(word) > LONGEST]
        self.assertEqual(long, [], "too long: they need squares under 10 mm wide in Tracing and Write the word")


if __name__ == "__main__":
    unittest.main()
