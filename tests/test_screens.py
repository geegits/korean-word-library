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


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            pass  # the page moved on before a picture arrived


class Unreliable(Quiet):
    """A website whose page, saving file and connection can be changed while it's open, by asking for /pretend?{"…": "…"}. offline.js does that."""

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
        self.opener = self.root / "screens"
        self.address = self.serve(Quiet).address

    def serve(self, handler):
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(handler, directory=str(self.root / "docs")))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        server.address = f"http://127.0.0.1:{server.server_port}/"
        return server

    def run_on(self, device, *scripts, address="", site=None, settings=("-AppleShowScrollBars", "WhenScrolling")):
        """Runs these scripts in one window, as one. settings: the Mac's own, for this window only."""
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as code:
            code.write("\n".join((PROJECT / "tests" / script).read_text(encoding="utf-8") for script in scripts))
            code.flush()
            return subprocess.run([self.opener, (site or self.address) + address, code.name, json.dumps([device]), PROJECT / "tests" / "clock.js", *settings], capture_output=True, encoding="utf-8", timeout=90)

    def run_parts(self, script, parts, sites=None):
        """Runs each part of a script at the same time, in a window of its own."""

        def look(part):
            device = {"name": "browser", "app": part == "app", "width": 1000, "height": 700, "clock": 0, "corner": 0, "part": part}
            return self.run_on(device, script, site=sites and sites[part])

        with ThreadPoolExecutor(len(parts)) as pool:
            results = list(pool.map(look, parts))
        for part, result in zip(parts, results):
            with self.subTest(part=part):
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                report = json.loads(result.stdout)["browser"]
                self.assertNotIn("error", report)
                self.assertEqual(report["problems"], [])

    def test_back_goes_through_a_lesson(self):
        """In a browser, or an Android app, where the back button uses the history. Opened from the first page, then from a link."""
        for address in ("", "?learn=vowels"):
            with self.subTest(address=address):
                result = self.run_on({"name": "browser", "app": False, "width": 400, "height": 800, "clock": 0, "corner": 0}, "back.js", address=address)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_scroll_bars_dont_move_the_page(self):
        """On a computer, in a window so tall that some pages have nothing to scroll."""
        # Without a mouse, a Mac hides its scroll bars, and they take up no space.
        bars = ("-AppleShowScrollBars", "Always")
        for address in ("", "words/"):
            with self.subTest(address=address):
                result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 1300, "clock": 0, "corner": 0}, "scroll-bars.js", address=address, settings=bars)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_the_first_page_shows_the_version(self):
        """In the home screen app, but not in a browser."""
        for app in (True, False):
            with self.subTest(app=app):
                result = self.run_on({"name": "device", "app": app, "width": 820, "height": 1180, "clock": 0, "corner": 0}, "version.js")
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["device"], {"problems": []})

    def test_a_shared_device_starts_afresh_after_a_break(self):
        """In the home screen app, and only once it's turned on."""
        for app in (True, False):
            with self.subTest(app=app):
                result = self.run_on({"name": "device", "app": app, "width": 820, "height": 1180, "clock": 0, "corner": 0}, "shared.js")
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["device"], {"problems": []})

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

    def test_only_words_right_first_time_score(self):
        self.run_parts("scores.js", ["shootout", "balloon", "diagram", "letters", "app"])

    def test_a_tapped_character_is_always_used(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "styles.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_word_train_can_be_finished(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "train.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_the_village_can_be_walked_around(self):
        """The map in 3D, and the drawn one that takes over if a device can't show it."""
        self.run_parts("village.js", ["controls", "changes", "lost", "slow", "without", "throws", "behind", "styles"])

    def test_every_place_in_the_village_can_be_reached(self):
        """The village is laid out differently on an upright screen, and a phone on its side has the least room for the labels."""
        sideways = {"name": "iPhone 13 mini, sideways", "app": False, "width": 812, "height": 330, "clock": 0, "corner": 0}
        devices = [{**device, "part": "routes"} for device in (*DEVICES[:3], sideways)]
        # In the other styles, only the buildings' heights are different, which moves their labels.
        devices += [{**device, "name": device["name"] + ", every style", "part": "styles"} for device in (DEVICES[2], sideways)]
        with ThreadPoolExecutor(len(devices)) as pool:
            results = list(pool.map(lambda device: self.run_on(device, "village.js"), devices))
        for device, result in zip(devices, results):
            with self.subTest(device=device["name"]):
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)[device["name"]], {"problems": []})

    def test_every_syllable_can_be_written(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "strokes.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"]["problems"], [])

    def test_nothing_is_too_close_to_the_edges(self):
        """On every device at the same time, with the lessons in a window of their own. More windows than this take longer, as they slow each other down."""

        def look(job):
            device, script = job
            return self.run_on(device, "screen-rules.js", script)

        jobs = [(device, script) for script in ("lessons.js", "screens.js") for device in DEVICES]
        with ThreadPoolExecutor(len(jobs)) as pool:
            results = list(pool.map(look, jobs))
        problems, checked, every, others = [], {device["name"]: [] for device in DEVICES}, set(), {}
        for (device, script), result in zip(jobs, results):
            name = device["name"]
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            report = json.loads(result.stdout)[name]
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
