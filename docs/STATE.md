# State

Updated: 2026-12-09

## Done recently
- Boat ride direction + sea colors (2026-12-09, d764dcf, pushed): to a lower island (2 → 1) the ride goes right to left (`.back`); each cut uses the island's saved json water color (`fileSea`; cut 1 leaving, cut 2 arriving), and a late json waits on the leaving sea with no rider before cut 2. Checked 1 → 2 and 2 → 1 in the browser; not on a phone, and the late-json wait not watched.
- Bridge quest: no word greeting during the run (2026-12-09, 21b45ce, pushed): Ryuuko's screen-wide greeting (the current word) is off while the run plays (`noGreeting` in `bridgeNpcs`); the word stays in her small bubble and `ask()` plays its clip. Checked in /MobDev/QuestBridge; the clip not heard (muted).
- Landing holds until the island loads (2026-12-09, 7b8d513, pushed): Play preloads the island json (`islands/loadSaved.ts` `preloadSaved`) during the 3 s sail; if it is slower, the empty ocean stays until it arrives, and the game page uses the preloaded answer (no "loading…"). The boat ride already held on an empty sea. Checked in the browser with the API slowed; not on a phone.
- Player name tag lower (2026-12-09, fd8aeff, pushed): `NAME_DROP = 10` in `Entity/playerRenderer.tsx` pushes the name under the player clear of the dark tile edge. Checked on island 1 in the browser; not on a phone.
- TAP ME!! + role bubbles (2026-12-09, 3447cfc + 099cde1, pushed): a bobbing `HintBubble` (`Entity/hintBubble.tsx`) says TAP ME!! over the idle player on a tile path (hides during the ask, walks and the clear animation), and draws the NPC role tags (Start Quest / Instruction / Back to Island) under the NPCs, tail up, 5 px font. Checked on island 1 and its quest in the browser; not yet on a phone.
- Settings cog + modal (2026-12-09, 50febb2 + afd87e7, pushed): `hud/SettingsButton.tsx` at the top left of the island ("Back to Home" → `/`) and of every quest ("Back to Island"); tap or Esc opens, ✕ or Esc closes. Back to Island leaves without clearing the tile (cleared only when the quest ends on its own). Quest clock moved right (LEFT 16 → 68). Checked in the browser on island 1 (dodge quest); not on a phone or the other quest types; the sound toggle is in the modal (no mute button on the scene anymore, bafb173, pushed); Back to Island asks first while the quest is unfinished and leaves at once (tile cleared) once it is completed (`quests/questCleared.ts`, 0e6de1c, pushed; the unfinished path checked in the browser, the completed path not yet played); the game pauses while the modal is open (`scene/pause.ts`, 2a928f2, pushed; checked on island 1, not inside a running quest timer).
- Island travel boat ride (2026-12-09, e46da98, pushed): ◀ prev / next ▶ on `/MobDev/GameScene` play `TravelScene` (two left-to-right cuts in the leaving, then arriving island's sea color) while `loadSaved` fetches the next island; it opens on arrival with no second fetch. Side-view boat `public/img/boat-side.webp` from ikko's Nano Banana client + image_pixelizer. Preview at `/Dev/Travel` (`.okf/architecture/scenes/travel.md`). Checked in the browser (3 → 4) with stepped frames; not yet watched in real time on a phone.
- Tile quest ask zooms in (2026-12-09, cc92e6b, pushed): on a tile path the はい / いいえ ask zooms the camera to TALK_ZOOM on the player like an NPC talk, and restores the zoom when it closes (`askZoom` prop on GameScene, set by `useTileWalk`). Checked on island 1 at 800 px wide; not yet checked on a phone.
- Demo game = `/MobDev/GameScene` (2026-12-09, 9f23a77, pushed): `/Game/*` deleted (IslandScene with its side quest-link list, QuestScene, questComplete, utils/islands.ts). Landing Play and the library's ◀ go to `gameHref()` = `/MobDev/GameScene?island=<last island>`. Old `/Game/1` URLs now 404. Auth leftovers removed (`@supabase/ssr`, account SQL in `schema.ts`).
- Landing page (2026-12-02, issue #15): `/` is a title screen with the logo, Play and a floating NPC; Play sails right for 3 s, then opens the last island (`.okf/architecture/scenes/landing.md`). Not yet checked as a Home Screen app on a phone.
- Auth removed (2026-11-30): no accounts, every page open, progress in browser localStorage (`.okf/decisions/no-accounts.md`).
- Library (2026-11-30): book button on the island → `/Library` with 5 shelves, shelf modal, book pages (`.okf/architecture/scenes/library.md`). Shelf 5 content TBD.
- File structure refactor: `Game/Scene/` split into `scene/`, `quests/<type>/`, `hud/`, `data/` (see `.okf/decisions/game-folder-layout.md`).

## In progress
- Nothing half-done.

## Next
1. Check the Vercel redeploy (no side links, Play → `/MobDev/GameScene` with the hold, boat ride on prev / next) and the ride as a Home Screen app on a phone.
2. Plan each island's real quests in its GitHub issue ("Island 2" #2 … "Island 5" #5); they run placeholder dodge quests until then.

## Blockers / open questions
- No file-def exists for the dodge quest files or the shared `training.ts`.
