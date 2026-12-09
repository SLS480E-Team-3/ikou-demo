'use client'

import Link from "next/link"

const stop = (e: React.PointerEvent) => e.stopPropagation()
// keeps taps from reaching GameScene's pinch / stick handlers (as NotificationButton)

export default function LibraryButton() { // props: **href?** -> **none**, reason: islandPreview (its only user) was deleted, mechanism: /Library opens for anyone
    return (
        <Link
            href="/Library"
            aria-label="Library"
            onPointerDown={stop}
            onPointerUp={stop}
            style={{
                width: 44,
                height: 44,
                boxSizing: 'border-box',
                border: '2px solid #000',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                touchAction: 'manipulation',
            }}
        >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 6C10 4.5 7 4 4 4.5v14C7 18 10 18.5 12 20c2-1.5 5-2 8-1.5v-14C17 4 14 4.5 12 6z" />
                <path d="M12 6v14" />
            </svg>
        </Link>
    )
    // NotificationButton's 44 px square (white bg, black border) with an open
    // book icon; a link, so tapping it goes to /Library (the library room)
}
// usage: <LibraryButton /> in IslandScene's top-left column, under NotificationButton
