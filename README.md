# Korean Word Library

Picture and word games that help primary school children learn Korean. Works on tablets, phones and computers.

**Play: https://www.missleesgames.com/**

The first time on a device, students pick a character to play with, which sets the visual style. They can change it later with **Change character**. Then they choose **Learn Korean** or **Play with words**, which are given equal space. Play with words leads to the levels, then the word sets. A link to a level or a set skips the character page.

**Learn Korean**, called Learn for short below, has short lessons about Korean letters and sounds. There are ten on the basics, from single letters to building syllables, and twelve on sound rules, one for each way that words are said differently from their spelling. Each lesson lets students hear the idea, watch it, try it and answer three questions, for up to three stars. A second tab, **Sentences**, teaches grammar. It has 25 lessons, grouped by stage, and `GRAMMAR.md` says what they're based on.

There are 28 games, including a word list, flash cards, matching pairs, quizzes, two listening games, a train to fill with words in the order they're heard, a car race, an alien chase, balloon pop, picture slicing, a gold mine, a maze, a fishing pond, a rice cake tower, a toy shop, a penalty shootout and spelling, and sixteen visual styles to choose from. Each set also has five or six printable worksheets: tracing, match up, write the word, word search, flash cards and bingo. Word search is only offered when at least five of the set's words, and more than half, are single words of two or more syllables. Words are read aloud from saved audio clips, so they sound the same on every device. The three games for learning words have an **English** switch, which shows what each word means. There are no accounts: style choices, the English switch and best results stay on the device. Visits to the real website are counted, without cookies, by Cloudflare Web Analytics (`src/core/visits.js`).

## Files

- `src/`: the code. `page.html` lists every file and the order they're joined in.
  - `games/`: the games, each with its own styling beside it in a `.css` file. Close relatives share a file, such as Anagram and Unjumble in `word-order.js`.
  - `learn/`: the Learn page and its lessons. `lessons.js` has what each lesson on sounds teaches, `sentences.js` has the lessons on sentences, `challenge.js` and `word-families.js` have the ones on the Challenge tab (with their screens in `challenge-screens.js`), and `learn.js` shows it.
  - `worksheets/`: the printable worksheets. Every page has a QR code that opens its word set at home, except in bingo, which is played in class. `qr-code.js` draws it. Every page, and every bingo card, also has a bunny and the web address at the bottom, which `newPage` or `x.credit` draws. `homework.js` has the homework for each lesson on sounds in **Learn**, `sentence-homework.js` for each one about sentences, and `challenge-homework.js` and `family-homework.js` for each challenge. Their QR codes open the lesson.
  - `core/`: everything shared. `game-list.js` lists every game, `game-shell.js` runs them, `address.js` gives each page its own address, and `game-tools.js` has parts that several games use. The styling is split into `base.css` (buttons and text), `home.css` (the pages before a game), `map.css` (the map of games), `game.css` (shared by games), `word-help.css` (the English meanings, with `word-help.js`), `small-screens.css` and `themes.css`.
- `editor/`: the word editor, which runs only on your own computer. `editor/app/` makes it into a Mac app, `Miss Lee's Word Studio.app`, which isn't kept in Git.
- `sets/sets.json`: the word sets, with any uploaded pictures in `sets/pictures/` and audio clips in `sets/audio/`. The editor saves here.
- `CURRICULUM.md`: which word sets go with which theme in the syllabus.
- `sets/levels.json`: the levels, in the order students see them.
- `sets/site.json`: the title on the website's page of levels.
- `sets/pages.json`: the address of each set's page, filled in when you publish. An address stays the same when a set's title changes, so links to it keep working.
- `docs/`: the website, served by GitHub Pages, which can use only the whole project or a folder with this name. `icon.png` and the other sizes of the icon, `manifest.webmanifest` (the name and icons for the home screen app; if `icon.png` or `share.jpg` changes, raise the number after `?v=` in `src/` and `pages.py`, or devices keep showing the old one), `opening/` (what iPhones and iPads show while the home screen app opens, drawn by `art/opening.swift`), `CNAME` (the website's own address), `share.jpg` (the picture shown with shared links), `robots.txt` and `sitemap.xml` (for search engines) and `llms.txt` (a summary for AI assistants) are kept there. Everything else in it is generated, so don't edit it by hand.
- `build.py`: joins `src/`, `art/` and the word sets into the website, with its pictures and audio as separate files so each loads only when needed. It also makes small copies of the pictures in the list of sets, and a much lighter AVIF copy of every picture, with `sips`, which comes with every Mac. Devices that can't show AVIF, such as iPads before iPadOS 16, get the original.
- `pages.py`: used by `build.py` to make a page for each word set in `docs/words/`, a list of them all, and `docs/sitemap.xml`, so that search engines can find each set. It also makes `docs/404.html`, which GitHub Pages shows for a mistyped address.
- `speech.py`: makes the audio clips with Google Cloud Text-to-Speech. The voice and speed are set at the top.
- `art/`: the drawings. `themes/` has the picture for each visual style, its character on its own (`<name>-friend.webp`), the character looking sad for when a heart is lost (`<name>-sad.webp`), and a small copy of the character for choosing between them (`<name>-friend-small.webp`). `maps/` has each style's four places on the map of games, numbered in the order of `GROUPS` in `src/core/map.js`, and `scenery/` has what goes between them. `games/` has the pictures used by single games, such as the alien, listed under `GAME_PICTURES` in `src/core/themes.js`. `icons/` has each game's icon for the menu, 192 by 192 on a transparent background, named after the game's id in `src/core/game-list.js`.
- `tests/`: automatic checks for the build, the word editor, the worksheets, the games, the back button in lessons, opening without the internet and the space around the edges of the screen. `clock.js` gives them a pretend clock, so that they never have to guess how long something takes. The rules that every worksheet keeps are in `worksheets.js`, and those for the edges are in `screen-rules.js`, which `screens.js` uses on every page and `lessons.js` on every lesson. `run.py` runs them all, many at the same time. `strokes.js` writes every syllable in the sets, for Write the word.
- `CLAUDE.md`: what Claude needs to know when it works on this project. Its guides to making word sets and artwork are in `.claude/skills/`.

## Changing the words

1. Double-click `Miss Lee's Word Studio.app`. The first time on a Mac, make it by running `editor/app/build.sh`. On other computers, run `python3 editor/server.py` to use the editor in a browser. Both need Python 3 and Git, and publishing needs permission to push to this project.
2. Choose a set from the list on the left, or press **New set**, and make your changes. The search finds sets and words in Korean or English. **Open the set** shows it as students will see it. They save automatically to `sets/`.
3. Each word and set is marked **New**, **Edited**, **Unfinished** or **Published**, compared with the version on GitHub. Press **Publish to students** to see everything that will change, then **Publish**. This makes audio for new words, rebuilds the website, commits `sets/` and `docs/`, and pushes to GitHub. It refuses while there are uncommitted changes to the code.

Every page of the website has its own address, which changes as you move around. Copy it to send students straight to a level, a set or one game, such as https://www.missleesgames.com/?set=starter-fruit&game=quiz. The list of levels is https://www.missleesgames.com/?play=levels.

To change the title on the website's page of levels, press **⋯** at the top of **All word sets** in the editor, then **Change the website's title**. The name shown in browser tabs and search results is separate, in `src/page.html`. Once a set is open, its tab shows the set's own title instead, then the game's.

Each set belongs to a **level**, saved as `level`. Press **Add level** to make another, up to 12, or **Rename** beside one. An empty level can be deleted, except General, which holds any set without a level. A level with no finished sets shows "Coming soon".

Within a level, sets can go under headings, such as "Topics" and "Letters and sounds". Choose a set's **Group**, or **New group…** to type another; it's saved as `group`. Groups appear in the order of their first sets, then any sets without one under "Other sets". A level with no groups has no headings.

To change the order, drag a set in **All word sets** or in the list on the left, also into another group or level. **Move set up** and **Move set down**, at the bottom of a set, do the same within its group.

A set can also have **distraction words**, saved as `distractors` in `sets.json`. Games offer them as wrong answers but never ask for them, which suits sets like "words that start with ㄱ". Their pictures are optional.

Each set has a **question type**. "Match words and pictures" is the usual one. "Find all that belong" lets you write several questions about one list of words, saved as `questions`. Each has a clue, such as "ㄱ" or "Animals", and the words that belong to it. Every other word in the set is a wrong answer. A clue about a first letter ticks its words by itself. Picture ninja, Whack-a-mole and Balloon pop play each question as a round, or just one. Some sets still have an `apart` list, left from a game that was removed. Nothing uses it. The other games work as usual.

The box under each word is for its **English** meaning, saved as `english`. Word list, Flash cards and Random wheel show it, unless **English** is turned off in their **Help** menu. It's on again each time the website or app is opened. A word without one just shows its Korean, and a set with none has no English switch. Nothing else on the website shows them.

The Help menu also has **Pronunciation**, which is off each time. It shows how a word is said, in Hangul and in brackets under it, when that isn't how it's spelt: 국물 [궁물]. `src/core/pronounce.js` works it out from the spelling, so there's nothing to type in. The rules get a few words wrong, such as 물고기 [물꼬기]. To change a word's, press **⋯** beside it, then **Change pronunciation**. It changes in every set that has the word. **⋯** at the top of **All word sets** has a list of the words changed this way. Each is saved as `pronunciation`. `PRONUNCIATION.md` explains all the rules. `STROKES.md` says where the stroke order in Write the word comes from.

If a word sounds odd, press **⋯** beside it, then **Try new takes**. The editor makes four new recordings to choose from, and your choice is kept until the voice or speed changes. It says which sets and lessons share the recording, as they all change with it. **Undo** brings the old recording back, until you publish or close the editor.

The **Lessons** tab in the editor has the words, single sounds and sentences that the lessons in **Learn** use. Open a lesson, or press **All words and sentences**, to hear them, try new takes or change a word's picture. Most of the words come from a word set, so changing one changes the games too. The others are kept in `sets/lessons.json`. Which words and sentences a lesson uses can only be changed in `src/learn/lessons.js` and `sentences.js`, as each question's wrong answers are written to fit its word.

To use your own voice instead, press **⋯** beside a word in a set, or a word or sentence on the **Lessons** tab, then **Record my voice**. The editor leaves out the quiet before and after, and tries to leave out the button's click and even out the volume, so listen to each one before you press **Use this one**. macOS asks to use the microphone the first time. Once published, a recording is public, on the website and on GitHub.

To do this without the editor, change `sets/sets.json`, run `python3 speech.py` and `python3 build.py`, then commit and push.

Making audio needs a Google Cloud key in the Mac's Keychain, as explained in `speech.py`. Without one, everything else works, and new words use each device's own voice.

The website and the word editor pick up changes by themselves. An open page compares itself with `docs/version.txt` when it comes back on screen and every five minutes, then reloads, but never during a game. In the home screen app, the first page shows the date of its version and whether it's the latest. `Miss Lee's Word Studio` does the same when the word sets or its own code were changed elsewhere, once nothing is being typed. Only a change to `editor/app/` needs the app to be rebuilt and opened again.

Pictures and audio are kept on each device after they first load, by `src/sw.js`, so they show at once on later visits. A changed picture, clip or drawing gets a new name, so it's always fetched again. Cloudflare keeps them for a year too, from a cache rule for `/pictures/`, `/small/`, `/audio/` and `/art/`.

Each device also keeps a copy of the page itself, for when the internet is slow or missing. The page always comes from the internet when it can, so a new version arrives as usual. The kept copy opens only if that fails or takes more than 5 seconds, and it's replaced whenever a newer page arrives. Without the internet, any set whose pictures and audio were loaded before works in full. The word lists in `docs/words/` aren't kept.

In the home screen app, **Make available offline** saves every picture and recording on the device, about 28 MB on most and up to 50 MB on older ones. It's in the panel that opens from the version on the first page. When there's a new version with more files, the panel says how big they are, and saves them only after another tap. Without this, a device has only the sets and lessons it has opened. A second green sign beside the version on the first page means that everything is saved.

**Shared device**, in the same panel, is for devices that several students use, such as a school's iPads. It's turned on once on each device. After 15 minutes without a tap, the stars, best scores and character are cleared, and the next student starts by choosing a character. Everything else, such as what's saved for offline, stays.

**If devices get stuck on an old or broken page**, try these in order:

1. Publish a fix. Then open the app on a device with the internet on, wait a few seconds, close it fully and open it again.
2. If that isn't enough, publish the reset: set `KEEP_PAGE` to `False` in `build.py`, run `python3 build.py`, then commit and push. This puts `src/sw-reset.js` in place of `src/sw.js`. Each device picks it up by itself the next time the website is opened, then deletes its copy of the page and keeps no more. Allow 10 minutes for Cloudflare to pass it on, then open the app twice as in step 1. Leave it for a few weeks, so that every device gets it, before setting `KEEP_PAGE` back to `True`.
3. For one device, delete the app from the home screen and add it again, or clear the website's data in the browser's settings. This loses the character and best results saved on it.

The website's address is managed in the owner's Cloudflare account. `www.missleesgames.com` must stay **Proxied** there, or that cache rule stops working. `missleesgames.com` is **DNS only**, and GitHub sends visitors on to the `www` address. GitHub Pages must be set to serve `docs/` on `main`.

Everything pushed here is public and stays in the project's history, so leave out names and photos of children.

## Changing the code

Edit the files in `src/`, then run `python3 build.py`. All the files are joined into one script, so they can use each other's functions without imports, and no two files can define the same name. The order of the `.css` files in `src/page.html` matters, as later ones win: shared styling, then games, then small screens, then themes.

- **To add a game:** create its file in `src/games/`, list it in `src/page.html`, and add it to `GAMES` in `src/core/game-list.js`, and save its icon as `art/icons/<id>.webp`. Any styling goes in a `.css` file with the same name, also listed in `page.html`. A game appears for a set only when the set has what it needs, such as sentences for Unjumble.
- **To add a lesson about sentences:** add it to `src/learn/sentences.js`, where the notes at the top explain the kinds of screen, and its homework to `src/worksheets/sentence-homework.js`. A sentence that no word set has goes in `sentences` in `sets/lessons.json`, then `python3 speech.py` records it. If it can't be recorded yet, list it in a new `TODO.md`, as a table row that starts with the sentence. To give a whole sentence its own picture, add it to `words` there too, with its picture.
- **To add a lesson about sounds:** add it to `LESSONS` in `src/learn/lessons.js`. The notes at the top of that file explain the kinds there are. A new kind needs a screen in `src/learn/learn.js`. Use words from the word sets that have a picture and a recording. If no set has the word, add it to `words` in `sets/lessons.json`, with its picture in `sets/pictures/`, and its `english` if a lesson about sentences shows it by itself, and add single sounds such as 가 to `sounds` there. Then run `python3 speech.py` to record them. Look at each word on screen, as the coloured letter is picked out from the drawing of its syllable, and a few come out wrong, such as the ㅊ or the last ㄱ of 축, and the ㅆ of 쌍. The tests then do every lesson from start to finish. If a word it uses is later deleted from the sets, the lesson shows no picture, uses the device's own voice, and a test fails.
- **To add a worksheet:** create its file in `src/worksheets/`, list it in `src/page.html`, and add it to `SHEETS` in `src/worksheets/shared.js`. Each page needs the QR code, unless it's only for class, which `newPage` or `x.qr` draws from `link`. If it doesn't work for every set, give it a `suits` rule there, as Word search has. The tests then make it for every set and check that nothing overlaps, runs off the page or is too small. Add any rules of its own to `tests/worksheets.js`.
- **To add a style:** save its picture as `art/themes/<name>.webp`, and add an entry to `THEMES` in `src/core/themes.js`. Pictures are 1672 by 941, with the character on the left and open space on the right. Also save the character by itself, on a transparent background, as `art/themes/<name>-friend.webp`, a copy of that 280 pixels high as `art/themes/<name>-friend-small.webp`, the character looking sad as `art/themes/<name>-sad.webp`, and the four places on its map, also on transparent backgrounds, as `art/maps/<name>-1.webp` to `-4.webp`. In `THEMES`, set `y` so that the whole face shows in the first page's banner, name the places, and choose the map's colours and scenery there. The page arranges the map to fit any screen.

Before pushing, check your changes:

1. Run `python3 tests/run.py`, which takes about 40 seconds. To run only some, add part of a name, such as `python3 tests/run.py worksheets`. It tests the build and the word editor on a temporary copy, without contacting Google. It also makes every worksheet for every set, and for about 200 made-up ones, and names any that break a rule. On a Mac with Apple's command line tools, it opens the website at iPhone and iPad sizes too, and checks that nothing is too close to the edges of the screen.
2. Open **Preview games** in the word editor and paste `tests/games.js` into its console (in the app, right-click the page and choose **Inspect Element**). It starts every game, makes every worksheet and lists any errors. Keep the page in view, as browsers slow down hidden ones.

The JavaScript and CSS are laid out with [Prettier](https://prettier.io), using the settings in `.prettierrc.json`.
