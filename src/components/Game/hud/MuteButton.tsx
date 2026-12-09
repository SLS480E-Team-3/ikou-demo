'use client'

import { useSyncExternalStore } from "react"
import { isMuted, onMuteChange, setMuted } from "../Entity/voice"

export default function MuteButton() {
    const muted = useSyncExternalStore(onMuteChange, isMuted, () => true) // server snapshot: **false** -> **true**, mechanism: matches the new default (muted), so a first visit shows 🔇 from the first paint
    // the mute flag lives in voice.ts, outside React: onMuteChange subscribes,
    // isMuted is the snapshot, so every MuteButton on screen follows the same
    // flag. The server snapshot is true (no localStorage there); React
    // re-renders with the stored value right after hydration

    return (
        <button
            type="button"
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            aria-pressed={!muted}
            onClick={() => setMuted(!muted)}
            style={{
                width: '100%',
                minHeight: 44,
                padding: '0 12px',
                border: '2px solid #000',
                background: '#fff',
                color: '#000',
                fontFamily: 'inherit',
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                touchAction: 'manipulation',
                cursor: 'pointer',
            }}
        >
            <span>sound</span>
            <span>{muted ? 'off 🔇' : 'on 🔊'}</span>
        </button>
    )
    // style: **44 px round floating button at the scene's top right** -> **full-width row in the settings modal**, reason: the mute toggle moved into settings, mechanism: same look as the modal's action button ("sound" on the left, on 🔊 / off 🔇 on the right); no absolute position or stopPropagation, since the modal's backdrop already keeps taps away from GameScene // aria-pressed: **muted** -> **!muted**, mechanism: the row reads "sound", so pressed = sound on
}
// usage: <MuteButton /> in SettingsButton's modal, above the action button
