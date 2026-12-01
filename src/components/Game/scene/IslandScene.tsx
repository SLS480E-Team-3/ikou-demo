'use client'

import Link from "next/link"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { setLastIsland, useProgress } from "@/utils/progress" // imports: **none** -> **useProgress, setLastIsland**, reason: auth removed, mechanism: cleared quests and the last island live in this browser // imports: **none** -> **useRouter**, mechanism: an NPC's はい opens the quest page
import GameScene, { ISLAND_COUNT, islandBg } from "./gameScene" // imports: **GameScene** -> **+ ISLAND_COUNT, islandBg**, mechanism: per-island bg color and the bounds for the prev/next links
import { ISLAND_MAPS } from "../islands"
import LibraryButton from "../hud/LibraryButton" // imports: **none** -> **LibraryButton**, mechanism: the book button under the notifications, opens /Library
import NotificationButton from "../hud/NotificationButton" // imports: **none** -> **NotificationButton**, mechanism: the top-left chat button and its modal
import { ISLAND_NPCS } from "../npcs"
import { npcsForRow } from "../npcs/npcs" // imports: **+ npcsForParticles, PARTICLE_STEPS** -> **npcsForRow**, mechanism: island 3 is not in the demo
import { KANA_ROWS } from "../data/kana"
import { fileBg, registerSprites, type IslandFile } from "../islands/islandFile" // imports: **none** -> **fileBg, registerSprites, IslandFile**, mechanism: a saved island from /IslandEditor
import { layoutNpcs } from "../islands/layoutNpcs"
import { useTileWalk } from "../islands/tiles" // imports: **none** -> **useTileWalk**, mechanism: a saved island with tiles plays as a tile path (issue #6)
import { questDescription } from "../islands/questDescription" // imports: **+ questDescription**, mechanism: the tile's start bubble says what its quest teaches
// import { useEffect } from "react" // imports: **useEffect** -> **commented out**, mechanism: its only use, the island BGM, is commented out
// import { ISLAND_BGM, playBgm } from "../Entity/voice" // music: **on** -> **commented out**, reason: BGM and quest clear / fail music turned off for now, mechanism: uncomment to bring it back
// imports: **none** -> **useEffect, ISLAND_BGM, playBgm**, mechanism: the island's looping BGM starts with the scene
// imports: **ISLAND_NPCS** -> **+ npcsForRow, KANA_ROWS**, mechanism: the NPCs are moved to the player's current kana row before the quests attach // imports: **none** -> **ISLAND_NPCS**, mechanism: the per-island NPC lists, looked up by id like the maps

export type IslandSceneProps = {
    islandId: number
    // points: **number** -> **removed**, reason: auth removed, mechanism: no account keeps points
    quests: { id: number, title: string, kana: string | null, target?: unknown, quest_type?: string | null, status?: 'done' | 'resume' }[] // quest: **+ quest_type**, mechanism: picks the tile's description // quest: **no kana** -> **+ kana**, mechanism: matched to NPCProps.kana // quest: **+ target**, mechanism: a saved island's NPC names its quest's kana target
    layout?: IslandFile
    // the newest version saved in /IslandEditor; left out = the code's map,
    // sections and kana-row NPCs
}
// everything the island page loaded, as plain data: the page (server) does
// the Supabase work and hands this over, the scene (client) only renders.
// status: 'done' = cleared, 'resume' = started and paused, none = not started

export default function IslandScene(props: IslandSceneProps) {
    const progress = useProgress()
    useEffect(() => { setLastIsland(props.islandId) }, [props.islandId])
    if (!progress) return <div style={{ width: '100%', height: '100lvh', background: props.layout ? fileBg(props.layout).color : islandBg(props.islandId).color }} />
    return <IslandBody {...props} cleared={progress.cleared} />
}
// loader: **none** -> **waits for the browser's progress, then renders the
// scene**, reason: auth removed, so cleared quests live in localStorage,
// mechanism: useProgress is undefined until mount; the tile path (useTileWalk)
// and GameScene read their start state once, so the body mounts only with the
// real cleared list. Opening an island makes it the one '/' returns to

function IslandBody({ islandId, quests: loaded, layout, cleared: clearedIds }: IslandSceneProps & { cleared: number[] }) { // props: **points, quests (with status)** -> **quests without status + cleared ids**, reason: auth removed, mechanism: status is set below from the cleared ids // props: **+ layout**, mechanism: a saved island replaces the code's map // props: **{ islandId: number }** -> **IslandSceneProps**, mechanism: the page passes points and the quest list along with the id, so the scene can draw them without its own queries
    const router = useRouter()
    const quests = loaded.map(q => ({ ...q, status: clearedIds.includes(q.id) ? 'done' as const : undefined }))
    // status: **from user_quests (done / resume)** -> **done when this browser
    // cleared it**, reason: auth removed, mechanism: the cleared ids from the loader
    // useEffect(() => {
    //     const url = ISLAND_BGM[islandId]
    //     return url ? playBgm(url) : undefined
    // }, [islandId]) // music: **on** -> **commented out**, reason: BGM and quest clear / fail music turned off for now, mechanism: uncomment to bring it back
    // the island's track loops while its scene is on screen; leaving (a quest
    // page, another island) runs the cleanup, which stops it
    const done = (k: string) => quests.some(q => q.kana === k && q.status === 'done')
    const firstOpen = KANA_ROWS.findIndex(r => !r.every(done))
    const row = firstOpen === -1 ? KANA_ROWS.length - 1 : firstOpen
    // the current kana row: the first one with a quest not yet done, so か–こ
    // open only once all of あ–お are cleared. With every row done the last
    // row stays, where each quest is done and no NPC offers one
    const base = npcsForRow(ISLAND_NPCS[islandId] ?? [], row)
    if (layout) registerSprites(layout.sprites)
    // uploaded sprites join the object catalog before GameScene looks them up
    const npcs = layout ? layoutNpcs(layout.npcs, quests) : base.map(n => { // npcs: **kana-row NPCs** -> **the saved NPCs when there is a layout**, mechanism: each saved NPC carries the quest id picked in the editor // source: **npcsForRow(...)** -> **base**, mechanism: island 3 uses npcsForParticles instead // npcs: **ISLAND_NPCS[islandId]** -> **npcsForRow(..., row)**, mechanism: each NPC's kana and quest line follow the current row, then the kana -> quest match below is unchanged
        const quest = quests.find(q => q.kana && q.kana === n.kana)
        return quest ? { ...n, quest } : { ...n, dialog: n.dialog?.filter(d => d.condition !== 'quest') }
    })
    // each NPC offers the quest with its own kana (Shuto あ, Jordi い, ...);
    // pickDialog skips the ask once that quest is done. An NPC with no
    // matching quest (other islands, or before the SQL) loses its 'quest'
    // entry, so it talks normally even though onQuest is always set
    const tiles = layout?.tiles ?? []
    const cleared = tiles.map(t => quests.some(q => q.id === t.questId && q.status === 'done'))
    const tileWalk = useTileWalk(tiles, cleared, t => { if (t.questId) router.push(`/Game/${islandId}/${t.questId}`) }, `game-${islandId}`, t => questDescription(quests.find(q => q.id === t.questId))) // args: **+ describe**, mechanism: the start bubble explains the tile's quest // args: **+ seenKey game-<island>**, mechanism: a tile cleared in a quest animates once on the way back
    const tileMode = tiles.length > 0
    const bg = layout ? fileBg(layout) : islandBg(islandId)
    // tile mode (issue #6): with tiles in the saved island, the player starts
    // on the first uncleared tile and taps tiles to walk; はい on a tile opens
    // its quest. A tile is cleared when its quest is done. Without tiles the
    // island stays free roam
    return (
        <div style={{ position: 'relative', width: '100%', height: '100lvh' }} data-island={islandId}> {/* wrapper: **<div>** -> **relative 100lvh div**, mechanism: GameScene fills 100% of its parent, so this box gives it the full screen height (lvh reaches under the mobile browser's floating URL bar), and position relative anchors the absolute quest list below */}
            <GameScene key={islandId} tintEdges {...(tileMode && tileWalk.sceneProps)} bgProps={tileMode && tileWalk.spawn ? { ...bg, ...tileWalk.spawn } : bg} objects={layout?.objects ?? ISLAND_MAPS[islandId] ?? []} npcs={npcs} onQuest={i => { const q = npcs[i]?.quest; if (q) router.push(`/Game/${islandId}/${q.id}`) }} /> {/* props: **bgProps only** -> **+ the tile sceneProps and the spawn on the player's tile in tile mode**, mechanism: onTap / walkPath / onArrive / renderWorld switch GameScene to tap-to-walk and draw the path; bgProps x / y is where GameScene spawns the player */} {/* onQuest: **island's first uncleared quest** -> **the talking NPC's quest**, mechanism: GameScene passes the NPC index, its quest id picks the URL */} {/* props: **no onQuest** -> **onQuest**, mechanism: はい pushes the same URL the quest links use, so the quest page's guards still apply */} {/* props: **no key, default bg** -> **key={islandId}, bgProps={islandBg(islandId)}**, mechanism: GameScene reads bgProps/player once at mount, so the key remounts it per island; islandBg swaps in that island's color */} {/* props: **objects** -> **+ npcs**, mechanism: island 1 gets ISLAND_1_NPC (5 food-talk NPCs); an island without an entry gets none */} {/* props: **none** -> **objects**, mechanism: looks the island's map file up by id; an island without one gets an empty field */} {/* tintEdges: **none** -> **on**, reason: Safari's status-bar strip kept its load-time color while the camera moved, mechanism: GameScene sets the page background to the ground at the screen's top edge */}
            <div style={{ position: 'absolute', top: 'calc(var(--safe-top) + 16px)', left: 16, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 8 }}> {/* top: **16** -> **safe-top + 16px**, reason: the Home Screen web app draws under a see-through status bar, mechanism: --safe-top (globals.css) is the clock / Dynamic Island inset there, 0 on desktop */}
                <NotificationButton /> {/* top-left: **points first** -> **notification button first**, mechanism: the column's first child sits at the corner, the points and quest links follow below it */}
                <LibraryButton /> {/* top-left: **notification, points** -> **+ library button under the notification button**, mechanism: same 44 px square, links to /Library */}
                {/* points: **shown** -> **removed**, reason: auth removed, mechanism: no account keeps points */}
                {quests.map(q => (
                    <Link key={q.id} href={`/Game/${islandId}/${q.id}`}>
                        {q.title}{q.status && ` (${q.status})`}
                    </Link>
                ))}
            </div>
            {/* placeholder quest list: one link per quest, tapping one starts
                it (or resumes a paused one) on /Game/[island]/[quest]. zIndex 2
                clears the scene's touch overlay (zIndex 1). Later the quests
                become things placed in the scene itself */}
            <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, zIndex: 2, display: 'flex', justifyContent: 'space-between', pointerEvents: 'none' }}>
                <span style={{ pointerEvents: 'auto' }}>{islandId > 1 && <Link href={`/Game/${islandId - 1}`}>◀ island {islandId - 1}</Link>}</span>
                <span style={{ pointerEvents: 'auto' }}>{islandId < ISLAND_COUNT && <Link href={`/Game/${islandId + 1}`}>island {islandId + 1} ▶</Link>}</span>
            </div>
            {/* island traversal: plain links to the neighbour island, shown
                only inside 1..ISLAND_COUNT. The page's existing lock check
                redirects a locked or missing island back home, so no extra
                logic here. The row itself ignores pointers so the joystick
                area between the two links stays usable */}
        </div>
    )
}
