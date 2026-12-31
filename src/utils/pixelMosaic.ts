import { pseudoRandom, smoothStep } from '@/utils/canvasMath'
import type { RgbColor } from '@/utils/canvasMath'

export interface ShadeSettings {
  changeInterval: number
  shadeShares: readonly number[]
}

export type MosaicPalette = readonly RgbColor[]

const SHADE_BLEND_START = 0.85
const WAVE_RISE_DURATION = 0.18
const MAX_SHADE = 4.999

export const idleShade = (tileIndex: number, slot: number, shadeShares: readonly number[]): number => {
  const roll = pseudoRandom(tileIndex + 1, slot)
  return shadeShares.findIndex((share) => roll < share)
}

export function restingShade(tileIndex: number, seconds: number, tileNoise: number, settings: ShadeSettings): number {
  const clock = seconds / settings.changeInterval + tileNoise * 9
  const slot = Math.floor(clock)
  const current = idleShade(tileIndex, slot, settings.shadeShares)
  const next = idleShade(tileIndex, slot + 1, settings.shadeShares)
  return current + (next - current) * smoothStep(SHADE_BLEND_START, 1, clock - slot)
}

export function waveStrength(secondsSinceArrival: number, fadeStart: number, fadeEnd: number): number {
  if (secondsSinceArrival <= 0) return 0
  return (
    smoothStep(0, WAVE_RISE_DURATION, secondsSinceArrival) * (1 - smoothStep(fadeStart, fadeEnd, secondsSinceArrival))
  )
}

export const clampShade = (shade: number): number => Math.min(MAX_SHADE, shade)

export function shadeColor(palette: MosaicPalette, shade: number): string {
  const lowerIndex = Math.floor(shade)
  const lower = palette[lowerIndex]
  const upper = palette[lowerIndex + 1]
  const amount = shade % 1
  const channels = lower.map((channel, index) => Math.round(channel + (upper[index] - channel) * amount))
  return `rgb(${channels})`
}
