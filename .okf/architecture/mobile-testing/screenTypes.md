---
type: Component
title: "screenTypes"
description: "The list of `/MobDev/<ScreenType>` names, shared by the server pages and the client host."
resource: src/app/MobDev/screenTypes.ts
tags: [mobile-testing, file-def]
generated: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# screenTypes

- **Path:** `src/app/MobDev/screenTypes.ts`
- **Topic:** mobile-testing
- **Purpose:** The list of `/MobDev/<ScreenType>` names, shared by the server pages and the client host.

## Exports

### `SCREEN_TYPES`

Readonly tuple of the screen-type names (QuestMatching added for issue #8, QuestInBetween for issue #12, QuestBridge for the bridge quest, QuestShoot for the shooting quest, QuestDoor for the Left or Right quest) (PascalCase).

**Used in**

| Topic | File | Where |
| --- | --- | --- |
| mobile-testing | `src/app/MobDev/page.tsx` | `MobDevList` (one link per name) |
| mobile-testing | `src/app/MobDev/[screen]/page.tsx` | `generateStaticParams` |

### `ScreenType`

Type: union of the `SCREEN_TYPES` strings.

**Used in**

| Topic | File | Where |
| --- | --- | --- |
| mobile-testing | `src/app/MobDev/[screen]/screenHost.tsx` | `SCREENS` keys, `ScreenHost` prop |
| mobile-testing | `src/app/MobDev/[screen]/page.tsx` | cast of `params.screen` |
