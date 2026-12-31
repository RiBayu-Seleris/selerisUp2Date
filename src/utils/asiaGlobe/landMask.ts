export type LandMask = Uint8ClampedArray

type ContourCrossing = [column: number, row: number]

export const TEXTURE_SIZE = 900
const CONTOUR_GRID = 150
const CONTOUR_SAMPLE_STEP = TEXTURE_SIZE / CONTOUR_GRID
const BLUR_RADIUS = 5
const BLUR_PASSES = 3

export const createCanvas = (size: number): HTMLCanvasElement => {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  return canvas
}

export function createLandMask(land: Path2D, isVitals: boolean): LandMask {
  const context = createCanvas(TEXTURE_SIZE).getContext('2d', {
    willReadFrequently: true,
  })!
  const half = TEXTURE_SIZE / 2
  context.setTransform(half, 0, 0, half, half, half)
  if (!isVitals) context.fill(land)
  return context.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data
}

function blurLandField(field: Float32Array): Float32Array {
  const cellCount = CONTOUR_GRID * CONTOUR_GRID
  let blurred = field
  for (let pass = 0; pass < BLUR_PASSES; pass++) {
    for (const step of [1, CONTOUR_GRID]) {
      const next = new Float32Array(cellCount)
      for (let cell = 0; cell < cellCount; cell++) {
        let sum = 0
        for (let offset = -BLUR_RADIUS; offset <= BLUR_RADIUS; offset++) {
          sum += blurred[Math.min(cellCount - 1, Math.max(0, cell + offset * step))]
        }
        next[cell] = sum / (BLUR_RADIUS * 2 + 1)
      }
      blurred = next
    }
  }
  return blurred
}

const oceanCurrents = (x: number, y: number): number =>
  0.34 * Math.exp(-((x + 0.45) ** 2 + (y - 0.52) ** 2) / 0.03) +
  0.3 * Math.exp(-((x - 0.62) ** 2 + (y - 0.12) ** 2) / 0.05) +
  0.12 * Math.sin(x * 5 + 2 * y) * Math.cos(y * 5 - x)

function contourCrossings(
  field: Float32Array,
  cell: number,
  column: number,
  row: number,
  level: number,
): ContourCrossing[] {
  const topLeft = field[cell] - level
  const topRight = field[cell + 1] - level
  const bottomRight = field[cell + CONTOUR_GRID + 1] - level
  const bottomLeft = field[cell + CONTOUR_GRID] - level
  const crossings: ContourCrossing[] = []
  if (topLeft * topRight < 0) {
    crossings.push([column + topLeft / (topLeft - topRight), row])
  }
  if (topRight * bottomRight < 0) {
    crossings.push([column + 1, row + topRight / (topRight - bottomRight)])
  }
  if (bottomRight * bottomLeft < 0) {
    crossings.push([column + bottomLeft / (bottomLeft - bottomRight), row + 1])
  }
  if (bottomLeft * topLeft < 0) {
    crossings.push([column, row + topLeft / (topLeft - bottomLeft)])
  }
  return crossings
}

export function createContours(mask: LandMask): Path2D {
  const cellCount = CONTOUR_GRID * CONTOUR_GRID
  const landAt = (cell: number): number => {
    const pixelRow = Math.floor(cell / CONTOUR_GRID) * CONTOUR_SAMPLE_STEP + 3
    const pixelColumn = (cell % CONTOUR_GRID) * CONTOUR_SAMPLE_STEP + 3
    return mask[(pixelRow * TEXTURE_SIZE + pixelColumn) * 4 + 3] / 255
  }
  const land = Float32Array.from({ length: cellCount }, (_, cell) => landAt(cell))
  const field = blurLandField(land)
  for (let cell = 0; cell < cellCount; cell++) {
    const x = ((cell % CONTOUR_GRID) / CONTOUR_GRID) * 2 - 1
    const y = (Math.floor(cell / CONTOUR_GRID) / CONTOUR_GRID) * 2 - 1
    field[cell] += oceanCurrents(x, y)
  }

  const path = new Path2D()
  const toDisc = (gridPosition: number): number => (gridPosition / (CONTOUR_GRID - 1)) * 2 - 1
  for (let level = -0.08; level < 0.62; level += 0.045) {
    for (let row = 0; row < CONTOUR_GRID - 1; row++) {
      for (let column = 0; column < CONTOUR_GRID - 1; column++) {
        const cell = row * CONTOUR_GRID + column
        if (land[cell] > 0.5 || Math.hypot(toDisc(column), toDisc(row)) > 1) {
          continue
        }
        const crossings = contourCrossings(field, cell, column, row, level)
        for (let index = 0; index + 1 < crossings.length; index += 2) {
          path.moveTo(toDisc(crossings[index][0]), toDisc(crossings[index][1]))
          path.lineTo(toDisc(crossings[index + 1][0]), toDisc(crossings[index + 1][1]))
        }
      }
    }
  }
  return path
}
