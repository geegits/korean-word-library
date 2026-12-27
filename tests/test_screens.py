"""Opens the website at the sizes of real iPhones and iPads, and checks the space around the edges of the screen.

The rules are in screens.js. Run from the project folder: python3 -m unittest discover tests
"""
import functools
import http.server
import json
import pathlib
import shutil
import subprocess
import sys
import tempfile
import threading
import unittest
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


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@unittest.skipUnless(sys.platform == "darwin" and shutil.which("swiftc"), "needs a Mac with Apple's command line tools")
class ScreenTest(unittest.TestCase):
    maxDiff = None

    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = pathlib.Path(temp.name) / "project"
        self.root.mkdir()
        # With docs/, so that only what has changed is made again. -c takes no space or time.
        for name in ("src", "art", "sets", "docs"):
            subprocess.run(["cp", "-Rc", PROJECT / name, self.root / name], check=True)
        builder.build(self.root)
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(self.root / "docs")))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        self.address = f"http://127.0.0.1:{server.server_port}/"

        self.opener = self.root / "screens"
        subprocess.run(["swiftc", "-swift-version", "5", PROJECT / "tests" / "screens.swift", "-o", self.opener], check=True)

    def run_on(self, device, script, address=""):
        return subprocess.run(
            [self.opener, self.address + address, PROJECT / "tests" / script, json.dumps([device])], capture_output=True, encoding="utf-8", timeout=90
        )

    def test_back_goes_through_a_lesson(self):
        """In a browser, or an Android app, where the back button uses the history. Opened from the first page, then from a link."""
        for address in ("", "?learn=vowels"):
            with self.subTest(address=address):
                result = self.run_on({"name": "browser", "app": False, "width": 400, "height": 800, "clock": 0, "corner": 0}, "back.js", address)
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_the_first_page_shows_the_version(self):
        """In the home screen app, but not in a browser."""
        for app in (True, False):
            with self.subTest(app=app):
                result = self.run_on({"name": "device", "app": app, "width": 820, "height": 1180, "clock": 0, "corner": 0}, "version.js")
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["device"], {"problems": []})

    def test_the_strip_for_the_home_screen(self):
        """On a phone or tablet, but not in the home screen app."""
        for app in (True, False):
            with self.subTest(app=app):
                result = self.run_on({"name": "device", "app": app, "width": 390, "height": 750, "clock": 0, "corner": 0}, "strip.js")
                self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
                self.assertEqual(json.loads(result.stdout)["device"], {"problems": []})

    def test_only_words_right_first_time_score(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "scores.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_word_train_can_be_finished(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "train.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"], {"problems": []})

    def test_every_syllable_can_be_written(self):
        result = self.run_on({"name": "browser", "app": False, "width": 1000, "height": 700, "clock": 0, "corner": 0}, "strokes.js")
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertEqual(json.loads(result.stdout)["browser"]["problems"], [])

    def test_nothing_is_too_close_to_the_edges(self):
        def look(device):
            return self.run_on(device, "screens.js")

        # All at the same time, as each takes a while.
        with ThreadPoolExecutor(len(DEVICES)) as pool:
            results = list(pool.map(look, DEVICES))
        found = {}
        for result in results:
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            found.update(json.loads(result.stdout))
        problems = []
        for device in DEVICES:
            report = found[device["name"]]
            self.assertNotIn("error", report, device["name"])
            self.assertGreater(report["pages"], 60, device["name"])
            problems += [f"{device['name']}: {problem}" for problem in report["problems"]]
        self.assertFalse(problems, "\n" + "\n".join(problems))
