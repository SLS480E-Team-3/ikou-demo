let cleared = false

export const isQuestCleared = () => cleared
export const setQuestCleared = (c: boolean) => { cleared = c }
// whether the quest on screen has been completed, outside React (like
// scene/pause.ts). Each quest's setPhase sets it on 'success' (it stays set
// through 'again'); IslandPreview resets it whenever a quest opens or closes
// and reads it when settings' "Back to Island" is pressed: cleared = leave at
// once and count the quest, not cleared = ask first. One quest is on screen
// at a time, so a single flag is enough
