# Notes for Claude

Korean word games for primary school children: https://www.missleesgames.com/. The owner is a K–6 teacher, not a programmer, so explain things in plain words. `README.md` describes the files, the games and how publishing works. This file has the rules, what the owner has decided, and notes on the games and the edges of the screen.

**Read the guide first** when the work is one of these:

- **Word sets**, including their pictures and recordings: `.claude/skills/word-sets/SKILL.md`
- **Any other drawing**, such as a style, character, icon or picture in a game: `.claude/skills/artwork/SKILL.md`

## Rules

- This project is public and keeps its history. Never add names or photos of children, the school's name, the teacher's own documents, or any key or password. Don't put those in picture prompts either.
- Commit or push only when the owner asks. Anything that reaches `main` goes live within a minute or two.
- Another Claude session may be working in this folder. Fetch and check `git status` first, commit only your own changes, and leave the rest alone.
- The word editor won't publish while there are uncommitted changes to the code. If you leave some, tell the owner.
- The owner also edits `sets/sets.json` in the word editor on their Mac. Fetch the latest first, read the file again just before changing it, and change only what was asked for.
- Don't edit `docs/` by hand. `python3 build.py` makes it.
- When the site is opened as a home screen app, no page may let anyone highlight text, zoom in, bring up the magnifying glass (a double tap that's held), or show the menu for saving a picture. `src/core/app-links.js` does this, so every page must include it, and new styles or code must not undo it. A test checks every page in `docs/`, including new ones.
- Keep things clear of the edges of the screen, as in the last section. A test measures this at iPhone and iPad sizes.

**Already decided by the owner.** Don't undo these unless asked:

- `Classroom instructions` stays in General.
- English meanings and pronunciations show only in the three games for learning words, apart from the pronunciations that lessons in **Learn** teach. Each has a switch in the **Help** menu. Each time the app opens, English is on and pronunciation is off, so don't save them. The word pages in `docs/words/`, made by `pages.py`, have neither.
- Pronunciation is written in Hangul, in brackets, and only for words that aren't said the way they're spelt. It replaced romanisation, which the owner decided doesn't help enough. `src/core/pronounce.js` works it out from rules alone. A word that breaks them has its own `pronunciation` in `sets/sets.json`, which the owner can change in the word editor. Don't put exceptions in the code. `PRONUNCIATION.md` has the rules in plain words, so keep it up to date.
- In Word list, the cards scroll to the edges of the screen, never cut off beside the buttons, and the buttons float over them. The label at the top scrolls away with the cards.
- The first page has two doors of the same size, as learning and playing are equally important: **Learn sounds** on the left, or on top on an upright phone, then **Play with words**, which leads to the levels. The names say what each is about, as the games teach too. The rest of this file calls the first one Learn. Both fit on the screen with nothing to scroll in the home screen app. Above them is a banner with the style's picture, which asks "What do you want to do?". Each style has its own `y` in `src/core/themes.js`, so that the character's face is never cut off. After changing a picture or the banner's height, look at every style.
- In the home screen app, but not in a browser, the version is under the two doors on the first page, as the date and time it was built, so the owner can check a row of iPads at a glance. It says "Up to date", "Update waiting" or "Can't check", and a tap opens a panel with details and **Update now**. `docs/version.txt` must hold only the code, as older pages can't read anything else.
- **Make available offline** is in the version panel, out of students' way. It saves everything the games and lessons use. Nothing it saves is ever fetched without a tap, not even new files after an update or the rest after an interruption, so as not to waste anyone's mobile data. The panel says how big new files are first.
- The offer to add the games to the home screen is only the box at the bottom of the first page. A strip at the top of the first page and the maps was tried and removed, as it was too cluttered for kids.
- Devices keep a copy of the page, but open it only when the internet fails or takes more than 5 seconds, which the owner chose. Don't show the kept copy first to make opening faster: a page with a mistake could then stop its own fix from arriving. `src/sw.js` must always answer when it's asked for the page, as browsers look for a new version of that file only after it has. `src/sw-reset.js` is the way out if devices get stuck, and `README.md` explains it. Keep it separate and simple. `tests/offline.js` breaks a pretend website on purpose to check all of this.
- The page of levels has the same small header as **Learn**, and each level is a tile like a lesson's, with its number in its own colour, or a star.
- In a level, each word set is a tile like the lessons' in **Learn**. Tapping it opens the set, so there's no Play button, and **Print** is a small button on the right.
- In **Learn**, lessons go step by step (hear it, watch it, try it, answer), with letters acting out the rule. The back button of the browser, or of an Android device, goes back one step, and leaves the lesson only from the first one. A letter that moves is shown in pink inside its real syllable, never on a tile beside it, and stays pink where it lands. A letter that makes another one change is blue. There are two groups: "The basics" (letters, building syllables) and "Sound rules" (every rule in `PRONUNCIATION.md`, apart from phrases that run together). If there are a few things to remember, a lesson has a `rule`, a formula with its own screen. It stays in sight while students try it only if it helps them find the answer: in every sound rule, but in the basics only "Build a block" and "Vowels that mix", as the others ask about sounds. There, each part has its own box, and a long formula has a line for each letter it starts with (ㅗ, ㅜ, ㅡ), not one long row. Four of the basics teach letters that are easy to mix up with ones students know: "Vowels with a y", "Puffs of air", "Double letters" and "Sound twins". These have a "Hear the difference" screen, with words side by side that differ only in that letter (방 and 빵). On that screen, either every word has a picture or none do. Their questions name both ("Do you hear 바 or 빠?"), either one can be the answer, and students can tap both afterwards to compare. Every letter a lesson teaches must be practised in it, not just some of them. The English words that help with vowels must suit an Australian accent (ㅓ is the o in "hot", not the u in "cup"), apart from "wasabi" for ㅘ, which the owner chose to keep. In the basics, first letters are blue, vowels pink and bottom letters yellow. Words and sounds that only lessons use are in `sets/lessons.json`. Lessons aren't in the list until they're built. Explain every letter change, and when it happens, before students are asked to do it: "Nose sounds" shows its three pairs first (ㅂ → ㅁ, ㄷ → ㄴ, ㄱ → ㅇ), then says when it happens (a ㅂ, ㄷ or ㄱ sound at the end, and ㄴ or ㅁ next) with words that do and don't follow it. "Power up!" has the same two screens. The rule stays on the second as a formula, so students can look it up instead of remembering it. The words there start black, and a tap lights up only the letters that fit the rule. In 앞문, 앞 becomes 압 before 암.
- Every worksheet page has a QR code, in the face of the Chuseok moon's bunny, that opens its word set, so that parents can let their child play at home. Bingo has none, as it's played in class. It's in the bottom corner, in one strip with the bunny and the web address, and has no words of its own: "Play online" sounded like the worksheet itself could be played online. After changing how it's drawn, make some worksheets and scan them. Every page also has the bunny and just www.missleesgames.com at the bottom, which the owner chose so that worksheets are credited. In bingo it's on every card, as they're cut up. Bingo has no caller's list, as teachers use Random wheel to call the words: it takes each word off once it's been picked, and its `size` of 12 fits every set on one wheel.
- Write the word replaced the crossword worksheet, as many sets' words never crossed. Word search is hidden where it doesn't suit.

**The word editor.** The Learn lessons tab shows the words the lessons use, in `editor/lesson-words.js`. The owner chose a tab of its own, with an "All words" list. After changing `editor/server.py`, restart any editor that's open, as it still has the old code. After changing `editor/app/main.swift`, run `editor/app/build.sh`; macOS then asks about the Documents folder again. The app starts its own hidden server and stops it on closing, but if one is already running on port 8799, it uses that and leaves it running.

## The games

Start with "Changing the code" in `README.md`, which also has the checks to run before pushing. `src/core/game-tools.js` has what the games share, so look there before writing something new.

**Decided by the owner.** Don't undo these unless asked:

- **Find the match and Open the box** were removed, as they were too much like Quiz and Random wheel. So was **Group sort**: the letter to look for shows in the word, so it was too easy.
- **Skill labels** on the map's games (listening, reading, writing, speaking) were tried and removed, as students wouldn't care about them.
- **Losing a heart**, in every game with hearts: the game stops for a moment, the student's character looks sad and a big heart breaks. Lost hearts stay at the top as empty ones. A new game gets this by setting `g.lives = HEARTS` and using `miss` or `loseHeart`.
- **Scores:** in every game, a word scores only if it was right first time, so a full score means nothing was wrong. A heart lost without choosing a wrong word, such as being caught in the maze, doesn't cost a point.
- **Fishing pond:** holding anywhere on the screen drops the hook at a steady speed, and letting go brings it up. It takes the first fish it touches, going down or up. There are two rows at most, and only the caught fish is replaced, so that one word runs into the next.
- **Word train:** students hear two words, then three, then four, and tap the pictures in that order. The train is a KTX, and the student's own character drives it. There are no hearts and no time limit, and listening again costs nothing. The words are shown only once everyone is aboard.
- **Alien escape:** the running never stops. The word is at the top and the pictures are on the airlock doors. Tapping a door sends the character through at once. The background is the space station.
- **Word miner:** the student's own character does the mining.
- Instructions are one short sentence, with no button to read them aloud.

**Write the word:** `src/core/strokes.js` has each letter's strokes, in order, and decides what a drawn stroke was. A stroke in the wrong order or direction costs the point, but untidy writing doesn't. There's no official stroke order, so it follows a chart from a Korean teachers' college, linked in `STROKES.md` with the other sources. Keep that file up to date: ㅈ is two strokes and ㅊ three. Sources disagree about which way school textbooks write ㅈ, and the website's font has the three-stroke shape. Writing the bar of ㅈ or ㅊ on its own is right too, and the owner wanted students to see that: small pictures of both ways are side by side under the square, and neither is the main one. The square has only the starting dot until students write it, tap a picture for its arrows (with no animation), or need help. `tests/strokes.js` writes every syllable in the sets, so run it after changing any stroke.

**Keeping movement smooth** on iPhones and iPads:

- Use a finished picture (WebP) for a big moving background. Safari is slow to draw a complicated SVG again.
- Move things that are already drawn, instead of drawing them again for every frame.
- Give anything that moves all the time `will-change: transform`, and move it only with `transform`. Changing its size, or reading a size such as `offsetWidth` for every frame, makes Safari lay out or draw the page again.
- For things on a set path, let the browser do the moving with `glider()` in `src/core/game-tools.js`, as Fishing pond, Balloon pop, Airplane and Picture ninja do. They glide on even while the code is busy. Give each thing only one movement at a time, as Safari loses its place when one takes over from another. `glider()` sees to that, and holds them still when the game is paused.
- Don't put an SVG background on something that moves. Use CSS gradients or a WebP.
- Get pictures and sounds ready before the movement starts. `g.ready` in `src/core/game-shell.js` does this at the start of every game.
- A Mac can't show how smooth it is on a real device, so ask the owner to try it on theirs.

## Space around the edges of the screen

This matters most when the site is opened as a home screen app, where it fills the whole screen. `tests/test_screens.py` opens the real pages in Safari's engine at the sizes in its `DEVICES`, and measures the levels, sets, map, and every game with its start page. The rules are in `tests/screens.js`:

- **Top, the blur:** from version 26, iPads and iPhones blur whatever is just under the clock, unless there's a solid bar fixed across the top. `#top-strip`, in `src/page.html` and `src/core/base.css`, is that bar. It can't be seen, but don't remove it, change its size or put anything in front of it. The owner checked on a real iPad that it works. If an update brings the blur back, it faded out 28 pixels down, and `--top` in `src/core/base.css` moves every page past it.
- **Top, everywhere:** no more than 24 pixels of empty space above the first thing on a page.
- **Bottom and sides:** every box and button stays at least 8 pixels from the edge, and from the curve of an iPhone's round corners. A box at the bottom of the screen uses `--foot` for the space under it, not a number.
- **Nothing is wider than the screen.**

A new game or level is checked by itself. Add any other new kind of page to `screens.js`, and a device with a different shape to `DEVICES`. If the check fails, fix the page: change a rule only if the owner agrees. It can't imitate the blur or the corners themselves, so ask the owner to look at a real iPad and iPhone after a change near the edges. If they send a screenshot, measure it.
