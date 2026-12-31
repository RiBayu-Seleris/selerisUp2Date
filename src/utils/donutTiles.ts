import { pseudoRandom, smoothStep } from '@/utils/canvasMath'
import { clampShade, restingShade, shadeColor, waveStrength } from '@/utils/pixelMosaic'
import type { MosaicPalette, ShadeSettings } from '@/utils/pixelMosaic'

export interface DonutTile {
  x: number
  y: number
  isRing: boolean
  noise: number
  reach: number
  brightness: number
}

interface DonutTileBounds {
  width: number
  height: number
  centerX: number
  radius: number
  minX: number
  minY: number
}

export interface CtaDonutLayout {
  width: number
  height: number
  isStacked: boolean
  copyBottom: number
  textRight: number
}

export interface DonutPaintOptions {
  width: number
  height: number
  seconds: number
  sentAt: number
}

const DONUT_TILE_GAP = 3
const DONUT_TILE_SIZE = 8
const DONUT_TILE_RADIUS = 2
const TILE_STEP = DONUT_TILE_SIZE + DONUT_TILE_GAP
const WAVE_SPREAD = 1.5
const WAVE_JITTER = 0.16
const WAVE_FADE_START = 0.4
const WAVE_FADE_END = 2.4
const WAVE_BASE_SHADE = 2.4
const WAVE_SHADE_RANGE = 2.6
const RING_BASE_SHADE = 1.1
const RING_SHADE_SCALE = 0.78
const WIDE_DONUT_OFFSET = 328
const WIDE_BOTTOM_MARGIN = 28
const STACKED_GAP = 12
const TEXT_CLEARANCE = 24

const SHADE_SETTINGS: ShadeSettings = {
  changeInterval: 5,
  shadeShares: [0.4, 0.64, 0.84, 0.95, 0.99, 1],
}

const GREEN_RAMP: MosaicPalette = [
  [22, 160, 70],
  [44, 190, 96],
  [92, 210, 134],
  [146, 228, 175],
  [200, 244, 215],
  [255, 255, 255],
]
const DONUT_HOLE = 0.42
const HALO_DENSITY = 0.42
const HALO_END = 1.75

const isOutsidePanel = (x: number, y: number, width: number): boolean =>
  x < DONUT_TILE_GAP || x + DONUT_TILE_SIZE > width - DONUT_TILE_GAP || y < DONUT_TILE_GAP

function layoutDonutTiles({ width, height, centerX, radius, minX, minY }: DonutTileBounds): DonutTile[] {
  const tiles: DonutTile[] = []
  const firstColumn = -Math.ceil(centerX / TILE_STEP)
  for (let row = 0; row * TILE_STEP < height; row++) {
    for (let column = firstColumn; column * TILE_STEP < width - centerX; column++) {
      const offsetX = (column + 0.5) * TILE_STEP
      const offsetY = (row + 0.5) * TILE_STEP
      const reach = Math.hypot(offsetX, offsetY) / radius
      const x = centerX + offsetX - DONUT_TILE_SIZE / 2
      const y = height - DONUT_TILE_GAP - row * TILE_STEP - DONUT_TILE_SIZE
      if (reach < DONUT_HOLE || isOutsidePanel(x, y, width)) continue

      const haloFade = smoothStep(1, HALO_END, reach)
      const isRing = !(reach > 1)
      const isHaloSkipped =
        x < minX || y < minY || pseudoRandom(column + 50, row + 90) > HALO_DENSITY * (1 - 0.8 * haloFade)
      if (!isRing && isHaloSkipped) continue

      tiles.push({
        x,
        y,
        isRing,
        noise: pseudoRandom(column, row),
        reach: (reach - DONUT_HOLE) / (1 - DONUT_HOLE),
        brightness: isRing ? 1 : 0.6 - 0.25 * haloFade,
      })
    }
  }
  return tiles
}

export function layoutCtaDonut({ width, height, isStacked, copyBottom, textRight }: CtaDonutLayout): DonutTile[] {
  const centerX = isStacked ? width / 2 : width - WIDE_DONUT_OFFSET
  return layoutDonutTiles({
    width,
    height,
    centerX,
    radius: Math.min(
      centerX - DONUT_TILE_GAP,
      width - centerX - DONUT_TILE_GAP,
      isStacked ? height - copyBottom - STACKED_GAP : height - WIDE_BOTTOM_MARGIN,
    ),
    minX: isStacked ? DONUT_TILE_GAP : textRight + TEXT_CLEARANCE,
    minY: isStacked ? copyBottom + STACKED_GAP : DONUT_TILE_GAP,
  })
}

function tileShade(tile: DonutTile, tileIndex: number, seconds: number, sentAt: number): number {
  const resting = restingShade(tileIndex, seconds, tile.noise, SHADE_SETTINGS)
  const sinceArrival = seconds - sentAt - WAVE_SPREAD * (tile.reach + (tile.noise - 0.5) * WAVE_JITTER)
  const wave = waveStrength(sinceArrival, WAVE_FADE_START, WAVE_FADE_END)
  const calm = tile.isRing ? RING_BASE_SHADE + resting * RING_SHADE_SCALE : resting
  const peak = WAVE_BASE_SHADE + WAVE_SHADE_RANGE * pseudoRandom(tileIndex, 7)
  return clampShade(calm + (peak - calm) * wave) * tile.brightness
}

export function paintDonutTiles(
  context: CanvasRenderingContext2D,
  tiles: readonly DonutTile[],
  { width, height, seconds, sentAt }: DonutPaintOptions,
): void {
  context.clearRect(0, 0, width, height)
  tiles.forEach((tile, tileIndex) => {
    context.fillStyle = shadeColor(GREEN_RAMP, tileShade(tile, tileIndex, seconds, sentAt))
    context.beginPath()
    context.roundRect(tile.x, tile.y, DONUT_TILE_SIZE, DONUT_TILE_SIZE, DONUT_TILE_RADIUS)
    context.fill()
  })
}
