import { notFound } from "next/navigation"
import IslandScene, { type IslandSceneProps } from "@/components/Game/scene/IslandScene"
import { adminClient } from "@/utils/supabase"
import { latestIslandFile } from "@/utils/islandFiles"

export default async function GameLevel({
    params,
}: {
    params: Promise<{ island: string }>
}) {
    const { island } = await params
    const islandId = Number(island)
    if (!Number.isInteger(islandId)) notFound()
    // /Game/abc -> 404 instead of a query with NaN

    const db = adminClient()
    const { data: exists } = await db.from('islands').select('id').eq('id', islandId).maybeSingle()
    if (!exists) notFound()
    // every island is open (no accounts, so nothing to unlock); an id with
    // no islands row is a 404

    const { data: rows } = await db.from('quests').select('*').eq('island_id', islandId).order('id')
    const quests = (rows ?? []).map(q => ({ id: q.id as number, title: q.title as string, kana: (q.kana ?? null) as string | null, target: q.target, quest_type: (q.quest_type ?? null) as string | null }))
    // this island's quests ('*' keeps working before the editor's target /
    // quest_type columns exist). Admin client: server-only, and with no
    // logged-in user the publishable key may not pass the quests RLS

    const props: IslandSceneProps = {
        islandId,
        quests,
        layout: await latestIslandFile(islandId).catch(() => null) ?? undefined,
    }
    return <IslandScene {...props} />
}
// page: **guarded by login, unlock check, last_island_id + per-player quest
// status from Supabase** -> **open to anyone, quests + saved layout only**,
// reason: auth removed, mechanism: which quests are cleared now lives in the
// browser (utils/progress.ts) and IslandScene merges it in after mount; the
// page (server) still loads the shared data, the scene (client) renders
