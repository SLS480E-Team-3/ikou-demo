'use client'

import { useEffect, useRef, useState, type CSSProperties } from "react"
import EntityRenderer, { ENT_W, ENT_H } from "@/components/Game/Entity/entityRenderer"
import { ISLAND_SECTIONS } from "@/components/Game/scene/gameScene"
import type { IslandFile } from "@/components/Game/islands/islandFile"
import styles from "./travel.module.css"

const NPC_COLOR = 'plum'
// the rider's body color, the same NPC as the landing page

export const CUT_MS = 3000
// how long one cut lasts: the boat crosses the screen left to right once.
// Same number as the .cross animation in travel.module.css

const SEA_FALLBACK = '#87ceeb'
const STILL = { x: 0, y: 0 }

export const seaColor = (islandId: number) => {
    const sections = ISLAND_SECTIONS[islandId] ?? []
    const bottom = sections.reduce<typeof sections[number] | undefined>((low, s) => !low || s.y > low.y ? s : low, undefined)
    return bottom?.color ?? SEA_FALLBACK
}
// the island's water: its lowest ground section (ocean, river, harbor,
// magma), so cut 1 matches the shore just left and cut 2 the one ahead.
// An island with no sections gets island 1's sky blue

export const fileSea = (file: IslandFile | null | undefined) =>
    file?.sections.reduce<IslandFile['sections'][number] | undefined>((low, s) => !low || s.end > low.end ? s : low, undefined)?.color
// a saved island's water: its lowest band, the same rule as seaColor but on
// the json the game really draws (undefined = no saved file, use seaColor)

export const loadIsland = async (islandId: number): Promise<IslandFile | null> => {
    const res = await fetch(`/api/island/${islandId}`)
    if (!res.ok) throw new Error(`island ${islandId}: HTTP ${res.status}`)
    return (await res.json()).file ?? null
}
// the next island's newest saved json (/api/island/<id>), null when it was
// never saved in /IslandEditor (the game then plays the islands.ts map)

type Loaded<T> = { value: T } | { error: Error }

export default function TravelScene<T = IslandFile | null>({ from, to, load, onArrive, tint = true, fill = false, fromSea, seaOf }: {
    from: number
    to: number
    fromSea?: string
    seaOf?: (value: T) => string | undefined
    load?: (island: number) => Promise<T>
    onArrive: (value: T | undefined, error?: Error) => void
    tint?: boolean
    fill?: boolean
}) { // props: **onArrive(file)** -> **+ load, generic T, tint, fill**, reason: islandPreview loads versions + quests + json together (loadSaved), mechanism: the caller's loader runs during the ride and onArrive gets its result; load left out = loadIsland (/api/island/<id>). tint false = don't paint html/body (MobileTester's phone frame); fill = height 100% of the parent instead of 100lvh
    // props: **+ fromSea, seaOf**, reason: both cuts were the same blue (the code's map has #87ceeb for islands 1-3, the saved files have their own), mechanism: fromSea = the leaving island's water as drawn, seaOf reads the arriving island's from what load returned; left out = the code's seaColor / fileSea
    const [cut, setCut] = useState<1 | 2 | 'wait'>(1)
    const [loaded, setLoaded] = useState<Loaded<T> | null>(null) // loaded: **ref** -> **state**, mechanism: cut 2 renders in the loaded island's sea color
    const arrived = useRef(false)
    const done = useRef(onArrive)
    done.current = onArrive
    const loader = useRef(load)
    loader.current = load

    useEffect(() => {
        let live = true
        const run = loader.current ?? (loadIsland as unknown as (island: number) => Promise<T>)
        run(to).then((value): Loaded<T> => ({ value }), (error: Error): Loaded<T> => ({ error })).then(l => { if (live) setLoaded(l) })
        return () => { live = false }
    }, [to]) // eslint-disable-line react-hooks/exhaustive-deps
    // the json starts loading at mount, so it downloads during cut 1. A
    // failed load still arrives, with the error, so the caller can fall back
    // to the code's map instead of the screen hanging

    useEffect(() => { if (cut === 'wait' && loaded) setCut(2) }, [cut, loaded])
    // wait: **after cut 2, then arrive** -> **between the cuts, then cut 2**, reason: cut 2 needs the arriving island's json for its sea color, mechanism: if the json isn't in when cut 1 ends, the leaving sea stays on screen with no rider until it is

    const next = () => {
        if (cut === 1) setCut(loaded ? 2 : 'wait')
        else if (cut === 2 && loaded && !arrived.current) {
            arrived.current = true
            if ('error' in loaded) done.current(undefined, loaded.error)
            else done.current(loaded.value)
        }
    }
    // cut 1 ends -> cut 2 at once when the json is in (a hard cut: the sea
    // color swaps and the boat re-enters from the side it started on), else
    // wait for it; cut 2 ends -> arrive

    const back = to < from
    // direction: **always left to right** -> **right to left when going to a lower island**, mechanism: .back plays the crossing in reverse and the rider and boat face left
    const readSea = seaOf ?? (fileSea as unknown as (value: T) => string | undefined)
    const toSea = (loaded && 'value' in loaded ? readSea(loaded.value) : undefined) ?? seaColor(to)
    const sea = cut === 2 ? toSea : fromSea ?? seaColor(from) // sea: **seaColor(from / to)** -> **the saved files' water first**, mechanism: see the props
    return (
        <main className={styles.screen} style={{ '--sea': sea, ...(fill && { height: '100%' }) } as CSSProperties} data-cut={cut}>
            {tint && <style>{`html, body { background-color: ${sea}; }`}</style>}
            {/* the page behind the scene takes the sea color, so the Home
                Screen app's status-bar strip matches the cut */}
            {cut !== 'wait' && (
                <div key={cut} className={`${styles.cross} ${back ? styles.back : ''}`} onAnimationEnd={e => { if (e.target === e.currentTarget) next() }}>
                    <div className={styles.bob}>
                        <div className={styles.npc}>
                            <EntityRenderer velocity={STILL} ent={{ x: 0, y: 0, w: ENT_W, h: ENT_H, color: NPC_COLOR, facing: back ? 'left' : 'right' }} />
                        </div>
                        <img className={styles.boat} src="/img/boat-side.webp" alt="" width={192} height={48} draggable={false} />
                    </div>
                </div>
            )}
            {/* the rider: the NPC (EntityRenderer 4x) standing in the boat,
                the hull drawn over its legs. key={cut} remounts the box, so
                the .cross animation restarts from the left edge for cut 2.
                The target check skips the bob's own animationend events */}
            <div className={styles.wave} />
            {/* the wave band over the boat's lower half, a lighter tint of
                the sea, as on the landing page */}
        </main>
    )
}
// island-to-island travel: the landing page's ocean, with the NPC riding a
// boat across the screen in two cuts: left to right to a higher island,
// right to left to a lower one. Cut 1 is painted in the sea of the island
// being left (from), cut 2 in the sea of the island ahead (to), read from
// the json that loads meanwhile; onArrive gets it at the end of cut 2
