export interface Point {
  x: number
  y: number
}

export interface RoundedDiamondOptions extends Point {
  halfWidth: number
  halfHeight: number
  cornerRatio: number
}

export interface RoundedDiamond {
  outline: (offsetY?: number) => string
  frontEdge: (offsetY?: number) => string
  side: (topOffset: number, bottomOffset: number) => string
}

type PointPair = [horizontal: number, vertical: number]

const POINTS_PER_CORNER = 16
const CORNER_SIGNS = [
  [1, 1],
  [-1, 1],
  [-1, -1],
  [1, -1],
]

const roundToTenth = (value: number): number => Math.round(value * 10) / 10

const formatPoint = ([x, y]: PointPair, offsetY: number): string => `${roundToTenth(x)} ${roundToTenth(y + offsetY)}`

const createUnitOutline = (cornerRatio: number): PointPair[] => {
  const inset = 1 - cornerRatio
  return CORNER_SIGNS.flatMap(([signX, signY], cornerIndex) =>
    Array.from({ length: POINTS_PER_CORNER + 1 }, (_, step): PointPair => {
      const angle = ((cornerIndex + step / POINTS_PER_CORNER) * Math.PI) / 2
      const u = signX * inset + cornerRatio * Math.cos(angle)
      const v = signY * inset + cornerRatio * Math.sin(angle)
      return [(u - v) / Math.SQRT2, (u + v) / Math.SQRT2]
    }),
  )
}

export function createRoundedDiamond({
  x,
  y,
  halfWidth,
  halfHeight,
  cornerRatio,
}: RoundedDiamondOptions): RoundedDiamond {
  const extent = Math.SQRT2 * (1 - cornerRatio) + cornerRatio
  const points = createUnitOutline(cornerRatio).map(([u, v]): PointPair => [
    x + (u / extent) * halfWidth,
    y + (v / extent) * halfHeight,
  ])
  const frontHalf = points.filter(([, pointY]) => pointY >= y).sort((first, second) => first[0] - second[0])
  const backHalf = points.filter(([, pointY]) => pointY <= y).sort((first, second) => second[0] - first[0])

  const joinPoints = (list: PointPair[], offsetY: number): string =>
    list.map((point) => formatPoint(point, offsetY)).join(' L')

  return {
    outline: (offsetY = 0) => `M${joinPoints(points, offsetY)}Z`,
    frontEdge: (offsetY = 0) => `M${joinPoints(frontHalf, offsetY)}`,
    side: (topOffset, bottomOffset) => `M${joinPoints(frontHalf, bottomOffset)} L${joinPoints(backHalf, topOffset)}Z`,
  }
}

const moveToward = (from: Point, to: Point, distance: number): Point => {
  const length = Math.hypot(to.x - from.x, to.y - from.y)
  const ratio = Math.min(distance / length, 0.5)
  return {
    x: roundToTenth(from.x + (to.x - from.x) * ratio),
    y: roundToTenth(from.y + (to.y - from.y) * ratio),
  }
}

export function createRoundedPolyline(points: readonly Point[], cornerRadius: number): string {
  const [start, ...rest] = points
  const segments = rest.map((corner, index) => {
    const next = rest[index + 1]
    if (!next) return `L${corner.x} ${corner.y}`
    const entry = moveToward(corner, points[index], cornerRadius)
    const exit = moveToward(corner, next, cornerRadius)
    return `L${entry.x} ${entry.y} Q${corner.x} ${corner.y} ${exit.x} ${exit.y}`
  })
  return [`M${start.x} ${start.y}`, ...segments].join(' ')
}
