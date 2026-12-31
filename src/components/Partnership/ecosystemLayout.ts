import type { PartnerPathKey } from '@/Data/PartnershipList'
import { createRoundedPolyline } from '@/components/Partnership/roundedDiamond'
import type { Point, RoundedDiamondOptions } from '@/components/Partnership/roundedDiamond'

export interface CanvasSize {
  width: number
  height: number
}

export interface PlatformLayout extends RoundedDiamondOptions {
  glassDepth: number
  bodyDepth: number
  thickness: number
}

export interface RevealDelays {
  orbits: number
  platform: number
  flow: number
}

export interface PartnerCardLayout {
  anchor: Point
  placement: 'above' | 'below'
  revealDelay: number
  swayDelay: number
}

interface ConnectionRoute {
  key: PartnerPathKey
  revealDelay: number
  route: Point[]
}

export interface EcosystemConnection {
  key: PartnerPathKey
  revealDelay: number
  path: string
  start: Point
  end: Point
}

export type LayoutBox = Point & CanvasSize

export interface PercentBox {
  left: string
  top: string
  width: string
  height: string
}

export interface AnalyticsPanel {
  variant: 'line' | 'bar' | 'donut'
  box: LayoutBox
  transform: string
  revealDelay: number
  floatDuration: number
  floatDelay: number
}

export interface AmbientParticle extends Point {
  size: number
  duration: number
  delay: number
  isCompactVisible?: boolean
}

export type OrbitRadii = number[]
export type OrbitNodeAngles = number[]

export const CANVAS: CanvasSize = { width: 840, height: 660 }
export const VIEW_BOX = `0 0 ${CANVAS.width} ${CANVAS.height}`

export const PLATFORM: PlatformLayout = {
  x: 414,
  y: 306,
  halfWidth: 148,
  halfHeight: 105,
  cornerRatio: 0.34,
  glassDepth: 12,
  bodyDepth: 32,
  thickness: 46,
}
export const PLATFORM_BASE_Y = PLATFORM.y + PLATFORM.halfHeight + PLATFORM.thickness

export const ORBIT_CENTER: Point = { x: 414, y: 328 }
export const HALO_RADIUS = 258
export const ORBIT_RADII: OrbitRadii = [188, 252]
export const DOTTED_ORBIT_RADIUS = 302
export const ORBIT_NODE_ANGLES: OrbitNodeAngles = [-86, 41, 141]

export const REVEAL_DELAY_MS: RevealDelays = {
  orbits: 400,
  platform: 400,
  flow: 1700,
}

export const PARTNER_CARD_LAYOUT: Record<PartnerPathKey, PartnerCardLayout> = {
  referral: {
    anchor: { x: 219, y: 214 },
    placement: 'above',
    revealDelay: 1050,
    swayDelay: -1.5,
  },
  reseller: {
    anchor: { x: 685, y: 245 },
    placement: 'above',
    revealDelay: 1200,
    swayDelay: -4.2,
  },
  solution: {
    anchor: { x: 414, y: 497 },
    placement: 'below',
    revealDelay: 1350,
    swayDelay: -2.8,
  },
}

const CONNECTION_CORNER_RADIUS = 14
const EDGE_JOIN_RATIO = 0.3

const pointOnUpperEdge = (direction: number): Point => ({
  x: Math.round(PLATFORM.x + direction * PLATFORM.halfWidth * (1 - EDGE_JOIN_RATIO)),
  y: Math.round(PLATFORM.y - PLATFORM.halfHeight * EDGE_JOIN_RATIO),
})

export const CONNECTIONS: EcosystemConnection[] = (
  [
    {
      key: 'referral',
      revealDelay: 700,
      route: [pointOnUpperEdge(-1), { x: 219, y: 244 }],
    },
    {
      key: 'reseller',
      revealDelay: 820,
      route: [pointOnUpperEdge(1), { x: 685, y: 264 }],
    },
    {
      key: 'solution',
      revealDelay: 940,
      route: [{ x: PLATFORM.x, y: PLATFORM_BASE_Y }],
    },
  ] satisfies ConnectionRoute[]
).map(({ key, revealDelay, route }) => {
  const points = [...route, PARTNER_CARD_LAYOUT[key].anchor]
  return {
    key,
    revealDelay,
    path: createRoundedPolyline(points, CONNECTION_CORNER_RADIUS),
    start: points[0],
    end: points[points.length - 1],
  }
})

export const ANALYTICS_PANELS: AnalyticsPanel[] = [
  {
    variant: 'line',
    box: { x: 512, y: 14, width: 158, height: 112 },
    transform: 'perspective(700px) rotateX(10deg) rotateY(-20deg) rotateZ(3deg)',
    revealDelay: 1300,
    floatDuration: 9,
    floatDelay: -2,
  },
  {
    variant: 'bar',
    box: { x: 10, y: 300, width: 128, height: 132 },
    transform: 'perspective(700px) rotateY(26deg) rotateZ(-2deg)',
    revealDelay: 1450,
    floatDuration: 10.5,
    floatDelay: -5,
  },
  {
    variant: 'donut',
    box: { x: 622, y: 312, width: 176, height: 150 },
    transform: 'perspective(700px) rotateY(-26deg) rotateZ(2deg)',
    revealDelay: 1600,
    floatDuration: 8.5,
    floatDelay: -1,
  },
]

export const AMBIENT_PARTICLES: AmbientParticle[] = [
  { x: 140, y: 120, size: 8, duration: 9, delay: -1, isCompactVisible: true },
  { x: 742, y: 80, size: 6, duration: 11, delay: -4 },
  { x: 92, y: 520, size: 9, duration: 10, delay: -2, isCompactVisible: true },
  { x: 770, y: 548, size: 7, duration: 12, delay: -6 },
  { x: 306, y: 600, size: 6, duration: 9.5, delay: -3 },
  {
    x: 566,
    y: 612,
    size: 8,
    duration: 10.5,
    delay: -7,
    isCompactVisible: true,
  },
  { x: 300, y: 36, size: 5, duration: 11.5, delay: -5 },
]

export const toPercentX = (value: number): string => `${(value / CANVAS.width) * 100}%`
export const toPercentY = (value: number): string => `${(value / CANVAS.height) * 100}%`

export const toPercentBox = ({ x, y, width, height }: LayoutBox): PercentBox => ({
  left: toPercentX(x),
  top: toPercentY(y),
  width: toPercentX(width),
  height: toPercentY(height),
})

export const pointOnCircle = (center: Point, radius: number, angleInDegrees: number): Point => {
  const angle = (angleInDegrees * Math.PI) / 180
  return {
    x: center.x + radius * Math.cos(angle),
    y: center.y + radius * Math.sin(angle),
  }
}
