// DEV
import type { QuestKind } from "@/components/Game/quests/tutorial"
import type { KosoadoGroup } from "@/components/Game/data/kosoado"

export type DoorTarget = { answer: string[], decoys: string[] }
export type MatchingTarget = { group: KosoadoGroup }
export type QuestTarget = string | DoorTarget | MatchingTarget // target: **+ MatchingTarget**, mechanism: a matching quest stores its こそあど group
// what a quest tests (spec F-3): a kana for dodge (あ), answer + decoy words
// for door, a こそあど group for matching

export type EditorQuest = {
    id?: number,
    island_id: number,
    title: string,
    reward_points?: number,
    kana?: string | null,
    level?: string | null,
    quest_type?: QuestKind | null,
    target?: QuestTarget | null,
    timer_ms?: number | null, // timer_ms: **+**, reason: shorter timers for harder quests, mechanism: the matching / in-between pick timer in ms; null = the quest's default
}
// one quests row as the editor reads and writes it (snake_case = the db
// columns). id left out = not created yet

export const QUEST_TYPES: QuestKind[] = ['dodge', 'matching', 'bridge', 'door', 'original', 'shoot', 'particle'] // types: **+ bridge**, mechanism: the bridge quest runs in the demo with a こそあど group like matching // types: **+ matching**, mechanism: the こそあど quest (issue #8) runs in the demo
export const LEVELS = ['vocab', 'koSoADo', 'particles', 'basicPhrases'] // levels: **vocab, koSoADo, meaning** -> **issue #7's list**, reason: the level field is a selector now, mechanism: final is left out for now
// the choices offered in the quest form. Only dodge, shoot, matching, bridge and door run in this demo; the
// others are kept so a quest can already be set up for them
