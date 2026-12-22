"""Joins the files in src/ into one page, adds the word sets, and builds both online pages.

Usage: python3 build.py               builds from sets/sets.json
       python3 build.py new-sets.json  replaces sets/sets.json with these sets first, then builds

  docs/index.html    the games-only page for GitHub Pages
  online/index.html  the page on Claude (games for visitors, editor for its owner)

Uploaded pictures are only named in the sets, by their "asset" id. Save each one as
sets/pictures/<id>.jpg (or .png, .webp, .gif) and it is put inside the GitHub page.
"""
import base64, copy, json, pathlib, re, sys

here = pathlib.Path(__file__).parent
store = here / "sets" / "sets.json"
TYPES = {".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp", ".gif": "gif"}


def assemble():
    """Fills in src/page.html: {{file}} becomes that file, and {{pictures: a b}} the style pictures styles/a.webp and b.webp."""
    src, used = here / "src", set()

    def fill(m):
        name = m.group(1)
        if name.startswith("pictures:"):
            data = {p: "data:image/webp;base64," + base64.b64encode((here / "styles" / f"{p}.webp").read_bytes()).decode() for p in name.split()[1:]}
            return json.dumps(data)
        used.add(name)
        text = (src / name).read_text()
        for bad in ("</script", "<!--"):  # either would end the page's code early
            if bad in text:
                sys.exit(f"not built: src/{name} contains {bad}")
        return text.rstrip("\n")

    page = re.sub(r"\{\{([^{}]+)\}\}", fill, (src / "page.html").read_text())
    unused = {f.relative_to(src).as_posix() for f in src.rglob("*") if f.suffix in (".js", ".css")} - used
    if unused:
        sys.exit("not built: add these to src/page.html: " + ", ".join(sorted(unused)))
    return page


def tidy(sets):
    """The sets as JSON with one word per line, so that changes are easy to read."""
    line = lambda v: json.dumps(v, ensure_ascii=False)
    out = []
    for s in sets:
        fields = [f"    {line(k)}: {line(v)}" for k, v in s.items() if k != "pairs"]
        words = ",\n".join("      " + line(p) for p in s["pairs"])
        out.append("  {\n" + ",\n".join(fields + [f'    "pairs": [\n{words}\n    ]']) + "\n  }")
    return "[\n" + ",\n".join(out) + "\n]\n"


def finished(sets):
    """Only what students can use: words with a picture, and sets with at least two of them."""
    out = []
    for s in copy.deepcopy(sets):
        s["pairs"] = [p for p in s["pairs"] if p.get("word", "").strip() and (p.get("emoji") or p.get("asset") or p.get("art") or p.get("img"))]
        if s.get("diagram"):
            s["diagram"]["points"] = [q for q in s["diagram"]["points"] if q.get("word", "").strip()]
        if not s.get("diagram") or len(s["diagram"]["points"]) < 2:
            s.pop("diagram", None)
        if len(s["pairs"]) > 1:
            out.append(s)
    return out


def swap(page, old, new):
    assert page.count(old) == 1, f"expected one match for: {old[:80]}"
    return page.replace(old, new)


def build(mode, sets):
    data = json.dumps(sets, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    page = swap(source, '<html lang="en">', f'<html lang="en" data-mode="{mode}">')
    return swap(page, 'id="published">[]</script>', f'id="published">{data}</script>')


def embed(item):
    """Puts an uploaded picture inside the page, because GitHub can't reach pictures stored on Claude."""
    if not item.get("asset") or item.get("img"):
        return
    found = [f for f in (here / "sets" / "pictures").glob(item["asset"] + ".*") if f.suffix.lower() in TYPES]
    if not found:
        sys.exit(f"docs/index.html not built: save picture {item['asset']} ({item.get('word', 'diagram')}) in sets/pictures/ first")
    item["img"] = f"data:image/{TYPES[found[0].suffix.lower()]};base64," + base64.b64encode(found[0].read_bytes()).decode()
    del item["asset"]


def write(folder, page):
    (here / folder).mkdir(exist_ok=True)
    (here / folder / "index.html").write_text(page)


if len(sys.argv) > 1:
    new = json.loads(pathlib.Path(sys.argv[1]).read_text())
    store.parent.mkdir(exist_ok=True)
    store.write_text(tidy(new))
sets = finished(json.loads(store.read_text()))
source = assemble()
write("online", build("auto", sets))

kids = copy.deepcopy(sets)
for s in kids:
    for item in s["pairs"] + ([s["diagram"]] if s.get("diagram") else []):
        embed(item)
page = build("kids", kids)
meta = re.search(r'<meta name="claude:search" content="[^"]*">', page).group(0)
page = swap(page, meta, '''<meta name="description" content="Games for learning Korean words with pictures.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Korean Words">
<meta name="theme-color" content="#cdeeff">
<link rel="icon" href="icon.png">
<link rel="apple-touch-icon" href="icon.png">''')
write("docs", page)
print("built", len(sets), "sets")
