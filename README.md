# Korean Word Library

- `korean-match.html`: the game and editor in one file. Works offline; its sets stay in that browser. This is the source for the online page.
- `build.py`: makes both online pages, `online/index.html` (Claude) and `docs/index.html` (GitHub Pages).
- Kids' page on GitHub Pages: https://geegits.github.io/korean-word-library/. Games only, no Claude banner. **Publish to kids** does not reach it: see "Updating the GitHub page".
- Online page: https://claude.ai/artifact/5TMxYw7doQqGK3yt13BNj6. Visitors see the games. People who can edit the page see the editor, whose drafts are in the page's database (collection `sets`, readable by editors only) and whose pictures are its assets. "Publish to kids" makes the page save itself with the finished sets inside `<script id="published">`.

## Games and worksheets

- All games are listed in `GAMES`, all worksheets in `SHEETS`. A game only appears in a set's menu when the set has what it needs.
- Complete the sentence and Unjumble use a pair's optional `sentence`. Labelled diagram uses the set's optional `diagram` (one picture with marked `points`). Group sort uses the set plus up to two others as groups.
- Worksheets are made in the editor as PDFs, which needs the page's `downloads` capability.

## Changing the online page's code

The owner's Publish button changes the live page, so never overwrite it with a stale copy.

1. Read the live page and save the JSON inside `<script id="published">` to a file.
2. Edit `korean-match.html`, then run `python3 build.py that-file.json`.
3. Publish `online/index.html` as `index.html`, using the live version as the base.

## Updating the GitHub page

1. Read the Claude page and save the JSON inside `<script id="published">` to a file outside this folder.
2. Save any uploaded pictures it names (`asset`) into `pictures/`. Everything pushed is public and stays in the history, so check with the owner before adding photos of people.
3. Run `python3 build.py that-file.json`, then commit and push. GitHub Pages serves `docs/` on `main`.

## Styles
Students pick a look with **Choose your style** (saved per device as the `theme` pref; the editor uses the same style; Puppy picnic is the default).
- `THEMES` in `korean-match.html` lists the styles. The CSS is the `[data-theme]` block at the end of the stylesheet.
- The pictures came from the user. Originals are in `styles/`; the page holds copies as base64 in the `#scenes` script tag, and `pageSource()` carries them over when publishing.
- To add a style: add its picture to `#scenes` (character on the left, open space on the right, 1672 by 941) and an entry to `THEMES`.

## Space for Claude's sign-in message
Signed-out visitors get a "Sign in to see this artifact's data" message at the bottom of the window. The page can't detect or remove it, so `--safe` (set by the `safe` class on `<html>`, added in `dress()`) keeps that area empty. Anything new that sits at the bottom of the screen must add `var(--safe)`.
