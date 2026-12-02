# Copilot Instructions

`Slangen Rijk` is a standalone, dependency-free game in a single file: `index.html` (HTML + CSS + JS, Dutch UI). Open it directly in a browser; there is no build, lint, or test tooling.

## Architecture
- Canvas 2D with a fake 3D tilt: world coords `(x,y)` are projected by `proj()` using `cam` (scale `s`) and `TILT` (y is squashed); circles are lifted by `r*.7` and given shadows to look like spheres.
- Snakes are chains of `segs`; `segs[0]` is the head. Length `len` (float) = segment count; `rad(s)` derives size from length, spacing is `rad*.5`. Bigger `len` always wins a head-vs-body collision (`collisions()` / `eatSnake()`).
- Game flow via `G.mode`: `menu → round (60s, orbs + AI snakes) → intro → boss (arena, boss shrinks to 40% of its length, player must out-grow and touch it) → result`. Win = +1000 blokjes, loss = +200; boss lengths come from `bossLen()`.
- Meta progress (`save`: blocks, boss level, land, tiles, skin) is persisted in `localStorage` key `slangenrijk`. The island screen (separate isometric canvas `#ic`) spends 100 blokjes per tile; a full 5x5 land advances to the next entry in `LANDS`, which also themes the arena floor.
- Touch (iPad): swipes set the heading (`ptr.swipe`); mouse steers toward the pointer. Fruits (`FR`: 🍎 fast, 🍉 2x size, ⭐ fast + invincible, not vs. the boss) set per-snake timers `fast`/`big`/`star`.
- Snake skins are `SK` entries (`h` = head type, `c` = body colours); heads are drawn procedurally by `HEADS[type]`. To add a skin, add a `HEADS` function and an `SK` entry.

## Testing without a browser
No Node is installed; headless smoke tests can use macOS `jsc` (`/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc`) with a Proxy-based fake canvas/DOM, calling `startRound()`, `update(dt)`, `render()`.
