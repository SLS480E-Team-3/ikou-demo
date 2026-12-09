---
type: Component
title: "islandPreview"
description: "The no-login island screen of `/MobDev/GameScene` and MobileTester: plays an island's saved `<island>_ver<N>.json` (or the code's map), with prev / next and the quest island in place of the quest page."
resource: src/components/Game/scene/islandPreview.tsx
tags: [mobile-testing, file-def]
generated: { by: claude-code, at: 2026-12-09T15:00:00-10:00 }
---

# islandPreview

- **Path:** `src/components/Game/scene/islandPreview.tsx`
- **Topic:** mobile-testing
- **Purpose:** The no-login island screen of `/MobDev/GameScene` and MobileTester: plays an island's saved `<island>_ver<N>.json` (or the code's map), with prev / next and the quest island in place of the quest page.

## Functions

### `IslandPreview` (default export)

**Input**

| Name | Type | Meaning |
| --- | --- | --- |
| `sensitivity` | `number?` | stick sensitivity |
| `start` | `number` | first island (clamped to 1..ISLAND_COUNT) |
| `tint` | `boolean` | paint the page behind the scene (full-screen /MobDev) |
| `ver` | `number?` | saved version of the start island; missing = newest, 0 = code |

**Output:** JSX. With a saved version: `SavedIsland` plus the island buttons, labelled with the file name. A load error adds a red `load failed (...)` line under the label. Without one: the code's map, NPCs by kana row (row buttons), labelled `code (islands.ts)`. はい swaps in `DodgeQuestIsland`, or `MatchingQuestIsland` for a `{ group }` target (`BridgeQuestIsland` when `quest_type` is `bridge`), or `ShootQuestIsland` for `quest_type` `shoot`, or `LeftRightQuestIsland` for `door`.

A settings cog (`hud/SettingsButton.tsx`) sits at the top left on both screens; tap it or press Esc to open its modal (✕ or Esc again closes). The modal holds the sound on / off toggle (`hud/MuteButton.tsx`, moved there from GameScene's top right) and one action. On the island it is first in the hud column (above notifications and library) and its action is **Back to Home** (`router.push('/')`, the landing page). Over a quest it is its own box at the top left (zIndex 5) and its action is **Back to Island** (`backToIsland`). If the quest is completed (each quest's `setPhase('success')` sets the flag in `quests/questCleared.ts`, reset whenever a quest opens or closes), it leaves at once with `endQuest(true)`, so the tile counts. If not, the modal first asks "By going back, you will lose all progress in this quest." with **Go back** (`endQuest(false)`) and **Keep playing**. A tile's はい only parks the tile in `pendingClear`; the quest's own `onLeave` calls `endQuest(true)` and the tile is cleared, while Back to Island drops it, so the island comes back as it was before the quest. The game is paused while the modal is open: `SettingsButton` sets the flag in `scene/pause.ts`, and GameScene's frame tick (movement, `onTick`, so the quest timer and blocks) and the Space key stop while it is set.

**Side effects:** fetches `/api/IslandEditor` (versions, file) and `/api/IslandEditor/quests` for the island on screen. prev / next play the [boat ride](../scenes/travel.md) first: `TravelScene` runs `loadSaved` for the next island during the ride and hands the result over on arrival, so the island isn't fetched again.

**Used in**

| Topic | File | Where |
| --- | --- | --- |
| mobile-testing | `src/app/MobDev/[screen]/screenHost.tsx` | `SCREENS.GameScene` |
| mobile-testing | `src/app/MobileTester/page.tsx` | game scene page |

### `loadSaved(island, ver?)` (in `islands/loadSaved.ts`)
Moved out on 2026-12-09 so the [landing page](../scenes/landing.md) can preload the start island; the same file has `preloadSaved`, `takePreloaded` (the initial `saved`) and `clearPreloaded` (run at mount).


The asked or newest saved file and the island's quests. **Output:** `Promise<{ island, ver, file | null, quests, error? }>`. A failed request still falls back (no file = code map, no quests), and the first failure is kept in `error` (`versions: HTTP 500`, `1_ver99.json: HTTP 404`, `quests: network error`). **Side effects:** network.

### `SavedIsland` (local)

A saved island built like `IslandScene` with a layout (`fileBg`, `registerSprites`, `layoutNpcs`, tile mode via `useTileWalk`). はい on an NPC or tile calls `onQuest(kana)` with the quest's string target, else kana, else あ; a tile's はい also calls `onClear`. The cleared tiles live in `IslandPreview` (per island + ver), so they survive the quest island and the clear animation plays on the way back.
