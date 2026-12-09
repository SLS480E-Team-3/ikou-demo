import { NextResponse } from 'next/server'
import { latestIslandFile } from '@/utils/islandFiles'

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    const id = Number((await params).id)
    if (!Number.isInteger(id)) return NextResponse.json({ error: 'bad island' }, { status: 400 })
    try {
        return NextResponse.json({ file: await latestIslandFile(id) })
    } catch (e) {
        return NextResponse.json({ error: (e as Error).message }, { status: 500 })
    }
}
// GET /api/island/<id> -> { file: IslandFile | null }: the newest saved
// island json (null = never saved). Read-only, for the game (TravelScene
// loads the next island during the boat ride); writes stay in the DEV
// /api/IslandEditor route
