export type RgbColor = readonly [red: number, green: number, blue: number]

export const TAU = Math.PI * 2

export const MAX_PIXEL_RATIO = 2

export const getPixelRatio = (): number => Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO)

export const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value))

export const mix = (from: number, to: number, amount: number): number => from + (to - from) * amount

export const smoothStep = (edgeStart: number, edgeEnd: number, value: number): number => {
  const progress = clamp((value - edgeStart) / (edgeEnd - edgeStart), 0, 1)
  return progress * progress * (3 - 2 * progress)
}

export const pseudoRandom = (seedA: number, seedB: number): number => {
  const wave = Math.sin(seedA * 127.1 + seedB * 311.7) * 43758.5453
  return wave - Math.floor(wave)
}

export const drawSegment = (
  context: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
): void => {
  context.moveTo(fromX, fromY)
  context.lineTo(toX, toY)
}
