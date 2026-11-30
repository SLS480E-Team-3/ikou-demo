'use client'

import { CSSProperties, ReactNode, useEffect, useReducer, useRef, useState } from "react"
import TimerClock, { CLOCK_LEFT, CLOCK_SIZE, CLOCK_TOP } from "../../hud/timerClock" // imports: **+ CLOCK_LEFT, CLOCK_SIZE, CLOCK_TOP**, mechanism: the counter sits right of the clock
import GameScene, { questBg } from "../../scene/gameScene"
import SprintHint from "../../hud/sprintHint"
import { TrainingHud, useQuestZoom } from "../training"
import { PLAYER_GAP, center, useDodgeTraining } from "./dodgeTraining"
import { replayNpcs } from "../../npcs/npcs" // import: **questIslandNpcs** -> **replayNpcs**, mechanism: the same cast, with Ryuuko's three-choice level-up offer (level1-clear-again)
import { BUBBLE_BG, BUBBLE_BOARDER, BUBBLE_BORDER_W } from "../../Entity/dialogBubble"
import { stopBgm /* , QUEST_BGM, playBgm */ } from "../../Entity/voice"
import { HIROKO_DX, useMergedTalk, useTutorial, type TutorialProps } from "../tutorial"
// Hiroko's quest tutorial (tutorial.ts): her NPC, her choice / talk-end
// handlers and her talk request for this quest type
// a copy of questIsland.tsx for the dodging quest: a square island, Ryuuko
// and Elena at its center, no wall. questIsland.tsx itself is untouched

const TIMER_H = 8
const HP_H = TIMER_H * 3
const HP_BOTTOM = 40
const HP_COLOR = '#ff8a8a'
const FLASH_MS = 300
const FLASH_OPACITY = 0.6
const COUNTER_GAP = 8
const COUNTER_FONT = 28
// same HUD sizes / colors / damage flash as questIsland.tsx (copied, since
// that file doesn't export them). COUNTER_GAP / COUNTER_FONT: css px between
// the clock and the catch counter, and the counter's text size

function Bar({ frac, color, style }: { frac: number, color: string, style: CSSProperties }) {
    return (
        <div style={{ position: 'absolute', zIndex: 2, boxSizing: 'border-box', border: `${BUBBLE_BORDER_W}px solid ${BUBBLE_BOARDER}`, background: BUBBLE_BG, pointerEvents: 'none', ...style }}>
            <div style={{ width: `${frac * 100}%`, height: '100%', background: color }} />
        </div>
    )
}
// bordered track with a left-anchored fill, as in questIsland.tsx

function Hud({ getHud, run }: { getHud: () => TrainingHud, run: boolean }) { // props: **+ run**, mechanism: the clock shows for the whole level, also between hp hits
    const [, force] = useReducer((n: number) => n + 1, 0)
    useEffect(() => {
        let raf = requestAnimationFrame(function loop() { force(); raf = requestAnimationFrame(loop) })
        return () => cancelAnimationFrame(raf)
    }, [])
    const hud = getHud()
    const flash = FLASH_OPACITY * Math.max(0, 1 - (performance.now() - hud.hurtAt) / FLASH_MS)
    const overlay = flash > 0 && <div style={{ position: 'absolute', inset: 0, zIndex: 3, background: HP_COLOR, opacity: flash, pointerEvents: 'none' }} />
    return (
        <>
            {overlay}
            {run && <TimerClock frac={hud.timeFrac} />}
            {run && <div style={{ position: 'absolute', zIndex: 2, left: `calc(var(--safe-left) + ${CLOCK_LEFT + CLOCK_SIZE + COUNTER_GAP}px)`, top: `calc(var(--safe-top) + ${CLOCK_TOP + CLOCK_SIZE / 2}px)`, transform: 'translateY(-50%)', padding: '4px 10px', boxSizing: 'border-box', border: `${BUBBLE_BORDER_W}px solid ${BUBBLE_BOARDER}`, background: BUBBLE_BG, color: BUBBLE_BOARDER, fontSize: COUNTER_FONT, lineHeight: 1, pointerEvents: 'none' }}>{hud.current}/{hud.quota}</div>}
            {/* counter: **name tag over the player** -> **box right of the clock**, reason: the progress text sat on the player, mechanism: current / quota from getHud() in a dialog-bubble box, vertically centered on the clock, shown for the whole level like the clock */} {/* timer: **cyan strip** -> **TimerClock at the top left**, reason: new timer art, mechanism: shown for the whole level (run); hud.playing still gates the hp bar */}
            {hud.playing && <Bar frac={hud.hp / hud.maxHP} color={HP_COLOR} style={{ bottom: `calc(var(--safe-bottom) + ${HP_BOTTOM}px)`, left: '5%', width: '90%', height: HP_H }} />} {/* bottom: **HP_BOTTOM** -> **safe-bottom + HP_BOTTOM**, reason: same, for the home indicator */}
        </>
    )
}
// questIsland.tsx's HUD: its own rAF re-reads getHud() each frame for the
// damage flash, the timer clock (top left, the whole level) and the hp bar

function Training({ w, h, onLeave, kana, sensitivity, tutorial, children }: { w: number, h: number, onLeave: () => void, kana?: string, sensitivity?: number, tutorial?: TutorialProps, children?: ReactNode }) { // props: **no tutorial** -> **tutorial?**, mechanism: passed on to useTutorial (seen / onSeen); undefined = no account, so Hiroko asks every time
    const t = useDodgeTraining({ w, h, onLeave, kana })
    const tut = useTutorial('dodge', t.phase === 'intro', tutorial)
    const talk = useMergedTalk(t.talkRequest, tut.talkRequest)
    const zoomRequest = useQuestZoom(t.phase === 'play1' || t.phase === 'play2')
    // zoom out to QUEST_ZOOM (0.55) when a run starts
    // Hiroko's tutorial is live only in 'intro'; talk is the one talkRequest
    // GameScene gets (the training's or Hiroko's, whichever changed last).
    // Both hooks run at the top level, never inside the JSX
    const c = center(w, h)
    const npcs = replayNpcs(w, h, t.phase, t.getHud().target, t.failedLevel).map(n => ({ ...n, ent: { ...n.ent, y: c.y } })) // cast: **questIslandNpcs** -> **replayNpcs**, reason: between level 1 and 2 the player is also asked whether to do level 1 again, mechanism: in levelUp / break Ryuuko's choices are はい / もういちど / いいえ // args: **(w, h, phase)** -> **+ getHud().target**, mechanism: the level target kana, so Ryuuko's intro names it // args: **no failedLevel** -> **+ t.failedLevel**, mechanism: the lost level picks Ryuuko's and Elena's level<N>-fail lines
    // the shared cast moved to the center row: a shallow copy of each ent
    // with y = h / 2, so npcs.ts keeps its throwSpot y for the other quests.
    // x is untouched, so Ryuuko stays at w / 2 (+40 in fail) and Elena beside her
    const cast = t.phase === 'intro' ? [...npcs, tut.hiroko((npcs[0].ent.x ?? 0) + HIROKO_DX, npcs[0].ent.y ?? 0)] : npcs
    // intro only: Hiroko appended as index 1 (HIROKO), HIROKO_DX px right of
    // Ryuuko on her remapped center-row y; Elena is never out in 'intro'
    // const bgm = t.phase === 'success' || t.phase === 'again' ? QUEST_BGM.clear : t.phase === 'fail' ? QUEST_BGM.fail : undefined
    // useEffect(() => bgm ? playBgm(bgm) : undefined, [bgm]) // music: **on** -> **commented out**, reason: BGM and quest clear / fail music turned off for now, mechanism: uncomment to bring it back
    return (
        <>
            <GameScene tintEdges={BUBBLE_BG} /* tintEdges: **none** -> **BUBBLE_BG**, reason: the status bar showed the /Game green or a fixed Tint over the quest (issue #13), mechanism: GameScene paints the page with the ground color at the screen top, or this cream while the top row is above the room */ bgProps={{ ...questBg(w, h), y: c.y + PLAYER_GAP }} npcs={cast} onChoice={(n, c) => tut.onChoice(n, c) || t.onChoice(n, c)} onTalkEnd={n => tut.onTalkEnd(n) || t.onTalkEnd(n)} onTick={t.onTick} renderWorld={t.renderWorld} talkRequest={talk} moveRequest={t.moveRequest} sensitivity={sensitivity} zoomRequest={zoomRequest} fitWhole /> {/* playerLabel: **t.playerLabel (current/quota)** -> **none**, mechanism: the tag shows the player's name again; the count moved next to the timer (Hud) */} {/* fitWhole: **off** -> **on**, reason: zoom out until the entire dojo can be seen, mechanism: GameScene's zoom-out floor becomes the whole-dojo fit */} {/* props: **npcs, t.onChoice, t.onTalkEnd, t.talkRequest** -> **cast with Hiroko, tut handlers first, merged talk**, mechanism: tut.onChoice / onTalkEnd return true when the event was Hiroko's, so || skips the training's (which would read npc 1 as Elena); talk carries whichever request changed last */}
            <Hud getHud={t.getHud} run={t.phase === 'play1' || t.phase === 'play2'} />
            {(t.phase === 'play1' || t.phase === 'play2') && <SprintHint />} {/* hint: **none** -> **Shift sprint hint while playing**, reason: testers didn't know Shift moves at max speed, mechanism: SprintHint (bottom right, hidden on touch) mounts only during the run */}
            {(t.phase === 'success' || t.phase === 'again') && children}
        </>
    )
}
// questIsland.tsx's Training on useDodgeTraining. No wallY is passed, so the
// player can walk anywhere; bgProps.y (the player's spawn / camera start) is
// PLAYER_GAP below Ryuuko instead of questBg's tall-island default

export function DodgeQuestIsland({ onLeave, kana, sensitivity, tutorial, children }: { onLeave: () => void, kana?: string, sensitivity?: number, tutorial?: TutorialProps, children?: ReactNode }) { // props: **no tutorial** -> **tutorial?**, mechanism: passed through Training to useTutorial
    const boxRef = useRef<HTMLDivElement>(null)
    const [size, setSize] = useState<{ w: number, h: number }>()
    useEffect(() => { stopBgm() }, [])
    useEffect(() => {
        const box = boxRef.current
        const h = Math.round(box?.clientHeight || window.innerHeight)
        setSize({ w: h, h })
    }, [])
    return (
        <div ref={boxRef} style={{ position: 'relative', width: '100%', height: '100%', background: BUBBLE_BG }}>
            {size && <Training w={size.w} h={size.h} onLeave={onLeave} kana={kana} sensitivity={sensitivity} tutorial={tutorial}>{children}</Training>} {/* props: **no tutorial** -> **tutorial**, mechanism: Hiroko's seen / onSeen reach useTutorial */}
        </div>
    )
}
// same shell as QuestIsland (stops any island BGM, measures the box once
// after mount), but the island is square: both sides are the screen height
