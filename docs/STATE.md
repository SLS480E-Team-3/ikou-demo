# State

<!-- Rewrite, don't append. Under 40 lines. Loaded automatically through CLAUDE.local.md. -->
Updated: 2026-12-09

## Done recently
- Demo game = `/MobDev/GameScene` (2026-12-09): `/Game/*` deleted (IslandScene, QuestScene, questComplete, utils/islands.ts). Landing Play and the library's ◀ go to `gameHref()` = `/MobDev/GameScene?island=<last island>`. Auth leftovers removed (`@supabase/ssr`, account SQL in `schema.ts`). Note: commit 152a72b (another session) had merged everything into `/Game` instead; the fix on top of it is uncommitted.
- Landing page (2026-12-02, issue #15, branch `Issue15`): `/` is a title screen with the logo, Play and a floating NPC; Play sails the NPC right for 3 s, then opens the last island (`.okf/architecture/scenes/landing.md`). Not yet checked as a Home Screen app on a phone.
- Auth removed (2026-11-30): no accounts, every page open, progress in browser localStorage (`.okf/decisions/no-accounts.md`).
- Library (2026-11-30): book button on the island → `/Library` with 5 shelves, shelf modal, book pages (`.okf/architecture/scenes/library.md`). Shelf 5 content TBD.
- File structure refactor: `Game/Scene/` split into `scene/`, `quests/<type>/`, `hud/`, `data/`; docs specs in `docs/specs/`, SQL in `docs/sql/` (see `.okf/decisions/game-folder-layout.md`).
- OKF bundle created in `.okf/`; the guides, scene notes and file-defs moved there from `docs/` (old copies deleted).
- Before that (on `main`): bigger phone dialog panel and quest ask panel, Space / Shift key hints, user-testing fixes.

## In progress
- Nothing half-done.

## Next
1. Plan each island's real quests in its GitHub issue ("Island 2" #2 … "Island 5" #5); they run placeholder dodge quests until then.

## Blockers / open questions
- Run the "Drop the account tables" SQL in Supabase (last block of `docs/sql/SQL-query.md`).
- No file-def exists for the dodge quest files or the shared `training.ts`.
