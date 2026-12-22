"""Builds both online pages from korean-match.html.

Usage: python3 build.py published.json
  online/index.html  the page on Claude (games for visitors, editor for its owner)
  docs/index.html    the games-only page for GitHub Pages

published.json is the list of sets that visitors see. When updating a live page, take it from
the Claude page's <script id="published"> so that nothing the owner published is lost.
Pictures the owner uploaded are only named in it, by their "asset" id. For the GitHub page, save
each one as pictures/<id>.jpg (or .png, .webp, .gif) and they are put inside the page.
"""
import base64, copy, json, pathlib, re, sys

here = pathlib.Path(__file__).parent
source = (here / "korean-match.html").read_text()
sets = json.loads(pathlib.Path(sys.argv[1]).read_text())
TYPES = {".jpg": "jpeg", ".jpeg": "jpeg", ".png": "png", ".webp": "webp", ".gif": "gif"}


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
    found = [f for f in (here / "pictures").glob(item["asset"] + ".*") if f.suffix.lower() in TYPES]
    if not found:
        sys.exit(f"docs/index.html not built: save picture {item['asset']} ({item.get('word', 'diagram')}) in pictures/ first")
    item["img"] = f"data:image/{TYPES[found[0].suffix.lower()]};base64," + base64.b64encode(found[0].read_bytes()).decode()
    del item["asset"]


def write(folder, page):
    (here / folder).mkdir(exist_ok=True)
    (here / folder / "index.html").write_text(page)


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
