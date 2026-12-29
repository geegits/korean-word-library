"""Joins the files in src/ into one page, adds the word sets, and builds the website in docs/.

Usage: python3 build.py

Uploaded pictures are only named in sets/sets.json, by their "asset" id. Each one is saved as
sets/pictures/<id>.jpg (or .png, .webp, .gif).
"""
import copy
import hashlib
import html
import json
import pathlib
import re
import subprocess
import tempfile
import time
from concurrent.futures import ThreadPoolExecutor

import pages
import speech

ROOT = pathlib.Path(__file__).resolve().parent
PICTURE_TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif"}
# "pairs" are the words students learn, each with its "english" meaning if it has one. "distractors" are optional extra words, only ever offered as wrong answers.
# "questions" each have a clue, such as "Words that start with ㄱ", and the ids of the pairs that belong to it.
LISTS = ("questions", "pairs", "distractors")
# Students pick a level first. They are kept in sets/levels.json, in the order students see them. A set without one is general.
# A set can also have a "group", such as "Topics": the heading it goes under in its level.
LEVELS = [{"id": str(n), "name": f"Level {n}"} for n in range(1, 8)] + [{"id": "general", "name": "General"}]
# The title on the first page. It's kept in sets/site.json.
TITLE = "Korean Word Library"
LIGHT = 60  # the quality of the lighter copies of the pictures. They are made only once, so to change it, delete the .avif files in docs/ too, and give them a new name.
AVIF = ("-s", "format", "avif", "-s", "formatOptions", str(LIGHT))
IN_ONE_PIECE = "-1000"  # the ending for a light copy that had to be made smaller, which is also its longest side
COVER = 192  # pixels: the size of the small copies in the list of sets, sharp enough for any screen
MAX_LEVELS = 12  # so that each can have its own colour
KEEP_PAGE = True  # devices keep a copy of the page, for when the internet is slow or missing. False publishes the reset, which deletes it: see README.md.


class BuildError(Exception):
    """Something the person building can fix. The message says what."""


def format_sets(sets):
    """The sets as JSON with one word per line, so that changes are easy to read."""

    def line(value):
        return json.dumps(value, ensure_ascii=False)

    blocks = []
    for word_set in sets:
        fields = [f"    {line(k)}: {line(v)}" for k, v in word_set.items() if k not in LISTS]
        for name in LISTS:
            if name in word_set:
                items = ",\n".join("      " + line(item) for item in word_set[name])
                fields.append(f"    {line(name)}: [\n{items}\n    ]")
        blocks.append("  {\n" + ",\n".join(fields) + "\n  }")
    return "[\n" + ",\n".join(blocks) + "\n]\n"


def read_levels(root):
    file = root / "sets" / "levels.json"
    return json.loads(file.read_text(encoding="utf-8")) if file.exists() else LEVELS


def format_levels(levels):
    return "[\n" + ",\n".join("  " + json.dumps({"id": v["id"], "name": v["name"]}, ensure_ascii=False) for v in levels) + "\n]\n"


def read_title(root):
    file = root / "sets" / "site.json"
    return json.loads(file.read_text(encoding="utf-8"))["title"] if file.exists() else TITLE


def format_title(title):
    return json.dumps({"title": title}, ensure_ascii=False) + "\n"


def lessons_file(root):
    file = root / "sets" / "lessons.json"
    return json.loads(file.read_text(encoding="utf-8")) if file.exists() else {"words": [], "sounds": ""}


def format_lessons(kept):
    words = ",\n".join("    " + json.dumps(word, ensure_ascii=False) for word in kept["words"])
    said = "".join(",\n    " + json.dumps(text, ensure_ascii=False) for text in kept.get("sentences", []))[1:]
    sentences = f',\n  "sentences": [{said}\n  ]' if said else ""
    return '{\n  "words": [' + (f"\n{words}\n  " if words else "") + '],\n  "sounds": ' + json.dumps(kept["sounds"], ensure_ascii=False) + sentences + "\n}\n"


def read_lessons(root):
    """What only the lessons in Learn use, like a set: words that aren't in any set, sounds such as 가, which have no picture, and sentences. It's kept in sets/lessons.json."""
    kept = lessons_file(root)
    return {"pairs": kept["words"] + [{"word": sound} for sound in kept["sounds"].split()], "sentences": kept.get("sentences", [])}


def finished(sets, levels=LEVELS):
    """Only what students can use: words with a picture, and sets with at least two of them."""
    result = []
    for word_set in copy.deepcopy(sets):
        word_set["pairs"] = [p for p in word_set["pairs"] if p.get("word", "").strip() and (p.get("emoji") or p.get("asset"))]
        # A distraction word needs no picture, but a word can't be both right and wrong.
        seen, distractors = {speech.clean(p["word"]) for p in word_set["pairs"]}, []
        for word in word_set.pop("distractors", []):
            text = speech.clean(word.get("word"))
            if text and text not in seen:
                seen.add(text)
                distractors.append(word)
        if distractors:
            word_set["distractors"] = distractors
        # Each question needs a clue to show, some words that belong and some that don't.
        asks, ids, questions = word_set.pop("question", "") == "belong", [p["id"] for p in word_set["pairs"]], []
        for question in word_set.pop("questions", []):
            clue, belong = speech.clean(question.get("clue")), [i for i in ids if i in question["words"]]
            if asks and clue and belong and (distractors or len(belong) < len(ids)):
                questions.append({"id": question["id"], "clue": clue, "words": belong})
        if questions:
            word_set["questions"] = questions
        diagram = word_set.pop("diagram", None)
        if diagram:
            diagram["points"] = [q for q in diagram["points"] if q.get("word", "").strip()]
            if len(diagram["points"]) > 1:
                word_set["diagram"] = diagram
        if word_set.get("level") not in [level["id"] for level in levels]:
            word_set["level"] = "general"
        group = speech.clean(word_set.pop("group", ""))
        if group:
            word_set["group"] = group
        if len(word_set["pairs"]) > 1:
            result.append(word_set)
    return result


def find_pictures(root, asset="*"):
    """The files for uploaded pictures: {asset: file}. Looks through the folder once, as that's slow to do for every word."""
    found = {}
    for file in sorted((root / "sets" / "pictures").glob(asset + ".*")):
        if file.suffix.lower() in PICTURE_TYPES:
            found.setdefault(file.name.split(".")[0], file)
    return found


def find_picture(root, asset):
    """The file for an uploaded picture, or None."""
    return find_pictures(root, asset).get(asset)


def small_copy(picture, made):
    """A small copy of a picture, as bytes, or None if it can't be made."""
    return converted(picture, made / picture.name, "-Z", str(COVER), "-s", "formatOptions", "65")


def lighter(root, name):
    """The light copy of an uploaded picture, as (ending of its name, data), or None. sips saves a picture of 1024 pixels or more in tiles,
    which Firefox can't show, so those get a slightly smaller copy, in one piece. Its name is different, as devices keep the files they have."""
    picture, made = root / "sets" / "pictures" / name, root / "docs" / "pictures"
    resized = made / f"{picture.stem}{IN_ONE_PIECE}.avif"
    if not resized.exists():
        data = light_copy(picture, made)
        if not data or b"grid" not in data[:1000]:
            return data and ("", data)
    data = converted(picture, resized, "-Z", IN_ONE_PIECE[1:], *AVIF)
    return data and (IN_ONE_PIECE, data)


def light_copy(picture, made, *options):
    """The same picture in AVIF, which is about a third of the size, or None. iPads need iPadOS 16 for it, so the picture itself is published too."""
    return converted(picture, made / (picture.stem + ".avif"), *options, *AVIF)


def converted(picture, made, *options):
    """The picture changed by sips, as bytes, or None if that fails or doesn't make it smaller. If made exists, it's used again."""
    if made.exists():
        return made.read_bytes()
    if picture.suffix.lower() not in (".jpg", ".jpeg", ".png"):
        return None
    with tempfile.TemporaryDirectory() as folder:
        small = pathlib.Path(folder) / made.name
        try:  # sips comes with every Mac
            subprocess.run(["sips", *options, picture, "--out", small], capture_output=True, check=True)
            data = small.read_bytes()
        except (OSError, subprocess.CalledProcessError):
            return None
    return data if len(data) < picture.stat().st_size else None


def assemble(root, sets, lessons, clips, levels, title, art):
    """Fills in src/page.html: {{file}} becomes that file, {{sets}} the word sets, {{lessons}} the words only the lessons use, {{levels}} their levels, {{title}} the title, {{clips}} the audio for each text, and {{art}} the ending of each drawing's name."""
    src, used, data = root / "src", set(), {"sets": sets, "lessons": lessons, "clips": clips, "levels": levels, "art": art}

    def fill(match):
        name = match.group(1)
        if name == "title":
            return html.escape(title)
        if name in data:
            return json.dumps(data[name], ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
        used.add(name)
        text = (src / name).read_text(encoding="utf-8")
        for bad in ("</script", "<!--"):  # either would end the page's code early
            if bad in text:
                raise BuildError(f"src/{name} contains {bad}")
        return text.rstrip("\n")

    page = re.sub(r"\{\{([^{}]+)\}\}", fill, (src / "page.html").read_text(encoding="utf-8"))
    unused = {f.relative_to(src).as_posix() for f in src.rglob("*") if f.suffix in (".js", ".css")} - used - {"sw.js", "sw-reset.js"}
    if unused:
        raise BuildError("Add these to src/page.html: " + ", ".join(sorted(unused)))
    return page


def sync_folder(folder, files):
    """Makes the folder hold exactly these files: {name: bytes}."""
    folder.mkdir(parents=True, exist_ok=True)
    for old in folder.iterdir():
        if old.is_file() and old.name not in files:
            old.unlink()
    for name, data in files.items():
        if not (folder / name).exists() or (folder / name).read_bytes() != data:
            (folder / name).write_bytes(data)


def keep_addresses(root=ROOT):
    """Settles the address of each new set's page. Done when publishing, so that a preview doesn't fix one too early."""
    sets = json.loads((root / "sets" / "sets.json").read_text(encoding="utf-8"))
    pages.keep_addresses(root, finished(sets, read_levels(root)), {s["id"] for s in sets})


def choose_covers(sets):
    """The picture each set opens with: {id: picture}. It's the first word's, or the next that no earlier set in the level has."""
    covers, taken = {}, set()
    for s in sets:
        images = [p["img"] for p in s["pairs"] if "img" in p]
        if images:
            covers[s["id"]] = image = next((i for i in images if (s["level"], i) not in taken), images[0])
            taken.add((s["level"], image))
    return covers


def build(root=ROOT):
    """Builds the website and returns how many sets students will see."""
    levels = read_levels(root)
    sets = finished(json.loads((root / "sets" / "sets.json").read_text(encoding="utf-8")), levels)
    lessons = read_lessons(root)
    pictures, uploaded = {}, find_pictures(root)
    for word_set in [*sets, lessons]:
        for item in word_set["pairs"] + word_set.get("distractors", []) + ([word_set["diagram"]] if "diagram" in word_set else []):
            asset = item.pop("asset", None)
            if not asset:
                continue
            found = uploaded.get(asset)
            if not found:
                raise BuildError(f"The picture for {item.get('word', 'a diagram')} is missing. Save it as sets/pictures/{asset}.jpg")
            pictures[found.name] = found.read_bytes()
            item["img"] = f"pictures/{found.name}"

    # Each picture also has a lighter copy, for the devices that can show it.
    with ThreadPoolExecutor(8) as pool:
        found = list(pool.map(lambda name: lighter(root, name), pictures))
    light = {name: data for name, data in zip(pictures, found) if data}
    for word_set in [*sets, lessons]:
        for item in word_set["pairs"] + word_set.get("distractors", []) + ([word_set["diagram"]] if "diagram" in word_set else []):
            if copy := light.get(item.get("img", "").removeprefix("pictures/")):
                item["light"] = copy[0] or 1
    pictures.update({f"{pathlib.Path(name).stem}{ending}.avif": data for name, (ending, data) in light.items()})

    # The list of sets shows a picture for each, from a small copy.
    covers = {set_id: root / "sets" / img for set_id, img in choose_covers(sets).items()}
    with ThreadPoolExecutor(8) as pool:
        copies = dict(zip(covers, pool.map(lambda picture: small_copy(picture, root / "docs" / "small"), covers.values())))
        light_covers = dict(zip(covers, pool.map(lambda picture: light_copy(picture, root / "docs" / "small", "-Z", str(COVER)), covers.values())))
    small = {covers[i].name: data for i, data in copies.items() if data}
    small.update({covers[i].stem + ".avif": data for i, data in light_covers.items() if data and copies[i]})
    for word_set in sets:
        if copies.get(word_set["id"]):
            word_set["cover"] = "small/" + covers[word_set["id"]].name
            if light_covers[word_set["id"]]:
                word_set["lightCover"] = 1

    # A clip is published under a name made from its sound, so that devices fetch it again when another take is chosen.
    files = {text: root / "sets" / "audio" / speech.clip_name(text) for text in speech.spoken([*sets, lessons])}
    sounds = {text: file.read_bytes() for text, file in files.items() if file.exists()}
    names = {text: hashlib.sha256(data).hexdigest()[:32] + ".m4a" for text, data in sounds.items()}
    clips, docs = {text: f"audio/{name}" for text, name in names.items()}, root / "docs"
    search_pages, sitemap = pages.make_pages(root, sets, levels, clips, lessons["pairs"])
    # Drawings are published under names that change when they do, so that they can be kept for a long time.
    drawings, art = {}, {}
    for kind in ("themes", "maps", "scenery", "games", "icons"):
        drawings[kind] = {}
        for file in sorted((root / "art" / kind).glob("*.webp")):
            data = file.read_bytes()
            art[f"{kind}/{file.stem}"] = mark = hashlib.sha256(data).hexdigest()[:8]
            drawings[kind][f"{file.stem}-{mark}.webp"] = data
    page = assemble(root, sets, [p for p in lessons["pairs"] if "img" in p], clips, levels, read_title(root), art)
    for folder, made in search_pages.items():
        sync_folder(docs / folder, made)
    (docs / "sitemap.xml").write_text(sitemap, encoding="utf-8")
    app_links = (root / "src" / "core" / "app-links.js").read_text(encoding="utf-8")
    (docs / "404.html").write_text(pages.missing_page(f"art/themes/moon-friend-{art['themes/moon-friend']}.webp", app_links), encoding="utf-8")
    for kind, files in drawings.items():
        sync_folder(docs / "art" / kind, files)
    sync_folder(docs / "pictures", pictures)
    sync_folder(docs / "small", small)
    (docs / "sw.js").write_bytes((root / "src" / ("sw.js" if KEEP_PAGE else "sw-reset.js")).read_bytes())
    sync_folder(docs / "audio", {names[text]: data for text, data in sounds.items()})
    # Open pages compare their own version with this file, to know when to update.
    version = hashlib.sha256(page.encode()).hexdigest()[:12]
    page = page.replace("{{version}}", version).replace("{{released}}", release_date(docs / "index.html", version))
    (docs / "index.html").write_text(page, encoding="utf-8")
    (docs / "version.txt").write_text(version + "\n", encoding="utf-8")
    return len(sets)


def release_date(index, version):
    """When this version was made, shown on the first page. Building the same version again keeps its date."""
    before = index.read_text(encoding="utf-8") if index.exists() else ""
    found = re.search(r'RELEASED = "([^"]+)"', before)
    if found and f'VERSION = "{version}"' in before:
        return found[1]
    return time.strftime("%Y-%m-%dT%H:%M:00Z", time.gmtime())


if __name__ == "__main__":
    try:
        keep_addresses()
        print("built", build(), "sets")
    except BuildError as e:
        raise SystemExit(f"Not built. {e}")
