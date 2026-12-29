"""Makes a page for each word set in docs/words/ and each lesson in docs/lessons/, a list of each, and the sitemap, so that search
engines can find them. Also makes the page shown for a mistyped address.

build.py calls this. A set keeps its page's address, saved in sets/pages.json, even when its title changes. Its heading is in
src/word-pages.json, under its title, in the words people search for. A set that isn't there uses its title. The text of the
lessons' pages is in src/learn/lesson-pages.json, as this can't run the lessons themselves.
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
.words img { font-size: 16px; line-height: 1.3; } /* its text, until it loads */
[lang="ko"] { word-break: keep-all; }
.words img.loading { border-radius: 12px; background: linear-gradient(100deg, #e9e5dc 35%, #faf8f3 50%, #e9e5dc 65%) 0 0 / 250% 100%; animation: shimmer 1.4s linear infinite; }
@keyframes shimmer { from { background-position: 100% 0; } to { background-position: -67% 0; } }
@media (prefers-reduced-motion: reduce) { .words img.loading { animation: none; } }
.words b { font-size: 28px; line-height: 1.3; }
.words p, .words .english { margin: 0; }
.words .english { color: #5f4a53; }
.words .says { font-size: 20px; font-weight: 700; color: #a3195b; }
.text { max-width: 720px; }
.answer { padding: 16px 20px; border-radius: 16px; background: #fff; font-size: 20px; }
.lessons { margin: 0; padding: 0; list-style: none; }
.lessons li { padding: 5px 0; }
summary { cursor: pointer; font-weight: 700; color: #14558c; }
.unseen { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; } /* for screen readers */
.words button { position: relative; margin-top: auto; padding: 8px 18px; border: 2px solid #d8d2c8; border-radius: 10px; background: #fff; color: inherit; font: inherit; font-size: 16px; font-weight: 700; cursor: pointer; }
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
if (/^\\/(words|lessons)\\//.test(location.pathname)) navigator.serviceWorker?.register("../sw.js").catch(() => {});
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
<noscript><style>.words button, .press {{ display: none; }}</style></noscript>
</head>
<body>
<header><a href="../">‹ {e(SITE)}</a><a href="../words/">All word lists</a><a href="../lessons/">All lessons</a></header>
<main>
{body}
</main>
<script>{SCRIPT}{shared}</script>
</body>
</html>
"""


def drawing(pair, alt):
    e = html.escape
    if not pair.get("img"):
        return f'<span class="emoji" aria-hidden="true">{e(pair.get("emoji", ""))}</span>'
    ending = "" if pair.get("light") == 1 else pair.get("light")
    light = f'<source type="image/avif" srcset="../{e(pair["img"].rsplit(".", 1)[0])}{ending}.avif">' if pair.get("light") else ""
    return f'<picture>{light}<img src="../{e(pair["img"])}" alt="{e(alt)}" width="130" height="130" loading="lazy"></picture>'


def play_button(text, clips):
    e = html.escape
    return f'<button data-clip="../{e(clips[text])}"><span aria-hidden="true">🔊</span> Play<span class="unseen" lang="ko"> {e(text)}</span></button>' if text in clips else ""


def word_card(pair, clips):
    e = html.escape
    word, english, sentence = (pair.get(part, "").strip() for part in ("word", "english", "sentence"))
    parts = [drawing(pair, english or word), f'<b lang="ko">{e(word)}</b>']
    if english:
        parts.append(f'<span class="english">{e(english)}</span>')
    if sentence:
        parts.append(f'<p lang="ko">{e(sentence)}</p>')
    return "<li>" + "".join(parts) + play_button(word, clips) + "</li>"


def set_page(s, sets, names, level, clips, shared, heading, lessons):
    """lessons: the ones that suggest this set for practice."""
    e = html.escape
    title, count = s["title"].strip(), len(s["pairs"])
    spaces = sum(" " in p["word"].strip() for p in s["pairs"])
    kind = "words" if not spaces else "phrases" if spaces == count else "words and phrases"
    heading = heading or title + (" " if title.endswith("?") else ": ") + f"Korean {kind}"
    in_english = all(p.get("english", "").strip() for p in s["pairs"])
    extras = "English, pictures and sound" if in_english else "pictures and sound"
    named = [p["word"].strip() + (f" ({p['english'].strip()})" if in_english and "(" not in p["english"] else "") for p in s["pairs"]]
    description = f"{count} Korean {kind} for kids, with {extras}: "
    shown = [named[0]]
    for name in named[1:5]:
        if len(description + ", ".join([*shown, name])) <= 115:
            shown.append(name)
    description += ", ".join(shown) + ("" if len(shown) == count else " and more") + ". Free games and worksheets."
    where = "" if s["level"] == "general" else " from " + e(level)
    play = e(f"../?set={s['id']}")
    body = [
        f"<h1>{korean(heading)}</h1>",
        f'<p>{count} Korean {kind}{where}, with {extras}. <span class="press">Press Play to hear each one.</span> Practise them in free games or print a worksheet.</p>',
        f'<div class="go"><a href="{play}">Play games with these words</a><a href="{play}&amp;worksheets">Print worksheets</a></div>',
        '<ul class="words">' + "\n".join(word_card(p, clips) for p in s["pairs"]) + "</ul>",
    ]
    if s.get("questions"):
        words = {p["id"]: p["word"].strip() for p in s["pairs"]}
        body.append("<h2>Sorted</h2>")
        for q in s["questions"]:
            body.append(f'<h3>{korean(q["clue"])}</h3><p lang="ko">{e(", ".join(words[i] for i in q["words"]))}</p>')
    if lessons:
        body.append("<h2>Lessons to go with these words</h2>" + lesson_links(lessons))
    others = [o for o in sets if o["level"] == s["level"] and o is not s]
    if others:
        body.append(f"<h2>More Korean words{where}</h2>" + links(others, names))
    address = f"words/{names[s['id']]}.html"
    ending = ", with English and audio" if in_english else ", with audio"
    page_title = heading if " with " in heading or len(heading + ending) > 60 else heading + ending
    return page(address, page_title, description, "\n".join(body), shared, [(SITE, ""), ("Korean word lists", "words/"), (title, address)])


def lesson_links(lessons):
    """Links to lessons' pages, each with a line about it."""
    return '<ul class="lessons">' + "\n".join(f'<li><a href="../lessons/{v["name"]}.html">{korean(v["heading"])}</a> {korean(v["short"])}</li>' for v in lessons) + "</ul>"


def korean(text):
    """Text for a page, with its Korean marked, so that a screen reader says it in Korean."""
    return re.sub(r"[ㄱ-ㅣ가-힣一-鿿]+(?:[ ,.?!]+[ㄱ-ㅣ가-힣一-鿿]+)*", lambda found: f'<span lang="ko">{found[0]}</span>', html.escape(text))


def example_card(example, pictures, clips):
    said, english = example["korean"], example["english"]
    pair = pictures.get((said, english.lower())) or pictures.get(said)
    says = f'<span class="says" lang="ko">[{html.escape(example["says"])}]</span>' if example.get("says") else ""
    return (
        "<li>" + (drawing(pair, english) if pair else "") + f'<b lang="ko">{html.escape(said)}</b>{says}<span class="english">{html.escape(english)}</span>'
        f"<p>{korean(example['why'])}</p>{play_button(said, clips)}</li>"
    )


def lesson_page(lesson, lessons, sets, names, pictures, clips, shared):
    v, by_id = lesson, {other["id"]: other for other in lessons}
    practise = [s for i in v["words"] for s in sets if s["id"] == i]
    body = [f"<h1>{korean(v['heading'])}</h1>"]
    if v.get("korean"):
        body.append(f'<p class="text" lang="ko">{html.escape(v["korean"])}</p>')
    body += [
        f'<p class="text answer">{korean(v["answer"])}</p>',
        f'<div class="go"><a href="../?learn={v["id"]}">Open the free lesson</a><a href="../?learn={v["tab"]}&amp;homework={v["id"]}">Print the homework</a></div>',
        *(f'<h2>{korean(part["heading"])}</h2><p class="text">{korean(part["text"])}</p>' for part in v["parts"]),
        '<h2>Examples</h2><ul class="words">' + "\n".join(example_card(x, pictures, clips) for x in v["examples"]) + "</ul>",
        f'<h2>Watch out</h2><p class="text">{korean(v["careful"])}</p>',
        f'<h2>Try it</h2><p class="text">{korean(v["question"])}</p><details class="text"><summary>Show the answer</summary><p>{korean(v["reply"])}</p></details>',
        "<h2>Related lessons</h2>" + lesson_links([by_id[i] for i in v["next"]]),
    ]
    if practise:
        body.append("<h2>Korean words to practise with</h2>" + links(practise, names, "../words/"))
    address = f"lessons/{v['name']}.html"
    return page(address, v["title"], v["description"], "\n".join(body), shared, [(SITE, ""), ("Korean lessons", "lessons/"), (v["heading"], address)])


def lesson_list(tabs, shared):
    count = sum(len(group["lessons"]) for tab in tabs for group in tab["groups"])
    body = [
        "<h1>Free Korean lessons for kids</h1>",
        f'<p class="text">{count} short lessons on Hangul, pronunciation and grammar for primary school children, made by a teacher in Australia. Each page explains one thing, with examples to listen to. Each lesson is also free to play, with homework to print and no sign-up.</p>',
        f'<p class="text">New to Korean? Start with {" and ".join(f"""<a href="{v["name"]}.html">{korean(v["heading"])}</a>""" for v in tabs[0]["groups"][0]["lessons"][:2])}</p>',
    ]
    for tab in tabs:
        body.append(f'<h2>{html.escape(tab["title"])}</h2><p class="text">{korean(tab["text"])}</p>')
        body += [f'<h3>{html.escape(group["name"])}</h3>' + lesson_links(group["lessons"]) for group in tab["groups"]]
    description = f"{count} free Korean lessons for children: Hangul letters, pronunciation rules, particles and sentences, with sound, simple English and printable homework."
    return page("lessons/", "Free Korean lessons for kids: Hangul and grammar", description, "\n".join(body), shared, [(SITE, ""), ("Korean lessons", "lessons/")])


def links(sets, names, folder=""):
    return '<ul class="lists">' + "\n".join(f'<li><a href="{folder}{names[s["id"]]}.html">{korean(s["title"].strip())}</a></li>' for s in sets) + "</ul>"


def list_page(sets, names, levels, shared):
    body = [
        "<h1>Korean word lists for primary school</h1>",
        "<p>Free Korean vocabulary for children, with English, pictures and sound. Each list has games to play and worksheets to print, with no sign-up.</p>",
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
    description = f"{len(sets)} free Korean word lists for primary school children, with English, pictures and sound, plus games and printable worksheets."
    return page("words/", "Korean word lists for kids with English and audio", description, "\n".join(body), shared, [(SITE, ""), ("Korean word lists", "words/")])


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
<div class="go"><a href="/">Play the games</a><a href="/words/">See all the word lists</a><a href="/lessons/">See all the lessons</a></div>
</main>
<script>{script}</script>
</body>
</html>
"""


def make_pages(root, sets, levels, clips, extra=()):
    """The files for docs/words/ and docs/lessons/, and the sitemap. sets are the finished ones, with their pictures' addresses, clips the
    audio for each text, and extra the words that only the lessons use."""
    names = addresses(root, sets)
    shared = "".join((root / "src" / "core" / name).read_text(encoding="utf-8") for name in ("app-links.js", "visits.js"))
    headings = json.loads((root / "src" / "word-pages.json").read_text(encoding="utf-8"))
    tabs = json.loads((root / "src" / "learn" / "lesson-pages.json").read_text(encoding="utf-8"))
    lessons = [lesson for tab in tabs for group in tab["groups"] for lesson in group["lessons"]]
    for tab in tabs:
        for lesson in (lesson for group in tab["groups"] for lesson in group["lessons"]):
            lesson["tab"] = tab["id"]
    # A lesson's example has a picture if its Korean has only one meaning in the sets, or the same one, as 배 is a pear, a boat and a tummy.
    pictures, meanings = {}, {}
    for p in [*extra, *(p for s in reversed(sets) for p in s["pairs"])]:
        if p.get("img"):
            word, english = p["word"].strip(), p.get("english", "").strip().lower()
            pictures[word, english] = p
            meanings.setdefault(word, set()).add(english)
    pictures.update({word: pictures[word, next(iter(found))] for word, found in meanings.items() if len(found) == 1})
    level_names = {level["id"]: level["name"] for level in levels}
    words = {
        f"{names[s['id']]}.html": set_page(s, sets, names, level_names[s["level"]], clips, shared, headings.get(s["title"].strip()), [v for v in lessons if s["id"] in v["words"]])
        for s in sets
    }
    words["index.html"] = list_page(sets, names, levels, shared)
    learn = {f"{v['name']}.html": lesson_page(v, lessons, sets, names, pictures, clips, shared) for v in lessons}
    learn["index.html"] = lesson_list(tabs, shared)
    places = ["", "words/", *(f"words/{names[s['id']]}.html" for s in sets), "lessons/", *(f"lessons/{v['name']}.html" for v in lessons)]
    sitemap = (
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{HOME}{place}</loc></url>\n" for place in places)
        + "</urlset>\n"
    )
    folders = {"words": words, "lessons": learn}
    return {folder: {name: text.encode() for name, text in files.items()} for folder, files in folders.items()}, sitemap
