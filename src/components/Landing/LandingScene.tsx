'use client'

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import EntityRenderer, { ENT_W, ENT_H } from "@/components/Game/Entity/entityRenderer"
import { gameHref } from "@/utils/progress" // imports: **readProgress** -> **gameHref**, mechanism: Play opens /Game/<last island>
import styles from "./landing.module.css"

const NPC_COLOR = 'plum'
// the floating NPC's body color (Jordi's). Not steelblue (Shuto): it
// disappears against the ocean blue

const SAIL_MS = 3000
// how long the NPC sails right after Play before the island is opened; the
// same number as the .sail transition in landing.module.css

const STILL = { x: 0, y: 0 }

export default function LandingScene() {
    const router = useRouter()
    const [leaving, setLeaving] = useState(false)
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
    useEffect(() => () => clearTimeout(timer.current), [])

    const play = () => {
        if (leaving) return
        const target = gameHref() // target: **inline /Game/<last island>** -> **gameHref()**, mechanism: the same helper /Game and the library use
        setLeaving(true)
        router.prefetch(target)
        timer.current = setTimeout(() => router.push(target), SAIL_MS)
    }
    // Play: the logo and button fade out and the NPC sails right for SAIL_MS,
    // then the island opens. prefetch starts loading the island during the
    // sail (production only; dev skips prefetch). router.push runs as a
    // transition and /Game has no loading.tsx, so this screen (the ocean)
    // stays up until the island's data has loaded, however long it takes.
    // The target is the island last opened in this browser, island 1 on a
    // first visit (the same one the old redirect used)

    return (
        <main className={`${styles.screen} ${leaving ? styles.leaving : ''}`}>
            <div className={styles.sail}>
                <div className={styles.bob}>
                    <div className={styles.body}>
                        <EntityRenderer velocity={STILL} ent={{ x: 0, y: 0, w: ENT_W, h: ENT_H, color: NPC_COLOR, facing: 'none' }} />
                    </div>
                </div>
            </div>
            {/* layer 1, the NPC: the game's own body (EntityRenderer) at
                (0, 0) of a zero-size box scaled 4x, so the eyes and
                proportions match the islands. Three nested boxes, one
                transform each: .sail moves right (after Play), .bob moves up
                and down (always), .body scales */}
            <div className={styles.wave} />
            {/* layer 2, the wave mask: a lighter band from the NPC's middle to
                the bottom of the screen, drawn over its lower half */}
            <div className={styles.front}>
                <h1 className={styles.logo}>行こう〜！</h1>
                <button className={styles.play} onClick={play} disabled={leaving}>Play</button>
            </div>
            {/* layer 3, the logo and the button; fades out once leaving */}
        </main>
    )
}
// the title screen at / (issue #15): ocean background, one NPC bobbing in
// it, a wave band over its lower half, and the logo + Play on top. No
// accounts, so there is only Play (the log in / sign in variant is noted in
// .okf/architecture/scenes/landing.md, not built)
