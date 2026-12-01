# State

<!-- Rewrite, don't append. Under 40 lines. Loaded automatically through CLAUDE.local.md. -->
Updated: 2026-11-30

## Done recently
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
- Unused since auth removal: Supabase tables `profiles`, `user_islands`, `user_quests`, `user_tutorials` and the `@supabase/ssr` package; drop them?
- No file-def exists for the dodge quest files or the shared `training.ts`.
