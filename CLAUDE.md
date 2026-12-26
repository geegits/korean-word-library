# Notes for Claude

Korean word games for primary school children: https://www.missleesgames.com/. The owner is a K–6 teacher, not a programmer, so explain things in plain words. `README.md` describes the files, the games and how publishing works. This file is about making word sets, drawing the website's other artwork (section 7), and the space around the edges of the screen (section 8).

## Rules

- This project is public and keeps its history. Never add names or photos of children, the school's name, the teacher's own documents, or any key or password. Don't put those in picture prompts either.
- Commit or push only when the owner asks. Anything that reaches `main` goes live within a minute or two.
- The owner also edits `sets/sets.json` in the word editor on their Mac. Fetch the latest first, read the file again just before changing it, and change only what was asked for.
- Don't edit `docs/` by hand. `python3 build.py` makes it.
- When the site is opened as a home screen app, no page may let anyone highlight text, zoom in, bring up the magnifying glass (a double tap that's held), or show the menu for saving a picture. `src/core/app-links.js` does this, so every page must include it, and new styles or code must not undo it. A test checks every page in `docs/`, including new ones.
- Keep things clear of the edges of the screen, as in section 8. A test measures this at iPhone and iPad sizes.

**Already decided by the owner.** Don't undo these unless asked:

- `Classroom instructions` stays in General.
- English meanings show only in the four games for learning words, behind a switch that starts off. The word pages in `docs/words/`, made by `pages.py`, have none.
- In Word list, the cards scroll to the edges of the screen, never cut off beside the buttons, and the buttons float over them. The label at the top scrolls away with the cards.
- Write the word replaced the crossword worksheet, as many sets' words never crossed. Word search is hidden where it doesn't suit.

**The word editor.** After changing `editor/server.py`, restart any editor that's open, as it still has the old code. After changing `editor/app/main.swift`, run `editor/app/build.sh`; macOS then asks about the Documents folder again. The app starts its own hidden server and stops it on closing, but if one is already running on port 8799, it uses that and leaves it running.

## 1. Choose the words

Levels follow school years: Level 1 is Kindergarten, Level 2 is Year 1, and so on to Level 7, Year 6. General is for anything else.

The sources are the NSW syllabus (NESA, *Modern Languages K–6, Language-specific examples, Korean*) and the teacher's own phonics scope and sequence. Neither is in this project. Ask the owner to attach the one you need, and don't commit it. The syllabus covers years in pairs after Kindergarten (1–2, 3–4, 5–6), so put the simpler content in the lower year.

- Usually 8 words in a set, and 8 to 10 is fine.
- Start with the syllabus's own examples, then add common words that fit the theme. The owner is happy with added words that suit the topic. Say which ones you added.
- Choose words that can be drawn clearly, and that no other picture in the set could also match.
- Choose things every child could relate to. The owner replaced 수영장 in "In my home" because not every home has a pool.
- Use standard spelling and spacing (줄 서세요, not 줄서세요). Questions end with a question mark (얼마예요?), which also helps the voice.
- Check the existing sets for repeats, within the level especially. Repeating a word in a letters-and-sounds set is fine.
- For anything more than a small change, show the owner a table of the words before making them.

**Sentences.** Give topic words a short sentence at the level's difficulty, such as `기차`: `지수는 기차로 가요.` It must contain the word exactly as written for "Complete the sentence", and have at least two parts with a space between them for "Unjumble". Leave sentences out of phrases, numbers and most letters-and-sounds sets.

**English.** Give every word its meaning. Only the games for learning words show it, under the word, when **English** is switched on.

- Match the picture and the set: 팔 is "arm" in "My body" and "eight" in "Numbers 일 to 십".
- Keep it short, in Australian English a child would know (mum, soccer, maths). One long meaning makes every meaning in the set smaller.
- Use small letters, except for names and for whole phrases, such as "I don't know".
- Verbs ending in 요 have no "to" (먹어요 is "eat"), and those ending in 다 do (읽다 is "to read").
- Add a note in brackets when a meaning isn't clear by itself, or two would be the same: "Goodbye (to someone leaving)", "gimbap (seaweed rice roll)".

**Questions.** Letters-and-sounds sets usually use "Find all that belong", with 2 to 4 questions such as "Words with ㅏ" and at least 2 words for each. The other questions' words are the wrong answers. Add `distractors` only when there aren't enough of those, as in "Final sound ㄷ", which has one question.

## 2. Add the set to `sets/sets.json`

```json
{
  "id": "set-example",
  "title": "Getting around",
  "level": "3",
  "group": "Topics",
  "perRound": 8,
  "speed": "slow",
  "pairs": [
    {"id": "example1", "word": "기차", "asset": "<picture id>", "english": "train", "sentence": "지수는 기차로 가요."}
  ]
}
```

- `level` is an id from `sets/levels.json`. The groups in use are `Topics`, `Letters and sounds` and `Reading and sentences`; General has none.
- Every set id, and every word id in a set, must be unique. Never change an existing id: links and best scores use them.
- Sets show in file order, so put a new one after the last set of its level and group.
- A question set also has `"question": "belong"` and `"questions": [{"id": "q1", "clue": "Words with ㅏ", "auto": false, "words": ["<word ids>"]}]`.
- Group sort puts a set beside others under the same heading in its level. If a word could belong in both, such as 게임 in "Hobbies" and "Words from English", add `"apart": ["<the other set's id>"]` to one of them.
- Distraction words are `"distractors": [{"id": "…", "word": "…"}]`, and need no picture.
- A word with no `asset` stays hidden from students, and shows as **Unfinished** in the editor. A set needs two finished words to appear.
- If another set already has the word with the same meaning, reuse its `asset`. Its recording is reused by itself.

Save it with the project's own layout, so that only the new lines change:

```python
import json, pathlib, build
file = pathlib.Path("sets/sets.json")
sets = json.loads(file.read_text(encoding="utf-8"))
# …add or change sets here…
file.write_text(build.format_sets(sets), encoding="utf-8")
```

## 3. Pictures

ChatGPT draws them, through the Codex tool inside the ChatGPT app. It uses the owner's plan, so make only what's needed. Work in a temporary folder, not in the project. Each run takes a minute or two, and several can run at once.

```bash
/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex exec --ephemeral --skip-git-repo-check -s workspace-write -C "$PWD" -i ref-1.jpg -i ref-2.jpg -- '<prompt>' </dev/null
```

Attach one or two pictures from `sets/pictures/` as references (one with a person, if you're drawing people). That's what keeps the style the same. The prompt that works, for six words at a time:

> Use $imagegen to make ONE landscape picture, 1536x1024, then copy it to NAME.png in this folder. It is a sheet of six separate drawings in an exact grid of 3 equal columns and 2 equal rows, on a plain pure white background. Each drawing is centred in its own cell and fills about 75% of it, with wide empty white space between drawings, and nothing crosses into another cell. No grid lines, frames, captions, text, letters or numbers anywhere. In reading order: (1) …; (2) …; (3) …; (4) …; (5) …; (6) …. They are for a five-year-old's vocabulary game, so each must be instantly recognisable even when small. Match the attached pictures' drawing style exactly: thick even black outlines, flat bright colours, very simple shading, friendly faces. Do not copy the subjects of the attached pictures. No ground, no shadows.

- Describe each drawing exactly: what it shows, the angle, and what to leave out ("one wooden school chair with no table").
- For actions, add a clue that makes the meaning plain, such as a big curved arrow for standing up.
- The class comes from many backgrounds. Vary skin tone, hair and clothing across the people in a set, and say so in the prompt.
- Draw exact things with code instead: counts, numerals, flags, and colours (one paint splat, recoloured).

Then cut the sheet up. Trim each drawing, centre it on a white 640 by 640 square with about 25 pixels of space around it, and save it as a JPEG of about 88% quality. Name the file with the first 32 characters of its SHA-256, `sets/pictures/<id>.jpg`, and use that id as the word's `asset`. Dropping pictures into the word editor does the shrinking and naming by itself.

Look at every picture at a small size before using it. Redraw any that are unclear, cropped, or could be mistaken for another word in the set.

**Labelled diagrams (optional).** These suit sets whose words belong in one scene, such as a body, a room or a map. Make one picture, 1200 pixels on its longest side, with each thing shown once, large, well apart and away from the edges, and no text. Save it as above and add `"diagram": {"asset": "<id>", "points": [{"x": 0.2, "y": 0.24, "word": "곰"}]}`. `x` and `y` are fractions from the top left. Check the dots on a phone-sized screen.

## 4. Recordings

`python3 speech.py` makes every missing recording of words, sentences, distraction words and diagram labels. It needs the owner's Mac, which has the Google key in its Keychain; never ask for the key in the chat. It uses Google Cloud Text-to-Speech, with the voice `ko-KR-Chirp3-HD-Achernar` at 0.85 speed, then trims the silence, evens out the volume and saves small `.m4a` files in `sets/audio/`.

- Don't change `VOICE` or `RATE`: that would lose every recording the owner has chosen by hand.
- It stops at 100,000 characters a month, well inside Google's free allowance. Don't raise that.
- Google sometimes cuts off the start of a short word. This lists recordings that begin too suddenly:

```python
import array, build, json, pathlib, speech, subprocess, tempfile
sets = build.finished(json.loads(pathlib.Path("sets/sets.json").read_text(encoding="utf-8")))
with tempfile.TemporaryDirectory() as folder:
    for text in speech.spoken(sets):
        clip, sound = pathlib.Path("sets/audio") / speech.clip_name(text), folder + "/clip.wav"
        if not clip.exists():
            print("missing:", text)
            continue
        subprocess.run(["afconvert", "-f", "WAVE", "-d", "LEI16@24000", clip, sound], check=True)
        data = pathlib.Path(sound).read_bytes()
        data = data[data.index(b"data") + 8 :]  # Python's wave module can't read this header
        samples = array.array("h", data[: len(data) // 2 * 2])
        if max(map(abs, samples[:480])) > 0.05 * max(map(abs, samples)):
            print("starts suddenly:", text)
```

To make one again, delete its clip (`speech.clip_name(text)` gives the name) and run `speech.py`. Delete only clips you just made. You can't judge pronunciation, so ask the owner to listen, especially to one-syllable words and words that sound different from their spelling. **Try new takes** in the editor gives them others to choose from.

## 5. Worksheets

These are made from the words by themselves, so a new set needs nothing extra. Two things depend on the words:

- Word search is offered only when at least five of the set's words, and more than half, are single words of two or more syllables. Don't change the words just to get one, but tell the owner if a new set won't have it.
- Keep a phrase to 13 squares, counting one for each syllable or mark and half for each space. Longer ones make the squares too small to write in, and the tests will name them.

If a worksheet test fails for any reason but a long phrase, fix the code in `src/worksheets/`, not the words or the rule. If a word search ever shows something rude or unkind, add it to `NEVER` in `word-search.js`, in separate letters like the others.

## 6. Check and hand over

1. Run `python3 build.py`, then `python3 -m unittest discover tests`, which also makes and checks every worksheet for every set.
2. Run every game with `tests/games.js`, as explained in `README.md`. If you split the sets into parts to save time, Group sort is missed for some, as it needs every set present.
3. Tell the owner, in a table, the sets, the words and their English, which words you added yourself, and what they should listen to. Then ask before committing and pushing.

## 7. The website's other artwork

This is for the drawings in `art/`: visual styles, map places, scenery, game icons and pictures inside games. Word pictures are in section 3. `README.md` says what each folder holds, and what else a new game or style needs. Make these with the same Codex command as word pictures, in a temporary folder.

**The look.** The same as the word pictures: thick, even black outlines, flat bright colours, very simple shading, rounded shapes and friendly faces. Show the owner a mockup of a new style or character before making the rest of it.

**References.** Always attach existing artwork of the same kind, converted to JPEG with `sips -s format jpeg`, and say "Match the attached picture's drawing style exactly. Do not copy its subjects."

| Kind | Attach | Finished size |
|---|---|---|
| Style background, `themes/<name>.webp` | `themes/moon.webp` or `themes/jeju.webp` | 1672 by 941, not transparent |
| Character, `themes/<name>-friend.webp` | the new style's own background | 640 on the longest side; the `-small` copy is 280 high, or less for a wide one |
| Sad character, `themes/<name>-sad.webp` | the character, saying to change only its mood | 640 on the longest side |
| Map places, `maps/<name>-1.webp` to `-4.webp` | another style's places, and the new background for its colours | 450 to 770 wide, about the same scale as each other |
| Scenery, `scenery/<thing>.webp` | two or three existing ones | 260 on the longest side |
| Game icon, `icons/<id>.webp` | three or four existing ones | 192 by 192 |
| Picture inside a game, `games/<name>.webp` | ones from a similar game | about twice the size it's shown |

Everything except the background is transparent around the outside.

**Prompts that work.** Start each with "Use $imagegen to make ONE …, then save it as NAME.png in this folder", and end with "No writing of any kind, no letters, numbers, logos, flags or border. Do nothing else."

- **Background:** "ONE wide landscape picture, 1672x941. The main character stands large at the far left, whole body visible, with the important objects close around them, all inside the LEFT 48% of the picture. The RIGHT half is calm, plain, open background only (sky above, simple ground below), because words go there."
- **Character:** "ONE square picture of the same character as in the attached picture, facing the viewer, friendly, with a happy open mouth as if talking to a child. Whole character visible, centred with a margin, on a plain pure white background with nothing else: no scenery, ground or shadow. A complete unbroken thick black outline all the way round."
- **Map places:** "ONE landscape picture, 1536x1024: a sheet of four separate map places in an exact grid of 2 equal columns and 2 equal rows, on a plain pure white background. Each is one compact scene seen from slightly above, connected as one object on its own small base, centred in its cell and filling about 80% of it, with a complete thick black outline and wide empty white space around it. Nothing crosses into another cell. No people or animals."
- **Icons, scenery and game pictures:** use the sheet wording from section 3. An icon shows one simple idea from the game, and must be clear when small.
- **Fixing one thing:** attach the drawing and say "Edit the attached picture. Change ONLY …. Everything else must stay exactly the same: size, framing, colours and drawing style." This is better than starting again.

**Korean subjects.** Say "Historically and culturally Korean, not Chinese or Japanese", or for Seoul "modern-day Seoul, not Tokyo or a Chinese city". Describe the exact details of clothes, buildings and objects, as the drawings often get them wrong: a hanbok ribbon, for example, is a half bow with one loop and two tails. Look up anything you aren't sure of, and ask the owner to check the result.

**Cutting out.** Draw on plain white, then clear only the white that joins the picture's outer edge, so that white fur and eyes stay. `sips` can't do this or save WebP: use a canvas in the built-in browser, trim the empty edges, and save as WebP at about 85% quality.

**Check before using it:**

- Look at it on a strong colour, not on white. White is often left in enclosed gaps, such as under a tent, between legs or inside a handle. Clear those too, but keep anything meant to be white.
- No gaps in the outline, pale fringe, cropped edges or stray marks.
- See it in place at iPad and phone sizes, upright and sideways. For a style, check the first page, the map and a game's start screen.
- Run `python3 build.py` and the tests.

The home screen icon, `docs/share.jpg` and `docs/opening/` all show the Chuseok moon rabbit. If that rabbit changes, so must they.

## 8. Space around the edges of the screen

This matters most when the site is opened as a home screen app, where it fills the whole screen. `tests/test_screens.py` opens the real pages in Safari's engine at the sizes in its `DEVICES`, and measures the levels, sets, map, and every game with its start page. The rules are in `tests/screens.js`:

- **Top, the blur:** from version 26, iPads and iPhones blur whatever is just under the clock, unless there's a solid bar fixed across the top. `#top-strip`, in `src/page.html` and `src/core/base.css`, is that bar. It can't be seen, but don't remove it, change its size or put anything in front of it. The owner checked on a real iPad that it works. If an update brings the blur back, it faded out 28 pixels down, and `--top` in `src/core/base.css` moves every page past it.
- **Top, everywhere:** no more than 24 pixels of empty space above the first thing on a page.
- **Bottom and sides:** every box and button stays at least 8 pixels from the edge, and from the curve of an iPhone's round corners. A box at the bottom of the screen uses `--foot` for the space under it, not a number.
- **Nothing is wider than the screen.**

A new game or level is checked by itself. Add any other new kind of page to `screens.js`, and a device with a different shape to `DEVICES`. If the check fails, fix the page: change a rule only if the owner agrees. It can't imitate the blur or the corners themselves, so ask the owner to look at a real iPad and iPhone after a change near the edges. If they send a screenshot, measure it.
