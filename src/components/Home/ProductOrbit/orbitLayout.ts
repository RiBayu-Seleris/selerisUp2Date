import {
  BASE_ITEM_SCALE,
  BOB_HEIGHT,
  CARD_HEIGHT,
  CARD_WIDTH,
  DOT_SIZE,
  FOG,
  GRAY,
  HALF_ARC,
  HUB_GAP,
  ITEM_COUNT,
  MIN_SCALE,
  PHONE_HALF_ARC,
  POLE_HEIGHT,
  TABLET_HALF_ARC,
  TAU,
  fitRadiusX,
  scaleAt,
  showAt,
} from './orbitMath'

export interface OrbitGeometry {
  cx: number
  cy: number
  rx: number
  ry: number
  pole: number
  bob: number
  half: number
}

export interface OrbitRing {
  ready: boolean
  kn: number
  cx: number
  cy: number
  rx: number
  ry: number
  dash: string
  hubX: number
  hubY: number
}

export const INITIAL_RING: OrbitRing = {
  ready: false,
  kn: BASE_ITEM_SCALE,
  cx: 0,
  cy: 0,
  rx: 0,
  ry: 0,
  dash: '2 7',
  hubX: 0,
  hubY: 0,
}

interface LayoutInput {
  width: number
  k: number
  hubRadius: number
  isPhone: boolean
  isTablet: boolean
}

function halfArcFor(isPhone: boolean, isTablet: boolean) {
  if (isPhone) return Math.min(HALF_ARC, PHONE_HALF_ARC)
  if (isTablet) return Math.min(HALF_ARC, TABLET_HALF_ARC)
  return HALF_ARC
}

function fitItemScale(width: number, k: number, half: number, isPhone: boolean) {
  let kn = BASE_ITEM_SCALE
  let rx = fitRadiusX(width, k * kn, half)
  if (!isPhone) return { kn, rx }
  const stepSin = Math.sin(TAU / ITEM_COUNT)
  const side = scaleAt(Math.cos(TAU / ITEM_COUNT))
  for (let factor = 1; factor >= 0.7; factor -= 0.02) {
    kn = BASE_ITEM_SCALE * factor
    rx = fitRadiusX(width, k * kn, half)
    if (rx * stepSin >= (CARD_WIDTH * k * kn * (side + 1)) / 2 + 8 * k) break
  }
  return { kn, rx }
}

function itemReach(ry: number, scale: number, pole: number, bob: number, half: number) {
  const cardHeight = CARD_HEIGHT * scale
  let reach = ry + DOT_SIZE * scale
  for (let degrees = 0; degrees <= 180; degrees += 3) {
    const show = showAt(degrees, half)
    if (show < 0.03) continue
    const cos = Math.cos((degrees * Math.PI) / 180)
    const depthScale = MIN_SCALE + (1 - MIN_SCALE) * ((cos + 1) / 2)
    const height = ((pole + bob) * show + cardHeight * (0.6 + 0.4 * show)) * depthScale
    reach = Math.max(reach, height - ry * cos)
  }
  return reach
}

export function computeOrbitLayout({ width, k, hubRadius, isPhone, isTablet }: LayoutInput) {
  const half = halfArcFor(isPhone, isTablet)
  const { kn, rx } = fitItemScale(width, k, half, isPhone)
  const scale = k * kn
  const cardHeight = CARD_HEIGHT * scale
  const pole = POLE_HEIGHT * scale
  const bob = BOB_HEIGHT * scale
  const ry = rx * Math.min(0.48, Math.max(0.3, 0.3 + (900 - width) * 0.0003))
  const hubLift = Math.max((pole + cardHeight / 2) * 0.95, pole + bob + cardHeight + HUB_GAP * k + hubRadius - ry)
  const reach = itemReach(ry, scale, pole, bob, half)
  const pad = 20 * k
  const cy = pad + Math.max(reach, hubLift + hubRadius)
  const cx = width / 2
  const stageHeight = Math.ceil(cy + ry + DOT_SIZE * scale + pad)
  const a = rx * 1.08
  const b = ry * 1.08
  const perimeter = Math.PI * (3 * (a + b) - Math.sqrt((3 * a + b) * (a + 3 * b)))
  const repeats = Math.max(1, Math.round(perimeter / 9))
  const ring: OrbitRing = {
    ready: true,
    kn,
    cx,
    cy,
    rx,
    ry,
    dash: `2 ${(perimeter / repeats - 2).toFixed(3)}`,
    hubX: cx,
    hubY: cy - hubLift,
  }
  return {
    geometry: { cx, cy, rx, ry, pole, bob, half },
    ring,
    stageHeight,
    dashUnit: perimeter / ITEM_COUNT,
  }
}

export function paintOrbitNodes(
  nodes: (HTMLElement | null)[],
  position: number,
  geometry: OrbitGeometry,
  seconds: number,
  reduceMotion: boolean,
) {
  const { cx, cy, rx, ry, pole, bob, half } = geometry
  for (let index = 0; index < ITEM_COUNT; index++) {
    const element = nodes[index]
    if (!element) continue
    const angle = ((index - position) / ITEM_COUNT) * TAU
    const cos = Math.cos(angle)
    const depth = (cos + 1) / 2
    const scale = MIN_SCALE + (1 - MIN_SCALE) * depth
    const degrees = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI
    const show = showAt(degrees, half)
    const lift = reduceMotion ? 0 : ((Math.sin(seconds * 1.9 + index * 2.1) + 1) / 2) * bob
    const rise = (pole + lift) * show
    const x = cx + Math.sin(angle) * rx
    const y = cy + cos * ry
    element.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`
    element.style.zIndex = String(10 + Math.round(depth * 100))
    element.style.setProperty('--fog', ((1 - depth) * FOG).toFixed(3))
    element.style.setProperty('--py', `${rise.toFixed(2)}px`)
    element.style.setProperty('--ps', (rise / (pole + bob)).toFixed(4))
    element.style.setProperty('--cs', (0.6 + 0.4 * show).toFixed(4))
    element.style.setProperty('--co', show.toFixed(3))
    element.style.setProperty('--vis', show < 0.03 ? 'hidden' : 'visible')
    element.style.setProperty('--gs', (Math.min(1, Math.max(0, (degrees - 12) / 40)) * GRAY).toFixed(3))
  }
}

export function measureCaptionLines(captionBox: HTMLElement, descriptions: (HTMLElement | null)[]) {
  const max = parseFloat(getComputedStyle(captionBox).getPropertyValue('--max-lines')) || 3
  let fewest = Infinity
  for (const element of descriptions) {
    if (!element) continue
    const lineHeight = parseFloat(getComputedStyle(element).lineHeight)
    if (lineHeight) fewest = Math.min(fewest, Math.round(element.scrollHeight / lineHeight))
  }
  if (!Number.isFinite(fewest)) return null
  return Math.max(2, Math.min(max, fewest))
}
