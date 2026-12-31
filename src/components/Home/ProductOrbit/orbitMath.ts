import { productOrbit } from '@/Data/ProductOrbit'

export const ORBIT_ITEMS = productOrbit
export const ITEM_COUNT = ORBIT_ITEMS.length
export const TAU = Math.PI * 2
export const BASE_ITEM_SCALE = Math.min(1, Math.max(0.7, Math.pow(9 / ITEM_COUNT, 0.35)))
export const COMPACT_NAV = ITEM_COUNT > 12
export const CARD_WIDTH = 196
export const CARD_HEIGHT = 84
export const POLE_HEIGHT = 26
export const BOB_HEIGHT = 12
export const DOT_SIZE = 10
export const HUB_GAP = 24
export const MIN_SCALE = 0.56
export const FOG = 0.62
export const STEP_SECONDS = Math.max(3.5, Math.min(5, 45 / ITEM_COUNT))
export const HOLD_MS = 5000
const VISIBLE_ITEMS = 9
export const HALF_ARC = Math.min(200, (VISIBLE_ITEMS / ITEM_COUNT) * 180)
export const PHONE_HALF_ARC = 65
export const TABLET_HALF_ARC = 105
export const GRAY = ITEM_COUNT > 12 ? 0.9 : 0

export function smooth(value: number) {
  const x = Math.min(1, Math.max(0, value))
  return x * x * (3 - 2 * x)
}

export function showAt(degrees: number, halfArc = HALF_ARC) {
  return smooth((halfArc + 15 - degrees) / 40)
}

export function scaleAt(cos: number) {
  return MIN_SCALE + (1 - MIN_SCALE) * ((cos + 1) / 2)
}

export function fitRadiusX(width: number, scale: number, halfArc: number) {
  let radiusX = Math.min(540, (width / 2 - 2) / 1.08)
  for (let degrees = 3; degrees <= 180; degrees += 3) {
    const show = showAt(degrees, halfArc)
    const sin = Math.sin((degrees * Math.PI) / 180)
    if (show < 0.15 || sin < 0.05) continue
    const cos = Math.cos((degrees * Math.PI) / 180)
    const halfWidth = (CARD_WIDTH * scale * scaleAt(cos) * (0.6 + 0.4 * show)) / 2
    radiusX = Math.min(radiusX, (width / 2 - 4 - halfWidth) / sin)
  }
  return radiusX
}

export function easeInOut(progress: number) {
  if (progress < 0.5) return 4 * progress * progress * progress
  return 1 - Math.pow(-2 * progress + 2, 3) / 2
}

export function pad2(value: number) {
  return String(value).padStart(2, '0')
}

export function wrapIndex(position: number) {
  return ((Math.round(position) % ITEM_COUNT) + ITEM_COUNT) % ITEM_COUNT
}
