# The Last Light of Marrow Bay

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dxppstef0519/last-light-marrow-bay/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dxppstef0519/last-light-marrow-bay/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A tiny browser point and click game: a lighthouse gone dark, a keeper who
remembers, and one small apprentice.

The storm took the light of Marrow Bay. Pip, the apprentice, must read the
keeper's logbook, find the brass key, open the sea-chest, and light the lamp
before dawn — while Mara, the old keeper, remembers everything you have done
and hints at what comes next.

## How to play

- **Click a glowing hotspot** — Pip walks over and uses it.
- **1 / 2 / 3** — jump to the logbook, the brass lamp, the sea-chest.
- **E** — use the nearest hotspot. **Arrow keys** — walk Pip left and right.
- **Click Mara** — she remembers what you did and tells you what is next.
- Read the logbook, find the key in the lamp's base, open the chest for the
  oil, fill the lamp, and strike a match.

## Run it

The game is plain static files, no build step and no network:

```
node serve.ts
open http://localhost:8080 in a desktop browser
```

For deterministic screenshot scenes, open
`game/index.html?shot=start|play|end&seed=1`.

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library in `vendor/makefun-game.ts`:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

An entry for the make.fun bounty "Make the best point and click game".
MIT licensed.
