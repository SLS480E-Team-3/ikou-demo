'use client'

import { useEffect, useState } from "react"

export type Progress = { cleared: number[], tutorials: string[], lastIsland?: number }
// what a player has done, kept in this browser only (there are no accounts):
// cleared quest ids, quest types whose Hiroko tutorial was answered, and the
// island they last opened

const KEY = 'ikko-progress'
const EMPTY: Progress = { cleared: [], tutorials: [] }

export const readProgress = (): Progress => {
    try {
        const p = JSON.parse(localStorage.getItem(KEY) ?? 'null')
        return {
            cleared: Array.isArray(p?.cleared) ? p.cleared.filter((n: unknown) => typeof n === 'number') : [],
            tutorials: Array.isArray(p?.tutorials) ? p.tutorials.filter((t: unknown) => typeof t === 'string') : [],
            lastIsland: typeof p?.lastIsland === 'number' ? p.lastIsland : undefined,
        }
    } catch {
        return EMPTY
    }
}
// the stored progress, or an empty one when nothing is stored, the json is
// broken, or storage is blocked (private mode). Each field is checked so a
// hand-edited value can't break the game

const write = (change: (p: Progress) => Progress) => {
    try { localStorage.setItem(KEY, JSON.stringify(change(readProgress()))) } catch {}
}
// read, change, write back; a blocked storage just doesn't save

export const markCleared = (questId: number) => write(p => p.cleared.includes(questId) ? p : { ...p, cleared: [...p.cleared, questId] })
export const markTutorialSeen = (type: string) => write(p => p.tutorials.includes(type) ? p : { ...p, tutorials: [...p.tutorials, type] })
export const setLastIsland = (island: number) => write(p => ({ ...p, lastIsland: island }))
// the three writes: a quest's COMPLETE, a tutorial answer, opening an island

export function useProgress() {
    const [progress, setProgress] = useState<Progress>()
    useEffect(() => { setProgress(readProgress()) }, [])
    return progress
}
// the progress after mount, undefined on the server and the first render
// (localStorage is browser-only), so a scene can wait one frame for it
// instead of rendering a "nothing cleared" state that hydration would flip

export const gameHref = () => `/MobDev/GameScene?island=${readProgress().lastIsland ?? 1}`
// where the demo's game lives: /MobDev/GameScene on the island last opened
// in this browser (island 1 on a first visit). Every exit (landing Play,
// the library's back) comes back here. Browser-only (reads localStorage),
// so call it in a handler, not during render
// href: **/Game/N** -> **/MobDev/GameScene?island=N**, reason: the demo
// plays on /MobDev/GameScene and the /Game pages were deleted
