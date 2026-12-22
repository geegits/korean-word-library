# Korean Word Library

Picture and word games that help primary school children learn Korean. Works on tablets, phones and computers.

**Play: https://geegits.github.io/korean-word-library/**

There are 17 games, including flash cards, matching pairs, quizzes, balloon pop, a maze and spelling, and eight visual styles to choose from. Each set also has six printable worksheets: tracing, match up, word search, crossword, flash cards and bingo. Words are read aloud by the device's own Korean voice. There are no accounts: style choices and best times stay on the device.

## Files

- `src/`: the code. `page.html` lists every file and the order they're joined in.
  - `games/`: the games. Close relatives share a file, such as Anagram and Unjumble in `word-order.js`.
  - `worksheets/`: the printable worksheets.
  - `core/`: everything shared, such as the home page, sound and scoring.
  - `styles.css`: colours and layout.
- `Edit words.command`: double-click on a Mac to open the word editor (`editor/`). It runs only on that computer.
- `sets/sets.json`: the word sets, with any uploaded pictures in `sets/pictures/`. The editor saves here.
- `docs/`: the students' page, served by GitHub Pages, which only allows a folder with this name. `docs/index.html` is generated, so don't edit it by hand.
- `build.py`: joins `src/`, `styles/` and the word sets into that one page.
- `styles/`: the pictures for the visual styles.

## Updating the students' page

1. Double-click `Edit words.command`, or run `python3 editor/server.py`. It needs Python 3 and Git, and nothing else.
2. Make your changes. They save automatically to `sets/`.
3. Press **Publish to students**. This rebuilds the page, commits `sets/` and `docs/index.html`, and pushes to GitHub.

To rebuild the page without the editor, run `python3 build.py`, then commit and push.

Everything pushed here is public and stays in the project's history, so leave out names and photos of children.

## Changing the code

Edit the files in `src/`, then run `python3 build.py`. All the files are joined into one script, so they share the same names and need no imports.

- **To add a game:** create its file in `src/games/`, list it in `src/page.html`, and add it to `GAMES` in `src/core/game-shell.js`. A game appears for a set only when the set has what it needs, such as sentences for Unjumble.
- **To add a worksheet:** create its file in `src/worksheets/`, list it in `src/page.html`, and add it to `SHEETS` in `src/worksheets/shared.js`.
- **To add a style:** save its picture as `styles/<name>.webp`, add the name to the `pictures` line in `src/page.html`, and add an entry to `THEMES` in `src/core/styles.js`. Pictures are 1672 by 941, with the character on the left and open space on the right.
