import { TAU, mix, pseudoRandom, smoothStep } from '@/utils/canvasMath'
import type { GlobeGeography } from '@/utils/asiaGlobe/geography'
import { createCanvas, TEXTURE_SIZE } from '@/utils/asiaGlobe/landMask'
import type { LandMask } from '@/utils/asiaGlobe/landMask'
import type { GlobePalette } from '@/utils/asiaGlobe/palettes'
import { discToGeo } from '@/utils/asiaGlobe/projection'
import { layeredNoise, mountainHeight, valueNoise } from '@/utils/asiaGlobe/terrainNoise'

export type GlobeTextureGeography = Pick<GlobeGeography, 'mask' | 'contours' | 'land' | 'isVitals'>

const BASE_LAYER_SIZE = 1100
const SNOW_LATITUDE = 46

function terrainColor(
  palette: GlobePalette,
  x: number,
  y: number,
  pixelColumn: number,
  pixelRow: number,
  landShare: number,
): number[] {
  const tint = layeredNoise(x * 7 + 20, y * 7 + 9)
  const cloud = smoothStep(0.56, 0.78, layeredNoise(x * 4 + 3, y * 5 + 40)) * (0.45 + 0.4 * y)
  const water = [0, 1, 2].map((channel) => mix(palette.sea[channel], palette.cloud[channel], cloud))
  if (!landShare) return water

  const { longitude, latitude } = discToGeo(x, y)
  const rough = 1 - Math.abs(2 * layeredNoise(x * 34 + 5, y * 34) - 1) * 3.2
  const fine = valueNoise(x * 120, y * 120)
  const height = mountainHeight(longitude, latitude)
  const ridge = Math.min(1, height * (0.22 + 1.05 * Math.max(0, rough) * (0.45 + 0.75 * fine)))
  const snow =
    latitude > SNOW_LATITUDE ? (pseudoRandom(pixelColumn, pixelRow) - 0.5) * 0.35 * smoothStep(46, 56, latitude) : 0
  const tone = Math.min(1, Math.max(0, smoothStep(0.28, 0.72, tint) + snow))
  return water.map((value, channel) =>
    mix(
      value,
      mix(mix(palette.lowland[channel], palette.highland[channel], tone), palette.ridge[channel], ridge * 0.86),
      landShare,
    ),
  )
}

function paintTerrain(palette: GlobePalette, mask: LandMask): HTMLCanvasElement {
  const canvas = createCanvas(TEXTURE_SIZE)
  const context = canvas.getContext('2d')!
  const image = context.createImageData(TEXTURE_SIZE, TEXTURE_SIZE)
  const pixels = image.data
  for (let row = 0, offset = 0; row < TEXTURE_SIZE; row++) {
    for (let column = 0; column < TEXTURE_SIZE; column++, offset += 4) {
      const x = (column / TEXTURE_SIZE) * 2 - 1
      const y = (row / TEXTURE_SIZE) * 2 - 1
      if (x * x + y * y > 1.02) continue
      const landShare = mask[offset + 3] / 255
      const [red, green, blue] = terrainColor(palette, x, y, column, row, landShare)
      pixels[offset] = red
      pixels[offset + 1] = green
      pixels[offset + 2] = blue
      pixels[offset + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
  return canvas
}

function sprinkleDots(context: CanvasRenderingContext2D): void {
  for (let y = -0.1; y < 1; y += 0.018) {
    for (let x = -1; x < 1; x += 0.018) {
      const density = smoothStep(-0.1, 0.35, y) * (0.5 + 0.5 * smoothStep(0.35, 0.65, valueNoise(x * 4 + 8, y * 4)))
      if (density > 0.1) context.fillRect(x, y, 0.0058 * density, 0.0058 * density)
    }
  }
}

export function createBaseLayer(
  palette: GlobePalette,
  { mask, contours, land, isVitals }: GlobeTextureGeography,
): HTMLCanvasElement {
  const terrain = paintTerrain(palette, mask)
  const canvas = createCanvas(BASE_LAYER_SIZE)
  const context = canvas.getContext('2d')!
  const half = BASE_LAYER_SIZE / 2
  context.setTransform(half, 0, 0, half, half, half)
  context.beginPath()
  context.arc(0, 0, 1, 0, TAU)
  context.clip()
  context.imageSmoothingQuality = 'high'
  context.drawImage(terrain, -1, -1, 2, 2)
  context.lineWidth = 0.0028
  context.strokeStyle = `rgba(${palette.contour},.42)`
  context.stroke(contours)
  context.lineWidth = 0.0035
  context.strokeStyle = `rgba(${palette.ink},.5)`
  if (!isVitals) context.stroke(land)
  context.fillStyle = `rgba(${palette.dot},.34)`
  sprinkleDots(context)
  return canvas
}
