---
type: Component
title: "Page relations"
description: "Which page goes where: the landing page, the demo game on /MobDev/GameScene, and the library routes"
resource: src/app/
tags: [routing]
generated: { by: claude-code, at: 2026-12-09T12:30:00-10:00 }
---

# Page Relations

There are no accounts ([no accounts](../decisions/no-accounts.md)): every page opens for anyone, and nothing redirects to a login.

The demo game is **`/MobDev/GameScene`** ([islandPreview](mobile-testing/islandPreview.md)): every path from it comes back to it. `gameHref()` in `src/utils/progress.ts` builds `/MobDev/GameScene?island=<last island>` (island 1 on a first visit); islandPreview saves the island on screen as the last island. The old `/Game/*` pages (IslandScene, QuestScene) were deleted on 2026-12-09.

## Pages
- `/`: the [landing page](scenes/landing.md). Play goes to `gameHref()`.
- `/MobDev/GameScene`: the demo game. `?island=N` picks the start island, `?ver=N` a saved version (0 = the code's map). Quests open in place (no route change) and hand back to the same island.
- `/MobDev/Library`, `/Library`, `/Library/[shelf]/[book]`: the [library](scenes/library.md).
- Dev only: `/Dev` (dev nav), `/MobileTester`, `/MobDev` and the other `/MobDev/<ScreenType>` ([mobile-testing.md](mobile-testing.md)), `/IslandEditor`.

Per-player state (cleared tiles, last island) is kept in the browser: the last island in `src/utils/progress.ts`, cleared tiles only while the page is open.

## By user
- `/` Play -> `/MobDev/GameScene?island=<last>`
- GameScene ◀ prev / next ▶ -> the neighbour island in place (becomes the last island)
- GameScene NPC or tile はい -> the quest island in place; leaving it -> the same island
- GameScene book button -> `/MobDev/Library`; library ◀ -> `/MobDev/GameScene?island=<last>`
- Library shelf はい -> book はい -> `/Library/[shelf]/[book]`; book ◀ -> `/Library?shelf=<id>`; library ◀ -> `/MobDev/GameScene?island=<last>`
