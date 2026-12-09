---
type: Component
title: "Scene: landing page"
description: "The title screen at /: ocean, one floating NPC behind a wave band, the logo and Play, the 3 s sail into the island, and the unbuilt auth variant"
resource: src/components/Landing/LandingScene.tsx
tags: [scene, landing, routing]
generated: { by: claude-code, at: 2026-12-09T15:00:00-10:00 }
verified: { by: claude-code, at: 2026-12-02T16:10:53-10:00 }
---

# Scene: landing page

- **Route:** `/` (`src/app/page.tsx` renders `LandingScene`). GitHub issue #15.
- **Made by:** `src/components/Landing/LandingScene.tsx` + `landing.module.css`. No images: CSS colors, the game's `EntityRenderer` body and the page fonts.
- **Status:** built 2026-12-02.

## Layers
One box, `100lvh`, nothing `position: fixed` ([Home Screen rules](../../decisions/home-screen-app.md)).

| z | Layer | What |
|---|---|---|
| 0 | Ocean | background `#5fa8d8` (island 4's harbor blue) |
| 1 | NPC | one block body (`EntityRenderer`, `plum`, drawn 4x = 96 x 160), its middle on the waterline (58% of the height) |
| 2 | Wave mask | band `#87ceeb` (island 1's ocean) from the waterline to the bottom, over the NPC's lower half |
| 3 | Logo + button | `行こう〜！` at 36% (white, `JapanesePF`), `Play` at 76% (dialog bubble look) |

## Motion
- **Bob:** the NPC moves 24 px up and back every 4 s in 4 px steps (one art pixel, same period as the islands' `WAVE_PERIOD`). The wave band moves 8 px on the same period, half a cycle behind.
- **Crests:** the band's top edge is a 32 px strip (`.wave::before`) repeating one pixel sine wave (128 px long, 8 px blocks, rounded crests and troughs) that slides left one block every 0.5 s.
- `prefers-reduced-motion`: no bob, no crest movement.

## Play
1. The logo and button fade out (0.6 s).
2. The NPC sails right, still bobbing, off the right edge in 3 s (`SAIL_MS`, matching the `.sail` transition).
3. At the tap, `preloadSaved(<last island>)` (`src/components/Game/islands/loadSaved.ts`) starts fetching the island's versions, quests and newest json.
4. `router.push(gameHref())` (`/MobDev/GameScene?island=<last island>`, island 1 on a first visit, from `src/utils/progress.ts`) runs once the 3 s sail is over **and** the json is in. If the json is slower, the ocean stays on screen with no NPC until it arrives. The game page takes the preloaded answer (`takePreloaded`), so the island opens with no "loading…" step.

## Auth variant (not built)
The original sketch for the bottom half: **logged out** = `log in` + `sign in` buttons, **logged in** = `play`. Not built, because the game has [no accounts](../../decisions/no-accounts.md); the page shows Play only. If accounts come back, the two buttons take the Play button's place when logged out.
