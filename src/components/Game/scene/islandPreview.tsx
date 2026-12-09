// DEV
'use client'

import { CSSProperties, useEffect, useRef, useState } from "react" // imports: **+ useRef**, mechanism: savedRef, see the load effect // imports: **useEffect commented out** -> **useEffect**, mechanism: loads the island's saved version (the BGM effect stays commented out) // imports: **useEffect** -> **commented out**, mechanism: its only use, the island BGM, is commented out
// import { ISLAND_BGM, playBgm } from "@/components/Game/Entity/voice" // music: **on** -> **commented out**, reason: BGM and quest clear / fail music turned off for now, mechanism: uncomment to bring it back
import GameScene, { ISLAND_COUNT, islandBg } from "@/components/Game/scene/gameScene"
import { ISLAND_MAPS } from "@/components/Game/islands"
import { BUBBLE_BG } from "@/components/Game/Entity/dialogBubble"
import { npcsForRow } from "@/components/Game/npcs/npcs"
import { DodgeQuestIsland } from "@/components/Game/quests/dodge/dodgeQuestIsland"
import { LeftRightQuestIsland } from "@/components/Game/quests/leftRight/leftRightQuestIsland" // imports: **+ LeftRightQuestIsland**, mechanism: saved-island quests with quest_type door
import { ShootQuestIsland } from "@/components/Game/quests/shoot/shootQuestIsland" // imports: **+ ShootQuestIsland**, mechanism: saved-island quests with quest_type shoot
import { BridgeQuestIsland } from "@/components/Game/quests/bridge/bridgeQuestIsland" // imports: **+ BridgeQuestIsland**, mechanism: saved-island quests with quest_type bridge
import { MatchingQuestIsland } from "@/components/Game/quests/matching/matchingQuestIsland" // imports: **+ MatchingQuestIsland, groupOf**, mechanism: a saved quest with a { group } target opens the matching quest
import { groupOf, type KosoadoGroup } from "@/components/Game/data/kosoado" // imports: **none** -> **DodgeQuestIsland**, mechanism: island 2's NPCs open the dodge quest, like QuestScene
import { ISLAND_NPCS } from "@/components/Game/npcs"
import { KANA_ROWS } from "@/components/Game/data/kana"
import { fileBg, registerSprites, type IslandFile } from "@/components/Game/islands/islandFile"
import { layoutNpcs, type LayoutQuest } from "@/components/Game/islands/layoutNpcs"
import { useTileWalk } from "@/components/Game/islands/tiles"
import NotificationButton from "@/components/Game/hud/NotificationButton" // imports: **none** -> **NotificationButton, LibraryButton**, mechanism: the preview shows IslandScene's top-left buttons too
import LibraryButton from "@/components/Game/hud/LibraryButton"
import SettingsButton, { type SettingsAction } from "@/components/Game/hud/SettingsButton" // imports: **+ SettingsButton**, mechanism: the cog at the top left of the island and the quest // imports: **+ SettingsAction**, mechanism: types backToIsland
import { isQuestCleared, setQuestCleared } from "@/components/Game/quests/questCleared" // imports: **+ questCleared**, mechanism: Back to Island asks only while the quest is unfinished
import { useRouter } from "next/navigation" // imports: **+ useRouter**, mechanism: the island's settings "Back to Home" pushes /
import { setLastIsland } from "@/utils/progress" // imports: **+ setLastIsland**, mechanism: see the effect under island
import TravelScene, { fileSea } from "@/components/Travel/TravelScene" // imports: **+ TravelScene**, mechanism: prev / next play the boat ride while the next island loads
import { loadSaved, takePreloaded, clearPreloaded, type Saved } from "@/components/Game/islands/loadSaved" // imports: **local loadSaved** -> **islands/loadSaved**, mechanism: the landing page preloads the start island during its sail
import { questDescription } from "@/components/Game/islands/questDescription" // imports: **+ questDescription**, mechanism: the tile's start bubble says what its quest teaches
// imports: **none** -> **islandFile, layoutNpcs, useTileWalk**, mechanism: /MobDev plays the island's saved <island>_ver<N>.json like /Game does
// MobileTester's 'game scene' page, moved here so /MobDev/GameScene?island=N can show it
// full-screen on a phone too

type QuestPick = { kana: string, group?: KosoadoGroup, timerMs?: number, shoot?: boolean, bridge?: boolean, door?: boolean } // pick: **+ door**, mechanism: quest_type door opens LeftRightQuestIsland // pick: **+ bridge**, mechanism: quest_type bridge with a group opens BridgeQuestIsland // pick: **+ shoot**, mechanism: quest_type shoot opens ShootQuestIsland // pick: **+ timerMs**, mechanism: the quest's timer_ms from the editor
// the quest a はい opens without login: the dodge quest with kana, or the
// matching quest when group is set

// Saved and loadSaved moved to islands/loadSaved.ts, so the landing page can preload the island

export default function IslandPreview({ sensitivity, start = 1, tint = false, ver }: { sensitivity?: number, start?: number, tint?: boolean, ver?: number }) { // props: **+ ver**, mechanism: ?ver=N opens that saved version of the start island (0 = the code's map); left out = the newest // props: **sensitivity, start** -> **+ tint**, reason: the page color around the scene stayed on the first island after next ▶, mechanism: tint is drawn here, where the current island is known // props: **sensitivity** -> **+ start, sensitivity optional**, mechanism: /MobDev/GameScene?island=N opens on island N; GameScene falls back to SENSITIVITY_DEF // props: **sensitivity** -> **+ start, sensitivity optional**, mechanism: /MobDev/GameScene?island=N opens on island N; GameScene falls back to SENSITIVITY_DEF
    const router = useRouter()
    const [island, setIsland] = useState(Math.min(ISLAND_COUNT, Math.max(1, start)))
    useEffect(() => { setLastIsland(island) }, [island])
    // remembers the island on screen, so the landing's Play and the
    // library's back (gameHref) return to it // initial: **1** -> **start, clamped to 1..ISLAND_COUNT**, mechanism: a bad ?island= still opens a real island
    const [row, setRow] = useState(0)
    // the kana row the NPCs offer (0 = あ–お): with no login there's no quest
    // progress, so the row buttons stand in for clearing a row
    const npcs = npcsForRow(ISLAND_NPCS[island] ?? [], row)
    const [inQuest, setInQuest] = useState<QuestPick | false>(false) // inQuest: **kana | false** -> **QuestPick | false**, mechanism: + the matching group // // inQuest: **boolean** -> **kana | false**, mechanism: holds the kana of the NPC whose quest was accepted
    const btn: CSSProperties = { padding: '8px 12px' }
    const [saved, setSaved] = useState<Saved | null>(() => takePreloaded(Math.min(ISLAND_COUNT, Math.max(1, start)), ver)) // initial: **null** -> **the landing's preload**, mechanism: Play loads the island during the sail, so the island opens with no "loading…" step
    useEffect(clearPreloaded, [])
    const [done, setDone] = useState<Record<string, string[]>>({})
    // cleared tile ids per island + ver, kept here because SavedIsland
    // unmounts while the quest island shows
    const pendingClear = useRef<{ key: string, id: string } | null>(null)
    const endQuest = (finished: boolean) => {
        const p = pendingClear.current
        pendingClear.current = null
        if (finished && p) setDone(d => { const l = d[p.key] ?? []; return l.includes(p.id) ? d : { ...d, [p.key]: [...l, p.id] } })
        setInQuest(false)
    }
    // a tile's はい parks its id in pendingClear instead of clearing it at
    // once; the quest's own onLeave (its end talk) calls endQuest(true) and
    // the tile is cleared, settings' "Back to Island" calls endQuest(false)
    // and drops it, so the island comes back as it was before the quest
    // (same tile, path still closed). A ref, not state: it only matters at
    // the moment the quest closes, and nothing renders from it
    useEffect(() => { setQuestCleared(false) }, [inQuest])
    // every quest opens (and the island comes back) with the cleared flag
    // off; the quest's setPhase('success') turns it on
    const backToIsland: SettingsAction = {
        label: 'Back to Island',
        onClick: () => endQuest(isQuestCleared()),
        confirm: () => isQuestCleared() ? undefined : 'By going back, you will lose all progress in this quest.',
    }
    // settings over a quest: a completed quest leaves at once and counts
    // (endQuest(true) clears its tile, like its own end talk); an unfinished
    // one asks first, and Go back drops it (endQuest(false))
    const savedRef = useRef(saved)
    savedRef.current = saved
    useEffect(() => {
        if (savedRef.current?.island === island) return
        let off = false
        loadSaved(island, island === start ? ver : undefined).then(s => { if (!off) setSaved(s) })
        return () => { off = true }
    }, [island, start, ver]) // load: **always on island change** -> **skipped when saved already holds this island**, mechanism: the boat ride (TravelScene) loads the next island and hands it over with the island change, so it isn't fetched twice
    const [travel, setTravel] = useState<{ from: number, to: number } | null>(null)
    const goTo = (to: number) => { if (to !== island && to >= 1 && to <= ISLAND_COUNT) setTravel({ from: island, to }) }
    // prev / next: **setIsland at once** -> **start the boat ride to that island**, mechanism: TravelScene shows below until it arrives
    const loaded = saved?.island === island ? saved : null
    // the saved version of the island on screen, loaded again on prev /
    // next (?ver only applies to the start island). loaded stays null until
    // this island's answer is in, since GameScene reads its bg once at mount
    // useEffect(() => {
    //     const url = inQuest ? undefined : ISLAND_BGM[island]
    //     return url ? playBgm(url) : undefined
    // }, [island, inQuest]) // music: **on** -> **commented out**, reason: BGM and quest clear / fail music turned off for now, mechanism: uncomment to bring it back
    // same island BGM as IslandScene: it loops while the island is shown and
    // stops for the quest island, like the real game leaving for a quest page.
    // Placed above the early return so the hook order never changes
    const pageTint = tint && <style>{`html, body { background-color: ${inQuest ? BUBBLE_BG : islandBg(island).color}; }`}</style>
    // with tint (full-screen /MobDev), paints the page behind the scene in the
    // current island's ground color, or the quest's cream while in a quest,
    // so Safari's strips above and below follow prev / next. Off in
    // MobileTester, where the page around the phone frame should stay as is
    if (travel) return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <TravelScene<Saved> key={`${travel.from}-${travel.to}`} from={travel.from} to={travel.to} tint={tint} fill
                fromSea={fileSea(loaded?.file)} seaOf={s => fileSea(s.file)} // sea: **the code's seaColor** -> **the saved files' water**, mechanism: cut 1 = the island on screen's lowest band, cut 2 = the loaded island's
                load={to => loadSaved(to, to === start ? ver : undefined)}
                onArrive={s => { if (s) setSaved(s); setIsland(travel.to); setTravel(null) }} />
        </div>
    )
    // the boat ride between islands: cut 1 in the leaving island's sea, cut
    // 2 in the next one's, while loadSaved fetches the next island's
    // versions, quests and newest json. On arrival the result goes straight
    // into saved, so the island opens without a "loading…" step. loadSaved
    // never throws (a failed request = the code's map + the red label), so s
    // is always set; the fallback just switches and lets the effect load
    if (inQuest) return (
        <div style={{ position: 'relative', width: '100%', height: '100%', background: BUBBLE_BG }}>
            {pageTint}
            {inQuest.group && inQuest.bridge ? <BridgeQuestIsland key={`quest-${island}`} group={inQuest.group} timerMs={inQuest.timerMs} sensitivity={sensitivity} onLeave={() => endQuest(true)} /> : inQuest.group ? <MatchingQuestIsland key={`quest-${island}`} group={inQuest.group} timerMs={inQuest.timerMs} sensitivity={sensitivity} onLeave={() => endQuest(true)} /> : inQuest.door ? <LeftRightQuestIsland key={`quest-${island}`} sensitivity={sensitivity} onLeave={() => endQuest(true)} /> : inQuest.shoot ? <ShootQuestIsland key={`quest-${island}`} kana={inQuest.kana} sensitivity={sensitivity} onLeave={() => endQuest(true)} /> : <DodgeQuestIsland key={`quest-${island}`} kana={inQuest.kana} sensitivity={sensitivity} onLeave={() => endQuest(true)} />} {/* scene: **dodge** -> **door when quest_type is door**, mechanism: QuestPick.door */} {/* scene: **dodge** -> **shoot when quest_type is shoot**, mechanism: QuestPick.shoot */} {/* scene: **matching for every group** -> **bridge when quest_type is bridge**, mechanism: QuestPick.bridge */} {/* scene: **dodge** -> **matching when the quest has a group**, mechanism: QuestPick.group */} {/* scene: **by islandQuestType** -> **DodgeQuestIsland**, mechanism: the demo ships island 1 only */}
            <div style={{ position: 'absolute', top: 'calc(var(--safe-top) + 16px)', left: 'calc(var(--safe-left) + 16px)', zIndex: 5 }}>
                <SettingsButton action={backToIsland} /> {/* action: **endQuest(false) at once** -> **backToIsland**, reason: an unfinished quest should ask before its progress is lost, and a finished one should count, mechanism: see backToIsland */} {/* onClick: **setInQuest(false)** -> **endQuest(false)**, reason: leaving through settings counted the tile as cleared, mechanism: endQuest(false) drops the pending tile instead of adding it to done */}
            </div>
            {/* settings: the cog at the quest's top left (the timer clock sits right of it, timerClock.tsx LEFT); "Back to Island" drops the quest like its own onLeave. zIndex 5 keeps it above the quests' flash / fade overlays (3-4) */}
            {/* <span style={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>quest island (from island {island})</span> */} {/* label: **shown** -> **commented out**, mechanism: hidden for now; uncomment to show which island the quest came from */}
        </div>
    )
    // Shuto's はい swaps in the Quest Island, Kaeru's はい swaps back to the
    // same island: the no-login stand-in for QuestScene's router.push
    const islandButtons = (
        <div style={{ position: 'absolute', bottom: 'calc(var(--safe-bottom) + 80px)', left: 16, right: 16, zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'none' }}>
            <button style={{ ...btn, pointerEvents: 'auto' }} disabled={island <= 1} onClick={() => goTo(island - 1)}>◀ prev</button>
            <span style={{ textAlign: 'center' }}>island {island}<br /><small>{!loaded ? 'loading…' : loaded.file ? `${island}_ver${loaded.ver}.json` : 'code (islands.ts)'}</small>{loaded?.error && <><br /><small style={{ color: '#c8302a' }}>load failed ({loaded.error})</small></>}</span> {/* label: **file or code** -> **+ load failed (...) in red**, mechanism: shown when loadSaved kept an error, under whichever version is playing */}
            <button style={{ ...btn, pointerEvents: 'auto' }} disabled={island >= ISLAND_COUNT} onClick={() => goTo(island + 1)}>next ▶</button>
        </div>
    )
    // the island switcher, shared by the saved and code views, with which
    // version is showing under the island number
    const hudButtons = (
        <div style={{ position: 'absolute', top: 'calc(var(--safe-top) + 16px)', left: 16, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SettingsButton action={{ label: 'Back to Home', onClick: () => router.push('/') }} /> {/* column: **notification, library** -> **settings first**, mechanism: the cog takes the top-left corner; "Back to Home" opens the landing page */}
            <NotificationButton />
            <LibraryButton href="/MobDev/Library" />
        </div>
    )
    // IslandScene's top-left column (notifications, library) without the
    // points / quest links; the library button opens the no-login
    // /MobDev/Library instead of the login-only /Library
    if (!loaded) return <div style={{ position: 'relative', width: '100%', height: '100%' }}>{pageTint}{islandButtons}</div>
    if (loaded.file) return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {pageTint}
            <SavedIsland key={`${island}-${loaded.ver}`} file={loaded.file} quests={loaded.quests} tint={tint} sensitivity={sensitivity} onQuest={setInQuest}
                done={done[`${island}-${loaded.ver}`] ?? []} onClear={id => { pendingClear.current = { key: `${island}-${loaded.ver}`, id } }} /> {/* onClear: **add to done at はい** -> **park in pendingClear**, reason: Back to Island completed the quest, mechanism: endQuest adds it to done only when the quest ends on its own */} {/* props: **+ done, onClear**, reason: cleared tiles were lost when the quest island replaced SavedIsland, mechanism: the list lives in IslandPreview, so coming back from the quest the tile is cleared and its clear animation plays */}
            {hudButtons} {/* hud: **none** -> **notification + library buttons**, mechanism: same column as IslandScene */}
            {islandButtons}
        </div>
    )
    // a saved version plays like /Game's IslandScene with a layout. The kana
    // row buttons are left out: its NPCs offer the quests picked in the editor
    return (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            {pageTint}
            <GameScene key={`${island}-${row}`} tintEdges={tint} sensitivity={sensitivity} bgProps={islandBg(island)} objects={ISLAND_MAPS[island] ?? []} npcs={npcs} onQuest={i => setInQuest({ kana: npcs[i]?.kana ?? 'あ' })} /> {/* npcs: **ISLAND_NPCS[island]** -> **npcsForRow(..., row)**, mechanism: kana and quest line follow the row; key: **island** -> **island-row**, mechanism: remounts GameScene so the new NPC lines show */} {/* onQuest: **setInQuest(true)** -> **setInQuest(npc kana)**, mechanism: the training targets the kana of the NPC that asked */} {/* onQuest: **alert** -> **setInQuest(true)**, mechanism: はい renders the Quest Island in place instead of only alerting */} {/* tintEdges: **none** -> **on**, reason: Safari's status-bar strip kept its load-time color while the camera moved, mechanism: GameScene sets the page background to the ground at the screen's top edge */}
            <div style={{ position: 'absolute', bottom: 'calc(var(--safe-bottom) + 128px)', left: 16, right: 16, zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', pointerEvents: 'none' }}>
                <button style={{ ...btn, pointerEvents: 'auto' }} disabled={row <= 0} onClick={() => setRow(r => Math.max(0, r - 1))}>◀ row</button>
                <span>{`row ${KANA_ROWS[row].join('')}`}</span> {/* label: **row only** -> **quest に / で / mix on island 3**, mechanism: same buttons, they step the particle quests there */}
                <button style={{ ...btn, pointerEvents: 'auto' }} disabled={row >= KANA_ROWS.length - 1} onClick={() => setRow(r => Math.min(KANA_ROWS.length - 1, r + 1))}>row ▶</button>
            </div>
            {/* bottom: **64** -> **safe-bottom + 128px**, reason: stays one line above the island buttons, which moved up, mechanism: same 48px gap as before */}
            {/* kana row switcher, one line above the island buttons: same
                layout, steps row through KANA_ROWS */}
            {hudButtons} {/* hud: **none** -> **notification + library buttons**, mechanism: same column as IslandScene */}
            {islandButtons} {/* buttons: **inline div** -> **islandButtons**, mechanism: shared with the saved view, now with the version label */}
            {/* bottom: **16** -> **safe-bottom + 80px**, reason: on iPhone Safari next ▶ sat under the floating URL bar and couldn't be tapped, mechanism: lifted clear of the bar (about 64px tall) plus the home-indicator inset (--safe-bottom, globals.css) */}
        </div>
    )
}
// island traversal without login: the same buttons /Game shows as links,
// but switching in place. key={island} remounts GameScene so the new
// bg color and spawn take effect (it reads them once at mount); islands
// without a map file get an empty field

function SavedIsland({ file, quests, tint, sensitivity, onQuest, done, onClear }: { file: IslandFile, quests: LayoutQuest[], tint: boolean, sensitivity?: number, onQuest: (q: QuestPick) => void, done: string[], onClear: (id: string) => void }) { // props: **+ done, onClear**, mechanism: see IslandPreview
    registerSprites(file.sprites)
    const npcs = layoutNpcs(file.npcs, quests)
    const tiles = file.tiles ?? []
    const pickOf = (id?: number): QuestPick => {
        const q = quests.find(x => x.id === id)
        return { kana: (typeof q?.target === 'string' && q.target) || q?.kana || 'あ', group: groupOf(q?.target), timerMs: q?.timer_ms ?? undefined, shoot: q?.quest_type === 'shoot', bridge: q?.quest_type === 'bridge', door: q?.quest_type === 'door' }
    } // kanaOf: **kana** -> **pickOf: kana + group**, mechanism: a { group } target opens the matching quest
    const tileWalk = useTileWalk(tiles, tiles.map(t => done.includes(t.id)), t => {
        onClear(t.id)
        onQuest(pickOf(t.questId))
    }, `mobdev-${file.islandId}-${file.ver}`, t => questDescription(quests.find(q => q.id === t.questId))) // args: **+ describe**, mechanism: same start-bubble description as IslandScene // done: **own state** -> **from IslandPreview**, mechanism: survives the quest island; seenKey: **+ mobdev-<island>-<ver>**, mechanism: the clear animation plays on the way back
    const tileMode = tiles.length > 0
    const bg = fileBg(file)
    return <GameScene tintEdges={tint} sensitivity={sensitivity} {...(tileMode && tileWalk.sceneProps)} bgProps={tileMode && tileWalk.spawn ? { ...bg, ...tileWalk.spawn } : bg}
        objects={file.objects} npcs={npcs} onQuest={i => onQuest(pickOf(npcs[i]?.quest?.id))} />
}
// a saved island, built the way IslandScene builds one (fileBg, uploaded
// sprites, layoutNpcs, tile mode). With no login, はい on a tile or NPC
// opens the dodge quest island with that quest's kana (its string target,
// else kana, else あ), and a tile's はい marks it cleared (onClear, kept in
// IslandPreview) so the path to the next tile opens, with its clear
// animation, when the quest island hands back
