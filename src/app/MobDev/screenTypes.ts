// DEV
export const SCREEN_TYPES = [
    'GameScene',
    'QuestDodge',
    'QuestShoot',
    'QuestMatching',
    'QuestInBetween',
    'QuestBridge',
    'QuestDoor',
    // SignUp, LogIn, InfoRecovery, EditInfo: **screens** -> **removed**, reason: auth removed
    'DialogBubble',
    'Library', // screens: **+ Library**, mechanism: the library room without a login
] as const
export type ScreenType = typeof SCREEN_TYPES[number]
// the /MobDev/<ScreenType> names (docs/specs/mobile-testing.spec.json). Plain TS, no
// 'use client', so the server pages (list + generateStaticParams) get the
// real array instead of a client reference
