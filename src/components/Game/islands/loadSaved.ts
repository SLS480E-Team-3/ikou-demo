import type { IslandFile } from "@/components/Game/islands/islandFile"
import type { LayoutQuest } from "@/components/Game/islands/layoutNpcs"

export type Saved = { island: number, ver: number, file: IslandFile | null, quests: LayoutQuest[], error?: string }
// what loadSaved found for one island: file null = no saved version (or
// ?ver=0, or a failed load), so the code's map plays. error = the first
// failed editor API request, shown under the island number

export const loadSaved = async (island: number, ver?: number): Promise<Saved> => {
    let error: string | undefined
    const get = (url: string, what: string): Promise<{ versions?: number[], quests?: LayoutQuest[], file?: IslandFile }> => fetch(url)
        .then(r => { if (r.ok) return r.json(); error ??= `${what}: HTTP ${r.status}`; return {} })
        .catch(() => { error ??= `${what}: network error`; return {} })
    const [{ versions = [] }, { quests = [] }] = await Promise.all([get(`/api/IslandEditor?island=${island}`, 'versions'), get(`/api/IslandEditor/quests?island=${island}`, 'quests')])
    const v = ver ?? versions[versions.length - 1] ?? 0
    const { file = null } = v ? await get(`/api/IslandEditor?island=${island}&ver=${v}`, `${island}_ver${v}.json`) : {}
    return { island, ver: file ? v : 0, file, quests, error }
}
// the island's saved version through the editor's API (both DEV): the
// asked ver, else the newest. Quests come along for the NPCs' and tiles'
// quest ids. A failed request still falls back (no file = the code's map,
// no quests = NPCs just talk), but its error is kept for the label
// moved here from islandPreview.tsx, unchanged, so the landing page can preload it

let preloaded: Saved | null = null

export const preloadSaved = async (island: number): Promise<Saved> => {
    preloaded = null
    const s = await loadSaved(island)
    preloaded = s
    return s
}
// loads the island's newest saved version ahead of the game page (the
// landing page's Play) and keeps the answer in this module, which survives
// the client-side router.push to /MobDev/GameScene

export const takePreloaded = (island: number, ver?: number): Saved | null =>
    ver === undefined && preloaded?.island === island ? preloaded : null
// the preloaded answer for this island, if it is the one the game page
// opens with the newest version (no ?ver). Pure, so React's StrictMode
// double call of a useState initializer gets the same value

export const clearPreloaded = () => { preloaded = null }
// drops the kept answer once the game page has used it, so a later visit
// (the library's back) fetches fresh instead of reusing an old island
