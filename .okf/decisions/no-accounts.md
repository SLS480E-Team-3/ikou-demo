---
type: Decision
title: No accounts (auth removed)
description: Why the game has no login since 2026-11-30, and where player progress lives instead
resource: src/utils/progress.ts
tags: [auth, progress, supabase]
generated: { by: claude-code, at: 2026-12-09T12:30:00-10:00 }
---

# No accounts (auth removed)

**Decided 2026-11-30 by the user:** remove auth fully. On the Vercel site a book's はい in the library sent players to the login screen; the user chose no accounts over keeping a login wall or a guest user.

## What changed
- Deleted: LogIn, SignUp, EditInfo, InfoRecovery pages, their `/api` routes, `/api/Quest`, `/api/Tutorial`, `src/proxy.ts` (login redirects), the cookie `serverClient`, `playerName.ts` (username tag), `utils/test_user.ts`.
- Every island and quest opens for anyone. Pages read the shared data (islands, quests, saved layouts) with the server-only `adminClient`.
- Player progress lives in this browser's localStorage (`ikko-progress`, `src/utils/progress.ts`): cleared quest ids, answered Hiroko tutorials, the last island. `/` sends the player to that island (island 1 on a first visit).
- No points and no island unlocking. The name tag is always "Player".

## Left in place
- The Supabase tables `profiles`, `user_islands`, `user_quests`, `user_tutorials` ([schema](../data/supabase-schema.md)) are unused; the drop is the last block of `docs/sql/SQL-query.md`, not run yet.
- `@supabase/ssr` was uninstalled and the account SQL removed from `src/utils/schema.ts` (2026-12-09).
- The account-era game pages `/Game/*` (IslandScene, QuestScene, questComplete) were deleted (2026-12-09): the demo plays on `/MobDev/GameScene`, and every path returns there ([page relations](../architecture/page-relations.md)).
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is no longer read by the code; `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` are.

Progress does not follow a player to another browser or device.
