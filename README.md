# EMBERWAKE — best pirate game (make.fun best-pirate-game-20261130-1000, v8)

A complete pirate game that plays offline in a desktop browser from its own
files. You are Captain Ilsa Karrow of the brig **BRINE MERIDIAN**, sailing a
charted dusk sea out of Copperlaw Reach. Cargo is ballast: load cacao and the
ship heels, the guns bend off target and the brig slows. When the **CRIMSON
SLOOP** opens fire, dump cargo overboard to level the guns and answer with a
broadside — then count the gold in the tally.

## Play

- **WASD / arrows** — helm: A/D trim the heel, W/S the sheets (speed follows heel)
- **SPACE** — fire a broadside (reload 3.6s; faster with powder/crew)
- **C** — dump 6 crates of cargo (levels the guns: heel 20° → 9°)
- **1 / 2 / 3 + ENTER** — buy cacao, powder or crew at port; **ENTER** sails on

## The run (canon)

GOLD 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) → 2,860 (+640 cargo
−240 wages). Prize = 100 hull × 14g. Cargo sold = 18 crates × 35g + 2 × 5g =
640. Wages = 24 × 10g = 240. Heel 14° → 20° → 9°. Speed 9.2 → 7.8 → 8.4 kn.
Wind NW 14 kt → W 18 kt. Hull 100% → 31% (−69). Ports 1/6 → 2/6. Kills 0 → 1.

## Run it

```
node serve.ts        # http://localhost:8080/
```

Screenshots: `?shot=1..4` stages the four scenes (gameplay, decision,
battle, tally). `MAKEFUN_OUTPUT_DIR=out node main.ts` hands the entry in.

## Structure (one job per file, 13 files)

- `game/index.html` — page + canvas
- `game/src/boot.js` — entrypoint, tokens, staging, `__shotReady` metrics
- `game/src/voyage.js` — the canon run: state, picks, tally
- `game/src/sea.js` — dusk sky, charted sea, islands
- `game/src/brig.js` — the BRINE MERIDIAN + wake + crates
- `game/src/sloop.js` — the CRIMSON SLOOP + name + pills
- `game/src/gunnery.js` — arcs, target rings, flash, damage
- `game/src/chartpanel.js` — chart of the six ports + compass
- `game/src/hud.js` — ship/wind panels, ballast gauge, hint strip
- `game/src/market.js` — the port market (pick 1 of 3)
- `game/src/ledger.js` — the tally + heel/wind graphs
- `game/src/helm.js` — keyboard + mouse, live play
- `game/src/stage.js` — the four staged shots

`vendor/makefun-game.ts` is the kit's copy, unchanged.
