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

    def test_nothing_is_too_close_to_the_edges(self):
        opener = self.root / "screens"
        subprocess.run(["swiftc", "-swift-version", "5", PROJECT / "tests" / "screens.swift", "-o", opener], check=True)

        def look(device):
            return subprocess.run(
                [opener, self.address, PROJECT / "tests" / "screens.js", json.dumps([device])], capture_output=True, encoding="utf-8", timeout=90
            )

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
