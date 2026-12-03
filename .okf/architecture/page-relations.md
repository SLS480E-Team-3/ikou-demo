---
type: Component
title: "Page relations"
description: "Which page redirects where: the landing page, island, quest and library routes"
resource: src/app/
tags: [routing]
generated: { by: claude-code, at: 2026-12-02T16:10:53-10:00 }
---

# Page Relations

There are no accounts ([no accounts](../decisions/no-accounts.md)): every page opens for anyone, and nothing redirects to a login.

## Pages
- `/`: the [landing page](scenes/landing.md). Its Play button goes to `/Game/<last island>` from the browser's progress (island 1 on a first visit).
- `/Game/[island]`: IslandScene. 404 when the islands table has no such id. Opening it makes it the last island.
- `/Game/[island]/[quest]`: QuestScene. A quest under the wrong island goes to its real `/Game/[island]/[quest]`; an unknown quest is a 404.
- `/Library`, `/Library/[shelf]/[book]`: the [library](scenes/library.md).
- Dev only: `/Dev` (dev nav), `/MobileTester`, `/MobDev` and `/MobDev/<ScreenType>` ([mobile-testing.md](mobile-testing.md)), `/IslandEditor`.

The pages (server) load shared data with the admin client and pass props to the scenes (client). Per-player state (cleared quests, tutorials seen, last island) is read in the scenes from `src/utils/progress.ts`.

## By user
- IslandScene quest link or an NPC's はい -> `/Game/[island]/[quest]`
- QuestScene `<-` -> `/Game/[island]` (pause; nothing saved)
- QuestScene COMPLETE -> quest saved as cleared in the browser -> `/Game/[island]` (the quest shows `(done)`)
- IslandScene ◀ / ▶ -> the neighbour island (all open)
- IslandScene book button -> `/Library`; shelf はい -> book はい -> `/Library/[shelf]/[book]`; book ◀ -> `/Library?shelf=<id>`; library ◀ -> `/Game/<last island>`
