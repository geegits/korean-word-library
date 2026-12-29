"""Makes a page for each word set in docs/words/, a list of them all, and the sitemap, so that search engines can find each set.
Also makes the page shown for a mistyped address.

build.py calls this. A set keeps its page's address, saved in sets/pages.json, even when its title changes.
"""
import html
import json
import re

HOME = "https://www.missleesgames.com/"
SITE = "Miss Lee's Games"

# For writing Korean in an address, such as "vowels-a-o" for "Vowels ㅏ ㅗ".
LETTERS = dict(zip("ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", "g kk n d tt r m b pp s ss ng j jj ch k t p h".split()))
STARTS = ["" if letter == "ㅇ" else sound for letter, sound in LETTERS.items()]
VOWELS = "a ae ya yae eo e yeo ye o wa wae oe yo u wo we wi yu eu ui i".split()
ENDS = ["", *"k k k n n n t l k m p l l p l m p p t t ng t t k t p t".split()]

STYLE = """
* { box-sizing: border-box; }
@media (pointer: fine) { html { overflow-y: scroll; } } /* as in base.css, so that nothing moves between short and long pages */
body { margin: 0; background: #eef8ff; color: #35202c; font: 18px/1.5 ui-rounded, "SF Pro Rounded", Nunito, system-ui, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; }
header, main { max-width: 1000px; margin: 0 auto; padding: 16px 20px; }
header { display: flex; flex-wrap: wrap; gap: 6px 22px; font-weight: 700; }
main { padding-bottom: 60px; }
a { color: #14558c; }
h1 { font-size: 36px; line-height: 1.2; margin: 12px 0; }
h1 small { display: block; font-size: 20px; color: #5f4a53; }
h2 { margin: 40px 0 12px; }
h3 { margin: 20px 0 6px; }
.go { display: flex; flex-wrap: wrap; gap: 12px; margin: 22px 0; }
.go a { padding: 12px 22px; border: 2px solid #35202c; border-radius: 14px; background: #fff; color: #35202c; font-weight: 700; text-decoration: none; }
.go a:first-child { background: #ffd166; }
.words { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; margin: 0; padding: 0; list-style: none; }
.words li { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 16px; border-radius: 16px; background: #fff; text-align: center; }
.words picture { display: contents; }
.words img, .words .emoji { width: 130px; height: 130px; object-fit: contain; font-size: 90px; line-height: 130px; }
.words img.loading { border-radius: 12px; background: linear-gradient(100deg, #e9e5dc 35%, #faf8f3 50%, #e9e5dc 65%) 0 0 / 250% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: -67% 0; } }
@media (prefers-reduced-motion: reduce) { .words img.loading { animation: none; } }
.words b { font-size: 28px; line-height: 1.3; }
.words p { margin: 0; }
.words button { margin-top: auto; padding: 8px 18px; border: 2px solid #d8d2c8; border-radius: 10px; background: #fff; color: inherit; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
.words button:hover { border-color: #35202c; }
.lists { columns: 260px; margin: 0; padding: 0; list-style: none; }
.lists li { padding: 5px 0; break-inside: avoid; }
@media print { header, .go, .words button { display: none; } }
"""

# Pictures shimmer until they load, and only one word plays at a time. Two files from src/core/ are added after this.
SCRIPT = """
for (const im of document.querySelectorAll(".words img")) {
  if (im.complete) continue;
  im.classList.add("loading");
  for (const e of ["load", "error"]) im.addEventListener(e, () => im.classList.remove("loading"));
}
const voice = new Audio();
document.addEventListener("click", e => {
  const button = e.target.closest("[data-clip]");
  if (!button) return;
  voice.src = button.dataset.clip;
  voice.play().catch(() => {});
});
// An empty player doesn't stay on an iPhone's lock screen.
const emptyPlayer = () => {
  if (!voice.hasAttribute("src")) return;
  voice.removeAttribute("src");
  voice.load();
};
voice.addEventListener("ended", () => voice.ended && emptyPlayer());
document.addEventListener("visibilitychange", () => document.hidden && emptyPlayer());
// Fetches the clips once the page has loaded, so that they play at once. src/sw.js keeps them, but only when they're fetched whole.
if (location.pathname.startsWith("/words/")) navigator.serviceWorker?.register("../sw.js").catch(() => {});
addEventListener("load", () => {
  if (navigator.connection?.saveData) return;
  for (const button of document.querySelectorAll("[data-clip]"))
    fetch(button.dataset.clip)
      .then(r => (r.ok ? r.blob() : Promise.reject(new Error("clip " + r.status))))
      .then(b => (button.dataset.clip = URL.createObjectURL(b)))
      .catch(() => {}); // it's still fetched when pressed
});
"""


def romanise(text):
    def letter(c):
        code = ord(c) - 0xAC00
        if 0 <= code < 11172:
            return STARTS[code // 588] + VOWELS[code % 588 // 28] + ENDS[code % 28]
        if "ㅏ" <= c <= "ㅣ":
            return VOWELS[ord(c) - ord("ㅏ")]
        return LETTERS.get(c, c)

    return "".join(letter(c) for c in text)


def addresses(root, sets):
    """The name of each set's page: {set id: name}. Saved names stay as they are."""
    file = root / "sets" / "pages.json"
    saved = json.loads(file.read_text(encoding="utf-8")) if file.exists() else {}
    names = dict(saved)
    for s in sets:
        if s["id"] not in names:
            first = name = re.sub(r"[^a-z0-9]+", "-", romanise(s["title"]).lower().replace("'", "")).strip("-") or "words"
            n = 2
            while name in names.values() or name == "index":
                name, n = f"{first}-{n}", n + 1
            names[s["id"]] = name
    return names


def keep_addresses(root, sets, ids):
    """Saves the names, once the pages are about to be published. ids: every set there is, as an unfinished one keeps its name."""
    names = {i: name for i, name in addresses(root, sets).items() if i in ids}
    text = json.dumps(names, ensure_ascii=False, indent=2) + "\n"
    (root / "sets" / "pages.json").write_text(text, encoding="utf-8")


def script_json(value):
    return json.dumps(value, ensure_ascii=False).replace("<", "\\u003c")


def page(address, title, description, body, shared, trail):
    """A whole page. trail is the pages above it, for search results: [(name, address)]."""
    e = html.escape
    crumbs = [{"@type": "ListItem", "position": i + 1, "name": name, "item": HOME + to} for i, (name, to) in enumerate(trail)]
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)} | {e(SITE)}</title>
<meta name="description" content="{e(description)}">
<link rel="canonical" href="{HOME}{address}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="{e(SITE)}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(description)}">
<meta property="og:url" content="{HOME}{address}">
<meta property="og:image" content="{HOME}share.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{script_json({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": crumbs})}</script>
<link rel="icon" href="../icon.png?v=2">
<style>{STYLE}</style>
</head>
<body>
<header><a href="../">‹ {e(SITE)}</a><a href="./">All word lists</a></header>
<main>
{body}
</main>
<script>{SCRIPT}{shared}</script>
</body>
</html>
"""


def word_card(pair, clips):
    e = html.escape
    word = pair["word"].strip()
    ending = "" if pair.get("light") == 1 else pair.get("light")
    light = f'<source type="image/avif" srcset="../{e(pair["img"].rsplit(".", 1)[0])}{ending}.avif">' if pair.get("light") else ""
    picture = (
        f'<picture>{light}<img src="../{e(pair["img"])}" alt="{e(word)}" width="130" height="130" loading="lazy"></picture>'
        if pair.get("img")
        else f'<span class="emoji" aria-hidden="true">{e(pair.get("emoji", ""))}</span>'
    )
    parts = [picture, f'<b lang="ko">{e(word)}</b>']
    if pair.get("sentence", "").strip():
        parts.append(f'<p lang="ko">{e(pair["sentence"].strip())}</p>')
    if word in clips:
        parts.append(f'<button data-clip="../{e(clips[word])}" aria-label="Play {e(word)}">🔊 Play</button>')
    return "<li>" + "".join(parts) + "</li>"


def set_page(s, sets, names, level, clips, shared):
    e = html.escape
    title, count = s["title"].strip(), len(s["pairs"])
    heading = title + (" " if title.endswith("?") else ": ") + "Korean words with pictures and sound"
    named = [p["word"].strip() for p in s["pairs"]]
    description = f"Learn {count} Korean words for kids, with pictures and sound: {', '.join(named[:5])} and more. Free games and printable worksheets."
    if count <= 5:
        description = description.replace(" and more.", ".")
    where = "" if s["level"] == "general" else " from " + e(level)
    play = e(f"../?set={s['id']}")
    body = [
        f"<h1>{e(title)} <small>Korean words with pictures and sound</small></h1>",
        f"<p>{count} Korean words{where}. Press Play to hear each word, then practise them in free games or print a worksheet.</p>",
        f'<div class="go"><a href="{play}">Play games with these words</a><a href="{play}&amp;worksheets">Print worksheets</a></div>',
        '<ul class="words">' + "\n".join(word_card(p, clips) for p in s["pairs"]) + "</ul>",
    ]
    if s.get("questions"):
        words = {p["id"]: p["word"].strip() for p in s["pairs"]}
        body.append("<h2>Sorted</h2>")
        for q in s["questions"]:
            body.append(f'<h3>{e(q["clue"])}</h3><p lang="ko">{e(", ".join(words[i] for i in q["words"]))}</p>')
    others = [o for o in sets if o["level"] == s["level"] and o is not s]
    if others:
        body.append(f"<h2>More Korean words{where}</h2>" + links(others, names))
    address = f"words/{names[s['id']]}.html"
    return page(address, heading, description, "\n".join(body), shared, [(SITE, ""), ("Korean word lists", "words/"), (title, address)])


def links(sets, names):
    return '<ul class="lists">' + "\n".join(f'<li><a href="{names[s["id"]]}.html">{html.escape(s["title"].strip())}</a></li>' for s in sets) + "</ul>"


def list_page(sets, names, levels, shared):
    body = [
        "<h1>Korean word lists for primary school</h1>",
        "<p>Free Korean vocabulary for children, with pictures and sound. Each list has games to play and worksheets to print, with no sign-up.</p>",
    ]
    for level in levels:
        here = [s for s in sets if s["level"] == level["id"]]
        if not here:
            continue
        body.append(f"<h2>{html.escape(level['name'])}</h2>")
        groups = sorted(dict.fromkeys(s.get("group", "") for s in here), key=lambda name: not name)
        for group in groups:
            if len(groups) > 1 or group:
                body.append(f"<h3>{html.escape(group or 'Other sets')}</h3>")
            body.append(links([s for s in here if s.get("group", "") == group], names))
    description = f"{len(sets)} free Korean word lists for primary school children, with pictures and sound, plus games and printable worksheets."
    return page("words/", "Korean word lists for kids", description, "\n".join(body), shared, [(SITE, ""), ("Korean word lists", "words/")])


def missing_page(picture, script):
    """docs/404.html, which GitHub Pages shows for any address that doesn't exist. Its links start with a slash, as it can be shown in any folder."""
    e = html.escape
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Page not found | {e(SITE)}</title>
<link rel="icon" href="/icon.png?v=2">
<style>{STYLE}
main {{ text-align: center; }}
main img {{ height: min(40vh, 300px); margin-top: 20px; }}
.go {{ justify-content: center; }}
</style>
</head>
<body>
<main>
<img src="/{e(picture)}" alt="">
<h1>Oops! We can't find that page</h1>
<p>There may be a mistake in the link. You can still get to everything from here.</p>
<div class="go"><a href="/">Play the games</a><a href="/words/">See all the word lists</a></div>
</main>
<script>{script}</script>
</body>
</html>
"""


def make_pages(root, sets, levels, clips):
    """The files for docs/words/ and the sitemap. sets are the finished ones, with their pictures' addresses, and clips the audio for each text."""
    names = addresses(root, sets)
    shared = "".join((root / "src" / "core" / name).read_text(encoding="utf-8") for name in ("app-links.js", "visits.js"))
    level_names = {level["id"]: level["name"] for level in levels}
    files = {f"{names[s['id']]}.html": set_page(s, sets, names, level_names[s["level"]], clips, shared) for s in sets}
    files["index.html"] = list_page(sets, names, levels, shared)
    places = ["", "words/", *(f"words/{names[s['id']]}.html" for s in sets)]
    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{HOME}{place}</loc></url>\n" for place in places)
        + "</urlset>\n"
    )
    return {name: text.encode() for name, text in files.items()}, sitemap
