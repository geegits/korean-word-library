---
name: word-sets
description: How to make or change word sets for the Korean word games, from choosing the words to pictures, recordings, worksheets and checks. Use before adding or editing anything in sets/, making word pictures or recordings, or changing English meanings or sentences.
---

# Making word sets

The rules in `CLAUDE.md` still apply. Run every command from the project's main folder.

## 1. Choose the words

Levels follow school years: Level 1 is Kindergarten, Level 2 is Year 1, and so on to Level 7, Year 6. General is for anything else.

The sources are the NSW syllabus (NESA, *Modern Languages K–6, Language-specific examples, Korean*) and the teacher's own phonics scope and sequence. Neither is in this project. Ask the owner to attach the one you need, and don't commit it. The syllabus covers years in pairs after Kindergarten (1–2, 3–4, 5–6), so put the simpler content in the lower year.

Every theme in the syllabus has at least one set in its years. `CURRICULUM.md` lists them, so check it before you move or remove a set, and keep it up to date.

- Usually 8 words in a set, and 8 to 10 is fine.
- Start with the syllabus's own examples, then add common words that fit the theme. The owner is happy with added words that suit the topic. Say which ones you added.
- Choose words that can be drawn clearly, and that no other picture in the set could also match.
- Choose things every child could relate to. The owner replaced 수영장 in "In my home" because not every home has a pool.
- Use standard spelling and spacing (줄 서세요, not 줄서세요). Questions end with a question mark (얼마예요?), which also helps the voice.
- Check the existing sets for repeats, within the level especially. Repeating a word in a letters-and-sounds set is fine.
- For anything more than a small change, show the owner a table of the words before making them.

**Sentences.** Give topic words a short sentence at the level's difficulty, such as `기차`: `지수는 기차로 가요.` It must contain the word exactly as written for "Complete the sentence", and have at least two parts with a space between them for "Unjumble". Leave sentences out of phrases, numbers and most letters-and-sounds sets.

**English.** Give every word its meaning. Only the games for learning words show it, under the word, unless **English** is turned off in the Help menu.

- Match the picture and the set: 팔 is "arm" in "My body" and "eight" in "Numbers 일 to 십".
- Keep it short, in Australian English a child would know (mum, soccer, maths). One long meaning makes every meaning in the set smaller.
- Use small letters, except for names and for whole phrases, such as "I don't know".
- Verbs ending in 요 have no "to" (먹어요 is "eat"), and those ending in 다 do (읽다 is "to read").
- Add a note in brackets when a meaning isn't clear by itself, or two would be the same: "Goodbye (to someone leaving)", "gimbap (seaweed rice roll)".

**Pronunciation.** The website works it out, so there's nothing to add for most words. Check it for new ones, though, as some get stronger or gain a sound for no reason that the spelling shows: mostly compounds, such as 물고기 [물꼬기], and words with ㄹ before ㄷ, ㅅ or ㅈ. Look them up, and give those a `"pronunciation"` of their own, such as `"물꼬기"`, with the same syllables and spaces as the word. If the word is already in another set, copy it from there. `PRONUNCIATION.md` has the rules.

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

This needs the ChatGPT app, signed in, on the Mac being used. ChatGPT draws them, through the Codex tool inside the ChatGPT app. It uses the owner's plan, so make only what's needed. Work in a temporary folder, not in the project. Each run takes a minute or two, and several can run at once. The owner chose GPT-6 Luna on low: the same image model draws the picture whichever model asks for it, and in a test, Luna's sheets were as good as GPT-6.2 Sol's and GPT-6.3 Astra's for far fewer credits. If a complicated picture keeps going wrong, try `-m gpt-6.2-sol`.

```bash
/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex exec --ephemeral --skip-git-repo-check -m gpt-6-luna --effort low -s workspace-write -C "$PWD" -i ref-1.jpg -i ref-2.jpg -- '<prompt>' </dev/null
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

`python3 speech.py` makes every missing recording of words, sentences, distraction words, diagram labels and `sets/lessons.json`. It needs a Mac with the Google key in its Keychain. On a new one, ask the owner to save it in Terminal with the command at the top of `speech.py`; never ask for the key in the chat. It uses Google Cloud Text-to-Speech, with the voice `ko-KR-Chirp3-HD-Achernar` at 0.85 speed, then trims the silence, evens out the volume and saves small `.m4a` files in `sets/audio/`.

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

1. Run `python3 build.py`, then `python3 tests/run.py`, which also makes and checks every worksheet for every set.
2. Run every game with `tests/games.js`, as explained in `README.md`.
3. Tell the owner, in a table, the sets, the words and their English, which words you added yourself, and what they should listen to. Then ask before committing and pushing.
