let paused = false

export const isPaused = () => paused
export const setPaused = (p: boolean) => { paused = p }
// one game-wide pause flag, outside React (like the mute flag in
// Entity/voice.ts). The settings modal sets it while it is open; GameScene's
// frame tick reads it every frame, so nothing re-renders when it flips.
// There is only one GameScene on screen at a time, so a single flag is enough
