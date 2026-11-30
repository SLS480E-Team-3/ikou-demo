---
type: Decision
title: "Group Game files by role: scene, quests, hud, data"
description: "Why Game/Scene/ was split into scene/, quests/<type>/, hud/ and data/ on 2026-11-29"
resource: src/components/Game/
tags: [layout, structure]
generated: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# Group Game files by role

**Decision (2026-11-29):** `src/components/Game/Scene/` is split by role. The result is in [Source layout](../architecture/source-layout.md).

- `scene/`: the scene shells.
- `quests/<type>/`: each quest's screen shell and game logic together; shared `training.ts` and `tutorial.ts` at `quests/`.
- `hud/`: timer, mute, key and sprint hints, quest-complete panel (`keyHintButton` came from `Entity/`, `questComplete` from `Game/`).
- `data/`: `kana.ts`, `kosoado.ts`, `verbs.ts`, which were loose in `Game/`.
- docs: specs in `docs/specs/`, SQL in `docs/sql/`.

**Why:** `Scene/` held 22 files of three kinds (scene shells, six quests' files, HUD widgets), so a quest's two files were not next to each other and shared pieces were hard to tell from quest-specific ones.

**Kept as is:** file names, and the `Entity/`, `Object/`, `islands/`, `npcs/`, `players/` folders. Renaming them to one casing was considered and left out to keep the diff small.
