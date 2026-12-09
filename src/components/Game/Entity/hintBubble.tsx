'use client'

import { BUBBLE_BG, BUBBLE_BOARDER, BUBBLE_BORDER_W, BUBBLE_SHADOW, SEAM, TAIL, TAIL_INNER, triangle } from "./dialogBubble"

const BOB_PX = 4 // world px the bubble rises at the top of its bob
const BOB_MS = 900
const KEYFRAMES = `
@keyframes hint-bob-up { 0%, 100% { transform: translate(-50%, -100%) } 50% { transform: translate(-50%, calc(-100% - ${BOB_PX}px)) } }
@keyframes hint-bob-down { 0%, 100% { transform: translate(-50%, 0) } 50% { transform: translate(-50%, ${BOB_PX}px) } }`
// one keyframe per side, each keeping its own centering transform (-50% x;
// -100% y for the bubble above its anchor, 0 below it) while it moves.
// Above bobs up, below bobs down: away from the thing it points at

const upTriangle = (half: number, color: string, bottom: string) => ({
    position: 'absolute' as const, left: '50%', bottom, transform: 'translateX(-50%)', width: 0, height: 0,
    borderLeft: `${half}px solid transparent`, borderRight: `${half}px solid transparent`, borderBottom: `${half}px solid ${color}`,
})
// triangle() from dialogBubble flipped: a colored bottom border draws an
// up-pointing triangle, anchored by bottom instead of top

export default function HintBubble({ x, y, text, below = false, size = 8 }: { x: number, y: number, text: string, below?: boolean, size?: number }) {
    return (
        <div style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', userSelect: 'none' }}>
            <style>{KEYFRAMES}</style>
            <div style={{
                position: 'absolute', left: x, top: below ? y + TAIL : y - TAIL,
                transform: below ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
                animation: `${below ? 'hint-bob-down' : 'hint-bob-up'} ${BOB_MS}ms ease-in-out infinite`,
                background: BUBBLE_BG, border: `${BUBBLE_BORDER_W}px solid ${BUBBLE_BOARDER}`, boxShadow: `0 2px 0 ${BUBBLE_SHADOW}`,
                padding: `${Math.round(size * 0.4)}px ${Math.round(size * 0.6)}px`, fontSize: size, fontWeight: 700, lineHeight: 1, color: 'black', whiteSpace: 'nowrap',
            }}>
                {text}
                {below ? <>
                    <div style={upTriangle(TAIL + BUBBLE_BORDER_W, BUBBLE_BOARDER, '100%')} />
                    <div style={upTriangle(TAIL_INNER, BUBBLE_BG, `calc(100% - ${SEAM}px)`)} />
                </> : <>
                    <div style={triangle(TAIL + BUBBLE_BORDER_W, BUBBLE_BOARDER, '100%')} />
                    <div style={triangle(TAIL_INNER, BUBBLE_BG, `calc(100% - ${SEAM}px)`)} />
                </>}
            </div>
        </div>
    )
}
// a small bobbing talk-style bubble in world px: the TAP ME!! over the idle
// player on a tile path (tiles.tsx) and the NPC role tags (npcRenderer.tsx).
// (x, y) is where the tail tip points: the head's top for a bubble above
// (default), the feet's bottom for one below (below, tail pointing up).
// size = the font in world px (8 = TAP ME!!); the padding scales with it.
// Same colors, border and tail as DialogBubble. Pointer events off, so taps
// go through to whatever is under it. The caller sets the zIndex on its own
// wrapper when it needs one
