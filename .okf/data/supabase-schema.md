---
type: Dataset
title: "Supabase schema"
description: "The tables and storage buckets the app uses, and which SQL file sets them up"
resource: docs/sql/supabase-setup.sql
tags: [supabase, sql]
generated: { by: claude-code, at: 2026-11-30T15:00:00-10:00 }
---

# Supabase schema

- `docs/sql/supabase-setup.sql`: the whole schema in order for a fresh project (tables, RLS, signup trigger, login lookup, seed quests, tutorials, island-editor columns and buckets).
- `docs/sql/SQL-query.md`: every query run since, in the order to run it. New queries are appended there until deploy.
- TypeScript side: `src/utils/schema.ts`.

## Tables
| Table | Holds |
| --- | --- |
| `profiles` | One row per user, including `last_island_id` |
| `islands` | The islands, with the points threshold that unlocks each |
| `user_islands` | Per-user island progress (unused since [auth was removed](../decisions/no-accounts.md)) |
| `quests` | Quests per island: `kana`, plus `level` / `quest_type` / `target` and the timer set in `/IslandEditor` |
| `user_quests` | Per-user quest progress (unused) |
| `user_tutorials` | `(user_id, quest_type, seen_at)`: which [quest tutorials](../architecture/quest-tutorials.md) a user has seen |

## Storage buckets
- `island-editor` (private): saved island layouts `<island>_ver<N>.json` ([islandFiles](../architecture/island-editor/islandFiles.md)).
- `sprites` (public): uploaded sprite images and `index.json`.
