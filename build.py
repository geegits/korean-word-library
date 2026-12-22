"""Joins the files in src/ into one page, adds the word sets, and builds both online pages.

Usage: python3 build.py

  docs/              the students' page for GitHub Pages, with its pictures as separate files
  online/index.html  the page on Claude (games for visitors, editor for its owner), all in one file

Uploaded pictures are only named in sets/sets.json, by their "asset" id. Each one is saved as
sets/pictures/<id>.jpg (or .png, .webp, .gif).
"""
import base64
import copy
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent
PICTURE_TYPES = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif"}
KIDS_HEAD = """<meta name="description" content="Games for learning Korean words with pictures.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Korean Words">
<meta name="theme-color" content="#cdeeff">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">"""


class BuildError(Exception):
    """Something the person building can fix. The message says what."""


def format_sets(sets):
    """The sets as JSON with one word per line, so that changes are easy to read."""

    def line(value):
        return json.dumps(value, ensure_ascii=False)

    blocks = []
    for word_set in sets:
        fields = [f"    {line(k)}: {line(v)}" for k, v in word_set.items() if k != "pairs"]
        words = ",\n".join("      " + line(pair) for pair in word_set["pairs"])
        blocks.append("  {\n" + ",\n".join(fields + [f'    "pairs": [\n{words}\n    ]']) + "\n  }")
    return "[\n" + ",\n".join(blocks) + "\n]\n"


def finished(sets):
    """Only what students can use: words with a picture, and sets with at least two of them."""
    result = []
    for word_set in copy.deepcopy(sets):
        word_set["pairs"] = [p for p in word_set["pairs"] if p.get("word", "").strip() and (p.get("emoji") or p.get("asset"))]
        diagram = word_set.pop("diagram", None)
        if diagram:
            diagram["points"] = [q for q in diagram["points"] if q.get("word", "").strip()]
            if len(diagram["points"]) > 1:
                word_set["diagram"] = diagram
        if len(word_set["pairs"]) > 1:
            result.append(word_set)
    return result


def find_picture(root, asset):
    """The file for an uploaded picture, or None."""
    return next((f for f in sorted((root / "sets" / "pictures").glob(asset + ".*")) if f.suffix.lower() in PICTURE_TYPES), None)


def assemble(root, style_url):
    """Fills in src/page.html: {{file}} becomes that file, and {{pictures: a b}} the addresses of styles a and b."""
    src, used = root / "src", set()

    def fill(match):
        name = match.group(1)
        if name.startswith("pictures:"):
            return json.dumps({style: style_url(style) for style in name.split()[1:]})
        used.add(name)
        text = (src / name).read_text(encoding="utf-8")
        for bad in ("</script", "<!--"):  # either would end the page's code early
            if bad in text:
                raise BuildError(f"src/{name} contains {bad}")
        return text.rstrip("\n")

    page = re.sub(r"\{\{([^{}]+)\}\}", fill, (src / "page.html").read_text(encoding="utf-8"))
    unused = {f.relative_to(src).as_posix() for f in src.rglob("*") if f.suffix in (".js", ".css")} - used
    if unused:
        raise BuildError("Add these to src/page.html: " + ", ".join(sorted(unused)))
    return page


def swap(page, old, new):
    if page.count(old) != 1:
        raise BuildError(f"src/page.html should contain this once: {old[:80]}")
    return page.replace(old, new)


def add_words(page, mode, sets):
    data = json.dumps(sets, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    page = swap(page, '<html lang="en">', f'<html lang="en" data-mode="{mode}">')
    return swap(page, 'id="published">[]</script>', f'id="published">{data}</script>')


def sync_folder(folder, files):
    """Makes the folder hold exactly these files: {name: bytes}."""
    folder.mkdir(parents=True, exist_ok=True)
    for old in folder.iterdir():
        if old.is_file() and old.name not in files:
            old.unlink()
    for name, data in files.items():
        if not (folder / name).exists() or (folder / name).read_bytes() != data:
            (folder / name).write_bytes(data)


def build_online(root, sets):
    def inline(style):
        return "data:image/webp;base64," + base64.b64encode((root / "styles" / f"{style}.webp").read_bytes()).decode()

    (root / "online").mkdir(exist_ok=True)
    (root / "online" / "index.html").write_text(add_words(assemble(root, inline), "auto", sets), encoding="utf-8")


def build_kids(root, sets):
    styles, pictures = {}, {}

    def style_file(style):
        styles[f"{style}.webp"] = (root / "styles" / f"{style}.webp").read_bytes()
        return f"styles/{style}.webp"

    sets = copy.deepcopy(sets)
    for word_set in sets:
        for item in word_set["pairs"] + ([word_set["diagram"]] if "diagram" in word_set else []):
            asset = item.pop("asset", None)
            if not asset:
                continue
            found = find_picture(root, asset)
            if not found:
                raise BuildError(f"The picture for {item.get('word', 'a diagram')} is missing. Save it as sets/pictures/{asset}.jpg")
            pictures[found.name] = found.read_bytes()
            item["img"] = f"pictures/{found.name}"

    page = add_words(assemble(root, style_file), "kids", sets)
    search = re.search(r'<meta name="claude:search" content="[^"]*">', page).group(0)
    page = swap(page, search, KIDS_HEAD)
    docs = root / "docs"
    sync_folder(docs / "styles", styles)
    sync_folder(docs / "pictures", pictures)
    (docs / "index.html").write_text(page, encoding="utf-8")


def build(root=ROOT):
    """Builds both pages and returns how many sets students will see."""
    sets = finished(json.loads((root / "sets" / "sets.json").read_text(encoding="utf-8")))
    build_kids(root, sets)
    build_online(root, sets)
    return len(sets)


if __name__ == "__main__":
    try:
        print("built", build(), "sets")
    except BuildError as e:
        raise SystemExit(f"Not built. {e}")
