---
type: Component
title: "verbs"
description: "The Left or Right quest's verb pool and run builder, copied from `../ikko`."
resource: src/components/Game/data/verbs.ts
tags: [quests, file-def]
generated: { by: claude-code, at: 2026-11-29T22:04:48-10:00 }
---

# verbs

- **Path:** `src/components/Game/data/verbs.ts`
- **Topic:** quests
- **Purpose:** The Left or Right quest's verb pool and run builder, copied from `../ikko`.

## Exports

### `VERBS`

14 `{ verb, romaji, en, pair? }`. `pair` is the verb whose meaning is the close decoy (eat/drink, go/come, …); 買う and 待つ have none. Each verb's clip is `public/dialog/ryuuko/<verb>.mp3`.

### `LR_QUESTIONS`, `LR_CLOSE_FROM`

A run is 10 questions; from index 5 on the decoy is the close one.

### `buildRun`

`() => Question[]`: 10 questions, no verb twice. Questions 1–5 get a far decoy, 6–10 the paired verb's meaning; the right door is left or right at random.

**Used in**

| Topic | File | Where |
| --- | --- | --- |
| quests | `src/components/Game/quests/leftRight/leftRightTraining.ts` | `useLeftRightTraining` (each run) |

### Types

`Verb`, `Side` (`'left' | 'right'`), `Question` (`{ verb, romaji, answer, decoy, correctSide }`).
