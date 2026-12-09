'use client'

import { useEffect, useState } from "react"
import { setPaused } from "../scene/pause" // imports: **+ setPaused**, mechanism: the open modal pauses the game
import MuteButton from "./MuteButton" // imports: **+ MuteButton**, mechanism: the sound toggle lives in the modal now

const COG = '/img/setting-cog.png' // 8 x 8 pixel-art cog

const stop = (e: React.PointerEvent) => e.stopPropagation()
// keeps taps from reaching GameScene's pinch / stick handlers (as NotificationButton)

export type SettingsAction = { label: string, onClick: () => void }

export default function SettingsButton({ action }: { action: SettingsAction }) {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape' || e.repeat) return
            e.preventDefault()
            setOpen(o => !o)
        }
        addEventListener('keydown', onKey)
        return () => removeEventListener('keydown', onKey)
    }, [])
    // Esc toggles the modal on a keyboard: one press opens it, the next
    // closes it. A window listener like GameScene's, so it works wherever
    // focus is; e.repeat drops a held key's auto-repeat so it doesn't flicker

    useEffect(() => {
        setPaused(open)
        return () => setPaused(false)
    }, [open])
    // pause: **game runs under the modal** -> **paused while open**, reason: the quest timer and blocks kept going behind settings, mechanism: the flag in scene/pause.ts freezes GameScene's tick; the cleanup unpauses when the modal closes or the button unmounts (Back to Island / Home)

    return (
        <>
            <button
                type="button"
                aria-label="Settings"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen(true)}
                onPointerDown={stop}
                onPointerUp={stop}
                style={{
                    width: 44,
                    height: 44,
                    padding: 0,
                    border: '2px solid #000',
                    borderRadius: 0,
                    background: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    touchAction: 'manipulation',
                    cursor: 'pointer',
                }}
            >
                <img src={COG} alt="" draggable={false} width={24} height={24} style={{ imageRendering: 'pixelated' }} />
            </button>
            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Settings"
                    onClick={() => setOpen(false)}
                    onPointerDown={stop}
                    onPointerUp={stop}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 10,
                        background: 'rgba(0, 0, 0, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: 'calc(var(--safe-top) + 16px) 16px 16px',
                    }}
                >
                    <div
                        onClick={e => e.stopPropagation()}
                        style={{
                            width: '100%',
                            maxWidth: 320,
                            background: '#fff',
                            color: '#000',
                            border: '2px solid #000',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderBottom: '2px solid #000', fontWeight: 700 }}>
                            settings
                            <button type="button" aria-label="Close" onClick={() => setOpen(false)} style={{ width: 32, height: 32, border: '2px solid #000', background: '#fff', color: '#000', fontSize: 16, cursor: 'pointer' }}>✕</button>
                        </div>
                        <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}> {/* body: **action only** -> **sound toggle + action**, mechanism: MuteButton moved here from GameScene's top right; column with an 8 px gap */}
                            <MuteButton />
                            <button
                                type="button"
                                onClick={() => { setOpen(false); action.onClick() }}
                                style={{ width: '100%', minHeight: 44, border: '2px solid #000', background: '#fff', color: '#000', fontFamily: 'inherit', fontSize: 16, cursor: 'pointer', touchAction: 'manipulation' }}
                            > {/* font: **browser button font (Arial)** -> **inherit**, reason: the label wasn't in the pixel font, mechanism: buttons don't inherit font-family by default; inherit picks up body's "EnglishPixel" (globals.css) like the "settings" header */}
                                {action.label}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
    // the 44 px square of NotificationButton / LibraryButton with the pixel
    // cog (drawn 3x, pixelated). Tap or Esc opens a modal in the same look as
    // the notifications one: a header with ✕ at its top right, the sound
    // toggle (MuteButton), and one action button the caller picks (island: "Back to Home", quest: "Back to
    // Island"). ✕, a tap on the dim backdrop, or Esc again closes it. The
    // game is paused while it is open (scene/pause.ts)
}
// usage: <SettingsButton action={{ label, onClick }} /> at the top left of
// IslandPreview, on the island (first in the hud column) and over a quest
