---
type: Component
title: "Source layout"
description: "Which folder holds what in src/, docs/ and public/, and where a new file goes"
resource: src/
tags: [layout, structure]
generated: { by: claude-code, at: 2026-12-09T12:30:00-10:00 }
verified: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# Source layout

Why it is shaped this way: [Game folder layout](../decisions/game-folder-layout.md).

## src/
| Folder | Holds |
| --- | --- |
| `src/app/` | Next.js routes. Pages (server) do the checks and Supabase work, then hand props to the scenes. `api/` has the route handlers. See [Page relations](page-relations.md) |
| `src/components/Game/scene/` | Scene shells: `gameScene.tsx` (world, background, frame tick), `Scene.tsx`, `islandPreview.tsx` (the demo game, `/MobDev/GameScene`), `LibraryScene.tsx` + `libraryRoom.ts` ([library](scenes/library.md)) |
| `src/components/Game/quests/` | One folder per quest type (`bridge`, `dodge`, `inBetween`, `leftRight`, `matching`, `shoot`), each with `<name>QuestIsland.tsx` (screen shell) and `<name>Training.ts` (game logic). Shared: `training.ts`, `tutorial.ts` |
| `src/components/Game/hud/` | On-screen widgets: `timerClock`, `MuteButton` (sound row inside the settings modal), `sprintHint`, `keyHintButton`, `NotificationButton`, `LibraryButton`, `SettingsButton` (cog + modal with the sound toggle, Esc toggles, pauses the game via `scene/pause.ts`) |
| `src/components/Game/data/` | Word pools: `kana.ts`, `kosoado.ts`, `verbs.ts`, `library.ts` (shelves and books) |
| `src/components/Game/Entity/` | Player / NPC renderers, dialog bubble, voice playback |
| `src/components/Game/Object/` | Placed objects and their renderer: [Objects and background](objects-and-background.md) |
| `src/components/Game/islands/` | Island maps, the saved-island file format, tile paths |
| `src/components/Game/npcs/` | NPC scripts; each NPC's lines are one json in `npcs/dialogs/` ([Dialogs and voice](../playbooks/dialogs-and-voice.md)) |
| `src/components/Game/players/` | Player sprite definitions |
| `src/components/IslandEditor/` | The `/IslandEditor` dev tool ([editor UI](island-editor/editor-ui.md)) |
| `src/components/Landing/` | The title screen at `/`: `LandingScene.tsx` + `landing.module.css` ([landing page](scenes/landing.md)) |
| `src/components/CustomTags/` | Shared `button` / `input` |
| `src/utils/` | `progress.ts` (browser-only player progress, [no accounts](../decisions/no-accounts.md)), the Supabase admin client, schema types, island lookups, saved-island storage |

## docs/
| Path | Holds |
| --- | --- |
| `docs/specs/` | `*.spec.json` plans (source of truth for their feature) |
| `docs/sql/` | `SQL-query.md` (every query to run in Supabase, in order) and `supabase-setup.sql` (whole schema for a fresh project) |
| `docs/voice/` | yaml inputs for speech generation |
| `docs/STATE.md` | Where the work stands |

The guides, scene notes and per-file definitions that used to be in `docs/` live in this bundle (moved 2026-11-29).

## Other
- `public/`: `img/` (sprites, tiles, backgrounds), `dialog/<npc>/` (mp3 lines), `BGM/`, `_SFX/`, `fonts/`, `icons/`.
- `user-testing/`: questionnaire data and charts.
- `histories/`: session notes (archive).

## Where a new file goes
- New quest type `foo`: `quests/foo/fooQuestIsland.tsx` + `quests/foo/fooTraining.ts`, registered in `scene/islandPreview.tsx`.
- New overlay or control drawn over the scene: `hud/`.
- New vocabulary list: `data/`.
