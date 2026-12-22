# Korean Word Library

Picture and word games that help primary school children learn Korean. Works on tablets, phones and computers.

**Play: https://geegits.github.io/korean-word-library/**

There are 17 games, including flash cards, matching pairs, quizzes, balloon pop, a maze and spelling, and eight visual styles to choose from. Each set also has six printable worksheets: tracing, match up, word search, crossword, flash cards and bingo. Words are read aloud by the device's own Korean voice. There are no accounts: style choices and best times stay on the device.

## Files

- `korean-match.html`: the source, with the games and the word editor in one file. Open it in a browser to try both offline. Sets made there are saved only in that browser.
- `sets/sets.json`: the word sets, with any uploaded pictures in `sets/pictures/`. This is a copy of what the teacher last published from the editor, so changes made directly here are replaced at the next update.
- `docs/`: the students' page, served by GitHub Pages. `docs/index.html` is generated, so don't edit it by hand.
- `build.py`: generates the students' page from the source and the word sets.
- `styles/`: the original pictures for the visual styles.

## Updating the students' page

1. Put any uploaded pictures the new sets name in `sets/pictures/`, as `<asset id>.jpg` (or `.png`, `.webp`, `.gif`).
2. Run `python3 build.py new-sets.json` to replace `sets/sets.json` and rebuild the page. To rebuild without new words, run `python3 build.py`.
3. Commit and push.

Everything pushed here is public and stays in the project's history, so leave out names and photos of children.

## Changing the code

Everything is in `korean-match.html`:

- **Games** are listed in `GAMES`, and printable worksheets in `SHEETS`. A game appears for a set only when the set has what it needs, such as sentences for Unjumble.
- **Styles** are listed in `THEMES`. To add one, add an entry there and its picture, as base64, to the `#scenes` script tag. Pictures are 1672 by 941, with the character on the left and open space on the right.
