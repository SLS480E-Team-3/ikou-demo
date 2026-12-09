'use client'
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { gameHref } from "@/utils/progress"

export default function Game() {
    const router = useRouter()
    useEffect(() => { router.replace(gameHref()) }, [router])
    return null
}
// page: **a bare GameScene with no island (test map)** -> **redirect to the
// island last opened in this browser (island 1 on a first visit)**, reason:
// auth removed, so /Game/<island> is the one island screen everyone uses,
// mechanism: same target as the landing page's Play; replace keeps /Game
// out of the back history. Game/layout.tsx paints the background green
// meanwhile
