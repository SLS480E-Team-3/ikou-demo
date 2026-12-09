// DEV
'use client'

import { ComponentType, useEffect } from "react" // imports: **ComponentType** -> **+ useEffect**, mechanism: GameScene redirects to /Game/<island>
import dynamic from "next/dynamic"
import { useRouter, useSearchParams } from "next/navigation"
import type { ScreenType } from "../screenTypes"
import { isKosoadoGroup } from "@/components/Game/data/kosoado"

type ScreenProps = { island: number, ver?: number, sensitivity?: number, group?: string, onLeave: () => void } // props: **+ group**, mechanism: ?group= picks QuestMatching's こそあど group // props: **+ ver**, mechanism: ?ver=N picks the saved island version GameScene shows

const Tint = ({ color }: { color: string }) => <style>{`html, body { background-color: ${color}; }`}</style>
// paints the page behind the scene, like Game/layout.tsx: Safari tints its
// status-bar strip and the area under its floating URL bar with the page
// background, which was white. The <style> unmounts with the screen, so the
// /MobDev list and form screens stay white

function ToGame({ island, ver }: ScreenProps) {
    const router = useRouter()
    useEffect(() => { router.replace(`/Game/${Math.max(1, island)}${ver === undefined ? '' : `?ver=${ver}`}`) }, [router, island, ver])
    return null
}
// /MobDev/GameScene?island=N&ver=M -> /Game/N?ver=M. replace, so Back from
// the island returns to the /MobDev list. ?sens is dropped: /Game uses
// SENSITIVITY_DEF

const SCREENS: Record<ScreenType, ComponentType<ScreenProps>> = {
    GameScene: ToGame,
    // GameScene: **islandPreview (a no-login copy of the island screen)** ->
    // **redirect to /Game/<island>?ver=N**, reason: auth removed, so the real
    // island page opens for anyone and a second island screen is not needed
    QuestDodge: dynamic(() => Promise.all([import("@/components/Game/quests/dodge/dodgeQuestIsland"), import("@/components/Game/Entity/dialogBubble")]).then(([m, { BUBBLE_BG }]) => {
        const C = m.DodgeQuestIsland
        return ({ sensitivity, onLeave }: ScreenProps) => <><Tint color={BUBBLE_BG} /><C sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }), // adapter: **quest only** -> **+ Tint BUBBLE_BG**, mechanism: the quest island's cream fills the strips Safari leaves around the page
    QuestShoot: dynamic(() => Promise.all([import("@/components/Game/quests/shoot/shootQuestIsland"), import("@/components/Game/Entity/dialogBubble")]).then(([m, { BUBBLE_BG }]) => {
        const C = m.ShootQuestIsland
        return ({ sensitivity, onLeave }: ScreenProps) => <><Tint color={BUBBLE_BG} /><C sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }),
    // QuestShoot: the shooting quest (copied from ../ikko), same adapter as QuestDodge
    QuestMatching: dynamic(() => Promise.all([import("@/components/Game/quests/matching/matchingQuestIsland"), import("@/components/Game/Entity/dialogBubble")]).then(([m, { BUBBLE_BG }]) => {
        const C = m.MatchingQuestIsland
        return ({ sensitivity, group, onLeave }: ScreenProps) => <><Tint color={BUBBLE_BG} /><C group={isKosoadoGroup(group) ? group : undefined} sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }), // group: **none (これ group)** -> **?group=pronoun|adnominal|adverb|naAdjective**, mechanism: a bad or missing value falls back to pronoun
    // QuestMatching: the matching quest prototype (issue #8), same adapter as QuestDodge
    QuestInBetween: dynamic(() => Promise.all([import("@/components/Game/quests/inBetween/inBetweenQuestIsland"), import("@/components/Game/Entity/dialogBubble")]).then(([m, { BUBBLE_BG }]) => {
        const C = m.InBetweenQuestIsland
        return ({ sensitivity, onLeave }: ScreenProps) => <><Tint color={BUBBLE_BG} /><C sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }),
    QuestBridge: dynamic(() => Promise.all([import("@/components/Game/quests/bridge/bridgeQuestIsland"), import("@/components/Game/Entity/dialogBubble")]).then(([m, { BUBBLE_BG }]) => {
        const C = m.BridgeQuestIsland
        return ({ sensitivity, group, onLeave }: ScreenProps) => <><Tint color={BUBBLE_BG} /><C group={isKosoadoGroup(group) ? group : undefined} sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }),
    QuestDoor: dynamic(() => Promise.all([import("@/components/Game/quests/leftRight/leftRightQuestIsland"), import("@/components/Game/scene/gameScene")]).then(([m, { DOJO_WALL }]) => {
        const C = m.LeftRightQuestIsland
        return ({ sensitivity, onLeave }: ScreenProps) => <><Tint color={DOJO_WALL} /><C sensitivity={sensitivity} onLeave={onLeave} /></>
    }), { ssr: false }),
    // QuestDoor: the Left or Right quest (copied from ../ikko); Tint is the wall brown its shell fills the screen with
    // QuestBridge: the bridge quest (draw a bridge over the spikes to the right meaning), ?group= like QuestMatching
    // QuestInBetween: the in-between test quest (issue #12, 私は＿さかながすき), same adapter as QuestDodge
    // SignUp, LogIn, InfoRecovery, EditInfo: **form screens** -> **removed**, reason: auth removed
    DialogBubble: dynamic(() => import("@/components/Game/Entity/bubblePreview"), { ssr: false }),
    Library: dynamic(() => Promise.all([import("@/components/Game/scene/LibraryScene"), import("@/components/Game/scene/libraryRoom")]).then(([m, { LIB_WOOD }]) => {
        const C = m.default
        return ({ sensitivity }: ScreenProps) => <><Tint color={LIB_WOOD} /><C sensitivity={sensitivity} /></>
    }), { ssr: false }), // onLeave: **back to the /MobDev list** -> **LibraryScene's own back (gameHref)**, reason: every path from the library returns to the game (/Game/<last island>)
    // Library: the library room (LibraryScene), ◀ back to the /MobDev list; a book's はい still opens /Library/<shelf>/<book>
}
// one next/dynamic per screen type: each import() is its own chunk, and a
// chunk is only fetched when its entry renders, so a phone on
// /MobDev/QuestDoor downloads the door quest and nothing else. ssr: false =
// browser-only render (random NPC spots, audio), which replaces
// MobileTester's mounted flag. The quest/island adapters map the shared
// ScreenProps onto each component's own props; form pages take none

const toNum = (v: string | null) => v === null || v === '' || isNaN(Number(v)) ? undefined : Number(v)

export default function ScreenHost({ screen }: { screen: ScreenType }) {
    const router = useRouter()
    const query = useSearchParams()
    const Screen = SCREENS[screen]
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100lvh', overflow: 'auto' }}> {/* wrapper: **position fixed, inset 0** -> **absolute, 100lvh**, reason: iOS 26 Safari froze its status-bar / URL-bar colors on a fixed element touching the screen edges, mechanism: not fixed, so Safari tints the status bar from the live body background (GameScene tintEdges); 100lvh like /Game's IslandScene runs the scene under the glass URL bar so the bar shows the scene itself */} {/* wrapper: **width 100%, height 100lvh** -> **position fixed, inset 0**, reason: lvh is taller than what Safari shows, so the bottom of the scene (island buttons) sat under the floating URL bar, mechanism: a fixed box pinned to all 4 edges is exactly the visible viewport and resizes with the bars, no vh units; overflow auto lets a form taller than the screen scroll inside it */}
            <Screen
                island={Math.trunc(toNum(query.get('island')) ?? 1)}
                ver={toNum(query.get('ver'))}
                sensitivity={toNum(query.get('sens'))}
                group={query.get('group') ?? undefined}
                onLeave={() => router.push('/MobDev')}
            />
        </div>
    )
}
// full-screen host for one screen. ?island=N (default 1; a missing island is
// /Game's 404) and ?sens=X (missing or not a number = undefined, so
// the scene uses SENSITIVITY_DEF). onLeave (Elena's はい on a quest) goes back
// to the /MobDev list. The fixed inset-0 wrapper gives the scene exactly the
// visible screen; Tint fills whatever Safari draws around it
