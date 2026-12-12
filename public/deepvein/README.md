# Deepvein

[Play Deepvein](https://aj8uppal.github.io/deepvein/)

An 8-bit, 2.5D isometric upgrade game. Hover your drill over pillars of voxel cubes on a floating island, smash them into coin showers, then spend coins in a big upgrade constellation. Fill the **core meter** during a dig to summon the **Core**. Break it, the whole island bursts in a chain reaction, and you descend to a new layer with a new look. Layers never end, and **Rebirth** turns deep runs into permanent ★ star upgrades.

No dependencies, no build step, no image or audio files. Everything (sprites, font, music, SFX) is generated in code.

## Play

```bash
cd public/deepvein
python3 -m http.server 8000      # any static server works
# open http://localhost:8000
```

(You can also open `index.html` directly from disk.) macOS's built-in Python server resets connections when a page requests many files at once, so `index.html` loads the scripts one at a time and retries any that fail.

**Controls:** move the mouse or drag a finger to aim the drill. In the tree, click a node to buy it (on touch, tap to inspect and tap again to buy). Drag or scroll to pan. `Space` digs, `M` toggles music.

## How it plays

| Loop | What happens |
|---|---|
| **Dig** (10s+) | The drill hits every cube in its ring on a fixed beat. Cubes crack, shatter into voxel debris, and drop coins that fly to your counter. Fast breaks build a **combo**, and break sounds climb a pentatonic scale in key with the music. |
| **Core** | Break enough cubes in one dig to summon the Core boss. Kill it before time runs out to clear the layer. |
| **Upgrade** | 32 coin upgrades in 6 branches (Damage, Drill, Time, Wealth, Spawning, Gadgets). Gadgets add TNT chain reactions, chain lightning, drones, shockwaves and meteors. Depth gates reveal new branches as you go. |
| **Rebirth** | From depth 6, reset for ★ stars. Spend them on permanent star upgrades (golden column on the left). |

Special cubes: **gold** (10×+ coins), **diamond** (100×), **TNT** (explodes), **clock** (+time).

## Code map

```
index.html            canvas + a small loader that adds the scripts in order, with retry (classic scripts, shared globals)
src/util.js           math, rng, number formatting, colour helpers
src/data.js           layers/themes, layer scaling, upgrade tree, stat formulas  <- tune here
src/sim.js            pure gameplay simulation (no DOM), emits events
src/font.js           hand-made 5x7 bitmap font
src/sprites.js        procedural iso cubes, island, icons, coins, drill
src/audio.js          WebAudio chiptune SFX + music sequencer
src/fx.js             particles, coins, popups, shake; turns sim events into juice
src/render.js         2.5D depth-sorted scene + HUD
src/tree.js           upgrade tree, results card, rebirth dialog, UI buttons
src/main.js           loop, state machine, input, saving, title attract mode
tools/balance.js      headless bot that plays the real sim to check pacing
```

The sim is pure logic, so `(cd tools && node --input-type=commonjs - < balance.js)` plays the actual game with a bot and prints when each depth is reached. Run it after changing any cost or multiplier. Shipped pacing for the bot: depth 2 at about 2 min, depth 5 at about 17 min, depth 10 at about 45 min, depth 15 at about 2.5 h. Humans are roughly 1.3–1.5× slower.

Saves go to `localStorage` (`corebreaker.save.v1`).

## Taking it to an app

It's already a fullscreen, touch-ready, resolution-independent page with a web manifest. The simplest route is Capacitor:

```bash
npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npx cap init "Deepvein" com.yourname.deepvein --web-dir .
npx cap add ios && npx cap add android
npx cap open ios      # or: npx cap open android
```

(Point `webDir` at a folder that holds only `index.html`, `src/`, `icon.svg` and `manifest.webmanifest` if you'd rather not ship `tools/`.) `localStorage` persists inside the app webview. For extra safety you could later mirror saves to `@capacitor/preferences`.
