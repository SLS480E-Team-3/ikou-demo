import { BUBBLE_BORDER_W } from "../Entity/dialogBubble"
import { svgTile, type BGProps, type BgSection } from "./gameScene"

export const LIB_SIDE = 48
const LIB_CAP = 16
export const LIB_TOP = 152
const LIB_WAINSCOT = 40
const LIB_BOTTOM = 88
const LIB_LINE = 4
// wall sizes in world px (multiples of 4 = one art pixel, like the dojo):
// side wall thickness, the dark cap of the back wall seen from above, the
// whole back wall (cap + wallpaper face), the wood wainscot at the foot of
// that face, the near wall, and the shadow line under the walls. Every solid
// wall stays above 18 px (the player's longest step in one frame)

export const SHELF_W = 72
export const SHELF_H = 128
const SHELF_GAP = 32
export const SHELF_COUNT = 5
const FLOOR_H = 640
// five bookshelves stand in the back wall's face, SHELF_GAP apart and from
// the side walls; FLOOR_H is the floor from the shelves to the near wall

const LIB_INNER = SHELF_COUNT * SHELF_W + (SHELF_COUNT + 1) * SHELF_GAP
export const LIB_W = LIB_INNER + LIB_SIDE * 2 + BUBBLE_BORDER_W * 2
export const LIB_H = LIB_TOP + FLOOR_H + LIB_BOTTOM + BUBBLE_BORDER_W * 2
// the room: 616 x 884 world px with the border. About 1.6 phone screens
// wide and 1.5 tall at zoom 1.5, so the camera follows the player

export const LIB_FLOOR = '#c98d52'
const LIB_SEAM = '#a0663a'
const LIB_PAPER = '#2f5d34'
const LIB_STRIPE = '#3d7442'
export const LIB_WOOD = '#7a4524'
const LIB_WOOD_LINE = '#5e331a'
const LIB_SHADOW = '#3d2412'
// colors taken from the reference picture: warm plank floor, green striped
// wallpaper, red-brown wood for the walls and shelves

const PLANK_TILE = svgTile(LIB_SEAM, [[15, 0, 1, 64], [31, 0, 1, 64], [47, 0, 1, 64], [63, 0, 1, 64], [0, 12, 15, 1], [16, 44, 15, 1], [32, 4, 15, 1], [48, 28, 15, 1]])
const PAPER_TILE = svgTile(LIB_STRIPE, [[2, 0, 2, 64], [10, 0, 2, 64], [18, 0, 2, 64], [26, 0, 2, 64], [34, 0, 2, 64], [42, 0, 2, 64], [50, 0, 2, 64], [58, 0, 2, 64]])
const PANEL_TILE = svgTile(LIB_WOOD_LINE, Array.from({ length: 4 }, (_, i): [number, number, number, number] => [i * 16 + 8, 0, 1, 64]))
const SIDING_TILE = svgTile(LIB_WOOD_LINE, Array.from({ length: 16 }, (_, i): [number, number, number, number] => [0, i * 4 + 1, 64, 1]))
// the tiles, all from svgTile (64 units = 256 world px): upright planks with
// staggered end joints, thin wallpaper stripes every 32 px, wainscot panel
// lines every 64 px, and level siding lines for the near wall

export const librarySections = (): BgSection[] => {
    const iw = LIB_W - BUBBLE_BORDER_W * 2
    const ih = LIB_H - BUBBLE_BORDER_W * 2
    const by = ih - LIB_BOTTOM
    const inner = iw - LIB_SIDE * 2
    return [
        { id: 'floor', x: 0, y: 0, w: iw, h: ih, color: LIB_FLOOR, tile: PLANK_TILE, tileX: LIB_SIDE },
        { id: 'wall-top', x: 0, y: LIB_CAP, w: iw, h: LIB_TOP - LIB_CAP, color: LIB_PAPER, tile: PAPER_TILE, solid: true },
        { id: 'wainscot', x: LIB_SIDE, y: LIB_TOP - LIB_WAINSCOT, w: inner, h: LIB_WAINSCOT, color: LIB_WOOD, tile: PANEL_TILE },
        { id: 'cap-top', x: 0, y: 0, w: iw, h: LIB_CAP, color: LIB_WOOD_LINE },
        { id: 'wall-left', x: 0, y: 0, w: LIB_SIDE, h: ih, color: LIB_WOOD, solid: true },
        { id: 'wall-right', x: iw - LIB_SIDE, y: 0, w: LIB_SIDE, h: ih, color: LIB_WOOD, solid: true },
        { id: 'edge-left', x: LIB_SIDE - LIB_LINE, y: LIB_CAP, w: LIB_LINE, h: by - LIB_CAP, color: LIB_SHADOW },
        { id: 'edge-right', x: iw - LIB_SIDE, y: LIB_CAP, w: LIB_LINE, h: by - LIB_CAP, color: LIB_SHADOW },
        { id: 'wall-bottom', x: 0, y: by, w: iw, h: LIB_BOTTOM, color: LIB_WOOD, tile: SIDING_TILE, solid: true },
        { id: 'edge-bottom', x: LIB_SIDE, y: by, w: inner, h: LIB_LINE, color: LIB_SHADOW },
    ]
}
// the room drawn as ground sections, later ones on top: the plank floor
// under everything, the green back wall (solid) with its wood wainscot and
// dark cap, the side and near walls (solid) and their shadow lines. Built
// like hallSections in gameScene.tsx; the shelves are not sections but
// LibraryScene's renderWorld, standing in the solid back wall's face

export const shelfBoxes = () => Array.from({ length: SHELF_COUNT }, (_, i) => ({
    x: LIB_SIDE + SHELF_GAP + i * (SHELF_W + SHELF_GAP),
    y: LIB_TOP - SHELF_H,
    w: SHELF_W,
    h: SHELF_H,
}))
// each shelf's world box, left to right (index = SHELVES index), bottom
// edge on the floor line. The solid back wall stops the player there

export const SHELF_REACH = 12 // reach: **8** -> **12**, reason: a sprint step in a slow frame (up to 18 px) is dropped whole at the wall, mechanism: 12 px of slack catches a player stopped short
// how far below a shelf's bottom edge (the floor line) the top of the
// player's feet box may be and still count as "at" that shelf

export const spawnSpot = (shelf?: number) => { // args: **none** -> **shelf?**, reason: coming back from a book puts the player at its shelf, mechanism: a shelf index spawns in front of that shelf, SHELF_SPAWN below the floor line
    const box = shelf === undefined ? undefined : shelfBoxes()[shelf]
    return box ? { x: box.x + box.w / 2, y: LIB_TOP + SHELF_SPAWN } : { x: LIB_W / 2, y: LIB_TOP + FLOOR_H / 2 }
}
const SHELF_SPAWN = 48
// world px from the floor line to the player's center when spawning at a shelf
// the middle of the floor; walking up from here reaches the shelves

export const libraryBg = (shelf?: number): BGProps => ({ ...spawnSpot(shelf), w: LIB_W, h: LIB_H, color: LIB_WOOD, sections: librarySections(), border: true, borderTopColor: LIB_WOOD_LINE }) // args: **none** -> **shelf?**, mechanism: passed to spawnSpot
// the BGProps GameScene reads once at mount: x / y is the spawn (and the
// camera's start), the base color is the wall wood so no light seam shows at
// a fractional zoom (as hallBg), and the top border takes the cap's color
