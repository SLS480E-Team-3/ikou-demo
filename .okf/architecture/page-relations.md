---
type: Component
title: "Page relations"
description: "Which page redirects where: the landing page, island, quest and library routes"
resource: src/app/
tags: [routing]
generated: { by: claude-code, at: 2026-12-09T10:05:00-10:00 }
---

# Page Relations

There are no accounts ([no accounts](../decisions/no-accounts.md)): every page opens for anyone, and nothing redirects to a login.

`/Game/<island>` is the one island screen. `gameHref()` in `src/utils/progress.ts` builds `/Game/<last island>` (island 1 on a first visit); IslandScene saves the island it shows as the last island.

## Pages
- `/`: the [landing page](scenes/landing.md). Its Play button goes to `gameHref()`.
- `/Game`: redirects to `gameHref()`.
- `/Game/[island]`: IslandScene. `?ver=N` plays saved version N (0 = the code's map; missing = newest). 404 when the islands table has no such id.
- `/Game/[island]/[quest]`: QuestScene. A quest under the wrong island goes to its real `/Game/[island]/[quest]`; an unknown quest is a 404.
- `/Library`, `/Library/[shelf]/[book]`: the [library](scenes/library.md).
- Dev only: `/Dev` (dev nav), `/MobileTester`, `/MobDev` and `/MobDev/<ScreenType>` ([mobile-testing.md](mobile-testing.md)), `/IslandEditor`. `/MobDev/GameScene?island=N&ver=M` redirects to `/Game/N?ver=M`.

The pages (server) load shared data with the admin client and pass props to the scenes (client). Per-player state (cleared quests, tutorials seen, last island) is read in the scenes from `src/utils/progress.ts`.

## By user
- `/` Play -> `/Game/<last island>`
- IslandScene quest link or an NPC's はい -> `/Game/[island]/[quest]`
- QuestScene `<-` -> `/Game/[island]` (pause; nothing saved)
- QuestScene COMPLETE -> quest saved as cleared in the browser -> `/Game/[island]` (the quest shows `(done)`)
- IslandScene ◀ / ▶ -> the neighbour island (all open)
- IslandScene book button -> `/Library`; shelf はい -> book はい -> `/Library/[shelf]/[book]`; book ◀ -> `/Library?shelf=<id>`; library ◀ -> `/Game/<last island>`
