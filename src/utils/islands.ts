import type { QuestType } from '@/components/Game/quests/tutorial'

// firstIsland / homeIsland: **read islands / profiles for the logged-in player** -> **removed**, reason: auth removed, mechanism: every island is open and the last island is kept in the browser (utils/progress.ts)

export const islandQuestType = (_islandId: number): QuestType => 'dodge' // islands 2–5: **none** -> **dodge too**, mechanism: they have maps and NPCs now, but their own quest types are still planned in the "Island X" GitHub issues, so their placeholder quests run the dodge quest // types: **1 dodge, 2 door, 3 particle, else original** -> **always dodge**, mechanism: the demo ships island 1 only // types: **2 = dodge, 3 = door** -> **1 = dodge, 2 = door**, mechanism: the quests follow their scenes when the islands were renumbered (2 -> 1, 3 -> 2)
// which quest island an island's NPCs send the player to: island 1 runs the
// dodge quest (DodgeQuestIsland), island 2 the door quest, island 3 the
// particle quest (ParticleQuestIsland)
// (LeftRightQuestIsland), every other island the original catch
// quest (QuestIsland). Plain module, not tutorial.ts ('use client'), so the
// server quest page can call it to read the matching user_tutorials row
