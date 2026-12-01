'use client'

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { readProgress } from "@/utils/progress"

export default function Page() {
    const router = useRouter()
    useEffect(() => { router.replace(`/Game/${readProgress().lastIsland ?? 1}`) }, [router])
    return null
}
// page: **server redirect to the logged-in player's last island (LogIn when
// logged out)** -> **client redirect to the island last opened in this
// browser**, reason: auth removed, mechanism: the last island lives in
// localStorage (utils/progress.ts), which only the browser can read, so the
// redirect runs after mount; a first visit goes to island 1
