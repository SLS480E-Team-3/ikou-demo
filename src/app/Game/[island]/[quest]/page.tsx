import { notFound, redirect } from "next/navigation"
import QuestScene, { type QuestSceneProps } from "@/components/Game/scene/QuestScene"
import { adminClient } from "@/utils/supabase"
import { groupOf } from "@/components/Game/data/kosoado"
import { islandQuestType } from "@/utils/islands"

export default async function QuestPage({
    params,
}: {
    params: Promise<{ island: string, quest: string }>
}) {
    const { island, quest } = await params
    const islandId = Number(island)
    const questId = Number(quest)
    if (!Number.isInteger(islandId) || !Number.isInteger(questId)) notFound()

    const { data: full } = await adminClient().from('quests').select('*').eq('id', questId).maybeSingle()
    if (!full) notFound()
    const row = { id: full.id as number, island_id: full.island_id as number, title: full.title as string, reward_points: full.reward_points as number, kana: (typeof full.target === 'string' && full.target ? full.target : full.kana ?? null) as string | null }
    // kana: a string target set in the editor wins over the older kana column
    if (row.island_id !== islandId) redirect(`/Game/${row.island_id}/${row.id}`)
    // a quest opened under the wrong island (edited URL) goes to its real address

    const group = groupOf(full.target)
    const questType = (full.quest_type === 'matching' || full.quest_type === 'bridge') && group ? full.quest_type : full.quest_type === 'shoot' || full.quest_type === 'door' ? full.quest_type : islandQuestType(islandId)
    // quests.quest_type (set in /IslandEditor) is read for matching, bridge,
    // shoot and door only; every other type runs as dodge

    const props: QuestSceneProps = { islandId, quest: row, questType, group, timerMs: (full.timer_ms as number | null) ?? undefined }
    return <QuestScene {...props} />
}
// page: **login guard, island unlock check, user_quests start / resume write,
// cleared + tutorial rows read for the player** -> **the quest row only**,
// reason: auth removed, mechanism: cleared and tutorial-seen come from the
// browser (utils/progress.ts) inside QuestScene; admin client as on the
// island page (server-only, no user to pass RLS)
