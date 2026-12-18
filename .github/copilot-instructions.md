# Copilot Instructions

`Marcus' Slangen Rijk` is a standalone, dependency-free game for a 7-year-old, in a single file: `index.html` (HTML + CSS + JS, Dutch UI). Open it directly in a browser; there is no build or lint. Session history, user preferences and handoff notes live in `AGENTS.md` (keep it updated).

## Architecture
- Blox draws depth-tested WebGL voxels (`voxelArena` / `voxelIsland`), then composites the scene below the Canvas 2D overlays. Match the orthographic ground projection to `proj()` and `tileXY()` for steering and island picking. Unavailable/lost WebGL uses the Canvas renderer.
- Snakes are chains of `segs`; `segs[0]` is the head. Length `len` (float) = segment count; `rad(s)` derives size from length, spacing is `rad*.5`. Bigger `len` wins a head-vs-body collision (`collisions()` / `eatSnake()`); `star` and `shield` override that.
- Game flow via `G.mode`: `menu → round (60s, orbs + AI snakes) → intro → boss → victory (crown/fireworks, then `finish(true,null,true)`) → result`. `G` is replaced in `startRound()` / `setupBoss()`, so per-round state lives on `G`. The frame loop skips `update()` while `paused`.
- Boss fight: a body bite (segment ≥ 8) removes contiguous touched segments, capped by mouth width. Head travel since the last bite gates further bites; nearby body overlap reduces required travel (up to 3× bite frequency). Orbs drop at the bite. A stronger player can swallow the boss. A direct head clash with a strictly stronger boss ends the fight unless protected; neck hits and hits to the player's body deal normal bite damage. The boss gets angry at ≤70%; the ≤6% defeat shortcut applies to lava, not bites.
- AI snakes never pop into view: they emerge from `holes` at edges/corners after a 2s warning, and are always smaller than the player.
- Pickups: fruits `FR` set per-snake fields `fast`/`big`/`mag`/`star` (timers) or `shield` (one hit). Golden orbs (`o.gold`, +20) spawn via `G.goldT`. Combo multiplier: `addCombo()`/`mult()`.
- Floor hazards: `ZONES[land.deco]` → `G.zones`, queried with `zoneAt()`; effects are applied in `moveSnake()` (slow / ice / turbo) and `update()` (lava). Gras has none.
- Island → arena: `makeField()` (called from `startRound`/`setupBoss`) turns the current land's `save.tiles` (`islandCounts()`) into props: 🌳 `G.trees` drop fruit, 🏰 `G.walls` block (`wallPush()` slides, AI uses `clearDir()`), 💧 pond zones slow, 🌸 `G.flowers` grow orbs, 🏠 `G.houses` are spawn holes for tiny snakes. Updated in `fieldUpdate()`.
- Meta progress lives in `save` (localStorage key `slangenrijk`): blocks, boss level, land, tiles (item codes from `TOOLS`), skin, unlocked, stars, bossHeads, past, tut, mute. New fields must tolerate older saves.
- Island screen (`#ic`, isometric 5x5, 700x480; status in HTML `#islBar` via `renderIslBar()`/`landProgress()`; the menu goal card uses `nextGoal()`): a new tile costs 100 blokjes, re-skinning a built tile is free. Menu/island explanations live in the ℹ️ help modal (`HELP`, `openHelp()`), not on screen. A full land advances `LANDS` (which also themes the arena) and is stored in `save.past`. Pets = your skin + defeated boss heads; `islandLoop` animates while the screen is open.
- Marcus (the real kid) is a voxel figure: `voxelMarcus(box,x,y,base,u,a,pose,t)` with poses idle/walk/wave/cheer. He appears on the hero/result podium (`drawHeroStage` `kid` param: a pose string or `heroKid(t)`; the menu animates it via `stepHeroStage`) and walks on the island (`kid`, `kidStep`).
- Marcus rides P1 in the arena (visual only): `riderSpot()` on the body behind the head, reins via `reinVoxels`, state machine `stepRider()` on `G.rider` (ride → fall → wait → run → jump → ride). P1 respawns near him via `respawnSpot()`; the label goes above his cap (`riderTop()`).
- Skins: `SK` entries (`h` = head type, `c` = body colours) with prices in `PRICE` (index-aligned). Add both a `HEADS` portrait and an `arenaHead` voxel model when adding a skin; both arena renderers use the same heading and bite pose.
- Sound is synthesized with Web Audio (`SFX`, `music()`), unlocked on the first user gesture (iOS). Touch (iPad): swipes set `ptr.swipe`; mouse steers toward the pointer; keys override the pointer.

- Blox is the only visual style; old style preferences are ignored. Both renderers share skin drawing, controls and `hud()`.

## Testing without a browser
No Node is installed. All tests: `sh tools/runall.sh` (macOS `jsc` with a Proxy-based fake canvas/DOM, ~2 min, each prints `ALL OK`). Single test: `python3 tools/run.py tools/tests/<name>.js`. Screenshots: `python3 tools/shot.py out/<name> "<js>" [virtual_ms]` (headless Chrome; virtual time skips frames).
