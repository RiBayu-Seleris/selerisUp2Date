import { pseudoRandom } from '@/utils/canvasMath'
import { clampShade, restingShade, shadeColor, waveStrength } from '@/utils/pixelMosaic'
import type { MosaicPalette, ShadeSettings } from '@/utils/pixelMosaic'

export interface AskGrid {
  width: number
  height: number
  columns: number
  rows: number
  offsetLeft: number
  offsetTop: number
  tileNoise: Float32Array
}

export interface AskGridPaintOptions {
  palette: MosaicPalette
  seconds: number
  sentAt: number
}

export type AskPalettes = Record<'light' | 'dark', MosaicPalette>

const TILE_SIZE = 18
const TILE_GAP = 5
const TILE_STEP = TILE_SIZE + TILE_GAP
const TILE_RADIUS = 4
const WAVE_SPREAD = 1.5
const WAVE_JITTER = 0.16
const WAVE_FADE_START = 0.45
const WAVE_FADE_END = 2.6
const WAVE_BASE_SHADE = 2.6
const WAVE_SHADE_RANGE = 2.4

const SHADE_SETTINGS: ShadeSettings = {
  changeInterval: 5,
  shadeShares: [0.5, 0.69, 0.86, 0.95, 0.98, 1],
}

export const ASK_PALETTES: AskPalettes = {
  light: [
    [236, 237, 238],
    [232, 246, 237],
    [186, 227, 200],
    [140, 208, 163],
    [70, 178, 110],
    [24, 138, 62],
  ],
  dark: [
    [42, 45, 51],
    [30, 56, 40],
    [28, 84, 50],
    [28, 118, 62],
    [30, 156, 76],
    [61, 220, 132],
  ],
}

export function measureAskGrid(width: number, height: number): AskGrid {
  const columns = Math.floor((width - TILE_GAP) / TILE_STEP)
  const rows = Math.floor((height - TILE_GAP) / TILE_STEP)
  return {
    width,
    height,
    columns,
    rows,
    offsetLeft: (width - columns * TILE_STEP + TILE_GAP) / 2,
    offsetTop: (height - rows * TILE_STEP + TILE_GAP) / 2,
    tileNoise: Float32Array.from({ length: columns * rows }, () => Math.random()),
  }
}

function tileShade(grid: AskGrid, tileIndex: number, reach: number, seconds: number, sentAt: number): number {
  const noise = grid.tileNoise[tileIndex]
  const resting = restingShade(tileIndex, seconds, noise, SHADE_SETTINGS)
  const sinceArrival = seconds - sentAt - WAVE_SPREAD * (reach + (noise - 0.5) * WAVE_JITTER)
  const wave = waveStrength(sinceArrival, WAVE_FADE_START, WAVE_FADE_END)
  const peak = WAVE_BASE_SHADE + WAVE_SHADE_RANGE * pseudoRandom(tileIndex, 7)
  return clampShade(resting + (peak - resting) * wave)
}

export function paintAskGrid(
  context: CanvasRenderingContext2D,
  grid: AskGrid,
  { palette, seconds, sentAt }: AskGridPaintOptions,
): void {
  const { columns, rows, offsetLeft, offsetTop } = grid
  const centerColumn = (columns - 1) / 2
  const centerRow = (rows - 1) / 2
  const farthest = Math.hypot(centerColumn, centerRow)
  context.clearRect(0, 0, grid.width, grid.height)
  for (let row = 0, tileIndex = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++, tileIndex++) {
      const reach = Math.hypot(column - centerColumn, row - centerRow) / farthest
      const shade = tileShade(grid, tileIndex, reach, seconds, sentAt)
      context.fillStyle = shadeColor(palette, shade)
      context.beginPath()
      context.roundRect(offsetLeft + column * TILE_STEP, offsetTop + row * TILE_STEP, TILE_SIZE, TILE_SIZE, TILE_RADIUS)
      context.fill()
    }
  }
}
