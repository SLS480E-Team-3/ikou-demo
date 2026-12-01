# State

<!-- Rewrite, don't append. Under 40 lines. Loaded automatically through CLAUDE.local.md. -->
Updated: 2026-11-30

## Done recently
- Library (2026-11-30, uncommitted): book button on the island → `/Library` room with 5 shelves, shelf prompt + modal, book pages `/Library/<shelf>/<book>` (`.okf/architecture/scenes/library.md`). Island button and the walk-up only checked statically; shelf 5 content is TBD.
- File structure refactor: `Game/Scene/` split into `scene/`, `quests/<type>/`, `hud/`, `data/`; docs specs in `docs/specs/`, SQL in `docs/sql/` (see `.okf/decisions/game-folder-layout.md`).
- OKF bundle created in `.okf/`; the guides, scene notes and file-defs moved there from `docs/` (old copies deleted).
- Before that (on `main`): bigger phone dialog panel and quest ask panel, Space / Shift key hints, user-testing fixes.

## In progress
- Nothing half-done.

## Next
1. Plan each island's real quests in its GitHub issue ("Island 2" #2 … "Island 5" #5); they run placeholder dodge quests until then.

## Blockers / open questions
- `.okf/playbooks/enable-auth.md` names Supabase project `ftzoaconpaiottoozwtd`, while the demo's own project is `mgwosxdeykucuzrpfchn` (demo scope): confirm which is right.
- No file-def exists for the dodge quest files or the shared `training.ts`.
