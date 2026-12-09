---
type: Component
title: "timerClock"
description: "The quests' timer: a clock face (`public/img/timer-ui.png`, 35 px) with one hand (`timer-hand-ui.png`, 16 x 13) drawn 4x (140 px) at the screen's top left."
resource: src/components/Game/hud/timerClock.tsx
tags: [quests, file-def]
generated: { by: claude-code, at: 2026-12-09T15:00:00-10:00 }
---

# timerClock

- **Path:** `src/components/Game/hud/timerClock.tsx`
- **Topic:** quests
- **Purpose:** The quests' timer: a clock face (`public/img/timer-ui.png`, 35 px) with one hand (`timer-hand-ui.png`, 16 x 13) drawn 4x (140 px) at the screen's top left.

## Functions

### `TimerClock` (default export)

Draws the face and turns the hand around the face's center: at 12 o'clock when `frac` is 1, one full turn clockwise as it falls to 0, back at 12.

**Input**

| Name | Type | Meaning |
| --- | --- | --- |
| `frac` | `number` | time left, 1 (full) to 0; clamped |

**Output:** JSX (absolute, zIndex 2, `pointerEvents: none`, 68 px from the safe-area left and 16 px from its top; the settings cog (`hud/SettingsButton.tsx`, 44 px at 16, 16) holds the corner). **Side effects:** none.

The hand's art points 53.13 degrees clockwise from 12 (`HAND_DEG` turns it back) and pivots on the middle of its bottom-left square (`PIVOT`, art px 2.5, 10.5), which is placed on the face's center (17.5, 17.5).

**Used in**

| Topic | File | Where |
| --- | --- | --- |
| quests | `src/components/Game/quests/dodge/dodgeQuestIsland.tsx` | `Hud` (phases `play1` / `play2`) |
| quests | `src/components/Game/quests/shoot/shootQuestIsland.tsx` | `Hud` (phases `play1` / `play2`) |
| quests | `src/components/Game/quests/matching/matchingQuestIsland.tsx` | `Hud` (phase `play`) |
| quests | `src/components/Game/quests/inBetween/inBetweenQuestIsland.tsx` | `Hud` (phase `play`) |
| quests | `src/components/Game/quests/bridge/bridgeQuestIsland.tsx` | `Hud` (phase `play`) |

## Exports (layout)

`CLOCK_LEFT`, `CLOCK_TOP` (68, 16) and `CLOCK_SIZE` (140): the clock's box in css px from the safe-area top left.

| Topic | File | Where |
| --- | --- | --- |
| quests | `src/components/Game/quests/dodge/dodgeQuestIsland.tsx` | `Hud`: the catch counter right of the clock |
| quests | `src/components/Game/quests/shoot/shootQuestIsland.tsx` | `Hud`: the bullet stack under the clock |
