"""The word editor. Runs only on this computer: python3 editor/server.py

It edits sets/sets.json and sets/pictures/. "Publish to students" rebuilds docs/, then commits and pushes both.
"""
import hashlib, http.server, json, os, pathlib, re, subprocess, sys, threading, urllib.request, webbrowser

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
STORE, PICTURES = ROOT / "sets" / "sets.json", ROOT / "sets" / "pictures"
PORT = int(os.environ.get("EDITOR_PORT", 8799))
LIVE = "https://geegits.github.io/korean-word-library/"
TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif"}
SENT = ["sets", "docs/index.html"]  # the only files publishing commits
lock = threading.Lock()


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
    return hashlib.sha256(STORE.read_bytes()).hexdigest()[:16]


def tidy(sets):
    """Same layout as build.py: one word per line, so that changes are easy to read."""
    line = lambda v: json.dumps(v, ensure_ascii=False)
    out = []
    for s in sets:
        fields = [f"    {line(k)}: {line(v)}" for k, v in s.items() if k != "pairs"]
        words = ",\n".join("      " + line(p) for p in s["pairs"])
        out.append("  {\n" + ",\n".join(fields + [f'    "pairs": [\n{words}\n    ]']) + "\n  }")
    return "[\n" + ",\n".join(out) + "\n]\n"


def status():
    changed = bool(git("status", "--porcelain", "--", "sets").strip())
    waiting = run("git", "rev-list", "--count", "@{u}..HEAD").stdout.strip() not in ("", "0")
    new = git("ls-files", "--others", "--exclude-standard", "--", "sets/pictures").split()
    used = json.dumps(json.loads(STORE.read_text(encoding="utf-8")))
    return {"rev": rev(), "changed": changed or waiting, "newPictures": sum(pathlib.Path(n).stem in used for n in new)}


def save(body):
    if body.get("rev") != rev():
        raise Problem("The word sets were changed somewhere else.", 409)
    sets = body["sets"]
    if not isinstance(sets, list) or not all(isinstance(s, dict) and s.get("id") and isinstance(s.get("pairs"), list) for s in sets):
        raise Problem("Those word sets don't look right, so they weren't saved.")
    temp = STORE.with_suffix(".tmp")
    temp.write_text(tidy(sets), encoding="utf-8")
    os.replace(temp, STORE)
    return status()


def picture(data):
    kinds = {b"\xff\xd8\xff": ".jpg", b"\x89PNG": ".png"}
    ext = next((e for start, e in kinds.items() if data.startswith(start)), None)
    if not ext:
        raise Problem("That file isn't a picture this page can use.")
    name = hashlib.sha256(data).hexdigest()[:32]
    PICTURES.mkdir(exist_ok=True)
    (PICTURES / (name + ext)).write_bytes(data)
    return {"asset": name}


def build():
    done = run(sys.executable, "build.py")
    if done.returncode:
        raise Problem("The students' page couldn't be built. " + (done.stderr or done.stdout).strip()[-300:], 500)


def publish():
    if git("branch", "--show-current").strip() != "main":
        raise Problem("This project isn't on its main branch, so nothing was published. Ask Claude to check it.")
    build()
    used = STORE.read_text(encoding="utf-8")
    for f in PICTURES.glob("*.*"):  # pictures no word uses any more
        if f.suffix in TYPES and f.stem not in used:
            f.unlink()
    git("add", "-A", "--", *SENT)
    if git("status", "--porcelain", "--", *SENT).strip():
        git("commit", "-q", "-m", "Update word sets", "--", *SENT)
    done = run("git", "push", "origin", "main")
    if done.returncode:
        text = done.stderr
        if "rejected" in text:
            raise Problem("GitHub has newer changes than this Mac, so nothing was sent. Ask Claude to bring them together.", 500)
        raise Problem("Your words are saved, but couldn't be sent to GitHub. Check your internet connection and try again. (" + text.strip()[-200:] + ")", 500)
    return status()


def live():
    try:
        with urllib.request.urlopen(LIVE + "?" + os.urandom(4).hex(), timeout=15) as page:
            return {"live": page.read() == (ROOT / "docs" / "index.html").read_bytes()}
    except OSError:
        return {"live": False}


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

    def get(self, path):
        pic = re.fullmatch(r"/pictures/([0-9a-zA-Z_-]+)", path)
        if path == "/":
            self.reply((ROOT / "editor" / "index.html").read_bytes(), "text/html; charset=utf-8")
        elif path == "/icon.png":
            self.reply((ROOT / "docs" / "icon.png").read_bytes(), "image/png")
        elif path == "/preview/":
            with lock:
                build()
                page = (ROOT / "docs" / "index.html").read_bytes()
            self.reply(page, "text/html; charset=utf-8")
        elif path == "/api/state":
            with lock:
                self.reply({**status(), "sets": json.loads(STORE.read_text(encoding="utf-8"))})
        elif path == "/api/live":
            self.reply(live())
        elif pic and [f for f in PICTURES.glob(pic.group(1) + ".*") if f.suffix in TYPES]:
            f = next(f for f in PICTURES.glob(pic.group(1) + ".*") if f.suffix in TYPES)
            self.reply(f.read_bytes(), TYPES[f.suffix])
        else:
            self.reply({"error": "Not found"}, code=404)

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
            elif path == "/api/publish":
                self.reply(publish())
            else:
                self.reply({"error": "Not found"}, code=404)

    def log_message(self, *args):
        pass


if __name__ == "__main__":
    address = f"http://127.0.0.1:{PORT}/"
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler)
    except OSError:
        print("The word editor is already open. Showing it in your browser.")
        webbrowser.open(address)
        sys.exit()
    print(f"\n  The word editor is open in your browser: {address}\n\n  Keep this window open while you edit. Close it when you've finished.\n")
    if not os.environ.get("EDITOR_QUIET"):
        webbrowser.open(address)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
