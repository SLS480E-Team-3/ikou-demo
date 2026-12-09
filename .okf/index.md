---
okf_version: "0.2"
---

# Ikko!! demo knowledge

Types used: Overview, Component, Decision, Playbook, Dataset.

# Overview
* [Ikko!! demo (ikou-demo)](overview.md) - What the project is, who it is for, the stack, and where it stands

# Architecture
* [Source layout](architecture/source-layout.md) - Which folder holds what in src/, docs/ and public/, and where a new file goes
* [Mobile testing: /MobDev](architecture/mobile-testing.md) - How /MobDev and /MobDev/<ScreenType> show one screen full-screen on a real phone
* [Objects and background](architecture/objects-and-background.md) - How island scenes draw ground sections, borders, waves and objects, and which functions do it
* [Page relations](architecture/page-relations.md) - Which page redirects where
* [Quest tutorials (Hiroko)](architecture/quest-tutorials.md) - Hiroko's tutorial for each quest type
* [Quests and level-up](architecture/quests-and-levelup.md) - Per-island lesson plan, the quest types, reward points and player status

## Scenes
* [Scene: forest-island](architecture/scenes/forest-island.md) - Sections, props and build notes of the forest-island scene (built)
* [Scene: door room (hallway)](architecture/scenes/hallway.md) - Sections, props and build notes of the hallway scene (built)
* [Scene: landing page](architecture/scenes/landing.md) - The title screen at /: ocean, one floating NPC behind a wave band, the logo and Play, the 3 s sail into the island, and the unbuilt auth variant
* [Scene: library](architecture/scenes/library.md) - The library room (/Library): five bookshelves, the shelf prompt and modal, and the book pages /Library/<shelf>/<book>
* [Scene: kosoado-meadow (island 2)](architecture/scenes/kosoado-meadow.md) - Sections, props and build notes of the kosoado-meadow scene (built 2026-10-22 from reused sprites)
* [Scene: port-town (island 4)](architecture/scenes/port-town.md) - Sections, props and build notes of the port-town scene (built 2026-10-22 from reused sprites)
* [Scene: island travel (boat ride)](architecture/scenes/travel.md) - The island-to-island boat ride: two cuts in the leaving and arriving sea colors on prev / next (left to right going up, right to left going down) while the next island loads
* [Scene: tropical-island](architecture/scenes/tropical-island.md) - Sections, props and build notes of the tropical-island scene (built)
* [Scene: volcano (island 5, final-boss lair)](architecture/scenes/volcano.md) - Sections, props and build notes of the volcano scene (placeholder, built 2026-10-22 from ../ikko's volcano scene plus island 1's volcano props)

## Quest files
* [bridgeQuestIsland](architecture/quests/bridgeQuestIsland.md) - Screen shell of the bridge quest
* [bridgeTraining](architecture/quests/bridgeTraining.md) - Game logic of the bridge quest
* [inBetweenQuestIsland](architecture/quests/inBetweenQuestIsland.md) - Screen shell of the in-between quest (issue #12)
* [inBetweenTraining](architecture/quests/inBetweenTraining.md) - Game logic of the in-between quest (issue #12)
* [kosoado](architecture/quests/kosoado.md) - The four こそあど groups the matching quest targets (issue #8), with each word's romaji and English
* [leftRightQuestIsland](architecture/quests/leftRightQuestIsland.md) - Screen shell of the Left or Right (door) quest, copied from `../ikko`: the hallway room (scene), the word sign at the top, the hp bar and the…
* [leftRightTraining](architecture/quests/leftRightTraining.md) - Game logic of the Left or Right (door) quest, copied from `../ikko` (spec): a verb on the sign, walk into the door with its English meaning
* [matchingQuestIsland](architecture/quests/matchingQuestIsland.md) - Screen shell of the matching quest
* [matchingTraining](architecture/quests/matchingTraining.md) - Game logic of the matching quest (issue #8)
* [shootQuestIsland](architecture/quests/shootQuestIsland.md) - Screen shell of the shooting quest (copied from `../ikko`): a dojo 2x the screen wide (1x on a screen 768 px or wider, the web) and 1.5x tall,…
* [shootTraining](architecture/quests/shootTraining.md) - Game logic of the shooting quest (copied from `../ikko`): catch the target kana for bullets, shoot Ryuuko as she walks until her hp runs out
* [timerClock](architecture/quests/timerClock.md) - The quests' timer: a clock face (`public/img/timer-ui.png`, 35 px) with one hand (`timer-hand-ui.png`, 16 x 13) drawn 4x (140 px) at the screen's…
* [verbs](architecture/quests/verbs.md) - The Left or Right quest's verb pool and run builder, copied from `../ikko`

## Island files
* [islands](architecture/islands/islands.md) - the hand-written map (placed objects) of each island, 1–5
* [tiles](architecture/islands/tiles.md) - The tile path of a tile island (GitHub issue #6)

## Island editor files
* [api routes (IslandEditor)](architecture/island-editor/api-routes.md) - The editor's server endpoints
* [editor UI](architecture/island-editor/editor-ui.md) - The `/IslandEditor` page (all files are DEV)
* [islandFile](architecture/island-editor/islandFile.md) - The saved-island JSON format (`<island>_ver<N>.json`) and the conversions between it and what GameScene draws
* [islandFiles](architecture/island-editor/islandFiles.md) - Server-only reads and writes of saved island versions in the `island-editor` Supabase Storage bucket (admin client)
* [layoutNpcs](architecture/island-editor/layoutNpcs.md) - Turns a saved island's NPCs into the `NPCProps` GameScene draws, with the quest picked in the editor

## Mobile testing files
* [bubblePreview](architecture/mobile-testing/bubblePreview.md) - Dev preview of dialog bubbles (two entities + a translated NPC at 3x)
* [islandPreview](architecture/mobile-testing/islandPreview.md) - The no-login island screen of `/MobDev/GameScene` and MobileTester
* [page (MobDev)](architecture/mobile-testing/page.md) - The /MobDev list page and the /MobDev/<ScreenType> page route files
* [screenHost](architecture/mobile-testing/screenHost.md) - Client host that lazy-loads one screen and renders it full-screen with the URL settings
* [screenTypes](architecture/mobile-testing/screenTypes.md) - The list of `/MobDev/<ScreenType>` names, shared by the server pages and the client host

# Decisions
* [Group Game files by role: scene, quests, hud, data](decisions/game-folder-layout.md) - Why Game/Scene/ was split into scene/, quests/<type>/, hud/ and data/ on 2026-11-29
* [No accounts (auth removed)](decisions/no-accounts.md) - Why the game has no login since 2026-11-30, and where player progress lives instead
* [Demo scope](decisions/demo-scope.md) - What was kept from ../ikko and what was cut when the demo was made on 2026-10-22
* [Play as a Home Screen web app](decisions/home-screen-app.md) - Why the game runs as a Home Screen app (2026-10-23), how to install it, and the layout rules that follow

# Playbooks
* [Run and check](playbooks/run-and-check.md) - Install, run the dev server, type-check, build, and the env vars the app needs
* [Dialogs and voice](playbooks/dialogs-and-voice.md) - Creating an NPC voice, writing its dialog json, and generating the speech clips
* [Mobile testing manual](playbooks/mobile-testing-manual.md) - How to open any screen on your own phone through /MobDev, no login needed

# Data
* [Supabase schema](data/supabase-schema.md) - The tables and storage buckets the app uses, and which SQL file sets them up
