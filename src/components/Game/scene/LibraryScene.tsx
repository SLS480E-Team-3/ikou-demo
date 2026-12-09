'use client'

import { createElement, Fragment, useCallback, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import GameScene, { type PlayerBox } from "./gameScene"
import { LIB_TOP, LIB_WOOD, SHELF_REACH, libraryBg, shelfBoxes } from "./libraryRoom"
import { SHELVES, type Book, type Shelf } from "../data/library"
import { BUBBLE_BG, BUBBLE_BOARDER, BUBBLE_BORDER_W } from "../Entity/dialogBubble"
import { gameHref } from "@/utils/progress" // import: **readProgress** -> **gameHref**, mechanism: ◀ returns to /MobDev/GameScene on the last island // import: **none** -> **readProgress**, mechanism: the ◀ button reads the last island to go back to

const FEET_H = 8
// only the bottom FEET_H px of the body hit walls (GameScene feetH, as in the
// door room), so the body walks up over the shelves and the feet touch them

const SPINE_SHADES = ['#ffffff33', '#00000033', '#ffffff1a', '#0000001a', '#00000000']
const SPINES = 9
const ROWS = 3
// each shelf row is SPINES book spines in the shelf's color, every spine
// tinted a little lighter or darker by its place so they read as separate books

const stop = (e: React.PointerEvent) => e.stopPropagation()
// keeps taps on the HUD from reaching GameScene's pinch / stick handlers

const panel: React.CSSProperties = {
    background: BUBBLE_BG,
    color: BUBBLE_BOARDER,
    border: `${BUBBLE_BORDER_W}px solid ${BUBBLE_BOARDER}`,
    boxShadow: '0 2px 0 rgba(0,0,0,0.18)',
}
const choiceBtn: React.CSSProperties = {
    minWidth: 88,
    minHeight: 44,
    padding: '4px 12px',
    border: `${BUBBLE_BORDER_W}px solid ${BUBBLE_BOARDER}`,
    background: '#fff',
    color: '#000',
    fontSize: 16,
    lineHeight: 1.1,
    cursor: 'pointer',
    touchAction: 'manipulation',
}
// the dialog bubble's colors and border for the prompt and the modal, and
// the はい / いいえ buttons (44 px tall, a finger-sized target)

function Choices({ onYes, onNo }: { onYes: () => void, onNo: () => void }) {
    return (
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 10 }}>
            <button type="button" style={choiceBtn} onClick={onYes}>はい<br /><small>yes</small></button>
            <button type="button" style={choiceBtn} onClick={onNo}>いいえ<br /><small>no</small></button>
        </div>
    )
}
// はい / いいえ with the English under each, like an NPC's quest choices

function ShelfModal({ shelf, onClose, onRead }: { shelf: Shelf, onClose: () => void, onRead: (book: Book) => void }) {
    const [picked, setPicked] = useState<Book>()
    return (
        <div role="dialog" aria-modal="true" aria-label={`${shelf.name} shelf`} onClick={onClose} onPointerDown={stop} onPointerUp={stop}
            style={{ position: 'fixed', inset: 0, zIndex: 10, background: 'rgba(0, 0, 0, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'calc(var(--safe-top) + 16px) 16px calc(var(--safe-bottom) + 16px)' }}>
            <div onClick={e => e.stopPropagation()} style={{ ...panel, width: '100%', maxWidth: 420, maxHeight: '80lvh', overflowY: 'auto', background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 12px', borderBottom: `2px solid ${BUBBLE_BOARDER}`, fontWeight: 700 }}>
                    {shelf.name} shelf
                    <button type="button" aria-label="Close" onClick={onClose} style={{ width: 32, height: 32, border: '2px solid #000', background: '#fff', color: '#000', fontSize: 16, cursor: 'pointer' }}>✕</button>
                </div>
                {shelf.books.length === 0 ? (
                    <div style={{ padding: 16, textAlign: 'center' }}>no books yet. come back later!</div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, padding: 12 }}>
                        {shelf.books.map(b => (
                            <button key={b.id} type="button" onClick={() => setPicked(b)} aria-pressed={picked?.id === b.id}
                                style={{ aspectRatio: '3 / 4', padding: 6, border: `${picked?.id === b.id ? 4 : 2}px solid #000`, background: shelf.color, color: '#fff', fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', cursor: 'pointer', boxShadow: 'inset 6px 0 0 rgba(0,0,0,0.25)', touchAction: 'manipulation' }}>
                                {b.title}
                            </button>
                        ))}
                    </div>
                )}
                {picked && (
                    <div style={{ borderTop: `2px solid ${BUBBLE_BOARDER}`, padding: 12, background: BUBBLE_BG }}>
                        <div style={{ fontWeight: 700 }}>{picked.title}</div>
                        <div style={{ margin: '4px 0 8px', lineHeight: 1.4 }}>{picked.description}</div>
                        <div style={{ textAlign: 'center' }}>read this book?</div>
                        <Choices onYes={() => onRead(picked)} onNo={() => setPicked(undefined)} />
                    </div>
                )}
            </div>
        </div>
    )
    // the same backdrop + panel as NotificationButton's modal: a header with
    // the shelf name and ✕, then the shelf's books as covers in a 3-wide grid
    // (an empty shelf says so). Tapping a cover picks it (thicker border) and
    // opens its description under the grid with "read this book?" はい / いいえ:
    // はい hands the book to onRead, いいえ unpicks it. The backdrop or ✕ closes
}

export default function LibraryScene({ onLeave, sensitivity, shelfId }: { onLeave?: () => void, sensitivity?: number, shelfId?: number }) { // props: **onLeave required** -> **onLeave?, + shelfId?**, reason: /Library is a server page now (reads ?shelf=) and can't pass a function, mechanism: no onLeave = router.push('/'); shelfId reopens that shelf
    const router = useRouter()
    const back = onLeave ?? (() => router.push(gameHref())) // back: **inline /Game/<last island>** -> **gameHref()**, reason: every path returns to /MobDev/GameScene // back: **router.push('/')** -> **/Game/<last island>**, mechanism: / is the landing page now (issue #15), so the library's ◀ goes straight to the island last opened in this browser (island 1 if none)
    const start = SHELVES.findIndex(s => s.id === shelfId)
    const startShelf = start === -1 ? null : start
    // startShelf: the shelf index a book's ◀ came back to (?shelf=<id>), else null
    const [near, setNear] = useState<number | null>(null)
    const [open, setOpen] = useState<number | null>(startShelf) // open: **null** -> **startShelf**, mechanism: back from a book, its shelf's modal is up again
    const nearRef = useRef<number | null>(null)
    const answered = useRef<number | null>(startShelf) // answered: **null** -> **startShelf**, mechanism: closing the reopened modal doesn't ask about the same shelf again until the player steps away
    const openRef = useRef<number | null>(null)
    openRef.current = open
    // near: the shelf the player's feet are at (its prompt shows), open: the
    // shelf whose modal is up. answered: the shelf just answered (いいえ, or
    // its modal closed), so it doesn't ask again until the player steps away

    const onTick = useCallback((_dt: number, p: PlayerBox) => {
        const feet = p.y + p.h / 2 - FEET_H // feet: **bottom of the body** -> **top of the feet box**, reason: walking up never showed the prompt, mechanism: the solid wall stops the feet box's top at LIB_TOP (a dropped step leaves it a few px short), so the bottom sat at LIB_TOP + FEET_H or lower and failed the reach test; the feet box's top is what touches the wall
        const i = feet > LIB_TOP + SHELF_REACH ? -1 : shelfBoxes().findIndex(s => Math.abs(p.x - (s.x + s.w / 2)) < s.w / 2)
        const at = i === -1 ? null : i
        if (at !== answered.current) answered.current = null
        const show = openRef.current === null && at !== answered.current ? at : null
        if (show !== nearRef.current) { nearRef.current = show; setNear(show) }
    }, [])
    // every frame: the feet (bottom of the player's box) within SHELF_REACH of
    // the floor line and the center inside a shelf's width = at that shelf.
    // Stepping off (or onto another shelf) forgets the answer. setNear only on
    // a change, so the prompt doesn't re-render the HUD every frame

    const renderWorld = useCallback(() => createElement(Fragment, null,
        ...shelfBoxes().map((s, i) => createElement('div', {
            key: `shelf-${i}`,
            style: { position: 'absolute', left: s.x, top: s.y, width: s.w, height: s.h, boxSizing: 'border-box', background: LIB_WOOD, border: '4px solid #4a2612', padding: '16px 4px 4px', display: 'flex', flexDirection: 'column', gap: 4, pointerEvents: 'none' },
        },
            createElement('div', { style: { position: 'absolute', top: 2, left: 4, right: 4, height: 10, background: '#e8d9a8', color: '#3a1e0e', fontSize: 6, lineHeight: '10px', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden' } }, SHELVES[i]?.name),
            ...Array.from({ length: ROWS }, (_, r) => createElement('div', {
                key: r,
                style: { flex: 1, display: 'flex', alignItems: 'flex-end', gap: 1, background: '#3a1e0e', padding: '2px 2px 0', borderBottom: '3px solid #5e331a' },
            }, ...Array.from({ length: SPINES }, (_, b) => createElement('div', {
                key: b,
                style: { flex: 1, height: `${70 + ((b * 7 + r * 3) % 4) * 10}%`, background: SHELVES[i]?.color, boxShadow: `inset 0 0 0 20px ${SPINE_SHADES[(b + r * 2) % SPINE_SHADES.length]}` },
            })))),
        )),
    ), [])
    // the five bookshelves in world px, standing in the back wall's face
    // (shelfBoxes): a wood case, a cream name plaque on top, and ROWS dark
    // rows of book spines in the shelf's color at uneven heights (the height
    // and tint follow the spine's place, so the pattern is fixed, not random)

    const shelf = near === null ? undefined : SHELVES[near]
    return (
        <div style={{ position: 'relative', width: '100%', height: '100lvh', background: LIB_WOOD }}>
            <GameScene bgProps={libraryBg(startShelf ?? undefined)} feetH={FEET_H} onTick={onTick} renderWorld={renderWorld} sensitivity={sensitivity} tintEdges={LIB_WOOD} fitWhole /> {/* zoom: **locked (floor = screen w / room w)** -> **fitWhole**, reason: zoom out was locked on wide screens, mechanism: the zoom-out floor drops to where the whole 616 x 884 room fits, like the door room */}
            <button type="button" aria-label="Back to the island" onClick={back} onPointerDown={stop} onPointerUp={stop}
                style={{ position: 'absolute', top: 'calc(var(--safe-top) + 16px)', left: 16, zIndex: 2, width: 44, height: 44, padding: 0, border: '2px solid #000', borderRadius: 0, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', touchAction: 'manipulation' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            {shelf && open === null && (
                <div onPointerDown={stop} onPointerUp={stop}
                    style={{ ...panel, position: 'absolute', zIndex: 3, left: 16, right: 16, bottom: 'calc(var(--safe-bottom) + 32px)', maxWidth: 400, margin: '0 auto', padding: 12, textAlign: 'center', lineHeight: 1.4 }}>
                    <div style={{ fontSize: 18 }}>「{shelf.name}」のたなを みる？</div>
                    <div style={{ fontSize: 14 }}>view the {shelf.name} shelf?</div>
                    <Choices onYes={() => { answered.current = near; setOpen(near) }} onNo={() => { answered.current = near; nearRef.current = null; setNear(null) }} />
                </div>
            )}
            {open !== null && SHELVES[open] && (
                <ShelfModal shelf={SHELVES[open]} onClose={() => { answered.current = open; setOpen(null) }} onRead={b => router.push(`/Library/${SHELVES[open].id}/${b.id}`)} />
            )}
        </div>
    )
    // the library room (libraryRoom.ts) with the player spawned in the middle
    // of the floor. Walking up to a shelf shows the prompt at the bottom in the
    // dialog bubble's style (Japanese, then English, はい / いいえ); はい opens
    // the shelf's modal, picking a book there and はい goes to
    // /Library/<shelf>/<book>. The square ◀ at the top left (same style as
    // NotificationButton) calls onLeave: back to the island on /Library,
    // back to the list on /MobDev/Library
}
