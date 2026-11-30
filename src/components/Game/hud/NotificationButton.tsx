'use client'

import { useState } from "react"

export type Notification = { tag: string, text: string }

export const NOTIFICATIONS: Notification[] = [
    { tag: 'friendly reminder!', text: 'one lesson per day is all you need!' },
    { tag: 'tip', text: 'talk to an NPC and press はい to start its quest.' },
    { tag: 'new', text: 'clear every quest on an island to open the next one.' },
]
// the rows the modal lists, top to bottom: tag is the bracketed label, text
// the message. Placeholder content for now; later these can come from Supabase

const stop = (e: React.PointerEvent) => e.stopPropagation()
// keeps taps from reaching GameScene's pinch / stick handlers (as MuteButton)

export default function NotificationButton({ items = NOTIFICATIONS }: { items?: Notification[] }) {
    const [open, setOpen] = useState(false)

    return (
        <>
            <button
                type="button"
                aria-label="Notifications"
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
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 5h16v11H10l-4 4v-4H4z" />
                </svg>
            </button>
            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Notifications"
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
                            maxWidth: 400,
                            maxHeight: '70lvh',
                            overflowY: 'auto',
                            background: '#fff',
                            color: '#000',
                            border: '2px solid #000',
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderBottom: '2px solid #000', fontWeight: 700 }}>
                            notifications
                            <button type="button" aria-label="Close" onClick={() => setOpen(false)} style={{ width: 32, height: 32, border: '2px solid #000', background: '#fff', color: '#000', fontSize: 16, cursor: 'pointer' }}>✕</button>
                        </div>
                        {items.map((n, i) => (
                            <div key={i} style={{ padding: '12px', borderTop: i ? '1px solid #000' : undefined, lineHeight: 1.4 }}>
                                <strong>[{n.tag}]</strong> {n.text}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    )
    // a 44px square button (white bg, black border, chat-bubble icon in the
    // middle). Tapping it opens a fixed full-screen backdrop with a centered
    // panel: a header with a close button, then one row per notification as
    // "[tag] text". Tapping the backdrop or ✕ closes it; taps on the panel
    // itself stop at the panel. zIndex 10 sits above the HUD (2-3)
}
// usage: <NotificationButton /> in IslandScene's top-left column
