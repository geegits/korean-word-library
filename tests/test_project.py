"""Checks the build and the word editor's server, on a temporary copy with a stand-in for GitHub.

Run from the project folder: python3 -m unittest discover tests
"""
import array
import base64
import hashlib
import importlib.util
import io
import json
import os
import pathlib
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import unittest
import unittest.mock
import urllib.error
import urllib.request
import wave

PROJECT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT))
sys.dont_write_bytecode = True
import build as builder  # noqa: E402
import speech  # noqa: E402

JPEG = b"\xff\xd8\xff\xe0 not a real picture, but it starts like one"


def word(n, text, **picture):
    return {"id": f"w{n}", "word": text, **(picture or {"emoji": "🍎"})}


def word_set(*pairs, **more):
    return {"id": "s1", "title": "Test", "perRound": 8, "speed": "slow", "pairs": list(pairs), **more}


# Every Mac has this, for running JavaScript without a browser.
JSC = pathlib.Path("/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc")

# How words are said, by the standard pronunciation rules. Most are the official examples, from
# https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002.
SAID = dict(
    pair.split("=")
    for pair in """
    키읔=키윽 있다=읻따 넓다=널따 핥다=할따 값=갑 없다=업따 닭=닥 맑다=막따 늙지=늑찌 젊다=점따 읊다=읍따 맑게=말께 묽고=물꼬
    놓고=노코 좋던=조턴 많고=만코 닳지=달치 맏형=마텽 좁히다=조피다 꽂히다=꼬치다 넓히다=널피다 앉히다=안치다 닿소=다쏘 많소=만쏘 싫소=실쏘
    놓는=논는 않네=안네 뚫네=뚤레 낳은=나은 많아=마나 싫어도=시러도 깎아=까까 있어=이써 덮이다=더피다 넋이=넉씨 닭을=달글 핥아=할타 값을=갑쓸 없어=업써
    굳이=구지 미닫이=미다지 밭이=바치 벼훑이=벼훌치 굳히다=구치다 닫히다=다치다 묻히다=무치다
    먹는=멍는 국물=궁물 깎는=깡는 키읔만=키응만 긁는=긍는 흙만=흥만 닫는=단는 짓는=진는 있는=인는 쫓는=쫀는 붙는=분는 앞마당=암마당 없는=엄는
    담력=담녁 침략=침냑 강릉=강능 대통령=대통녕 막론=망논 백리=뱅니 협력=혐녁 난로=날로 신라=실라 칼날=칼랄 물난리=물랄리
    국밥=국빱 깎다=깍따 넋받이=넉빠지 삯돈=삭똔 닭장=닥짱 칡범=칙뻠 뻗대다=뻗때다 옷고름=옫꼬름 꽃다발=꼳따발 낯설다=낟썰다 밭갈이=받까리 덮개=덥깨 값지다=갑찌다
    앉고=안꼬 닮고=담꼬 떫지=떨찌 희망=히망 띄어쓰기=띠어쓰기 다쳐=다처 가져=가저 떡볶이=떡뽀끼 축하=추카 괜찮아요=괜차나요 의사=의사 불고기=불고기 강아지=강아지
    """.split()
)


def copy_folder(source, target):
    """On a Mac, a copy like this takes no space, and almost no time."""
    if sys.platform == "darwin":
        subprocess.run(["cp", "-Rcp", source, target], check=True)
        shutil.rmtree(target / "__pycache__", ignore_errors=True)
    else:
        shutil.copytree(source, target, ignore=shutil.ignore_patterns("__pycache__"))


# Where run.py has already made a project with a stand-in for GitHub, so that each test only has to copy it.
READY = "PUBLISHED_READY"


class ProjectCopy(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = pathlib.Path(self.temp.name).resolve() / "a project"  # the real folder's path has a space too
        self.make_project()

    def make_project(self):
        self.root.mkdir()
        for name in ("src", "art", "editor"):
            copy_folder(PROJECT / name, self.root / name)
        for name in ("build.py", "pages.py", "speech.py", ".gitignore"):
            shutil.copy(PROJECT / name, self.root / name)
        (self.root / "docs").mkdir()
        shutil.copy(PROJECT / "docs" / "icon.png", self.root / "docs" / "icon.png")
        (self.root / "sets" / "pictures").mkdir(parents=True)
        self.write_sets([word_set(word(1, "사과"), word(2, "포도"))])

    def write_sets(self, sets):
        (self.root / "sets" / "sets.json").write_text(builder.format_sets(sets), encoding="utf-8")

    def page(self):
        return (self.root / "docs" / "index.html").read_text(encoding="utf-8")

    def page_sets(self):
        """The word sets, as the page's own code reads them."""
        return json.loads(re.search(r'<script[^>]* id="sets"[^>]*>(.*?)</script>', self.page(), re.S)[1])


class BuildTest(ProjectCopy):
    def test_unfinished_words_and_sets_are_left_out(self):
        sets = [
            word_set(word(1, "사과"), word(2, "포도"), word(3, ""), word(4, "수박", emoji="")),
            word_set(word(5, "하나"), id="s2"),
        ]
        result = builder.finished(sets)
        self.assertEqual([[p["word"] for p in s["pairs"]] for s in result], [["사과", "포도"]])
        self.assertEqual(len(sets[0]["pairs"]), 4, "the saved sets must not change")

    def test_distraction_words_are_kept_apart_from_the_answers(self):
        (self.root / "sets" / "pictures" / "bus.jpg").write_bytes(JPEG)
        extra = [word(3, "나비", emoji=""), word(4, "버스", asset="bus"), word(5, " 사과"), word(6, "나비"), word(7, "")]
        sets = [word_set(word(1, "사과"), word(2, "포도"), distractors=extra), word_set(word(8, "하나"), distractors=extra, id="s2")]
        self.assertEqual(json.loads(builder.format_sets(sets)), sets)
        [result] = builder.finished(sets)
        self.assertEqual([p["word"] for p in result["pairs"]], ["사과", "포도"])
        self.assertEqual([p["id"] for p in result["distractors"]], ["w3", "w4"], "not an answer, a repeat or a blank")
        self.assertEqual(speech.spoken([result]), ["사과", "포도", "나비", "버스"])
        self.write_sets(sets)
        builder.build(self.root)
        self.assertEqual([p.get("img") for p in self.page_sets()[0]["distractors"]], [None, "pictures/bus.jpg"])
        self.assertNotIn("distractors", builder.finished([word_set(word(1, "사과"), word(2, "포도"), distractors=[word(3, "")])])[0])

    def test_lessons_can_have_words_and_sounds_of_their_own(self):
        (self.root / "sets" / "pictures" / "sunrise.jpg").write_bytes(JPEG)
        (self.root / "sets" / "lessons.json").write_text(json.dumps({"words": [{"word": "해돋이", "asset": "sunrise"}], "sounds": "가 나"}), encoding="utf-8")
        audio = self.root / "sets" / "audio"
        audio.mkdir()
        for text in ("해돋이", "가"):
            (audio / speech.clip_name(text)).write_bytes(text.encode())
        self.assertEqual(builder.build(self.root), 1, "they aren't a set")
        self.assertIn('[{"word":"해돋이","img":"pictures/sunrise.jpg"}]', self.page())
        self.assertRegex(self.page(), r'\{"해돋이":"audio/\w+\.m4a","가":"audio/\w+\.m4a"\}')

    def test_questions_need_a_clue_and_right_and_wrong_words(self):
        pairs = (word(1, "곰"), word(2, "나비"), word(3, "감자", emoji=""))

        def asked(clue, words, kind="belong", **more):
            questions = [{"id": "q", "clue": clue, "auto": True, "words": words}]
            [result] = builder.finished([word_set(*pairs, question=kind, questions=questions, **more)])
            self.assertNotIn("question", result)
            return result.get("questions")

        self.assertEqual(asked(" ㄱ ", ["w1", "w3", "gone"]), [{"id": "q", "clue": "ㄱ", "words": ["w1"]}])
        self.assertIsNone(asked("ㄱ", ["w1"], kind="match"))
        self.assertIsNone(asked(" ", ["w1"]))
        self.assertIsNone(asked("ㄱ", []))
        self.assertIsNone(asked("동물", ["w1", "w2"]), "nothing would be wrong")
        self.assertEqual(len(asked("동물", ["w1", "w2"], distractors=[word(4, "물")])), 1)

    def test_every_set_has_a_level(self):
        def level(**more):
            return builder.finished([word_set(word(1, "곰"), word(2, "나비"), **more)])[0]["level"]

        self.assertEqual([level(level="1"), level(level="general"), level(), level(level="12")], ["1", "general", "general", "general"])

    def test_a_group_is_kept_only_if_it_has_a_name(self):
        def group(**more):
            return builder.finished([word_set(word(1, "곰"), word(2, "나비"), **more)])[0].get("group")

        self.assertEqual([group(group=" Topics "), group(group=" "), group()], ["Topics", None, None])

    def test_a_new_level_reaches_the_page(self):
        levels = [*builder.LEVELS, {"id": "x1", "name": "Holidays"}]
        (self.root / "sets" / "levels.json").write_text(builder.format_levels(levels), encoding="utf-8")
        self.assertEqual(builder.read_levels(self.root), levels)
        self.write_sets([word_set(word(1, "곰"), word(2, "나비"), level="x1")])
        builder.build(self.root)
        self.assertIn('{"id":"x1","name":"Holidays"}', self.page())
        self.assertIn('"level":"x1"', self.page())

    def test_the_title_reaches_the_page(self):
        builder.build(self.root)
        self.assertIn("<h1>Korean Word Library</h1>", self.page())
        (self.root / "sets" / "site.json").write_text(builder.format_title("한글 <b> & \"fun\""), encoding="utf-8")
        builder.build(self.root)
        self.assertIn("<h1>한글 &lt;b&gt; &amp; &quot;fun&quot;</h1>", self.page())

    def test_each_set_has_a_page_for_search_engines(self):
        self.write_sets([word_set({**word(1, "사과"), "sentence": "<사과>"}, word(2, "포도"), title="Vowels ㅏ ㅗ"), word_set(word(1, "곰"), title="Unfinished", id="s2")])
        builder.build(self.root)
        folder = self.root / "docs" / "words"
        self.assertEqual({f.name for f in folder.iterdir()}, {"index.html", "vowels-a-o.html"})
        text = (folder / "vowels-a-o.html").read_text(encoding="utf-8")
        self.assertIn('<p lang="ko">&lt;사과&gt;</p>', text)
        self.assertIn('href="../?set=s1"', text)
        self.assertNotIn("<사과>", text)
        self.assertIn('href="vowels-a-o.html"', (folder / "index.html").read_text(encoding="utf-8"))
        self.assertIn("/words/vowels-a-o.html</loc>", (self.root / "docs" / "sitemap.xml").read_text(encoding="utf-8"))

    def test_a_word_page_has_english_and_a_heading_people_search_for(self):
        with_english = [{**word(1, "강아지"), "english": "puppy"}, {**word(2, "고양이"), "english": "cat"}]
        self.write_sets([word_set(*with_english, title="Animals"), word_set(*with_english, title="My <own> set", id="s2")])
        builder.build(self.root)
        folder = self.root / "docs" / "words"
        text = (folder / "animals.html").read_text(encoding="utf-8")
        self.assertIn("<h1>Animals in Korean</h1>", text)
        self.assertIn('<span class="english">puppy</span>', text)
        self.assertIn("강아지 (puppy), 고양이 (cat).", text)
        self.assertIn("<h1>My &lt;own&gt; set: Korean words</h1>", (folder / "my-own-set.html").read_text(encoding="utf-8"))

    def test_each_lesson_has_a_page_for_search_engines(self):
        tabs = json.loads((PROJECT / "src" / "learn" / "lesson-pages.json").read_text(encoding="utf-8"))
        lessons = [lesson for tab in tabs for group in tab["groups"] for lesson in group["lessons"]]
        ids, names = [v["id"] for v in lessons], [v["name"] for v in lessons]
        self.assertEqual((len(set(ids)), len(set(names))), (len(ids), len(ids)))
        sets = {s["id"] for s in json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8"))}
        folder = PROJECT / "docs" / "lessons"
        self.assertEqual({f.stem for f in folder.iterdir()}, {"index", *names})
        sitemap = (PROJECT / "docs" / "sitemap.xml").read_text(encoding="utf-8")
        for v in lessons:
            with self.subTest(lesson=v["id"]):
                self.assertRegex(v["name"], r"^[a-z0-9]+(-[a-z0-9]+)*$")
                self.assertLessEqual(len(v["title"]), 60, "search results cut off a longer one")
                self.assertLessEqual(len(v["description"]), 165)
                self.assertLessEqual({*v["next"]}, {*ids} - {v["id"]})
                self.assertLessEqual({*v["words"]}, sets)
                self.assertIn(f"/lessons/{v['name']}.html</loc>", sitemap)
                text = (folder / f"{v['name']}.html").read_text(encoding="utf-8")
                self.assertIn(f'href="../?learn={v["id"]}"', text)
                self.assertGreaterEqual(len(re.findall("<button data-clip=", text)), 2, "most examples need a recording")
                for place in re.findall(r'(?:href|src|data-clip)="(\.\./[^"?#]+|[a-z][a-z0-9-]*\.html)["?]', text):
                    self.assertTrue((folder / place).exists(), place)

    def test_a_mistyped_address_leads_back_to_the_games(self):
        builder.build(self.root)
        docs = self.root / "docs"
        places = re.findall(r'(?:href|src)="([^"?]+)', (docs / "404.html").read_text(encoding="utf-8"))
        self.assertIn("/", places)
        for place in places:
            self.assertTrue(place.startswith("/"), f"{place}: the page can be shown in any folder")
            self.assertTrue((docs / place[1:] / "index.html" if place.endswith("/") else docs / place[1:]).exists(), place)

    def test_nothing_can_be_highlighted_saved_or_zoomed_in_the_app(self):
        self.write_sets([word_set(word(1, "사과"), word(2, "포도"))])
        builder.build(self.root)
        docs = self.root / "docs"
        found = {page.relative_to(docs).as_posix(): page.read_text(encoding="utf-8") for page in docs.rglob("*.html")}
        self.assertLessEqual({"index.html", "404.html", "words/index.html", "words/test.html", "lessons/index.html", "lessons/eun-or-neun.html"}, set(found))
        # Every page there is, so that a new kind of page is checked too, even one put straight into the published folder.
        found |= {f"docs/{page.relative_to(PROJECT / 'docs').as_posix()}": page.read_text(encoding="utf-8") for page in (PROJECT / "docs").rglob("*.html")}
        # What the file does is checked in test_screens.py, by trying to do each thing.
        rules = (PROJECT / "src" / "core" / "app-links.js").read_text(encoding="utf-8").strip()
        for name, text in found.items():
            self.assertIn(rules, text, f"{name} needs src/core/app-links.js, so that nothing can be highlighted, saved, zoomed, magnified or dragged past its edges in the home screen app")

    def test_older_ipads_can_read_the_code(self):
        """Safari before 16.4 can't read a look-behind, (?<= or (?<!, and then none of the page's code runs. Some iPads can't be updated past 15."""
        pages = [*(PROJECT / "docs").rglob("*.html"), *(PROJECT / "docs").glob("*.js")]
        self.assertGreater(len(pages), 100)
        for page in pages:
            text = page.read_text(encoding="utf-8")
            for newer in ("(?<=", "(?<!"):
                self.assertNotIn(newer, text, f"{page.name}: write this another way, as it stops the whole website on older iPads")

    def test_a_strip_at_the_top_stops_the_blur_under_the_clock(self):
        self.write_sets([word_set(word(1, "사과"), word(2, "포도"))])
        builder.build(self.root)
        text = (self.root / "docs" / "index.html").read_text(encoding="utf-8")
        self.assertRegex(text, r'<body>\s*<div id="top-strip"', "it must be there from the start")
        style = re.search(r"#top-strip \{\s*display: block;(.*?)\}", text, re.S).group(1)
        for rule in ("position: fixed", "inset: 0 0 auto", "height: 12px", "z-index: 2147483647", "background-color: var(--page", "background-clip: text"):
            self.assertIn(rule, style, "without this, iPads and iPhones blur the top of the home screen app: see src/core/base.css")

    def test_a_page_keeps_its_address(self):
        def names():
            builder.build(self.root)
            return {f.stem for f in (self.root / "docs" / "words").iterdir()} - {"index"}

        two = word(1, "곰"), word(2, "나비")
        self.write_sets([word_set(*two, title="Bears")])
        self.assertEqual(names(), {"bears"})
        self.write_sets([word_set(*two, title="How many?")])
        self.assertEqual(names(), {"how-many"}, "a preview doesn't settle it")
        builder.keep_addresses(self.root)
        self.write_sets([word_set(*two, title="Counting"), word_set(*two, title="How many", id="s2"), word_set(*two, title="책", id="s3")])
        self.assertEqual(names(), {"how-many", "how-many-2", "chaek"})
        self.write_sets([word_set(two[0], title="Counting"), word_set(*two, title="How many", id="s2")])
        builder.keep_addresses(self.root)
        self.assertEqual(names(), {"how-many-2"})
        self.write_sets([word_set(*two, title="Counting")])
        self.assertEqual(names(), {"how-many"}, "it waits for an unfinished set")

    def test_the_version_changes_only_when_the_page_does(self):
        def version():
            builder.build(self.root)
            found = (self.root / "docs" / "version.txt").read_text(encoding="utf-8").strip()
            self.assertIn(f'VERSION = "{found}"', self.page())
            return found

        first = version()
        index = self.root / "docs" / "index.html"
        date = re.compile(r'RELEASED = "([^"]*)"')
        self.assertRegex(date.search(self.page())[1], r"^20\d\d-\d\d-\d\dT\d\d:\d\d:00Z$")
        index.write_text(date.sub('RELEASED = "2020-01-02T03:04:00Z"', self.page()), encoding="utf-8")
        self.assertEqual(version(), first)
        self.assertEqual(date.search(self.page())[1], "2020-01-02T03:04:00Z", "the same version keeps its date")
        self.write_sets([word_set(word(1, "사과"), word(2, "딸기"))])
        self.assertNotEqual(version(), first)
        self.assertNotEqual(date.search(self.page())[1], "2020-01-02T03:04:00Z")

    def test_the_reset_can_take_the_place_of_the_file_that_keeps_the_page(self):
        for keep, name in ((True, "sw.js"), (False, "sw-reset.js")):
            with unittest.mock.patch.object(builder, "KEEP_PAGE", keep):
                builder.build(self.root)
            self.assertEqual((self.root / "docs" / "sw.js").read_bytes(), (self.root / "src" / name).read_bytes())

    def test_two_pages_do_not_style_the_same_name(self):
        # All the styling is joined together, so a name used by both a lesson and the map changes both.
        owner, clashes = {}, []
        for file in sorted((PROJECT / "src").rglob("*.css")):
            if file.name in ("small-screens.css", "themes.css"):  # these are meant to change the others
                continue
            for selectors in re.findall(r"([^{};]+)\{", re.sub(r"/\*.*?\*/", "", file.read_text(encoding="utf-8"), flags=re.S)):
                for name in re.findall(r"(?:^|,)\s*(\.[\w-]+)\s*(?=,|$)", selectors):
                    if owner.setdefault(name, file.name) != file.name:
                        clashes.append(f"{name} is in both {owner[name]} and {file.name}")
        self.assertEqual(clashes, [])

    def test_every_style_has_its_pictures(self):
        code = (PROJECT / "src" / "core" / "themes.js").read_text(encoding="utf-8")
        [styles] = re.findall(r"^const THEMES = \{\n(.+?)^\};", code, re.S | re.M)
        names = re.findall(r"^  (\w+): \{", styles, re.M)
        self.assertEqual(len(names), 12)
        for name in names:
            for copy in ("", "-friend", "-friend-small", "-sad"):
                self.assertTrue((PROJECT / "art" / "themes" / f"{name}{copy}.webp").exists(), name + copy)
            for place in range(1, 5):
                self.assertTrue((PROJECT / "art" / "maps" / f"{name}-{place}.webp").exists(), f"{name} {place}")
        listed = re.findall(r"scenery: \[(.+?)\]", code)
        self.assertEqual(len(listed), len(names))
        for name in re.findall(r'"([\w-]+)"', " ".join(listed)):
            self.assertTrue((PROJECT / "art" / "scenery" / f"{name}.webp").exists(), name)

    def test_every_style_has_a_colour_for_each_level(self):
        code = (PROJECT / "src" / "core" / "themes.js").read_text(encoding="utf-8")
        named = dict(re.findall(r'(\b[A-Z]+) = "(#\w+)"', code))
        [more] = re.findall(r"MORE_COLORS = \[(.+?)\]", code)
        every = re.findall(r"colors: \[(.+?)\]", code)
        self.assertEqual(len(every), 12, "one list for each style")
        for colours in every:
            used = [named.get(c, c) for c in re.findall(r"#?\w+", f"{colours} {more}")]
            self.assertEqual((len(used), len(set(used))), (builder.MAX_LEVELS, builder.MAX_LEVELS), colours)

    def test_every_game_picture_exists(self):
        code = "".join(file.read_text(encoding="utf-8") for file in (PROJECT / "src" / "games").glob("*.js"))
        names = re.findall(r'gamePicture\("([\w-]+)"[,)]', code)
        self.assertGreater(len(names), 10)
        names += re.findall(r'drawing\("games/([\w-]+)"\)', code)
        for name in names + [f"fish-{n}" for n in range(1, 7)] + [f"cake-{n}" for n in range(1, 6)]:
            self.assertTrue((PROJECT / "art" / "games" / f"{name}.webp").exists(), name)

    def test_opening_pictures(self):
        """Each is the exact size its device needs, or it isn't shown. Any that can be stretched sideways is plain."""
        page = (PROJECT / "src" / "page.html").read_text(encoding="utf-8")
        links = re.findall(
            r'startup-image" media="\(device-width: (\d+)px\) and \(device-height: (\d+)px\) and \(-webkit-device-pixel-ratio: (\d)\)'
            r' and \(orientation: (\w+)\)" href="opening/([^"]+)"', page)
        self.assertEqual(len(links), page.count("apple-touch-startup-image"))
        turns = {link[:3] for link in links if link[3] == "landscape"}
        used = set()
        for wide, tall, scale, way, name in links:
            size = (tall, wide) if way == "landscape" else (wide, tall)
            rabbit = f"{wide}x{tall}-{scale}.png"
            self.assertEqual(name, f"plain-{size[0]}x{size[1]}-{scale}.png" if (wide, tall, scale) in turns else rabbit)
            for file, (w, h) in ((name, size), (rabbit, (wide, tall))):
                head = (PROJECT / "docs" / "opening" / file).read_bytes()[16:24]
                self.assertEqual(head, b"".join((int(n) * int(scale)).to_bytes(4, "big") for n in (w, h)), file)
            used |= {name, rabbit}
        self.assertEqual({file.name for file in (PROJECT / "docs" / "opening").glob("*.png")}, used)

    def test_every_game_has_an_icon(self):
        code = (PROJECT / "src" / "core" / "game-list.js").read_text(encoding="utf-8")
        games = re.findall(r"^  (\w+): \{$", code, re.M)
        self.assertGreater(len(games), 20)
        self.assertEqual(sorted(games), sorted(file.stem for file in (PROJECT / "art" / "icons").glob("*.webp")))

    def test_a_diagram_needs_two_named_places(self):
        def points(*words):
            return {"asset": "abc", "points": [{"x": 0, "y": 0, "word": w} for w in words]}

        pairs = (word(1, "사과"), word(2, "포도"))
        self.assertNotIn("diagram", builder.finished([word_set(*pairs, diagram=points("눈", ""))])[0])
        self.assertEqual(len(builder.finished([word_set(*pairs, diagram=points("눈", "코", ""))])[0]["diagram"]["points"]), 2)

    def test_saved_sets_read_back_the_same(self):
        sets = [word_set(word(1, "사과", emoji='"\\<'), sentence="x"), word_set(id="empty")]
        self.assertEqual(json.loads(builder.format_sets(sets)), sets)

    def test_english_meanings_reach_the_page(self):
        sets = [word_set(word(1, "팔", emoji="💪", english="arm"), word(2, "포도"))]
        self.write_sets(sets)
        self.assertEqual(json.loads((self.root / "sets" / "sets.json").read_text(encoding="utf-8")), sets)
        builder.build(self.root)
        self.assertEqual([(p["word"], p.get("english")) for p in self.page_sets()[0]["pairs"]], [("팔", "arm"), ("포도", None)])

    @unittest.skipUnless(JSC.exists(), "needs a Mac")
    def test_the_word_editor_lists_every_sentence_in_the_lessons(self):
        """So that each can have a new take. Its own code and the lessons' share one page, so no name can be used twice."""
        page = (PROJECT / "editor" / "index.html").read_text(encoding="utf-8")
        files = [f for name in re.findall(r'<script src="([\w-]+\.js)">', page) if not (PROJECT / "editor" / name).exists() for f in (PROJECT / "src").glob(f"*/{name}")]
        self.assertIn("sentences.js", [f.name for f in files])
        code = "const clean = s => String(s || '').trim();\n" + "".join(f.read_text(encoding="utf-8") for f in files)
        file = self.root / "played.js"
        file.write_text(code + "\nprint(JSON.stringify(Object.values(STEP_LESSONS).map(l => [playedIn(l).map(s => s.text), sentencesIn(l)])));", encoding="utf-8")
        result = subprocess.run([JSC, file], capture_output=True, encoding="utf-8", timeout=30)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        listed = set()
        for played, said in json.loads(result.stdout):
            self.assertEqual(set(said) - set(played), set())
            listed.update(played)
        lessons = json.loads((PROJECT / "sets" / "lessons.json").read_text(encoding="utf-8"))
        self.assertEqual(set(lessons["sentences"]) - listed, set())
        # The editor's own list has them all too, with the real word sets.
        sets = json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8"))
        editor = (PROJECT / "editor" / "lesson-words.js").read_text(encoding="utf-8")
        given = f"lessonSentences = {json.dumps(lessons['sentences'])}; lessonWords = {json.dumps(lessons['words'])};"
        file.write_text(f"$ = () => ({{}}); // there's no page here\nlet sets = {json.dumps(sets)};\n{code}\n{editor}\n{given}\nprint(JSON.stringify(allSentences().map(s => s.text)));", encoding="utf-8")
        result = subprocess.run([JSC, file], capture_output=True, encoding="utf-8", timeout=30)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(set(lessons["sentences"]) - set(json.loads(result.stdout)), set())
        names = re.compile(r"^(?:async )?(?:const|let|function) (\w+)", re.M)
        own = {n for f in (PROJECT / "editor").glob("*.js") for n in names.findall(f.read_text(encoding="utf-8"))}
        self.assertEqual(own & set(names.findall(code.split("\n", 1)[1])), set(), "names used by both")

    @unittest.skipUnless(JSC.exists(), "needs a Mac")
    def test_words_are_written_as_they_are_said(self):
        code = "const clean = s => String(s || '').trim();\n"
        code += "".join((PROJECT / "src" / "core" / name).read_text(encoding="utf-8") for name in ("hangul.js", "pronounce.js"))
        phrases = {
            "잘 먹겠습니다": "잘 먹껟씀니다",
            "다섯 시": "다섣 씨",
            "여섯 마리": "여선 마리",
            "먹을 거예요": "머글 꺼예요",
            "한국 음식": "",  # said separately, so it's the same as its spelling
            "얼마예요?": "",
        }
        pairs = [{"word": w} for w in [*SAID, *phrases]]
        pairs += [{"word": "물고기", "pronunciation": "물꼬기"}, {"word": "앞문", "pronunciation": "앞문"}]
        pairs += [{"word": "앞문", "pronunciation": "암문이"}]  # from before its word changed, so it isn't used
        file = self.root / "pronounce.js"
        file.write_text(f"{code}\nprint(JSON.stringify({json.dumps(pairs, ensure_ascii=False)}.map(saidAs)));", encoding="utf-8")
        result = subprocess.run([JSC, file], capture_output=True, encoding="utf-8", timeout=30)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        said = json.loads(result.stdout)
        self.assertEqual(said[-3:], ["물꼬기", "", "암문"])
        expected = {**{w: "" if s == w else s for w, s in SAID.items()}, **phrases}
        self.assertEqual(dict(zip([*SAID, *phrases], said)), expected)

    def test_words_cannot_break_out_of_the_page(self):
        self.write_sets([word_set(word(1, "</script><b>"), word(2, "포도"))])
        builder.build(self.root)
        self.assertNotIn("</script><b>", self.page())
        self.assertEqual([p["word"] for p in self.page_sets()[0]["pairs"]], ["</script><b>", "포도"])

    def test_only_pictures_in_use_reach_the_page(self):
        for name in ("used", "unused"):
            (self.root / "sets" / "pictures" / f"{name}.jpg").write_bytes(JPEG)
        self.write_sets([word_set(word(1, "사과", asset="used"), word(2, "포도"))])
        builder.build(self.root)
        self.assertEqual([f.name for f in (self.root / "docs" / "pictures").iterdir()], ["used.jpg"])
        self.assertIn("pictures/used.jpg", self.page())

    def test_the_list_of_sets_uses_small_copies(self):
        drawing = next(f for f in sorted((PROJECT / "sets" / "pictures").glob("*.jpg")) if f.stat().st_size > 40000)
        shutil.copy(drawing, self.root / "sets" / "pictures" / "real.jpg")
        (self.root / "sets" / "pictures" / "broken.jpg").write_bytes(JPEG)
        self.write_sets([
            word_set(word(1, "사과", asset="real"), word(2, "포도")),
            {**word_set(word(1, "사과", asset="broken"), word(2, "포도")), "id": "s2"},
        ])
        builder.build(self.root)
        small, light = (self.root / "docs" / "small" / name for name in ("real.jpg", "real.avif"))
        self.assertEqual(set((self.root / "docs" / "small").iterdir()), {small, light})
        self.assertEqual(self.page().count('"cover":"small/real.jpg","lightCover":1'), 1)
        self.assertLess(light.stat().st_size, small.stat().st_size)
        self.assertEqual(self.page_sets()[1]["pairs"][0]["img"], "pictures/broken.jpg")
        self.assertNotIn("small/broken.jpg", self.page(), "the full picture is used if a small one can't be made")
        self.assertLess(small.stat().st_size, drawing.stat().st_size)

    def test_no_two_sets_in_a_level_open_with_the_same_picture(self):
        def a_set(name, level, *images):
            return {"id": name, "level": level, "pairs": [{"img": i} for i in images]}

        sets = [a_set("a", "1", "bow", "name"), a_set("b", "1", "bow", "wave"), a_set("c", "2", "bow"), a_set("d", "1", "bow")]
        self.assertEqual(builder.choose_covers(sets), {"a": "bow", "b": "wave", "c": "bow", "d": "bow"}, "the last has no other picture")
        real = json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8"))
        for s in real:
            s["pairs"] = [{"img": p["asset"]} for p in s["pairs"] if p.get("asset")]
        covers = builder.choose_covers(real)
        shown = [(s["level"], covers[s["id"]]) for s in real if s["id"] in covers]
        self.assertEqual(len(shown), len(set(shown)))
        self.assertEqual({s["id"] for s in real if s["pairs"]} - set(covers), set(), "every set has one")

    def test_pictures_get_a_lighter_copy(self):
        drawing = next(f for f in sorted((PROJECT / "sets" / "pictures").glob("*.jpg")) if f.stat().st_size > 40000)
        shutil.copy(drawing, self.root / "sets" / "pictures" / "real.jpg")
        (self.root / "sets" / "pictures" / "broken.jpg").write_bytes(JPEG)
        self.write_sets([word_set(word(1, "사과", asset="real"), word(2, "포도", asset="broken"))])
        builder.build(self.root)
        self.assertEqual({f.name for f in (self.root / "docs" / "pictures").iterdir()}, {"real.jpg", "real.avif", "broken.jpg"})
        self.assertEqual(self.page().count('"img":"pictures/real.jpg","light":1'), 1)
        self.assertNotIn('"img":"pictures/broken.jpg","light"', self.page())

    def test_no_light_copy_is_in_tiles(self):
        """Firefox can't show a picture that's saved in tiles, so a big one gets a smaller copy."""
        drawing = next(PROJECT / "sets" / "pictures" / f"{s['diagram']['asset']}.jpg" for s in json.loads((PROJECT / "sets" / "sets.json").read_text(encoding="utf-8")) if s["title"] == "Animals")
        shutil.copy(drawing, self.root / "sets" / "pictures" / "big.jpg")
        self.write_sets([word_set(word(1, "사과", asset="big"), word(2, "포도"))])
        for _ in range(2):  # the second time, it's used again
            builder.build(self.root)
            self.assertEqual({f.name for f in (self.root / "docs" / "pictures").iterdir()}, {"big.jpg", "big-1000.avif"})
            self.assertIn('"img":"pictures/big.jpg","light":"-1000"', self.page())
        for folder in (self.root, PROJECT):
            tiled = [f.name for f in (folder / "docs").rglob("*.avif") if b"grid" in f.read_bytes()[:1000]]
            self.assertEqual(tiled, [])

    def test_a_changed_drawing_gets_a_new_address(self):
        def address():
            builder.build(self.root)
            [file] = (self.root / "docs" / "art" / "games").glob("mole-*.webp")
            self.assertIn(f'"games/mole":"{file.stem[5:]}"', self.page())
            return file.name

        first = address()
        self.assertEqual(address(), first)
        (self.root / "art" / "games" / "mole.webp").write_bytes(b"another drawing")
        self.assertNotEqual(address(), first)

    def test_the_size_of_everything_is_about_right(self):
        """The button that saves everything for offline says how big it is. If this fails, change ALL_FILES in src/core/saved-files.js."""
        docs = PROJECT / "docs"
        page = (docs / "index.html").read_text(encoding="utf-8")
        size = heavy = sum(file.stat().st_size for file in (docs / "art").rglob("*.webp"))
        for name, light in dict(re.findall(r'"((?:pictures|small|audio)/[\w.]+\.\w+)"(?:,"light\w*":(1|"-\d+"))?', page)).items():
            file = docs / name
            heavy += file.stat().st_size
            if light:
                file = file.with_name(file.stem + ("" if light == "1" else light.strip('"')) + ".avif")
            size += file.stat().st_size
        for name, real in (("ALL_FILES", size), ("ALL_FILES_OLDER", heavy)):
            says = int(re.search(name + r" = (\d+)", page)[1])
            self.assertLess(abs(real / 1e6 - says), 4, name)

    def test_old_files_are_cleared_from_docs(self):
        folder = self.root / "docs" / "pictures"
        (folder / "a folder").mkdir(parents=True)
        (folder / "old.jpg").write_bytes(JPEG)
        builder.build(self.root)
        self.assertEqual([f.name for f in folder.iterdir()], ["a folder"])

    def test_a_missing_picture_stops_the_build(self):
        self.write_sets([word_set(word(1, "사과", asset="gone"), word(2, "포도"))])
        with self.assertRaisesRegex(builder.BuildError, "사과"):
            builder.build(self.root)

    def test_a_file_left_off_the_list_stops_the_build(self):
        (self.root / "src" / "games" / "new-game.js").write_text("")
        with self.assertRaisesRegex(builder.BuildError, "games/new-game.js"):
            builder.build(self.root)


class StandInForGoogle:
    """Makes different sounds each time, like the real voice, and costs nothing."""

    def stand_in(self):
        self.asked = []
        for name, stand_in in (("find_key", lambda: "key"), ("synthesize", self.synthesize)):
            patch = unittest.mock.patch.object(speech, name, stand_in)
            patch.start()
            self.addCleanup(patch.stop)

    def synthesize(self, text, key, rate):
        self.asked.append(text)
        if text == "나쁜":
            raise speech.SpeechError("no")
        return f"sound {len(self.asked)} of {text} at {rate}".encode()


class SpeechTest(StandInForGoogle, ProjectCopy):
    def setUp(self):
        super().setUp()
        self.stand_in()

    def test_each_text_is_made_once(self):
        sets = [word_set(word(1, "사과"), {**word(2, "포도"), "sentence": "포도를 먹어요"}), word_set(word(3, "사과 "), id="s2")]
        texts = speech.spoken(sets)
        self.assertEqual(texts, ["사과", "포도", "포도를 먹어요"])
        self.assertEqual(speech.make_clips(self.root, texts), 3)
        self.assertEqual(speech.make_clips(self.root, texts), 0)
        self.assertEqual(sorted(self.asked), sorted(texts))

    def test_silence_around_a_word_is_cut(self):
        def wav(samples):
            file = io.BytesIO()
            with wave.open(file, "wb") as w:
                w.setparams((1, 2, 24000, 0, "NONE", ""))
                w.writeframes(array.array("h", samples).tobytes())
            return file.getvalue()

        with wave.open(io.BytesIO(speech.trim(wav([0] * 24000 + [9000, -9000] * 6000 + [0] * 12000)))) as result:
            seconds = result.getnframes() / 24000
            loud = [abs(s) > 1000 for s in array.array("h", result.readframes(result.getnframes()))]
        self.assertEqual(sum(loud), 12000, "all of the word is kept")
        self.assertAlmostEqual(seconds, 0.5 + 1 / 8 + 1 / 8, places=2)
        with self.assertRaises(speech.SpeechError):
            speech.trim(wav([0] * 100))

    def test_your_own_voice_is_cut_out_of_the_recording(self):
        """A click, quiet, the word with a soft start, then quiet and another click, all in a room with some noise."""
        noise = [40, -40]
        room = lambda seconds: noise * int(12000 * seconds)
        click = [20000, -20000] * 60
        word = [600, -600] * 1200 + [9000, -9000] * 6000

        def record(samples):
            file = io.BytesIO()
            with wave.open(file, "wb") as w:
                w.setparams((1, 2, 24000, 0, "NONE", ""))
                w.writeframes(array.array("h", samples).tobytes())
            return speech.own_voice(file.getvalue())

        with unittest.mock.patch.object(speech, "compress", lambda sound: sound):
            with wave.open(io.BytesIO(record(click + room(0.8) + word + room(0.8) + click))) as result:
                self.assertAlmostEqual(result.getnframes() / 24000, 0.6 + 1 / 8 + 1 / 7, delta=0.03)
                samples = array.array("h", result.readframes(result.getnframes()))
            self.assertAlmostEqual(max(samples), 28000, delta=5)
            length = lambda samples: wave.open(io.BytesIO(record(samples))).getnframes() / 24000
            around = 1 / 8 + 1 / 7
            for pause in (0.3, 0.5, 0.8):  # slow speech keeps its first and last words
                sentence = click + room(0.4) + word + room(pause) + word + room(pause) + word + room(0.4) + click
                self.assertAlmostEqual(length(sentence), 1.8 + 2 * pause + around, delta=0.04)
            soft = [180, -180] * 2400  # 0.2 seconds at 2% of the word's loudness, as ㅎ can be
            self.assertAlmostEqual(length(click + room(0.5) + soft + word + soft + room(0.5) + click), 1 + around, delta=0.04)
            close = array.array("h", wave.open(io.BytesIO(record(room(0.5) + word + room(0.05) + click))).readframes(10**6))
            self.assertEqual(max(close[: len(close) // 2]), 28000, "a click close to the word doesn't make it quieter")
            puff = [3000, -3000] * 720  # 0.06 seconds, as 크 can be
            self.assertAlmostEqual(length(click + room(0.15) + puff + room(0.15) + click + room(0.3)), 0.06 + around, delta=0.05)
            quiet = [s // 100 for s in room(0.5) + word + room(0.5)]
            self.assertAlmostEqual(length(quiet), 0.6 + around, delta=0.05)
            for nothing in (room(2), click + room(2), []):
                with self.assertRaisesRegex(speech.SpeechError, "Nothing was heard"):
                    record(nothing)
            with self.assertRaisesRegex(speech.SpeechError, "can't be used"):
                speech.own_voice(b"not a recording")

    def test_a_new_voice_needs_new_clips(self):
        before = speech.clip_name("사과")
        with unittest.mock.patch.object(speech, "VOICE", "another"):
            self.assertNotEqual(speech.clip_name("사과"), before)

    def test_the_monthly_limit_stops_it(self):
        with unittest.mock.patch.object(speech, "MONTHLY_LIMIT", 5):
            speech.make_clips(self.root, ["사과", "포도"])
            with self.assertRaisesRegex(speech.SpeechError, "limit"):
                speech.make_clips(self.root, ["수박"])
        self.assertNotIn("수박", self.asked)

    def test_one_failure_keeps_the_other_clips(self):
        with self.assertRaises(speech.SpeechError):
            speech.make_clips(self.root, ["사과", "나쁜"])
        self.assertTrue((self.root / "sets" / "audio" / speech.clip_name("사과")).exists())

    def test_the_page_lists_only_clips_that_exist(self):
        speech.make_clips(self.root, ["사과", "안 써요"])
        builder.build(self.root)
        [file] = (self.root / "docs" / "audio").iterdir()
        self.assertEqual(file.read_bytes(), (self.root / "sets" / "audio" / speech.clip_name("사과")).read_bytes())
        self.assertIn(f'{{"사과":"audio/{file.name}"}}', self.page())

    def test_takes_vary_in_speed_and_ending(self):
        takes = speech.make_takes(self.root, " 사과 ")
        self.assertEqual([slow for slow, _ in takes], [True, True, False, False])
        self.assertEqual([data.decode().split(" at ")[1] for _, data in takes], [str(speech.RATE)] * 2 + ["1"] * 2)
        self.assertEqual(sorted(self.asked), ["사과", "사과", "사과.", "사과."])
        self.asked.clear()
        speech.make_takes(self.root, "뭐예요?")
        self.assertEqual(self.asked, ["뭐예요?"] * 4)


class PublishedCopy(ProjectCopy):
    """A project with its own stand-in for GitHub."""

    def git(self, *args, cwd=None):
        return subprocess.run(["git", *args], cwd=cwd or self.root, check=True, capture_output=True, text=True).stdout

    def make_project(self):
        self.remote = self.root.parent / "remote.git"
        ready = os.environ.get(READY)
        if ready:
            for folder in (self.root, self.remote):
                copy_folder(pathlib.Path(ready) / folder.name, folder)
            self.git("remote", "set-url", "origin", str(self.remote))
            return
        super().make_project()
        self.git("init", "-q", "--bare", "-b", "main", str(self.remote))
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.name", "Test")
        self.git("config", "user.email", "test@example.com")
        builder.build(self.root)
        self.git("add", "-A")
        self.git("commit", "-q", "-m", "Start")
        self.git("remote", "add", "origin", str(self.remote))
        self.git("push", "-q", "-u", "origin", "main")

    @classmethod
    def prepare(cls, folder):
        """Makes the one that the tests copy."""
        first = cls()
        first.root = folder / "a project"
        first.make_project()

    def published(self):
        return self.git("ls-tree", "-r", "--name-only", "main", cwd=self.remote).split()


class TakesTest(StandInForGoogle, PublishedCopy):
    """Runs the editor's own functions here, so that they use the stand-in for Google."""

    def setUp(self):
        super().setUp()
        self.stand_in()
        spec = importlib.util.spec_from_file_location("editor_server", self.root / "editor" / "server.py")
        self.server = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.server)
        self.server.publish()

    def test_a_chosen_take_is_published_and_kept(self):
        self.assertFalse(self.server.status()["changed"])
        before = self.page()
        offer = self.server.offer_takes("사과")
        self.assertEqual(len(offer["takes"]), 4)
        self.assertFalse(self.server.status()["changed"], "only choosing a take is a change")
        chosen = base64.b64decode(offer["takes"][1]["audio"])
        state = self.server.choose_take({"text": "사과", "id": offer["takes"][1]["id"]})
        self.assertTrue(state["changed"])
        self.assertEqual((self.root / "sets" / "audio" / speech.clip_name("사과")).read_bytes(), chosen)
        self.assertEqual(state["newSounds"], ["사과"], "so the editor can mark the word")
        sent = self.server.publish()
        self.assertEqual((sent["changed"], sent["newSounds"]), (False, []))
        self.assertNotEqual(self.page(), before, "or devices couldn't tell there's something new")
        name = hashlib.sha256(chosen).hexdigest()[:32] + ".m4a"
        self.assertIn(f"docs/audio/{name}", self.published())
        self.assertIn(f"audio/{name}", self.page())
        self.server.publish()
        self.assertEqual((self.root / "sets" / "audio" / speech.clip_name("사과")).read_bytes(), chosen)

    def test_undo_can_bring_back_the_recording_before(self):
        file = self.root / "sets" / "audio" / speech.clip_name("사과")
        before = file.read_bytes()
        with unittest.mock.patch.object(speech, "own_voice", lambda sound: b"mine: " + sound):
            take = self.server.own_voice({"text": "사과", "audio": base64.b64encode(b"hello").decode()})
        state = self.server.choose_take({"text": "사과", "id": take["id"]})
        self.assertEqual(file.read_bytes(), b"mine: hello")
        self.assertFalse(self.server.choose_take({"text": "사과", "id": state["was"]})["changed"])
        self.assertEqual(file.read_bytes(), before)
        with self.assertRaises(self.server.Problem, msg="there's a newer one"):
            self.server.choose_take({"text": "사과", "id": take["id"], "now": take["id"]})
        with self.assertRaises(self.server.Problem, msg="the sets have changed"):
            self.server.choose_take({"text": "사과", "id": take["id"], "rev": "old"})
        self.assertEqual(file.read_bytes(), before)
        # The first one is also offered beside the new ones.
        offer = self.server.offer_takes("사과")
        self.assertTrue(self.server.choose_take({"text": "사과", "id": offer["takes"][0]["id"]})["changed"])
        self.assertFalse(self.server.choose_take({"text": "사과", "id": offer["current"]["id"]})["changed"])
        self.assertEqual(file.read_bytes(), before)
        file.unlink()
        self.assertEqual(self.server.choose_take({"text": "사과", "id": take["id"]})["was"], "")
        self.server.choose_take({"text": "사과", "id": ""})
        self.assertFalse(file.exists(), "there was none before")

    def test_your_own_voice_is_a_take_like_any_other(self):
        self.asked.clear()
        with unittest.mock.patch.object(speech, "own_voice", lambda sound: b"mine: " + sound):
            take = self.server.own_voice({"text": "사과", "audio": base64.b64encode(b"hello").decode()})
        self.assertFalse(self.server.status()["changed"], "only choosing it is a change")
        self.assertEqual(self.server.choose_take({"text": "사과", "id": take["id"]})["newSounds"], ["사과"])
        self.server.publish()
        self.assertEqual((self.root / "sets" / "audio" / speech.clip_name("사과")).read_bytes(), b"mine: hello")
        self.assertEqual(self.asked, [], "Google isn't asked for anything")
        with self.assertRaises(self.server.Problem):
            self.server.own_voice({"text": "사과", "audio": ""})

    def test_a_take_for_another_word_is_refused(self):
        offer = self.server.offer_takes("사과")
        with self.assertRaises(self.server.Problem):
            self.server.choose_take({"text": "포도", "id": offer["takes"][0]["id"]})


class EditorTest(PublishedCopy):
    def setUp(self):
        super().setUp()
        self.open_editor()

    def open_editor(self):
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            self.port = s.getsockname()[1]
        env = {**os.environ, "EDITOR_PORT": str(self.port), "EDITOR_QUIET": "1", "SPEECH": "off"}
        server = subprocess.Popen([sys.executable, "editor/server.py"], cwd=self.root, env=env, stdout=subprocess.DEVNULL)
        self.addCleanup(server.wait)
        self.addCleanup(server.terminate)
        for _ in range(100):
            try:
                return self.call("/api/state")
            except urllib.error.URLError:
                time.sleep(0.05)
        self.fail("the editor didn't start")

    def test_it_stops_when_the_mac_app_closes(self):
        env = {**os.environ, "EDITOR_PORT": "0", "EDITOR_QUIET": "1", "EDITOR_APP": "1", "SPEECH": "off"}
        server = subprocess.Popen([sys.executable, "editor/server.py"], cwd=self.root, env=env, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL)
        self.addCleanup(server.kill)
        with self.assertRaises(subprocess.TimeoutExpired):
            server.wait(timeout=1)
        server.stdin.close()
        self.assertEqual(server.wait(timeout=5), 0)

    def call(self, path, body=None, headers=None):
        """Returns (status, answer)."""
        headers = headers if headers is not None else ({"X-Editor": "1"} if body is not None else {})
        request = urllib.request.Request(f"http://127.0.0.1:{self.port}{path}", data=body, headers=headers)
        try:
            with urllib.request.urlopen(request, timeout=30) as reply:
                code, data = reply.status, reply.read()
        except urllib.error.HTTPError as e:
            with e:
                code, data = e.code, e.read()
        try:
            return code, json.loads(data)
        except ValueError:
            return code, data

    def save(self, sets, rev=None):
        rev = rev or self.call("/api/state")[1]["rev"]
        return self.call("/api/sets", json.dumps({"rev": rev, "sets": sets}).encode())

    def test_saving_and_publishing(self):
        asset = self.call("/api/picture", JPEG)[1]["asset"]
        self.call("/api/picture", JPEG + b"unused")
        code, state = self.save([word_set(word(1, "수박", asset=asset), word(2, "포도"))])
        self.assertEqual((code, state["changed"], state["newPictures"]), (200, True, 1))
        before = self.call("/api/state")[1]
        self.assertNotEqual(before["published"], before["sets"], "the editor compares these to show what's new")
        (self.root / "notes.txt").write_text("not a word change")
        code, state = self.call("/api/publish", b"")
        self.assertEqual((code, state["changed"]), (200, False))
        self.assertEqual(state["published"], self.call("/api/state")[1]["sets"])
        self.assertIn("key", state["audioProblem"], "without audio, the words are still published")
        sent = self.git("show", "--name-only", "--format=", "main", cwd=self.remote).split()
        self.assertEqual(sorted(sent), ["docs/index.html", f"docs/pictures/{asset}.jpg", "docs/version.txt", "docs/words/test.html", "sets/pages.json", f"sets/pictures/{asset}.jpg", "sets/sets.json"])

    def test_publishing_keeps_what_only_the_lessons_use(self):
        kept = self.root / "sets" / "pictures" / "sunrise.jpg"
        kept.write_bytes(JPEG)
        (self.root / "sets" / "lessons.json").write_text(json.dumps({"words": [{"word": "해돋이", "asset": "sunrise"}], "sounds": "가"}), encoding="utf-8")
        audio = self.root / "sets" / "audio"
        audio.mkdir(exist_ok=True)
        for text in ("사과", "포도", "해돋이", "가", "낡은"):
            (audio / speech.clip_name(text)).write_bytes(b"sound")
        self.save([word_set(word(1, "사과"), word(2, "포도"))])
        self.assertEqual(self.call("/api/publish", b"")[0], 200)
        self.assertTrue(kept.exists())
        self.assertEqual({f.name for f in audio.iterdir()}, {speech.clip_name(t) for t in ("사과", "포도", "해돋이", "가")})

    def test_lesson_words_are_saved_and_published(self):
        store = self.root / "sets" / "lessons.json"
        asset = self.call("/api/picture", JPEG)[1]["asset"]
        store.write_text(builder.format_lessons({"words": [{"word": "해돋이", "asset": asset}], "sounds": "가"}), encoding="utf-8")
        sets = [word_set(word(1, "사과"), word(2, "포도"))]
        self.save(sets)
        self.assertEqual(self.call("/api/publish", b"")[0], 200)
        state = self.call("/api/state")[1]
        self.assertEqual(state["lessons"], {"words": [{"word": "해돋이", "asset": asset}], "sounds": "가"})
        self.assertEqual((state["publishedLessons"], state["changed"]), (state["lessons"], False))

        def save(words):
            body = {"rev": self.call("/api/state")[1]["rev"], "sets": sets, "lessons": words}
            return self.call("/api/sets", json.dumps(body).encode())

        new = self.call("/api/picture", JPEG + b"new")[1]["asset"]
        code, answer = save([{"word": "해돋이", "asset": new, "english": "sunrise"}])
        self.assertEqual((code, answer["changed"], answer["newPictures"]), (200, True, 1))
        self.assertNotEqual(answer["rev"], state["rev"], "an editor that's open elsewhere can tell")
        self.assertEqual(json.loads(store.read_text(encoding="utf-8")), {"words": [{"word": "해돋이", "asset": new, "english": "sunrise"}], "sounds": "가"})
        for bad in ([{"asset": new}], [{"word": ""}], [{"word": "가"}, {"word": "가"}], [{"word": "가", "html": "x"}], "가"):
            self.assertEqual(save(bad)[0], 400)
        self.assertEqual(self.call("/api/publish", b"")[0], 200)
        self.assertEqual(self.call("/api/state")[1]["publishedLessons"]["words"][0]["asset"], new)
        self.assertFalse((self.root / "sets" / "pictures" / f"{asset}.jpg").exists(), "the old picture isn't used any more")

    def test_a_new_recording_of_a_lesson_word_shows_as_changed(self):
        (self.root / "sets" / "lessons.json").write_text(json.dumps({"words": [], "sounds": "가", "sentences": ["곰은 커요."]}), encoding="utf-8")
        audio = self.root / "sets" / "audio"
        audio.mkdir(exist_ok=True)
        (audio / speech.clip_name("가")).write_bytes(b"sound")
        self.assertEqual(self.call("/api/state")[1]["newSounds"], ["가"])
        (audio / speech.clip_name("곰은 커요.")).write_bytes(b"sentence")
        self.assertEqual(self.call("/api/state")[1]["newSounds"], ["가", "곰은 커요."])

    def test_unfinished_code_is_not_published(self):
        with (self.root / "src" / "core" / "base.css").open("a") as code:
            code.write("/* half done */\n")
        self.save([word_set(word(1, "하나"), word(2, "둘"))])
        code, answer = self.call("/api/publish", b"")
        self.assertEqual(code, 400)
        self.assertIn("isn't finished", answer["error"])
        self.assertEqual(self.call("/api/stage"), (200, {"stage": ""}), "a publish that failed is over")
        self.assertEqual(self.git("log", "-1", "--format=%s", "main", cwd=self.remote).strip(), "Start")

    def another_computer(self, change, message="Update word sets"):
        """Publishes a change from somewhere else."""
        other = self.root.parent / "other"
        self.git("clone", "-q", str(self.remote), str(other))
        self.git("config", "user.name", "Test", cwd=other)
        self.git("config", "user.email", "test@example.com", cwd=other)
        change(other)
        self.git("add", "-A", cwd=other)
        self.git("commit", "-q", "-m", message, cwd=other)
        self.git("push", "-q", cwd=other)

    def test_opening_gets_what_another_computer_published(self):
        def add(name, text):
            return lambda root: (root / name).write_text((root / name).read_text(encoding="utf-8").replace(*text), encoding="utf-8")

        def look():
            return self.call("/api/look", b"")

        def head():
            return self.git("rev-parse", "HEAD").strip()

        nothing, newer = (200, {"checked": True, "newer": False}), (200, {"checked": True, "newer": True})
        self.assertEqual(look(), nothing)
        self.another_computer(add("sets/sets.json", ("포도", "수박")))
        self.assertEqual(look(), newer)
        self.assertEqual([p["word"] for p in self.call("/api/state")[1]["sets"][0]["pairs"]], ["사과", "포도"], "looking changes nothing")
        (self.root / "docs" / "index.html").write_text("from a preview")
        (self.root / "docs" / "extra.txt").write_text("from a preview")
        (self.root / "my notes.txt").write_text("not part of the project")
        self.assertEqual(self.call("/api/latest", b""), (200, {"restart": False}))
        state = self.call("/api/state")[1]
        self.assertEqual([p["word"] for p in state["sets"][0]["pairs"]], ["사과", "수박"])
        self.assertEqual((state["changed"], state["published"]), (False, state["sets"]))
        self.assertEqual(self.git("status", "--porcelain").split("\n"), ['?? "my notes.txt"', ""])
        self.assertEqual(look(), nothing)

        # Words that aren't published yet are left alone, even if they were saved after it looked.
        shutil.rmtree(self.root.parent / "other")
        self.another_computer(add("sets/sets.json", ("사과", "딸기")))
        self.assertEqual(look(), newer)
        before = head()
        self.save([word_set(word(1, "사과"), word(2, "참외"))])
        saved = (self.root / "sets" / "sets.json").read_bytes()
        self.assertEqual(look(), nothing)
        self.assertEqual(self.call("/api/latest", b""), (200, {"restart": False}))
        self.assertEqual(((self.root / "sets" / "sets.json").read_bytes(), head()), (saved, before))
        self.git("checkout", "-q", "--", "sets")

        # So is a new picture, code that isn't finished, and anything that couldn't be sent last time.
        for file, text in (("sets/pictures/new.jpg", "a picture"), ("src/page.html", "unfinished")):
            old = (self.root / file).read_bytes() if (self.root / file).exists() else None
            (self.root / file).write_text(text)
            self.assertEqual(look(), nothing, file)
            self.call("/api/latest", b"")
            self.assertEqual(((self.root / file).read_text(), head()), (text, before))
            (self.root / file).unlink() if old is None else (self.root / file).write_bytes(old)
        self.assertEqual(look(), newer)
        self.git("commit", "-q", "--allow-empty", "-m", "Update word sets")
        mine = head()
        self.assertEqual(look(), nothing)
        self.call("/api/latest", b"")
        self.assertEqual(head(), mine)
        self.git("reset", "-q", "--hard", before)

        # Without the internet, it says so, and nothing changes.
        self.git("remote", "set-url", "origin", str(self.root.parent / "nowhere"))
        self.assertEqual(look(), (200, {"checked": False, "newer": False}))
        self.assertEqual(self.call("/api/latest", b"")[0], 500)
        self.assertEqual((self.git("status", "--porcelain").strip(), head()), ('?? "my notes.txt"', before))
        self.assertEqual(self.call("/api/look", b"", headers={})[0], 403, "other websites can't ask")

    def test_opening_can_get_new_code_for_the_editor(self):
        def change(root):
            file = root / "editor" / "server.py"
            file.write_text(file.read_text(encoding="utf-8").replace("MAX_TITLE = 40", "MAX_TITLE = 41"), encoding="utf-8")

        self.another_computer(change, "Newer")
        self.assertEqual(self.call("/api/latest", b""), (200, {"restart": True}))

    def test_looking_for_newer_words_never_takes_long(self):
        spec = importlib.util.spec_from_file_location("copied_server", self.root / "editor" / "server.py")
        server = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(server)
        began = time.time()
        # Something that git starts, which carries on after git itself is stopped.
        self.assertIsNone(server.ask_github("-c", "alias.slow=!sleep 20; true", "slow", timeout=0.5))
        self.assertLess(time.time() - began, 10)
        for address in ("git@github.com:someone/a-project.git", "ssh://git@github.com/someone/a-project.git", "https://github.com/someone/a-project.git"):
            self.assertEqual(server.without_key(address), "https://github.com/someone/a-project.git", "it doesn't need a key")

    def test_publishing_after_another_computer_has(self):
        words = [word_set(*(word(n, w) for n, w in enumerate(("하나", "둘", "셋", "넷", "다섯", "여섯"), 1)))]
        self.save(words)
        self.assertEqual(self.call("/api/publish", b"")[0], 200)

        def rename(old, new):
            def change(root):
                file = root / "sets" / "sets.json"
                file.write_text(file.read_text(encoding="utf-8").replace(f'"{old}"', f'"{new}"'), encoding="utf-8")
                (root / "docs" / "version.txt").write_text("another build")

            return change

        self.another_computer(rename("하나", "하늘"))
        words[0]["pairs"][5]["word"] = "여우"
        self.save(words)
        code, state = self.call("/api/publish", b"")
        self.assertEqual((code, state["changed"]), (200, False), state)
        self.assertEqual([p["word"] for p in state["published"][0]["pairs"]], ["하늘", "둘", "셋", "넷", "다섯", "여우"])
        self.assertEqual(self.git("status", "--porcelain"), "")

        # The same word on both: nothing is sent, and this computer's words stay as they were.
        shutil.rmtree(self.root.parent / "other")
        self.another_computer(rename("둘", "두부"))
        words = self.call("/api/state")[1]["sets"]
        words[0]["pairs"][1]["word"] = "두유"
        self.save(words)
        sent = self.git("rev-parse", "main", cwd=self.remote)
        code, answer = self.call("/api/publish", b"")
        self.assertEqual(code, 500)
        self.assertIn("same words", answer["error"])
        self.assertEqual(self.call("/api/state")[1]["sets"], words)
        self.assertEqual(self.git("rev-parse", "main", cwd=self.remote), sent)

        # Nor if it was meant to be sent last time. What was made then stays as it was.
        self.git("commit", "-qam", "Update word sets")
        tip = self.git("rev-parse", "HEAD")
        self.assertEqual(self.call("/api/publish", b"")[0], 500)
        self.assertEqual((self.git("rev-parse", "HEAD"), self.git("status", "--porcelain")), (tip, ""))
        self.assertEqual(self.git("rev-parse", "main", cwd=self.remote), sent)

    def test_a_new_recording_is_not_lost_with_its_word(self):
        self.save([word_set(*(word(n, w) for n, w in enumerate(("하나", "둘", "셋"), 1)))])
        self.call("/api/publish", b"")

        def remove(root):
            file = root / "sets" / "sets.json"
            sets = json.loads(file.read_text(encoding="utf-8"))
            sets[0]["pairs"].pop(0)
            file.write_text(builder.format_sets(sets), encoding="utf-8")

        self.another_computer(remove)
        clip = self.root / "sets" / "audio" / speech.clip_name("하나")
        clip.parent.mkdir(exist_ok=True)
        clip.write_bytes(b"my own voice")
        code, answer = self.call("/api/publish", b"")
        self.assertEqual((code, clip.read_bytes()), (500, b"my own voice"))
        self.assertIn("하나", answer["error"])

    def test_words_come_back_after_the_mac_is_turned_off(self):
        """Part of the way through putting them together, before and after the other computer's version has arrived. Opening the editor again is enough."""
        file, spare = self.root / "sets" / "sets.json", self.root / ".git" / "word-studio-spare.json"
        here = self.git("rev-parse", "HEAD").strip()
        mine, both = (builder.format_sets([word_set(word(1, text), word(2, "둘"))]) for text in ("하나", "하늘"))
        for theirs, right in (("0" * 40, mine), (here, both)):
            file.write_text("[]", encoding="utf-8")
            spare.write_text(json.dumps({"ours": here, "theirs": theirs, "files": {"sets/sets.json": [mine, both]}}), encoding="utf-8")
            self.open_editor()
            self.assertEqual(self.call("/api/state")[1]["sets"], json.loads(right))
            self.assertEqual(file.read_text(encoding="utf-8"), right)
            self.assertFalse(spare.exists())

    def test_audio_is_published_and_cleared_with_its_word(self):
        audio = self.root / "sets" / "audio"
        audio.mkdir()
        for text, matters in (("하나", False), ("둘", False), ("사과", True)):
            (audio / speech.clip_name(text)).write_bytes(b"sound")
            self.assertEqual(self.call("/api/state")[1]["changed"], matters, "only audio for a word in a set is worth publishing")
        self.assertEqual(self.call("/api/speech", "하나".encode()), (200, b"sound"))
        self.assertEqual(self.call("/api/speech", "셋".encode())[0], 503)
        self.save([word_set(word(1, "하나"), word(2, "둘"))])
        self.assertEqual(self.call("/api/publish", b"")[1]["audioProblem"], "")
        sent = self.published()
        clips = sorted("sets/audio/" + speech.clip_name(t) for t in ("하나", "둘"))
        self.assertEqual(sorted(f for f in sent if f.startswith("sets/audio/")), clips)
        self.assertEqual(len([f for f in sent if f.startswith("docs/audio/")]), 1, "these two sound the same")

    def test_an_open_editor_can_tell_when_something_changed(self):
        first, state = self.call("/api/version")[1], self.call("/api/state")[1]
        self.assertEqual((first["rev"], first["base"], first["restart"]), (state["rev"], state["base"], False))
        with (self.root / "editor" / "home.js").open("a") as code:
            code.write("// newer\n")
        self.assertNotEqual(self.call("/api/version")[1]["code"], first["code"])
        self.save([word_set(word(1, "하나"), word(2, "둘"))])
        published = self.call("/api/publish", b"")[1]
        self.assertNotEqual(published["base"], first["base"])
        now = self.call("/api/version")[1]
        self.assertEqual((now["rev"], now["base"]), (published["rev"], published["base"]))

    def test_it_restarts_with_its_new_code(self):
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0))
            self.port = s.getsockname()[1]
        env = {**os.environ, "EDITOR_PORT": str(self.port), "EDITOR_QUIET": "1", "EDITOR_APP": "1", "SPEECH": "off"}
        server = subprocess.Popen([sys.executable, "editor/server.py"], cwd=self.root, env=env, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL)
        self.addCleanup(server.kill)

        def version():
            for _ in range(100):
                try:
                    return self.call("/api/version")[1]
                except (urllib.error.URLError, ConnectionError):
                    time.sleep(0.05)
            self.fail("the editor didn't start")

        self.assertFalse(version()["restart"])
        file = self.root / "editor" / "server.py"
        file.write_text(file.read_text(encoding="utf-8").replace("MAX_TITLE = 40", "MAX_TITLE = 41"), encoding="utf-8")
        for code in (file, self.root / "build.py", self.root / "pages.py", self.root / "speech.py"):
            os.utime(code, (time.time() - 60,) * 2)
        self.assertTrue(version()["restart"])
        self.assertEqual(self.call("/api/restart", b"")[0], 200)
        time.sleep(0.2)
        self.assertFalse(version()["restart"])
        self.assertEqual(self.call("/api/state")[1]["maxTitle"], 41)
        self.assertIsNone(server.poll(), "it's still the same process")
        server.stdin.close()
        self.assertEqual(server.wait(timeout=5), 0, "it still stops with the Mac app")

    def test_it_only_restarts_for_finished_code(self):
        spec = importlib.util.spec_from_file_location("copied_server", self.root / "editor" / "server.py")
        server = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(server)
        self.assertFalse(server.must_restart())
        for old in server.server_code():
            os.utime(old, (time.time() - 60,) * 2)
        file = self.root / "speech.py"
        whole = file.read_text(encoding="utf-8")
        for text, age, expected in ((whole + "# newer\n", 0, False), (whole + "# newer\n", 60, True), (whole + "def half(", 60, False)):
            file.write_text(text, encoding="utf-8")
            os.utime(file, (time.time() - age,) * 2)
            self.assertEqual(server.must_restart(), expected)

    def test_levels_are_saved_and_published(self):
        def save(levels):
            state = self.call("/api/state")[1]
            return self.call("/api/sets", json.dumps({"rev": state["rev"], "sets": state["sets"], "levels": levels}).encode())

        new = [{"id": "x1", "name": "Holidays"}, *builder.LEVELS]
        self.assertTrue(save(new)[1]["changed"])
        state = self.call("/api/state")[1]
        self.assertEqual((state["levels"], state["publishedLevels"]), (new, builder.LEVELS))
        self.assertEqual(self.call("/api/publish", b"")[1]["publishedLevels"], new)
        self.assertIn("sets/levels.json", self.published())
        many = [{"id": f"n{n}", "name": "N"} for n in range(12)]
        for bad in ([], builder.LEVELS[:-1], [*new, new[0]], [*new, {"id": "x2", "name": " "}], [*many, builder.LEVELS[-1]]):
            self.assertEqual(save(bad)[0], 400)
        self.assertEqual(self.call("/api/state")[1]["levels"], new)

    def test_the_title_is_saved_and_published(self):
        def save(title):
            state = self.call("/api/state")[1]
            return self.call("/api/sets", json.dumps({"rev": state["rev"], "sets": state["sets"], "title": title}).encode())

        old = self.call("/api/state")[1]
        self.assertTrue(save(" 한글 게임 ")[1]["changed"])
        state = self.call("/api/state")[1]
        self.assertEqual((state["title"], state["publishedTitle"]), ("한글 게임", builder.TITLE))
        self.assertNotEqual(state["rev"], old["rev"])
        for bad in ("", " ", 5, "a" * 41):
            self.assertEqual(save(bad)[0], 400)
        self.assertEqual(self.call("/api/publish", b"")[1]["publishedTitle"], "한글 게임")
        self.assertIn("sets/site.json", self.published())

    def test_an_older_copy_cannot_overwrite_newer_words(self):
        old = self.call("/api/state")[1]["rev"]
        self.assertEqual(self.save([word_set(word(1, "하나"), word(2, "둘"))])[0], 200)
        newer, saved = self.call("/api/state")[1], (self.root / "sets" / "sets.json").read_bytes()
        self.assertEqual(self.save([word_set(word(1, "셋"), word(2, "넷"))], rev=old)[0], 409)
        self.assertEqual((self.root / "sets" / "sets.json").read_bytes(), saved)
        self.assertEqual(self.call("/api/state")[1], newer)

    def test_newer_changes_on_github_are_not_overwritten(self):
        self.another_computer(lambda root: (root / "notes.md").write_text("from another computer"), "Newer")
        self.save([word_set(word(1, "하나"), word(2, "둘"))])
        code, answer = self.call("/api/publish", b"")
        self.assertEqual(code, 200, answer)
        self.assertEqual(self.git("log", "--format=%s", "main", cwd=self.remote).split("\n")[:3], ["Update word sets", "Newer", "Start"])
        self.assertEqual(self.git("show", "main:notes.md", cwd=self.remote), "from another computer")

    def test_other_websites_are_refused(self):
        self.assertEqual(self.call("/api/publish", b"", headers={})[0], 403)
        self.assertEqual(self.call("/api/state", headers={"Host": "example.com"})[0], 403)

    def test_only_its_own_files_are_served(self):
        self.assertEqual(self.call("/")[0], 200)
        self.assertEqual(self.call("/editor.js")[0], 200)
        self.assertEqual(self.call("/pronounce.js")[0], 200)
        self.assertEqual(self.call("/preview/")[0], 200)
        [drawing] = (self.root / "docs" / "art" / "themes").glob("puppy-????????.webp")
        self.assertEqual(self.call(f"/preview/art/themes/{drawing.name}")[0], 200)
        for path in ("/../build.py", "/preview/../sets/sets.json", "/server.py", "/pictures/../sets", "/nothing"):
            self.assertEqual(self.call(path)[0], 404, path)

    def test_files_that_are_not_pictures_are_refused(self):
        self.assertEqual(self.call("/api/picture", b"<html>")[0], 400)


if __name__ == "__main__":
    unittest.main()
