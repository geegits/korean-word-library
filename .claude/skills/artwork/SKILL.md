---
name: artwork
description: How to draw the website's artwork in art/, such as visual styles, characters, sad characters, map places, scenery, game icons and pictures inside games. Use before making or changing any drawing except word pictures, which the word-sets guide covers.
---

# The website's other artwork

The rules in `CLAUDE.md` still apply.

This is for the drawings in `art/`: visual styles, map places, scenery, game icons and pictures inside games. Word pictures are in section 3 of the `word-sets` guide, `.claude/skills/word-sets/SKILL.md`. `README.md` says what each folder holds, and what else a new game or style needs. Make these with the same Codex command as word pictures, with the same model, in a temporary folder. It needs the ChatGPT app, signed in, on the Mac being used.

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
- **Icons, scenery and game pictures:** use the sheet wording from section 3 of the `word-sets` guide. An icon shows one simple idea from the game, and must be clear when small.
- **Fixing one thing:** attach the drawing and say "Edit the attached picture. Change ONLY …. Everything else must stay exactly the same: size, framing, colours and drawing style." This is better than starting again.

**Korean subjects.** Say "Historically and culturally Korean, not Chinese or Japanese", or for Seoul "modern-day Seoul, not Tokyo or a Chinese city". Describe the exact details of clothes, buildings and objects, as the drawings often get them wrong: a hanbok ribbon, for example, is a half bow with one loop and two tails. Look up anything you aren't sure of, and ask the owner to check the result.

**Cutting out.** Draw on plain white, then clear only the white that joins the picture's outer edge, so that white fur and eyes stay. `sips` can't do this or save WebP: use a canvas in the built-in browser, trim the empty edges, and save as WebP at about 85% quality.

**Check before using it:**

- Look at it on a strong colour, not on white. White is often left in enclosed gaps, such as under a tent, between legs or inside a handle. Clear those too, but keep anything meant to be white.
- No gaps in the outline, pale fringe, cropped edges or stray marks.
- See it in place at iPad and phone sizes, upright and sideways. For a style, check the first page, the map and a game's start screen.
- Run `python3 build.py` and the tests.

The home screen icon, `docs/share.jpg` and `docs/opening/` all show the Chuseok moon rabbit. If that rabbit changes, so must they.
