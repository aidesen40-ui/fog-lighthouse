# fog-lighthouse

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/aidesen40-ui/fog-lighthouse/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/aidesen40-ui/fog-lighthouse/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

The Fog Lighthouse is a tiny original point-and-click adventure: dusk is falling, a ship is lost in the fog, and keeper Mara must light the lamp before it reaches the rocks. Search the telescope for the brass key, open the old sea chest for lamp oil, and light the lamp — Mara remembers everything you did and answers differently each time. Painted scene, three hotspots, dialogue, and a two-item inventory, all in plain static files with no network requests.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Or open `game/index.html` directly — the game is classic scripts and CSS with no build step.

## How it is built

- `game/index.html` — the painted scene (dusk sky, sea, rocks, striped lighthouse) and the page around it: dialogue bar, objective line, inventory strip, victory overlay.
- `game/src/config.js` — every word the game shows: Mara's lines, objectives, items, hotspots, screenshot presets.
- `game/src/state.js` — the puzzle's truth: four flags and the rules that move them (telescope → key → chest → oil → door → lamp).
- `game/src/render.js` — turning a state into pixels: dialogue, inventory slots, lamp glow, beam, victory overlay.
- `game/src/main.js` — clicks and keys wired to the state machine, plus `?shot=start|key|chest|lit` presets that rebuild real game states for screenshots.
- `main.ts` — the entrypoint: copies `game/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
- `screenshots/` — four real renders of the game in desktop Chrome: the opening scene, the brass key found, the lamp oil found, the lamp lit.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
