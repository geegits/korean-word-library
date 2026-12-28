"""Runs every test, many at the same time, and shows only what went wrong. Run from the project folder: python3 tests/run.py

Each test runs just as it does by itself. Every one has its own copy of the project, so they can't get in each other's way.
To run only some, add part of their name: python3 tests/run.py worksheets
"""
import os
import pathlib
import re
import subprocess
import sys
import time
import unittest
from concurrent.futures import ThreadPoolExecutor

PROJECT = pathlib.Path(__file__).resolve().parent.parent
TOGETHER = ("BuildTest", "SpeechTest")  # each of these takes a moment, so they run one after another
FIRST = ("ScreenTest",)  # these take the longest
WORKERS = max(4, os.cpu_count() or 4)


def tests_in(suite):
    for test in suite:
        if isinstance(test, unittest.TestSuite):
            yield from tests_in(test)
        elif isinstance(test, unittest.loader._FailedTest):
            sys.exit(f"{test.id()} can't be opened:\n{test._exception}")
        else:
            yield test.id()


def run(job):
    began = time.time()
    result = subprocess.run([sys.executable, "-m", "unittest", *job], cwd=PROJECT, capture_output=True, encoding="utf-8")
    return job, result, time.time() - began


def main():
    began = time.time()
    sys.path.insert(0, str(PROJECT))
    sys.dont_write_bytecode = True
    names = [name for file in sorted((PROJECT / "tests").glob("test_*.py")) for name in tests_in(unittest.defaultTestLoader.loadTestsFromName(f"tests.{file.stem}"))]
    names = [name for name in names if all(part.lower() in name.lower() for part in sys.argv[1:])]
    if not names:
        sys.exit("There are no tests with that name.")
    jobs = {}
    for name in names:
        group = name.rsplit(".", 1)[0]
        jobs.setdefault(group if group.endswith(TOGETHER) else name, []).append(name)
    order = sorted(jobs.values(), key=lambda job: not any(f".{first}." in job[0] for first in FIRST))
    ran = skipped = 0
    failed, times = [], []
    with ThreadPoolExecutor(WORKERS) as pool:
        for job, result, seconds in pool.map(run, order):
            count = re.search(r"^Ran (\d+) test", result.stderr, re.M)
            ran += int(count[1]) if count else 0
            skips = re.search(r"skipped=(\d+)", result.stderr)
            skipped += int(skips[1]) if skips else 0
            times.append((seconds, job[0].split(".", 1)[1]))
            if result.returncode or not count or int(count[1]) != len(job):
                failed.append(job[0])
                print(result.stdout + result.stderr)
    for seconds, name in sorted(times, reverse=True)[:3]:
        print(f"{seconds:5.1f}s  {name}")
    print(f"Ran {ran} of {len(names)} tests in {time.time() - began:.0f} seconds." + (f" {skipped} were skipped." if skipped else ""))
    if failed or ran != len(names):
        sys.exit("FAILED: " + (", ".join(failed) or "some tests didn't run"))
    print("OK")


if __name__ == "__main__":
    main()
