# 🌉 Compound Bridge

One word holds two shores: it must finish the left compound **and** start
the right one.

`SUN ___` and `___ POT` — the bridge is **FLOWER** (sunflower, flowerpot).
Type the bridge word and **CROSS**. Ten bridges per journey, three planks
each: a wrong guess cracks a plank, three cracks and the bridge falls.
Hints reveal letters but cost points; streaks pay bonuses. The twist: every
answer is a word that lives two lives at once.

- 200+ hand-checked compound triples in `game/src/data.js`
- Clear readable feedback: both compounds are spelled out on every crossing
- Final score and bridgewright rank

## Play

Serve `game/` with any static server and open `index.html` in desktop Chrome:

```sh
python3 -m http.server -d game 8000
# open http://localhost:8000
```

Type the bridge word and press Enter (or CROSS).

## Layout

- `game/index.html` — the bridge page
- `game/src/data.js` — curated compound triples
- `game/src/game.js` — rounds, planks, hints, scoring
- `game/src/style.css` — river-and-cliffs styling
- `main.ts` — hand-in: copies `game/` + `screenshots/` out, writes `dossier.json`
- `screenshots/` — real renders of the game (cover first)

MIT licensed. Built for the make.fun word-game bounty:
https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01
