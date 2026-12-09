---
type: Dataset
title: "Supabase schema"
description: "The tables and storage buckets the app uses, and which SQL file sets them up"
resource: docs/sql/supabase-setup.sql
tags: [supabase, sql]
generated: { by: claude-code, at: 2026-12-09T13:00:00-10:00 }
---

# Supabase schema

- `docs/sql/supabase-setup.sql`: the whole schema in order for a fresh project (islands and quests with RLS on, seed quests, island-editor columns and buckets, quest timer). No account tables.
- `docs/sql/SQL-query.md`: every query run since, in the order to run it. New queries are appended there until deploy.
- TypeScript side: `src/utils/schema.ts`.

## Tables
| Table | Holds |
| --- | --- |
| `islands` | The islands, with the points threshold that unlocks each |
| `quests` | Quests per island: `kana`, plus `level` / `quest_type` / `target` and the timer set in `/IslandEditor` |

## Storage buckets
- `island-editor` (private): saved island layouts `<island>_ver<N>.json` ([islandFiles](../architecture/island-editor/islandFiles.md)).
- `sprites` (public): uploaded sprite images and `index.json`.
