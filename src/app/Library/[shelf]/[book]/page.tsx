import Link from "next/link"
import { notFound } from "next/navigation"
import { findBook } from "@/components/Game/data/library"

export default async function BookPage({ params }: { params: Promise<{ shelf: string, book: string }> }) {
    const { shelf: s, book: b } = await params
    const found = findBook(Number(s), Number(b))
    if (!found) notFound()
    const { shelf, book } = found
    return (
        <main style={{ minHeight: '100lvh', boxSizing: 'border-box', padding: 'calc(var(--safe-top) + 16px) 16px calc(var(--safe-bottom) + 24px)', background: '#c98d52' }}>
            <div style={{ maxWidth: 480, margin: '0 auto', background: '#fffff2', color: '#000', border: '2px solid #000' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderBottom: '2px solid #000', background: shelf.color, color: '#fff' }}>
                    <Link href={`/Library?shelf=${shelf.id}`} aria-label="Back to the library" style={{ width: 40, height: 40, flex: 'none', border: '2px solid #000', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                    </Link>
                    <div>
                        <div style={{ fontSize: 12 }}>{shelf.name} shelf</div>
                        <h1 style={{ margin: 0, fontSize: 20 }}>{book.title}</h1>
                    </div>
                </div>
                <p style={{ margin: 0, padding: 12, lineHeight: 1.4, borderBottom: '1px solid #000' }}>{book.description}</p>
                {book.lines.map((l, i) => (
                    <div key={i} style={{ padding: 12, borderTop: i ? '1px solid #000' : undefined }}>
                        <div style={{ fontSize: 28, lineHeight: 1.2 }}>{l.jp}</div>
                        <div style={{ fontSize: 14, opacity: 0.7 }}>{l.romaji}</div>
                        <div style={{ fontSize: 16 }}>{l.en}</div>
                        {l.note && <div style={{ fontSize: 12, marginTop: 4, opacity: 0.7 }}>{l.note}</div>}
                    </div>
                ))}
            </div>
        </main>
    )
}
// /Library/<shelf id>/<book id>: one book from data/library.ts, read as a
// page in the dialog bubble's colors. A header in the shelf's color with ◀
// (back to /Library?shelf=<id>, its shelf's modal open again), the shelf name and the title, then the description and
// one row per line: big Japanese, romaji, English and the optional note.
// An unknown shelf or book (or a non-number) is a 404
