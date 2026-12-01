'use client'

import { useRouter } from "next/navigation"
import Button from "@/components/CustomTags/button"
import { markCleared } from "@/utils/progress"

export default function QuestComplete({ quest, island }: { quest: number, island: number }) {
    const router = useRouter()
    const complete = () => {
        markCleared(quest)
        router.replace(`/Game/${island}`)
    }
    return <Button size={24} action={complete}>COMPLETE</Button>
    // the "I finished" button the quest shows after a clear: saves the quest
    // as cleared in this browser and goes back to the island; replace so Back
    // doesn't reopen a quest that's already done
}
// complete: **POST /api/Quest (save the clear, add points, unlock the next
// island) then go to the island it returned** -> **markCleared + back to
// this island**, reason: auth removed, mechanism: progress lives in
// localStorage (utils/progress.ts); no points, every island is open
