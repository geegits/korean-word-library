"""The word editor. Runs only on this computer: python3 editor/server.py

It edits sets/sets.json, sets/lessons.json, sets/levels.json, sets/site.json and sets/pictures/. "Publish to students" rebuilds docs/, then commits and pushes both.
"""
import base64
import hashlib
import http.server
import json
import os
import pathlib
import re
import signal
import subprocess
import sys
import tempfile
import threading
import time
import webbrowser

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.dont_write_bytecode = True
import build as builder  # noqa: E402  (build.py, pages.py and speech.py are in the folder above)
import speech  # noqa: E402

STORE, LESSONS, LEVELS, SITE, PICTURES = ROOT / "sets" / "sets.json", ROOT / "sets" / "lessons.json", ROOT / "sets" / "levels.json", ROOT / "sets" / "site.json", ROOT / "sets" / "pictures"
MAX_TITLE = 40
CHECK_TIME = 5  # the most seconds that opening the editor waits to hear whether there's anything newer
PORT = int(os.environ.get("EDITOR_PORT", 8799))
SHARED = {"hangul.js": "core", "pronounce.js": "core", "lessons.js": "learn", "sentences.js": "learn", "word-families.js": "learn", "challenge.js": "learn"}  # the website's own code that the editor uses too
PAGE_TYPES = {".m4a": "audio/mp4", ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".avif": "image/avif", ".webmanifest": "application/manifest+json", **builder.PICTURE_TYPES}
PUBLISHED = ["sets", "docs"]  # the only folders publishing commits
CODE = ["src", "art", "build.py", "pages.py", "speech.py"]  # what docs/ is built from, besides the words
lock = threading.Lock()
stage = ""  # what publishing is doing now: "audio", "build", "send", or nothing
takes = {}  # recordings offered for each text while the editor is open: {text: {id: data}}


class Problem(Exception):
    def __init__(self, message, code=400):
        super().__init__(message)
        self.code = code


def run(*args, timeout=90):
    env = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GIT_SSH_COMMAND": "ssh -o BatchMode=yes -o ConnectTimeout=15"}
    try:
        return subprocess.run(args, cwd=ROOT, env=env, capture_output=True, text=True, timeout=timeout)
    except subprocess.TimeoutExpired:
        raise Problem("That took too long. Check your internet connection and try again.", 500)


def git(*args):
    done = run("git", *args)
    if done.returncode:
        raise Problem("Git said: " + (done.stderr or done.stdout).strip()[-400:], 500)
    return done.stdout


def rev():
    names = builder.format_levels(builder.read_levels(ROOT)) + builder.format_title(builder.read_title(ROOT)) + builder.format_lessons(builder.lessons_file(ROOT))
    return hashlib.sha256(STORE.read_bytes() + names.encode()).hexdigest()[:16]


def fingerprint(*files):
    return hashlib.sha256(b"".join(f.read_bytes() for f in sorted(files))).hexdigest()[:16]


def server_code():
    return [ROOT / "build.py", ROOT / "pages.py", ROOT / "speech.py", ROOT / "editor" / "server.py"]


STARTED_WITH = fingerprint(*server_code())


def version():
    """What the open editor compares with its own, to know when to load itself again."""
    pages = [f for f in (ROOT / "editor").iterdir() if f.suffix in (".js", ".css", ".html")] + [ROOT / "src" / folder / name for name, folder in SHARED.items()]
    return {"rev": rev(), "base": base(), "code": fingerprint(*pages, *server_code()), "restart": must_restart()}


def must_restart(finished=False):
    """Whether this server's own code has changed, and the new code is finished and starts. finished: when it's known to be, as it came from GitHub."""
    if fingerprint(*server_code()) == STARTED_WITH or (not finished and time.time() - max(f.stat().st_mtime for f in server_code()) < 5):
        return False
    return run(sys.executable, "-B", "-c", "import sys; sys.path.insert(0, 'editor'); import server").returncode == 0


def restart():
    """Carries on as the new code, in the same process, so the Mac app or the open Terminal window doesn't notice."""
    os.environ["EDITOR_QUIET"] = "1"  # the page is already open
    os.execv(sys.executable, [sys.executable, str(ROOT / "editor" / "server.py")])


def saved_sets():
    return json.loads(STORE.read_text(encoding="utf-8"))


def new_audio():
    """Whether students would hear anything new. Clips for words that aren't in a finished set don't count."""
    said = {speech.clip_name(t) for t in speech.spoken([*builder.finished(saved_sets()), builder.read_lessons(ROOT)])}
    return any(pathlib.Path(line[3:]).name in said for line in git("status", "--porcelain", "-uall", "--", "sets/audio").splitlines())


def last_published():
    """The version on GitHub, as far as this computer knows."""
    return "@{u}" if run("git", "rev-parse", "--verify", "-q", "@{u}").returncode == 0 else "HEAD"


def base():
    """The commit that was last published."""
    return run("git", "rev-parse", last_published()).stdout.strip()


def published_sets():
    done = run("git", "show", last_published() + ":sets/sets.json")
    return json.loads(done.stdout) if done.returncode == 0 else []


def published_levels():
    done = run("git", "show", last_published() + ":sets/levels.json")
    return json.loads(done.stdout) if done.returncode == 0 else builder.LEVELS


def published_title():
    done = run("git", "show", last_published() + ":sets/site.json")
    return json.loads(done.stdout)["title"] if done.returncode == 0 else builder.TITLE


def published_lessons():
    done = run("git", "show", last_published() + ":sets/lessons.json")
    return json.loads(done.stdout) if done.returncode == 0 else {"words": [], "sounds": ""}


def published():
    """What students have now, for the editor to compare with."""
    return {"published": published_sets(), "publishedLevels": published_levels(), "publishedTitle": published_title(), "publishedLessons": published_lessons()}


def new_sounds(sets):
    """The texts whose recording isn't the one that was last published."""
    names = git("diff", "--name-only", last_published(), "--", "sets/audio") + git("ls-files", "--others", "--exclude-standard", "--", "sets/audio")
    changed = {pathlib.Path(name).name for name in names.splitlines()}
    return [t for t in speech.spoken(sets) if speech.clip_name(t) in changed]


def status():
    changed = bool(git("status", "--porcelain", "--", "sets", ":(exclude)sets/audio").strip()) or new_audio()
    waiting = run("git", "rev-list", "--count", "@{u}..HEAD").stdout.strip() not in ("", "0")
    new = git("ls-files", "--others", "--exclude-standard", "--", "sets/pictures").split()
    sets = saved_sets()
    used = json.dumps([sets, builder.lessons_file(ROOT)])
    return {"rev": rev(), "base": base(), "changed": changed or waiting, "newPictures": sum(pathlib.Path(n).stem in used for n in new), "newSounds": new_sounds([*sets, builder.read_lessons(ROOT)])}


def save(body):
    if body.get("rev") != rev():
        raise Problem("The word sets were changed somewhere else.", 409)
    sets = body["sets"]
    if not isinstance(sets, list) or not all(isinstance(s, dict) and s.get("id") and all(isinstance(s.get(k, []), list) for k in builder.LISTS) and "pairs" in s for s in sets):
        raise Problem("Those word sets don't look right, so they weren't saved.")
    levels, title, lessons = body.get("levels"), body.get("title"), body.get("lessons")
    if lessons is not None:
        check_lessons(lessons)
    if levels is not None:
        check_levels(levels)
    if title is not None and not (isinstance(title, str) and 0 < len(title.strip()) <= MAX_TITLE):
        raise Problem("That title doesn't look right, so nothing was saved.")
    if title is not None:
        replace(SITE, builder.format_title(title.strip()))
    if levels is not None:
        replace(LEVELS, builder.format_levels(levels))
    if lessons is not None and lessons != builder.lessons_file(ROOT)["words"]:
        replace(LESSONS, builder.format_lessons({**builder.lessons_file(ROOT), "words": lessons}))
    replace(STORE, builder.format_sets(sets))
    return status()


def check_lessons(words):
    """Only the words that no set has are saved here. The lessons themselves are in src/learn/lessons.js."""
    fine = isinstance(words, list) and all(isinstance(w, dict) and set(w) <= {"word", "asset", "english"} and all(isinstance(v, str) and v.strip() for v in w.values()) and "word" in w for w in words)
    if not fine or len({w["word"] for w in words}) < len(words):
        raise Problem("Those lesson words don't look right, so nothing was saved.")


def check_levels(levels):
    fine = isinstance(levels, list) and all(
        isinstance(v, dict) and re.fullmatch(r"[0-9a-z]+", str(v.get("id"))) and isinstance(v.get("name"), str) and v["name"].strip() for v in levels
    )
    ids = [v["id"] for v in levels] if fine else []
    if "general" not in ids or len(set(ids)) < len(ids) or len(ids) > builder.MAX_LEVELS:
        raise Problem("Those levels don't look right, so nothing was saved.")


def replace(file, text):
    """Writes a whole file at once, so it can't be left half written."""
    temp = file.with_suffix(".tmp")
    temp.write_text(text, encoding="utf-8")
    os.replace(temp, file)


def picture(data):
    kinds = {b"\xff\xd8\xff": ".jpg", b"\x89PNG": ".png"}
    ext = next((e for start, e in kinds.items() if data.startswith(start)), None)
    if not ext:
        raise Problem("That file isn't a picture this page can use.")
    name = hashlib.sha256(data).hexdigest()[:32]
    PICTURES.mkdir(exist_ok=True)
    (PICTURES / (name + ext)).write_bytes(data)
    return {"asset": name}


def make_audio():
    """Makes the audio for new words. If it can't, students hear the device's voice, so it returns why instead of stopping."""
    try:
        speech.make_clips(ROOT, speech.spoken([*builder.finished(saved_sets()), builder.read_lessons(ROOT)]))
        return ""
    except speech.SpeechError as e:
        return str(e)


def sayable(text):
    text = speech.clean(text)
    if not text or len(text) > 200:
        raise Problem("There's nothing to say, or it's too long.")
    return text


def clip(text):
    text = sayable(text)
    try:
        speech.make_clips(ROOT, [text])
    except speech.SpeechError as e:
        raise Problem(str(e), 503)
    return (ROOT / "sets" / "audio" / speech.clip_name(text)).read_bytes()


def offer_takes(text):
    """The clip in use and four new takes. Each is remembered here, so choosing one only needs its id."""
    text = sayable(text)
    current = clip(text)
    try:
        new = speech.make_takes(ROOT, text)
    except speech.SpeechError as e:
        raise Problem(str(e), 503)

    return {"current": remember(text, current), "takes": [{**remember(text, data), "slow": slow} for slow, data in new]}


def remember(text, data):
    name = hashlib.sha256(data).hexdigest()[:16]
    takes.setdefault(text, {})[name] = data
    return {"id": name, "audio": base64.b64encode(data).decode()}


def own_voice(body):
    """A take in the owner's own voice, from the microphone. It's chosen like any other."""
    text = sayable(body.get("text"))
    try:
        return remember(text, speech.own_voice(base64.b64decode(body.get("audio") or "")))
    except speech.SpeechError as e:
        raise Problem(str(e))


def choose_take(body):
    """Also says which recording it replaced, as "was", so that undo can choose that one again. "" is for having none.
    Undo sends the one it's replacing, as "now", so that it never replaces a newer one."""
    if "rev" in body and body["rev"] != rev():
        raise Problem("The word sets were changed somewhere else. Try again in a moment.", 409)
    text = sayable(body.get("text"))
    file = ROOT / "sets" / "audio" / speech.clip_name(text)
    data = takes.get(text, {}).get(body.get("id"))
    if data is None:
        raise Problem("That recording is no longer available. Close this and try again.", 410)
    was = remember(text, file.read_bytes())["id"] if file.exists() else ""
    if body.get("now", was) != was:
        raise Problem("That recording has been changed since.", 410)
    takes[text].setdefault("", b"")
    if data:
        speech.save_clip(ROOT, text, data)
    else:
        file.unlink(missing_ok=True)
    return {**status(), "was": was}


def build():
    try:
        builder.build(ROOT)
    except builder.BuildError as e:
        raise Problem(f"The students' page couldn't be built. {e}", 500)


def publish():
    global stage
    try:
        return publish_sets()
    finally:
        stage = ""


def spare_copies():
    """Where the words are kept while they're being put together with another computer's, inside Git's own folder."""
    return ROOT / git("rev-parse", "--git-path", "word-studio-spare.json").strip()


def finish_joining():
    """Puts the words back after something went wrong part of the way through, even if the Mac was turned off. If the other computer's
    version had already arrived, that's the words from both. If not, it's this computer's own."""
    spare = spare_copies()
    if not spare.exists():
        return
    kept = json.loads(spare.read_text(encoding="utf-8"))
    arrived = git("rev-parse", "HEAD").strip() == kept["theirs"]
    if not arrived:
        git("reset", "-q", kept["ours"])
    for name, (before, after) in kept["files"].items():
        replace(ROOT / name, after if arrived else before)
    spare.unlink()


def recordings(texts):
    """The recordings that these versions of the word files use, and what each one says."""
    kept = json.loads(texts.get("sets/lessons.json", '{"words": [], "sounds": ""}'))
    lessons = {"pairs": kept["words"] + [{"word": sound} for sound in kept["sounds"].split()], "sentences": kept.get("sentences", [])}
    return {speech.clip_name(t): t for t in speech.spoken([*json.loads(texts["sets/sets.json"]), lessons])}


def without_key(address):
    """The project's address for anyone, as it's public. With the other one, opening the editor could ask for the key's password."""
    return re.sub(r"^(ssh://)?git@github\.com[:/]", "https://github.com/", address)


def ask_github(*args, timeout):
    """What git answers, or None if it can't, or takes too long. Stops anything git started too, which could keep this waiting."""
    env = {**os.environ, "GIT_TERMINAL_PROMPT": "0", "GIT_SSH_COMMAND": "ssh -o BatchMode=yes"}
    asked = subprocess.Popen(["git", *args], cwd=ROOT, env=env, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True, start_new_session=True)
    try:
        answer = asked.communicate(timeout=timeout)[0]
    except subprocess.TimeoutExpired:
        os.killpg(asked.pid, signal.SIGTERM)
        asked.communicate()
        return None
    return answer if asked.returncode == 0 else None


def nothing_of_its_own():
    """Whether this computer has nothing that isn't on GitHub, so that the latest version can take its place. docs/ doesn't count, as it's
    made from the rest."""
    changed = git("status", "--porcelain", "-uall", "--", ".", ":(exclude)docs").splitlines()
    return (
        git("branch", "--show-current").strip() == "main"
        and not any(line[:2] != "??" or line[3:].strip('"').startswith("sets/") for line in changed)
        and run("git", "merge-base", "--is-ancestor", "HEAD", "origin/main").returncode == 0
    )


def look_for_latest():
    """Whether another computer has published something newer, when the editor opens. With words here that aren't published, nothing is
    fetched, as publishing puts them together."""
    if not nothing_of_its_own():
        return {"checked": True, "newer": False}
    answer = ask_github("ls-remote", without_key(git("remote", "get-url", "origin").strip()), "refs/heads/main", timeout=CHECK_TIME)
    if not answer:
        return {"checked": False, "newer": False}
    return {"checked": True, "newer": answer.split()[0] != git("rev-parse", "HEAD").strip()}


def get_latest():
    """Replaces what's here with the latest version. If anything here isn't on GitHub, it's left alone."""
    address = without_key(git("remote", "get-url", "origin").strip())
    if ask_github("fetch", "-q", address, "+refs/heads/main:refs/remotes/origin/main", timeout=90) is None:
        raise Problem("The latest words couldn't be fetched.", 500)
    if not nothing_of_its_own():
        return {"restart": False}
    git("checkout", "-q", "HEAD", "--", "docs")
    git("clean", "-fdq", "--", "docs")
    git("merge", "-q", "--ff-only", "origin/main")
    return {"restart": must_restart(finished=True)}


def bring_up_to_date():
    """Gets what another computer has published since, so that this one's words can be sent too. Changes to different words are put
    together. If they can't be, it stops before anything here is touched."""
    if run("git", "fetch", "-q", "origin", "main").returncode:
        return  # no internet, which sending the words will say
    theirs = git("rev-parse", "origin/main").strip()
    ours = git("rev-parse", "HEAD").strip()
    if not int(git("rev-list", "--count", f"{ours}..{theirs}")):
        return
    ask = " Nothing was sent, and your words are saved here. Ask Claude to bring them together."
    first = git("merge-base", ours, theirs).strip()
    # Words that couldn't be sent last time are in versions of their own, which are made again.
    if set(git("log", "--format=%s", f"{first}..{ours}").splitlines()) - {"Update word sets"}:
        raise Problem("Both this computer and GitHub have newer versions of the games." + ask, 500)

    def names(*args):
        return {n for n in git("-c", "core.quotePath=false", "diff", "--no-renames", "--name-only", *args, "--", "sets").splitlines() if n}

    new_here = set(git("ls-files", "--others", "--exclude-standard", "--", "sets").splitlines())
    changed, mine = names(first, theirs), names(first) | new_here
    joined, both = {}, {}
    for name in ("sets/sets.json", "sets/lessons.json"):
        if (ROOT / name).exists():
            both[name] = (ROOT / name).read_text(encoding="utf-8")
    here = dict(both)
    for name in sorted(changed):
        file, there = ROOT / name, run("git", "show", f"{theirs}:{name}") if name.endswith(".json") else None
        if name not in mine:
            if name in both and there.returncode == 0:
                both[name] = there.stdout
            continue
        if not there:
            # The same picture on both is fine. A recording could be another take. One deleted here is only one that nothing used.
            if file.exists() and git("hash-object", str(file)).strip() != run("git", "rev-parse", f"{theirs}:{name}").stdout.strip():
                raise Problem("Another computer has changed a recording or picture that was changed here too." + ask, 500)
            continue
        clash = Problem("Another computer has changed the same words, or ones right beside them." + ask, 500)
        if there.returncode or not file.exists():
            raise clash
        before = file.read_text(encoding="utf-8")
        with tempfile.TemporaryDirectory() as folder:
            versions = [pathlib.Path(folder) / n for n in ("mine", "first", "theirs")]
            for path, text in zip(versions, (before, git("show", f"{first}:{name}"), there.stdout)):
                path.write_text(text, encoding="utf-8")
            done = run("git", "merge-file", "-p", *map(str, versions))
        try:
            json.loads(done.stdout)
        except ValueError:
            raise clash
        if done.returncode:
            raise clash
        joined[name] = (before, done.stdout)
        if name in both:
            both[name] = done.stdout
    if "sets/sets.json" in both:
        said, wanted = recordings(here), recordings(both)
        lost = [said[n] for n in said if n not in wanted and f"sets/audio/{n}" in mine and (ROOT / "sets" / "audio" / n).exists()]
        if lost:
            raise Problem(f"Another computer has removed or changed “{lost[0]}”, which has a new recording here." + ask, 500)
    words = "".join(both.values())
    gone = set(git("diff", "--no-renames", "--name-only", "--diff-filter=D", first, theirs, "--", "sets/pictures").splitlines())
    if any(pathlib.Path(n).stem in words for n in gone):
        raise Problem("Another computer has removed a picture that's used here." + ask, 500)

    # From here on the folder changes, so there's a copy to go back to.
    replace(spare_copies(), json.dumps({"ours": ours, "theirs": theirs, "files": joined}))
    try:
        # A mixed reset, which leaves every file as it is.
        git("reset", "-q", first)
        # docs/ is only what was last built from the words, and it's about to be built again. Pictures and recordings that were deleted
        # here come back, as the other computer may use them now. Publishing deletes them again if not.
        deleted = names("--diff-filter=D", "HEAD") - set(joined)
        git("checkout", "-q", "HEAD", "--", "docs", *joined, *sorted(deleted))
        git("clean", "-fdq", "--", "docs")
        git("merge", "-q", "--ff-only", theirs)
    finally:
        finish_joining()


def publish_sets():
    global stage
    if git("branch", "--show-current").strip() != "main":
        raise Problem("This project isn't on its main branch, so nothing was published. Ask Claude to check it.")
    if git("status", "--porcelain", "--", *CODE).strip():
        raise Problem("The games are being changed and that work isn't finished, so nothing was published. Your words are saved. Ask Claude to finish it.")
    bring_up_to_date()
    if fingerprint(*server_code()) != STARTED_WITH:
        raise Problem("Word Studio has an update, so it's about to open again. Your words are saved. Publish again in half a minute.", 503)
    stage = "audio"
    audio_problem = make_audio()
    stage = "build"
    builder.keep_addresses(ROOT)
    build()
    used, lessons = STORE.read_text(encoding="utf-8"), builder.read_lessons(ROOT)
    for f in PICTURES.glob("*.*"):  # pictures no word uses any more
        if f.suffix in builder.PICTURE_TYPES and f.stem not in used and f.stem not in [p.get("asset") for p in lessons["pairs"]]:
            f.unlink()
    said = {speech.clip_name(t) for t in speech.spoken([*json.loads(used), lessons])}
    for f in (ROOT / "sets" / "audio").glob("*.*"):  # and audio for words that have changed
        if f.name not in said:
            f.unlink()
    stage = "send"
    git("add", "-A", "--", *PUBLISHED)
    if git("status", "--porcelain", "--", *PUBLISHED).strip():
        git("commit", "-q", "-m", "Update word sets", "--", *PUBLISHED)
    done = run("git", "push", "origin", "main")
    if done.returncode:
        text = done.stderr
        if "rejected" in text:
            raise Problem("GitHub has newer changes than this Mac, so nothing was sent. Ask Claude to bring them together.", 500)
        raise Problem("Your words are saved, but couldn't be sent to GitHub. Check your internet connection and try again. (" + text.strip()[-200:] + ")", 500)
    return {**status(), **published(), "audioProblem": audio_problem}


class Handler(http.server.BaseHTTPRequestHandler):
    def reply(self, data, kind="application/json", code=200):
        data = data if isinstance(data, bytes) else json.dumps(data, ensure_ascii=False).encode()
        self.send_response(code)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def handle_request(self, answer, change=False):
        # Other websites open in the browser must not be able to read or change anything here.
        if self.headers.get("Host") not in (f"127.0.0.1:{PORT}", f"localhost:{PORT}") or (change and self.headers.get("X-Editor") != "1"):
            return self.reply({"error": "Not allowed"}, code=403)
        try:
            answer(self.path.split("?")[0])
        except Problem as e:
            self.reply({"error": str(e)}, code=e.code)
        except (BrokenPipeError, ConnectionResetError):
            pass
        except Exception as e:
            print("Problem:", repr(e))
            self.reply({"error": "Something went wrong: " + str(e)}, code=500)

    def do_GET(self):
        self.handle_request(self.get)

    def do_POST(self):
        self.handle_request(self.post, change=True)

    def send_file(self, folder, name):
        """Sends one file from a folder, never anything outside it."""
        file = (folder / name).resolve()
        if folder.resolve() not in file.parents or not file.is_file() or file.suffix not in PAGE_TYPES:
            raise Problem("Not found", 404)
        self.reply(file.read_bytes(), PAGE_TYPES[file.suffix])

    def get(self, path):
        if path == "/api/state":
            with lock:
                self.reply({**status(), "sets": saved_sets(), "levels": builder.read_levels(ROOT), "maxLevels": builder.MAX_LEVELS, "title": builder.read_title(ROOT), "lessons": builder.lessons_file(ROOT), "maxTitle": MAX_TITLE, **published()})
        elif path == "/api/version":
            with lock:
                self.reply(version())
        elif path == "/api/stage":  # without the lock, which publishing holds
            self.reply({"stage": stage})
        elif path == "/preview/":
            with lock:
                make_audio()
                build()
                self.send_file(ROOT / "docs", "index.html")
        elif path.startswith("/preview/"):
            self.send_file(ROOT / "docs", path[len("/preview/"):] + ("index.html" if path.endswith("/") else ""))
        elif path.startswith("/pictures/"):
            found = re.fullmatch(r"[0-9a-zA-Z_-]+", path[len("/pictures/"):]) and builder.find_picture(ROOT, path[len("/pictures/"):])
            if not found:
                raise Problem("Not found", 404)
            self.send_file(PICTURES, found.name)
        elif path == "/icon.png":
            self.send_file(ROOT / "docs", "icon.png")
        elif path[1:] in SHARED:
            self.send_file(ROOT / "src" / SHARED[path[1:]], path[1:])
        else:
            self.send_file(ROOT / "editor", path[1:] or "index.html")

    def post(self, path):
        size = int(self.headers.get("Content-Length") or 0)
        if size > 20_000_000:
            raise Problem("That file is too big.")
        data = self.rfile.read(size)
        with lock:
            if path == "/api/sets":
                self.reply(save(json.loads(data)))
            elif path == "/api/picture":
                self.reply(picture(data))
            elif path == "/api/speech":
                self.reply(clip(data.decode("utf-8", "replace")), "audio/mp4")
            elif path == "/api/takes":
                self.reply(offer_takes(data.decode("utf-8", "replace")))
            elif path == "/api/voice":
                self.reply(own_voice(json.loads(data)))
            elif path == "/api/take":
                self.reply(choose_take(json.loads(data)))
            elif path == "/api/look":
                self.reply(look_for_latest())
            elif path == "/api/latest":
                self.reply(get_latest())
            elif path == "/api/restart":
                self.reply({})
                restart()
            elif path == "/api/publish":
                self.reply(publish())
            else:
                self.reply({"error": "Not found"}, code=404)

    def log_message(self, *args):
        pass


def stop_with_app():
    """The Mac app holds this server's input open. When it closes, finish what's being done, such as a publish, then stop."""
    sys.stdin.buffer.read()
    with lock:
        os._exit(0)


if __name__ == "__main__":
    address = f"http://127.0.0.1:{PORT}/"
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print("Miss Lee's Word Studio is already open.")
        if not os.environ.get("EDITOR_QUIET"):
            webbrowser.open(address)
        sys.exit()
    finish_joining()
    if os.environ.get("EDITOR_APP"):
        threading.Thread(target=stop_with_app, daemon=True).start()
    print(f"\n  Miss Lee's Word Studio is open in your browser: {address}\n\n  Keep this window open while you edit. Close it when you've finished.\n")
    if not os.environ.get("EDITOR_QUIET"):
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
