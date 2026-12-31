import { ART_HEIGHT, ART_WIDTH, CANVAS_SCALE, WAVE_LAYERS } from './waveLayers'
import type { Point, WaveLayer } from './waveLayers'

const TAU = Math.PI * 2
const SAMPLES_PER_CURVE = 40
const PROFILE_MARGIN = 40
const PROFILE_STEP = 12
const MIN_DRAWN_WIDTH = 900
const WAVE_ALPHA = 0.8
const PARALLAX_LIFT = 40

function cubic(start: number, control1: number, control2: number, end: number, progress: number) {
  const remaining = 1 - progress
  return (
    remaining * remaining * remaining * start +
    3 * remaining * remaining * progress * control1 +
    3 * remaining * progress * progress * control2 +
    progress * progress * progress * end
  )
}

function sampleTop(layer: WaveLayer) {
  const points: Point[] = []
  let [x0, y0] = layer.start
  for (const [control1X, control1Y, control2X, control2Y, x1, y1] of layer.curves) {
    for (let sample = 0; sample <= SAMPLES_PER_CURVE; sample++) {
      const progress = sample / SAMPLES_PER_CURVE
      points.push([cubic(x0, control1X, control2X, x1, progress), cubic(y0, control1Y, control2Y, y1, progress)])
    }
    x0 = x1
    y0 = y1
  }
  points.sort((first, second) => first[0] - second[0])
  return points
}

function topAt(points: Point[], x: number) {
  if (x <= points[0][0]) return points[0][1]
  for (let index = 1; index < points.length; index++) {
    if (points[index][0] >= x) {
      const [ax, ay] = points[index - 1]
      const [bx, by] = points[index]
      const fraction = bx === ax ? 0 : (x - ax) / (bx - ax)
      return ay + (by - ay) * fraction
    }
  }
  return points[points.length - 1][1]
}

export function buildProfiles(): Point[][] {
  return WAVE_LAYERS.map((layer) => {
    const points = sampleTop(layer)
    const columns: Point[] = []
    for (let x = -PROFILE_MARGIN; x <= ART_WIDTH + PROFILE_MARGIN; x += PROFILE_STEP)
      columns.push([x, topAt(points, x)])
    return columns
  })
}

export function parallaxFor(root: HTMLElement) {
  const rect = root.getBoundingClientRect()
  const viewportHeight = window.innerHeight || 1
  const offset = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight
  return Math.max(-1, Math.min(1, offset))
}

interface DrawWavesOptions {
  canvas: HTMLCanvasElement
  profiles: Point[][]
  width: number
  height: number
  elapsedSeconds: number
  parallax: number
}

export function drawWaves({ canvas, profiles, width, height, elapsedSeconds, parallax }: DrawWavesOptions) {
  const context = canvas.getContext('2d')
  if (!context) return
  const drawnWidth = Math.max(width, MIN_DRAWN_WIDTH)
  const scale = drawnWidth / ART_WIDTH
  const offsetX = (width - drawnWidth) / 2
  const offsetY = height - ART_HEIGHT * scale

  context.setTransform(1, 0, 0, 1, 0, 0)
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.setTransform(CANVAS_SCALE * scale, 0, 0, CANVAS_SCALE * scale, CANVAS_SCALE * offsetX, CANVAS_SCALE * offsetY)
  context.globalAlpha = WAVE_ALPHA

  WAVE_LAYERS.forEach((layer, layerIndex) => {
    const [swellAmplitude, swellLength, swellSpeed] = layer.swell
    const [rippleAmplitude, rippleLength, rippleSpeed] = layer.ripple
    const [bobAmplitude, bobFrequency, bobPhase] = layer.bob
    const lift =
      bobAmplitude * Math.sin(elapsedSeconds * bobFrequency + bobPhase) + parallax * PARALLAX_LIFT * layer.depth

    const gradient = context.createLinearGradient(0, layer.gradient[0], 0, layer.gradient[1])
    for (const [offset, color] of layer.stops) gradient.addColorStop(offset, color)

    context.beginPath()
    context.moveTo(-PROFILE_MARGIN, ART_HEIGHT + 80)
    for (const [x, y] of profiles[layerIndex]) {
      const wave =
        swellAmplitude * Math.sin((TAU * (x - swellSpeed * elapsedSeconds)) / swellLength) +
        rippleAmplitude * Math.sin((TAU * (x - rippleSpeed * elapsedSeconds)) / rippleLength + layerIndex)
      context.lineTo(x, y + wave + lift)
    }
    context.lineTo(ART_WIDTH + PROFILE_MARGIN, ART_HEIGHT + 80)
    context.closePath()
    context.fillStyle = gradient
    context.fill()
  })
  context.globalAlpha = 1
}
