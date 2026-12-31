import { TAU, smoothStep } from '@/utils/canvasMath'

export interface WideRibbonLayout {
  width: number
  height: number
  textTop: number
  textBottom: number
  titleWidth: number
}

export interface NarrowRibbonLayout {
  width: number
  artTop: number
  artHeight: number
  copyTop: number
  copyHeight: number
}

export interface RibbonArea {
  x: number
  y: number
  radiusX: number
  radiusY: number
}

export interface RibbonAreas {
  ribbonArea: RibbonArea
  clearArea: RibbonArea
}

export interface RibbonGrid {
  width: number
  height: number
  cellWidth: number
  cellHeight: number
  columns: number
  rows: number
  dotSizes: Float32Array
  depths: Float32Array
  isAccent: Uint8Array
  grain: Float32Array
}

export interface RibbonColors {
  ink: string
  accent: string
}

export interface RibbonPaintOptions {
  clearArea: RibbonArea
  intro: number
  colors: RibbonColors
}

type RibbonVector = [horizontal: number, vertical: number, depth: number]

const WIDE_CELL_MIN_WIDTH = 6
const WIDE_CELLS_ACROSS = 240
const NARROW_CELL_WIDTH = 4.8
const CELL_ASPECT_RATIO = 1.55
const LENGTH_SAMPLES_PER_COLUMN = 7
const WIDTH_SAMPLES_PER_ROW = 2.2
const ACCENT_THRESHOLD = 0.42
const DOT_SCALE = 0.72
const MIN_VISIBLE_DOT = 0.07
const TEXT_CLEARANCE_X = 24
const TEXT_CLEARANCE_Y = 36

const ribbonPoint = (angle: number, spin: number): RibbonVector => [
  1.12 * Math.cos(angle + 0.35 * Math.sin(spin)),
  0.42 * Math.sin(2 * angle + spin) + 0.16 * Math.sin(angle - spin),
  0.55 * Math.sin(angle),
]

const ribbonTwist = (angle: number, spin: number): number => angle + 0.9 * Math.sin(angle + spin) + spin

const normalize = ([x, y, z]: RibbonVector): RibbonVector => {
  const length = Math.hypot(x, y, z) || 1
  return [x / length, y / length, z / length]
}

export function wideRibbonAreas({ width, height, textTop, textBottom, titleWidth }: WideRibbonLayout): RibbonAreas {
  const textCenterY = (textTop + textBottom) / 2
  return {
    ribbonArea: {
      x: width / 2,
      y: textCenterY + height * 0.03,
      radiusX: width * 0.5,
      radiusY: height * 0.3,
    },
    clearArea: {
      x: width / 2,
      y: textCenterY,
      radiusX: titleWidth / 2 + TEXT_CLEARANCE_X,
      radiusY: (textBottom - textTop) / 2 + TEXT_CLEARANCE_Y,
    },
  }
}

export function narrowRibbonAreas({ width, artTop, artHeight, copyTop, copyHeight }: NarrowRibbonLayout): RibbonAreas {
  return {
    ribbonArea: {
      x: width / 2,
      y: artTop + artHeight / 2,
      radiusX: width * 0.5,
      radiusY: artHeight * 0.42,
    },
    clearArea: {
      x: width / 2,
      y: copyTop,
      radiusX: width,
      radiusY: copyHeight,
    },
  }
}

export function createRibbonGrid(width: number, height: number, isWide: boolean): RibbonGrid {
  const cellWidth = isWide ? Math.max(WIDE_CELL_MIN_WIDTH, width / WIDE_CELLS_ACROSS) : NARROW_CELL_WIDTH
  const cellHeight = cellWidth * CELL_ASPECT_RATIO
  const columns = Math.ceil(width / cellWidth)
  const rows = Math.ceil(height / cellHeight)
  const cellCount = columns * rows

  return {
    width,
    height,
    cellWidth,
    cellHeight,
    columns,
    rows,
    dotSizes: new Float32Array(cellCount),
    depths: new Float32Array(cellCount),
    isAccent: new Uint8Array(cellCount),
    grain: Float32Array.from({ length: cellCount }, () => Math.random()),
  }
}

function shadeRibbonPoint(
  grid: RibbonGrid,
  cellIndex: number,
  along: number,
  across: number,
  depth: number,
  light: number,
  spin: number,
): void {
  const fold = 0.5 + 0.5 * Math.sin(across * 5 + along * 9 + 2 * Math.sin(along * 3 - spin))
  const grainy = 0.5 + 0.5 * Math.sin(along * 46 + across * 11)
  let dotSize = 0.1 + 0.95 * Math.pow(1 - light, 0.9) * (0.35 + 0.65 * fold) + 0.3 * fold * grainy
  dotSize *= 0.62 + 0.5 * (depth + 0.6)
  dotSize *= 1 - Math.pow(Math.abs(across), 6) * 0.7
  grid.dotSizes[cellIndex] = Math.min(1, dotSize)

  const patch = Math.sin(along * 4 - spin) * Math.cos(across * 2.4 + along * 2 + spin)
  const threshold = ACCENT_THRESHOLD + (grid.grain[cellIndex] - 0.5) * 0.5
  grid.isAccent[cellIndex] = patch > threshold ? 1 : 0
}

export function projectRibbon(grid: RibbonGrid, area: RibbonArea, phase: number): void {
  const { columns, rows, cellWidth, cellHeight, depths } = grid
  grid.dotSizes.fill(0)
  depths.fill(-Infinity)

  const lengthSamples = columns * LENGTH_SAMPLES_PER_COLUMN
  const widthSamples = Math.ceil(rows * WIDTH_SAMPLES_PER_ROW)
  const spin = phase * TAU

  for (let lengthStep = 0; lengthStep < lengthSamples; lengthStep++) {
    const along = (lengthStep / lengthSamples) * TAU
    const [x, y, z] = ribbonPoint(along, spin)
    const [nextX, nextY, nextZ] = ribbonPoint(along + 0.01, spin)
    const [tangentX, tangentY, tangentZ] = normalize([
      (nextX - x) * area.radiusX,
      (nextY - y) * area.radiusY,
      (nextZ - z) * area.radiusX,
    ])

    const twist = ribbonTwist(along, spin)
    const sideX = 0.45 * Math.sin(twist) * Math.cos(along)
    const sideY = Math.cos(twist)
    const sideZ = Math.sin(twist)

    const [normalX, normalY, normalZ] = normalize([
      tangentY * sideZ - tangentZ * sideY,
      tangentZ * sideX - tangentX * sideZ,
      tangentX * sideY - tangentY * sideX,
    ])
    const light = Math.abs(0.35 * normalX + 0.6 * normalY + 0.72 * normalZ)

    for (let widthStep = 0; widthStep <= widthSamples; widthStep++) {
      const across = (widthStep / widthSamples) * 2 - 1
      const depth = z + across * sideZ * 0.3
      const perspective = 1 / (1 - depth * 0.42)
      const pixelX = area.x + (x * area.radiusX + across * sideX * area.radiusY * 0.62) * perspective
      const pixelY = area.y + (y + across * sideY * 0.62) * area.radiusY * perspective
      const column = Math.floor(pixelX / cellWidth)
      const row = Math.floor(pixelY / cellHeight)
      if (column < 0 || row < 0 || column >= columns || row >= rows) continue

      const cellIndex = row * columns + column
      if (depth <= depths[cellIndex]) continue
      depths[cellIndex] = depth
      shadeRibbonPoint(grid, cellIndex, along, across, depth, light, spin)
    }
  }
}

export function drawRibbonDots(
  context: CanvasRenderingContext2D,
  grid: RibbonGrid,
  { clearArea, intro, colors }: RibbonPaintOptions,
): void {
  const { width, height, columns, rows, cellWidth, cellHeight } = grid
  const inkDots = new Path2D()
  const accentDots = new Path2D()

  const visibilityAt = (x: number, y: number): number =>
    intro *
    smoothStep(0.1 * height, 0.17 * height, y) *
    (1 - smoothStep(0.9 * height, 0.99 * height, y)) *
    smoothStep(0.92, 1.45, Math.hypot((x - clearArea.x) / clearArea.radiusX, (y - clearArea.y) / clearArea.radiusY))

  context.clearRect(0, 0, width, height)
  for (let row = 0, cellIndex = 0; row < rows; row++) {
    const y = (row + 0.5) * cellHeight
    for (let column = 0; column < columns; column++, cellIndex++) {
      if (!grid.dotSizes[cellIndex]) continue
      const x = (column + 0.5) * cellWidth
      const dotSize = grid.dotSizes[cellIndex] * visibilityAt(x, y)
      if (dotSize < MIN_VISIBLE_DOT) continue
      const radius = dotSize * cellWidth * DOT_SCALE * 0.5
      const path = grid.isAccent[cellIndex] ? accentDots : inkDots
      path.moveTo(x + radius, y)
      path.arc(x, y, radius, 0, TAU)
    }
  }

  context.fillStyle = colors.ink
  context.fill(inkDots)
  context.fillStyle = colors.accent
  context.fill(accentDots)
}
