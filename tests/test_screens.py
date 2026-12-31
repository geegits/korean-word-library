"""Opens the website at the sizes of real iPhones and iPads, and checks the space around the edges of the screen.

The rules are in screen-rules.js. Run from the project folder: python3 tests/run.py
"""
import functools
import http.server
import json
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import unittest
import urllib.parse
import uuid
from concurrent.futures import ThreadPoolExecutor

PROJECT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT))
sys.dont_write_bytecode = True
import build as builder  # noqa: E402

# app: opened from the Home Screen. clock: the height of the strip with the clock, which the page starts below.
# corner: how round the screen is.
DEVICES = [
    {"name": "iPad mini app", "app": True, "width": 744, "height": 1133, "clock": 32, "corner": 22},
    {"name": "iPad mini app, sideways", "app": True, "width": 1133, "height": 744, "clock": 32, "corner": 22},
    {"name": "iPhone Air app", "app": True, "width": 420, "height": 912, "clock": 68, "corner": 62},
    {"name": "iPhone 13 mini app", "app": True, "width": 375, "height": 812, "clock": 50, "corner": 44},
    {"name": "iPhone SE app", "app": True, "width": 375, "height": 667, "clock": 20, "corner": 0},
]


# Where run.py has already prepared the website, so that these tests can share it. They only read it, and each window starts with nothing saved.
READY = "SCREENS_READY"
LONGEST = ("lessons.js", "offline.js", "play.js", "village.js")  # these get a window first, so that nothing long is left until the end
OPENERS, WINDOWS = 2, 8  # how many windows each opener has. More than this in all slow each other down.


def prepare(root):
    """Builds a copy of the website, and the program that opens it."""
    root.mkdir()
    compiling = subprocess.Popen(["swiftc", "-swift-version", "5", PROJECT / "tests" / "screens.swift", "-o", root / "screens"])
    # With docs/, so that only what has changed is made again. -c takes no space or time.
    for name in ("src", "art", "sets", "docs"):
        subprocess.run(["cp", "-Rc", PROJECT / name, root / name], check=True)
    builder.build(root)
    if compiling.wait():
        raise subprocess.CalledProcessError(compiling.returncode, "swiftc")


class Openers:
    """Programs that open windows, as in screens.swift. They take jobs from a folder, so any number of tests can share them."""

    def __init__(self, root, many=OPENERS, settings=("-AppleShowScrollBars", "WhenScrolling")):
        """settings: the Mac's own, for these windows only."""
        self.running = [subprocess.Popen([root / "screens", jobs_in(root), PROJECT / "tests" / "clock.js", str(WINDOWS), *settings]) for _ in range(many)]

    def stop(self):
        for program in self.running:
            program.terminate()
            program.wait()


def jobs_in(root):
    folder = root / "jobs"
    folder.mkdir(exist_ok=True)
    return folder


def open_window(root, first=False, **job):
    """Opens one window, and returns what its script found. first: for the longest, which shouldn't be left until the end."""
    name = f"{0 if first else 1}-{time.time():.3f}-{uuid.uuid4().hex}"
    waiting, taken, done = (jobs_in(root) / f"{name}.{ending}" for ending in ("job", "taken", "done"))
    new = waiting.with_suffix(".new")
    new.write_text(json.dumps(job), encoding="utf-8")
    new.rename(waiting)  # so that it's never read half written
    for file, most in ((taken, 300), (done, 90)):
        end = time.time() + most
        while not file.exists() and not done.exists():
            if time.time() > end:
                raise TimeoutError(f"No {file.suffix[1:]} after {most} seconds: {job['device']}")
            time.sleep(0.03)
    return json.loads(done.read_text(encoding="utf-8"))


class Quiet(http.server.SimpleHTTPRequestHandler):
    # One connection for many files, as real websites do. The windows ask for thousands.
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True

    def log_message(self, *args):
        pass

    def handle(self):
        try:
            super().handle()
        except ConnectionResetError:
            pass  # the window closed

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            pass  # the page moved on before a picture arrived


class Unreliable(Quiet):
    """A website whose page, saving file and connection can be changed while it's open, by asking for /pretend?{"…": "…"}. offline.js does that."""

    protocol_version = "HTTP/1.0"  # each file has its own connection, so that any one can be lost

    def do_GET(self):
        path, _, asked = self.path.partition("?")
        now = self.server.now
        if path == "/pretend":
            now.update(json.loads(urllib.parse.unquote(asked)))
            return self.answer(b"{}", "application/json")
        if now["internet"] == "off":
            return self.connection.close()  # without an answer
        if path == "/sw.js":
            return self.answer(self.server.workers[now["worker"]], "text/javascript")
        if path == "/version.txt":
            return self.answer(now["version"].encode(), "text/plain")
        if path != "/":
            return super().do_GET()
        page = (pathlib.Path(self.directory) / "index.html").read_text(encoding="utf-8")
        page = re.sub(r'(VERSION = )"\w+"', rf'\1"{now["version"]}"', page, count=1)
        if now["page"] == "broken":
            page = page.replace("choosePictures().then(openFirst)", "const broken = ;")
        elif now["page"] == "sign in":
            page = "<html><body>Sign in to the school's wifi</body></html>"
        if now["internet"] == "slow":
            time.sleep(8)
        self.answer(page.encode(), "text/html; charset=utf-8", 500 if now["page"] == "error" else 200, now["internet"] == "stalled")

    def answer(self, data, kind, code=200, stalled=False):
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(data[: len(data) // 2])
            if stalled:
                time.sleep(8)
            self.wfile.write(data[len(data) // 2 :])
        except (BrokenPipeError, ConnectionResetError):
            pass  # the page stopped waiting


@unittest.skipUnless(sys.platform == "darwin" and shutil.which("swiftc"), "needs a Mac with Apple's command line tools")
class ScreenTest(unittest.TestCase):
    maxDiff = None

    def setUp(self):
        ready = os.environ.get(READY)
        if ready:
            self.root = pathlib.Path(ready)
        else:
            temp = tempfile.TemporaryDirectory()
            self.addCleanup(temp.cleanup)
            self.root = pathlib.Path(temp.name) / "project"
            prepare(self.root)
            self.open_with(self.root)
        self.address = self.serve(Quiet).address

    def serve(self, handler):
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(handler, directory=str(self.root / "docs")))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        server.address = f"http://127.0.0.1:{server.server_port}/"
        return server

    def open_with(self, root, **more):
        openers = Openers(root, **more)
        self.addCleanup(openers.stop)

    def run_on(self, device, *scripts, address="", site=None, root=None):
        """Runs these scripts in one window, as one, and returns what they found."""
        code = "\n".join((PROJECT / "tests" / script).read_text(encoding="utf-8") for script in scripts)
        return open_window(root or self.root, first=scripts[-1] in LONGEST, address=(site or self.address) + address, script=code, device=device)

    def check_each(self, jobs):
        """Runs every one of these at the same time, each with the arguments for run_on, and expects no problems."""
        with ThreadPoolExecutor(len(jobs)) as pool:
            results = list(pool.map(lambda job: self.run_on(*job[0], **job[1]), jobs))
        for (what, more), result in zip(jobs, results):
            with self.subTest(what=what, **more):
                self.assertEqual(result, {"problems": []})

    def run_parts(self, script, parts, sites=None):
        """Runs each part of a script at the same time, in a window of its own."""

        def look(part):
            device = {"name": "browser", "app": part == "app", "width": 1000, "height": 700, "clock": 0, "corner": 0, "part": part}
            return self.run_on(device, script, site=sites and sites[part])

        with ThreadPoolExecutor(len(parts)) as pool:
            results = list(pool.map(look, parts))
        for part, report in zip(parts, results):
            with self.subTest(part=part):
                self.assertNotIn("error", report)
                self.assertEqual(report["problems"], [])

    def test_back_goes_through_a_lesson(self):
        """In a browser, or an Android app, where the back button uses the history. Opened from the first page, then from a link."""
        phone = {"name": "browser", "app": False, "width": 400, "height": 800, "clock": 0, "corner": 0}
        self.check_each([((phone, "back.js"), {"address": address}) for address in ("", "?learn=vowels")])

    def test_scroll_bars_dont_move_the_page(self):
        """On a computer, in a window so tall that some pages have nothing to scroll."""
        # Without a mouse, a Mac hides its scroll bars, and they take up no space.
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        folder = pathlib.Path(temp.name)
        shutil.copy(self.root / "screens", folder)
        self.open_with(folder, many=1, settings=("-AppleShowScrollBars", "Always"))
        computer = {"name": "browser", "app": False, "width": 1000, "height": 1300, "clock": 0, "corner": 0}
        self.check_each([((computer, "scroll-bars.js"), {"address": address, "root": folder}) for address in ("", "words/")])

    def test_the_first_page_shows_the_version(self):
        """In the home screen app, but not in a browser."""
        self.check_each([(({"name": "device", "app": app, "width": 820, "height": 1180, "clock": 0, "corner": 0}, "version.js"), {}) for app in (True, False)])

    def test_a_shared_device_starts_afresh_after_a_break(self):
        """In the home screen app, and only once it's turned on."""
        self.check_each([(({"name": "device", "app": app, "width": 820, "height": 1180, "clock": 0, "corner": 0}, "shared.js"), {}) for app in (True, False)])

    def test_the_page_opens_without_the_internet(self):
        """And always changes to the newest version when there is any, even if a version, or the file that keeps the page, was broken."""
        workers = {"usual": (PROJECT / "src" / "sw.js").read_bytes(), "reset": (PROJECT / "src" / "sw-reset.js").read_bytes()}
        # A mistake in the file itself, so that no page opens, with or without the internet.
        workers["faulty"] = workers["usual"].replace(b"e.respondWith(openPage(e))", b"e.respondWith(Promise.reject())")
        self.assertNotEqual(workers["faulty"], workers["usual"])
        sites = {}
        for part in ("offline", "new versions", "slow", "stalled", "reset", "reset from faulty"):
            server = self.serve(Unreliable)
            server.now = {"internet": "on", "page": "right", "version": "a" * 12, "worker": "usual"}
            server.workers = workers
            sites[part] = server.address
        self.run_parts("offline.js", list(sites), sites)

    def test_every_game_can_be_played_to_the_end(self):
        """With one word wrong first, which doesn't score, and the best score is kept."""
        self.run_parts("play.js", ["plane", "fishing", "miner", "steering", "moving", "toys", "letters", "spelling", "choosing"])

    def test_only_words_right_first_time_score(self):
        self.run_parts("scores.js", ["balloon", "diagram", "letters", "app"])

    def test_the_website_is_built_from_the_latest_files(self):
        """docs/ is what people see, so it has to be made again after any change."""
        made, kept = ({f.relative_to(folder).as_posix(): f.read_bytes() for f in folder.rglob("*") if f.is_file() and f.name != ".DS_Store"} for folder in (self.root / "docs", PROJECT / "docs"))
        self.assertGreater(len(made), 1000)
        different = sorted(name for name in {*made, *kept} if made.get(name) != kept.get(name))
        self.assertEqual(different[:10], [], f"{len(different)} files in docs/ are out of date. Run python3 build.py")

    def test_nothing_can_be_highlighted_saved_or_zoomed(self):
        """In the home screen app, on every kind of page. In a browser it can, for anyone who needs the words bigger."""
        phones = [{"name": "device", "app": app, "width": 420, "height": 800, "clock": 0, "corner": 0} for app in (True, False)]
        pages = ("", "404.html", "words/", "words/animals.html", "lessons/", "lessons/eun-or-neun.html")
        self.check_each([((phone, "app-rules.js"), {"address": address}) for address in pages for phone in phones])

    def test_a_tapped_character_is_always_used(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "styles.js")
        self.assertEqual(result, {"problems": []})

    def test_word_train_can_be_finished(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "train.js")
        self.assertEqual(result, {"problems": []})

    def test_the_village_can_be_walked_around(self):
        """The map in 3D, and the drawn one that takes over if a device can't show it."""
        self.run_parts("village.js", ["controls", "changes", "lost", "slow", "without", "throws", "behind", "styles 0", "styles 1"])

    def test_every_place_in_the_village_can_be_reached(self):
        """The village is laid out differently on an upright screen, and a phone on its side has the least room for the labels."""
        sideways = {"name": "iPhone 13 mini, sideways", "app": False, "width": 812, "height": 330, "clock": 0, "corner": 0}
        devices = [{**device, "part": "routes"} for device in (*DEVICES[:3], sideways)]
        # In the other styles, only the buildings' heights are different, which moves their labels.
        devices += [{**device, "name": f"{device['name']}, every style, {half}", "part": f"styles {half}"} for device in (DEVICES[2], sideways) for half in (0, 1)]
        with ThreadPoolExecutor(len(devices)) as pool:
            results = list(pool.map(lambda device: self.run_on(device, "village.js"), devices))
        for device, result in zip(devices, results):
            with self.subTest(device=device["name"]):
                self.assertEqual(result, {"problems": []})

    def test_every_syllable_can_be_written(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "strokes.js")
        self.assertEqual(result["problems"], [])

    def test_nothing_is_too_close_to_the_edges(self):
        """On every device at the same time, with the lessons in a window of their own. More windows than this take longer, as they slow each other down."""

        def look(job):
            device, script = job
            return self.run_on(device, "screen-rules.js", script)

        jobs = [(device, script) for script in ("lessons.js", "screens.js") for device in DEVICES]
        with ThreadPoolExecutor(len(jobs)) as pool:
            results = list(pool.map(look, jobs))
        problems, checked, every, others = [], {device["name"]: [] for device in DEVICES}, set(), {}
        for (device, script), report in zip(jobs, results):
            name = device["name"]
            self.assertNotIn("error", report, name)
            self.assertGreater(report["pages"], 60, name)
            problems += [f"{name}: {problem}" for problem in report["problems"]]
            if script == "lessons.js":
                checked[name] += report["checked"]
                every.update(report["all"])
                others.update(dict(report["others"]))
        self.assertGreater(len(every), 20)
        for name, lessons in checked.items():
            self.assertEqual(sorted(lessons), sorted(every), f"{name}: every lesson is checked once")
        # Sentences that no word set has get their recordings from sets/lessons.json. TODO.md lists the ones still to be made.
        kept = json.loads((PROJECT / "sets" / "lessons.json").read_text(encoding="utf-8"))["sentences"]
        self.assertEqual(sorted(kept), sorted(others), "sentences that only the lessons use")
        todo = PROJECT / "TODO.md"
        listed = todo.read_text(encoding="utf-8") if todo.exists() else ""
        for sentence, recorded in others.items():
            self.assertNotEqual(recorded, f"| {sentence} |" in listed, f"{sentence} is in TODO.md until it has a recording")
        self.assertFalse(problems, "\n" + "\n".join(dict.fromkeys(problems)))
