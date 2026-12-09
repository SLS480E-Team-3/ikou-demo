---
type: Component
title: "Scene: library"
description: "The library room (/Library): five bookshelves, the shelf prompt and modal, and the book pages /Library/<shelf>/<book>"
resource: src/components/Game/scene/LibraryScene.tsx
tags: [scene, library, routing]
generated: { by: claude-code, at: 2026-12-09T12:30:00-10:00 }
---

# Scene: library

- **Opened by:** the book button (`hud/LibraryButton.tsx`) under the notification button in the game's (`islandPreview`) top-left column. Links to `/MobDev/Library`.
- **Made by:** code only. Room geometry and sections in `scene/libraryRoom.ts`, the scene + prompt + shelf modal in `scene/LibraryScene.tsx`, the books in `data/library.ts`. Colors follow a reference picture (warm planks, green striped wallpaper, red-brown wood).
- **Status:** built 2026-11-30. Shelf 5 is "TBD" (no books).

## Room
616 x 884 world px (with border). Back wall 152 px (cap + green wallpaper + wainscot), solid side and near walls, plank floor 640 px. The player spawns in the middle of the floor (`spawnSpot`). Like the [door room](hallway.md), only the feet (8 px, `feetH`) hit walls, so the body walks over the shelves.

## Shelves
Five 72 x 128 cases stand in the solid back wall's face, 32 px apart (`shelfBoxes`), drawn by `renderWorld`: a name plaque and three rows of spines in the shelf's color.

| # | Shelf | Books |
|---|---|---|
| 1 | あいうえお | one per kana row (あ–は), an easy word for each kana |
| 2 | easy words | greetings, food, family, numbers, colors, animals |
| 3 | easy verbs | 5 themed verb books |
| 4 | grammar | は, です, の, を, に, か |
| 5 | TBD | none yet |

## Flow
1. Feet within `SHELF_REACH` (8 px) of the floor line under a shelf → prompt at the bottom, in the dialog bubble's style: 「name」のたなを みる？ / view the name shelf? with はい / いいえ.
2. はい → shelf modal (same backdrop/panel as `NotificationButton`): books as covers, 3 wide. いいえ, ✕ or the backdrop → no prompt again until the player steps off that shelf.
3. Tap a cover → its title and description, "read this book?" はい / いいえ.
4. はい → `/Library/<shelf id>/<book id>` (`src/app/Library/[shelf]/[book]/page.tsx`, server): header in the shelf color with ◀ back to `/Library?shelf=<id>` (the player spawns at that shelf with its modal open; `/Library` is a server page reading `searchParams`), then each line as Japanese, romaji, English and an optional note. Unknown ids → 404.

◀ in the room goes to `gameHref()` (`/MobDev/GameScene?island=<last island>`) on both `/Library` and `/MobDev/Library`.
