import { notFound, redirect } from "next/navigation"
import QuestScene, { type QuestSceneProps } from "@/components/Game/scene/QuestScene"
import { adminClient, serverClient } from "@/utils/supabase"
import { groupOf } from "@/components/Game/data/kosoado" // imports: **+ groupOf**, mechanism: a matching quest's target group
import { islandQuestType } from "@/utils/islands" // imports: **none** -> **islandQuestType**, mechanism: which quest type this island runs

export default async function QuestPage({ // name: **QuestScene** -> **QuestPage**, mechanism: frees the name for the imported QuestScene component this page now renders
    params,
}: {
    params: Promise<{ island: string, quest: string }>
}) {
    const { island, quest } = await params
    const islandId = Number(island)
    const questId = Number(quest)
    if (!Number.isInteger(islandId) || !Number.isInteger(questId)) notFound()

    const supabase = await serverClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/LogIn')

    const { data: full } = await supabase.from('quests')
        .select('*').eq('id', questId).maybeSingle() // select: **id, island_id, title, reward_points, kana** -> **\***, mechanism: + quest_type / target from /IslandEditor when those columns exist
    if (!full) notFound()
    const row = { id: full.id as number, island_id: full.island_id as number, title: full.title as string, reward_points: full.reward_points as number, kana: (typeof full.target === 'string' && full.target ? full.target : full.kana ?? null) as string | null }
    // kana: a string target set in the editor wins over the older kana column
    if (row.island_id !== islandId) redirect(`/Game/${row.island_id}/${row.id}`)
    // loads this one quest only -- the reason quests get their own route.
    // A quest opened under the wrong island (edited URL) is sent to its
    // real address, which then runs the lock check below for that island

    const { data: progress } = await supabase.from('user_islands')
        .select('unlocked_at').eq('user_id', user.id).eq('island_id', islandId).maybeSingle()
    if (!progress?.unlocked_at) redirect(`/Game/${islandId}`)
    // a quest on a locked island can't be started; the island page then
    // redirects on to the player's own island

    await adminClient().from('user_quests').upsert(
        { user_id: user.id, quest_id: questId, updated_at: new Date().toISOString() },
        { onConflict: 'user_id,quest_id' },
    )
    const { data: mine } = await supabase.from('user_quests')
        .select('completed_at').eq('quest_id', questId).maybeSingle()
    // start and resume are the same write: the first visit inserts the row
    // (started_at defaults to now()), later visits only bump updated_at, so
    // started_at and completed_at are kept. Admin client because
    // user_quests has no write policies; the read goes back through RLS

    const group = groupOf(full.target)
    const questType = (full.quest_type === 'matching' || full.quest_type === 'bridge') && group ? full.quest_type : full.quest_type === 'shoot' || full.quest_type === 'door' ? full.quest_type : islandQuestType(islandId) // questType: **+ door**, mechanism: QuestScene runs LeftRightQuestIsland and the tutorial row is saved as 'door' // questType: **+ bridge with a { group }**, mechanism: QuestScene runs BridgeQuestIsland and the tutorial row is saved as 'bridge' // questType: **matching or dodge** -> **+ shoot when the row says so**, mechanism: QuestScene runs ShootQuestIsland and the tutorial row is saved as 'shoot' // questType: **always islandQuestType** -> **matching when the row says so**, reason: the こそあど matching quests (issue #8), mechanism: quest_type matching with a { group } target runs MatchingQuestIsland; everything else stays dodge
    // quests.quest_type (set in /IslandEditor) is read for matching, bridge,
    // shoot and door only; every other type runs (and saves its tutorial row) as dodge
    const { data: tutorial } = await supabase.from('user_tutorials')
        .select('quest_type').eq('user_id', user.id).eq('quest_type', questType).maybeSingle() // quest_type: **'original'** -> **islandQuestType(islandId)**, mechanism: island 2 runs the dodge quest, so its tutorial row is 'dodge'
    // has Hiroko already asked this player about this quest type's tutorial?
    // Read through RLS (select policy: own rows only)

    const props: QuestSceneProps = { islandId, quest: row, cleared: !!mine?.completed_at, tutorialSeen: !!tutorial, questType, group, timerMs: (full.timer_ms as number | null) ?? undefined } // props: **no questType** -> **+ questType**, mechanism: QuestScene picks QuestIsland or DodgeQuestIsland from it // props: **no tutorialSeen** -> **+ tutorialSeen**, mechanism: a row in user_tutorials means she already asked, so QuestScene skips the question
    // props: **+ timerMs**, mechanism: quests.timer_ms from /IslandEditor; null = the quest's default timer
    return <QuestScene {...props} /> // render: **inline JSX** -> **<QuestScene>**, mechanism: the page keeps the guards and the start/resume write; QuestScene ('use client') gets the quest and cleared flag as plain props and draws them
}
