---
type: Component
title: "Scene: island travel (boat ride)"
description: "The island-to-island boat ride on prev / next: two left-to-right cuts in the leaving and arriving island's sea colors while the next island loads"
resource: src/components/Travel/TravelScene.tsx
tags: [scene, travel, islands, loading]
generated: { by: claude-code, at: 2026-12-09T13:00:00-10:00 }
---

# Scene: island travel (boat ride)

- **Made by:** `src/components/Travel/TravelScene.tsx` + `travel.module.css`. Props: `from`, `to`, `onArrive(value, error?)`, optional `load(island)` (default `loadIsland`, `GET /api/island/<id>`), `tint` (paint `html, body`, default on), `fill` (100% of the parent instead of `100lvh`).
- **Used by:** [islandPreview](../mobile-testing/islandPreview.md) (`/MobDev/GameScene`, the demo game): ◀ prev and next ▶ play the ride with `load = loadSaved` (versions, quests and the newest json), and the result becomes the island's `saved` on arrival, so the island opens without a second fetch.
- **Preview:** `/Dev/Travel` (DEV) plays island N → N+1 and prints what loaded.
- **Status:** built and wired in 2026-12-09.

## Look
The [landing page](landing.md)'s ocean: same waterline (58%), bob, swell and pixel crests. The NPC (`plum`, 4x) stands in a side-view boat (`public/img/boat-side.webp`, 48 x 12 drawn 4x = 192 x 48) whose hull covers its legs; the wave band is drawn over the keel.

## Cuts
1. **Cut 1:** sea = the leaving island's water color; the boat crosses left → right in 3 s (`CUT_MS`, `.cross`, measured in `cqw` of the scene so it also fits MobileTester's phone frame).
2. **Cut 2:** a hard cut to the arriving island's water color; the boat re-enters from the left and crosses again.

The water color is the island's lowest ground section in `ISLAND_SECTIONS` (`seaColor()`): islands 1–3 `#87ceeb`, 4 `#5fa8d8`, 5 magma `#f08a24`. The wave band is that color mixed 30% with white. The page background (`html, body`) follows the cut so the Home Screen status-bar strip matches.

## Loading
The loader starts at mount, so it downloads during the two cuts. `onArrive` runs once cut 2 has ended **and** the load is done; if the load is slower, the arriving sea stays on screen with no rider. A loader that throws still calls `onArrive` (value `undefined`, with the error); islandPreview then just switches and loads the island itself. The cuts advance on the `.cross` `animationend`, so a hidden tab (or the hidden Browser pane) pauses the ride with the animation.

## Boat sprite
Made 2026-12-09 with ikko's Nano Banana client (`ikko/python/sprite.py` `request_image`, model `gemini-3.1-flash-image`, generation id `RLMZa62IFJCC0PEPvNW9uAg`): a wooden rowboat in pure side profile, bow right, on magenta. Keyed and pixelized with image_pixelizer (48 px wide, 12 colors). The full-size original is `public/img/_original/boat-side.png` (gitignored). The island prop `boat.webp` is a different, top-down sprite.
