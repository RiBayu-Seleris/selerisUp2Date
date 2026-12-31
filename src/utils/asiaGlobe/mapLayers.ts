import type { GlobeScene, VitalGlobeScene } from '@/utils/asiaGlobe/globeFrame'
import { TAU } from '@/utils/canvasMath'

interface HeartbeatRing {
  radius: number
  amplitude: number
  beats: number
}

export const DISC_RADIUS = 219

const MAP_EDGE = 214
const LABEL_FONT = 'Poppins, sans-serif'

export function drawHighlightedCountries(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, place, shapes, progress } = scene
  context.save()
  context.scale(DISC_RADIUS, DISC_RADIUS)
  context.fillStyle = `rgba(${palette.green},${0.62 * progress})`
  place.countries.forEach((code) => context.fill(shapes[code]))
  context.restore()
}

export function drawWindArrows(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, seconds, thinLine } = scene
  context.strokeStyle = context.fillStyle = `rgba(${palette.dot},.62)`
  context.lineWidth = thinLine * 0.8
  context.beginPath()
  const tips = new Path2D()
  for (let y = -118; y <= 16; y += 11.5) {
    for (let x = -216; x <= 216; x += 17) {
      if (x * x + y * y > MAP_EDGE * MAP_EDGE) continue
      const angle =
        0.16 + 0.42 * Math.sin(x * 0.012 + y * 0.018 + seconds * 0.5) * Math.cos(y * 0.02 - seconds * 0.27) - x * 0.0009
      const length = 5 + 7 * (0.5 + 0.5 * Math.sin(x * 0.03 - seconds * 1.4 + y * 0.05))
      const halfX = (Math.cos(angle) * length) / 2
      const halfY = (-Math.sin(angle) * length) / 2
      context.moveTo(x - halfX, y - halfY)
      context.lineTo(x + halfX, y + halfY)
      tips.moveTo(x - halfX + 1.3, y - halfY)
      tips.arc(x - halfX, y - halfY, 1.3, 0, TAU)
    }
  }
  context.stroke()
  context.fill(tips)
}

const gridGlow = (x: number, y: number, wave: number): number =>
  (Math.exp(-(((x - 26) / 38) ** 2 + ((y - 2) / 56) ** 2)) +
    0.72 * Math.exp(-(((x - 112) / 70) ** 2 + ((y + 32) / 46) ** 2)) +
    0.4 * Math.exp(-(((x - 60) / 110) ** 2 + ((y - 70) / 80) ** 2))) *
  wave

export function drawRingGrid(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, seconds, thinLine } = scene
  context.strokeStyle = `rgba(${palette.dot},.8)`
  context.lineWidth = Math.max(1, thinLine)
  context.beginPath()
  const specks = new Path2D()
  for (let y = -70; y <= 190; y += 7.4) {
    for (let x = -34; x <= 214; x += 7.4) {
      if (x * x + y * y > MAP_EDGE * MAP_EDGE) continue
      const wave = 0.86 + 0.14 * Math.sin(seconds * 1.6 - Math.hypot(x - 20, y) * 0.05)
      const radius = Math.min(2.5, gridGlow(x, y, wave) * 2.7)
      if (radius > 1.35) {
        context.moveTo(x + radius, y)
        context.arc(x, y, radius, 0, TAU)
      } else if (radius > 0.25) {
        specks.moveTo(x + radius, y)
        specks.arc(x, y, radius * 0.8, 0, TAU)
      }
    }
  }
  context.stroke()
  context.fill(specks)
}

const heartbeat = (position: number): number => {
  const phase = position - Math.floor(position)
  return (
    Math.exp(-(((phase - 0.5) / 0.035) ** 2)) -
    0.35 * Math.exp(-(((phase - 0.58) / 0.03) ** 2)) +
    0.16 * Math.exp(-(((phase - 0.78) / 0.07) ** 2))
  )
}

const HEARTBEAT_RINGS: HeartbeatRing[] = [
  { radius: 178, amplitude: 14, beats: 9 },
  { radius: 136, amplitude: 26, beats: 7 },
  { radius: 98, amplitude: 10, beats: 5 },
]

function drawHeartbeatRing(
  context: CanvasRenderingContext2D,
  scene: VitalGlobeScene,
  ring: HeartbeatRing,
  ringIndex: number,
): void {
  const { palette, seconds } = scene
  const direction = ringIndex % 2 ? -1 : 1
  const isAccent = ringIndex === 1
  context.beginPath()
  for (let step = 0; step <= 540; step++) {
    const angle = (step / 540) * TAU
    const radius = ring.radius + ring.amplitude * heartbeat((angle / TAU) * ring.beats - seconds * 0.18 * direction)
    context.lineTo(radius * Math.cos(angle), radius * Math.sin(angle))
  }
  context.closePath()
  context.strokeStyle = isAccent ? `rgba(${palette.green},1)` : `rgba(${palette.ink},.5)`
  context.lineWidth = isAccent ? 1.6 : 0.9
  context.stroke()
}

export function drawVitalReading(context: CanvasRenderingContext2D, scene: VitalGlobeScene): void {
  const { palette, place, middleAngle, sector, progress } = scene
  context.beginPath()
  context.moveTo(0, 0)
  context.arc(0, 0, DISC_RADIUS, middleAngle - sector / 2, middleAngle + sector / 2)
  context.closePath()
  context.fillStyle = `rgba(${palette.green},${0.13 * progress})`
  context.fill()
  HEARTBEAT_RINGS.forEach((ring, index) => drawHeartbeatRing(context, scene, ring, index))

  context.beginPath()
  context.arc(0, 0, 66, 0, TAU)
  context.fillStyle = `rgb(${palette.sea})`
  context.fill()
  context.strokeStyle = `rgba(${palette.ink},.35)`
  context.lineWidth = 1
  context.stroke()

  const valueSize = place.value.length > 4 ? 28 : 40
  context.fillStyle = `rgba(${palette.ink},${progress})`
  context.font = `500 ${valueSize}px ${LABEL_FONT}`
  context.fillText(place.value, 0, place.unit ? -5 : 2)
  context.font = `500 14px ${LABEL_FONT}`
  context.fillStyle = `rgba(${palette.ink},${0.65 * progress})`
  context.fillText(place.unit, 0, 25)
}

export function drawMapLayers(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  context.save()
  context.beginPath()
  context.arc(0, 0, DISC_RADIUS, 0, TAU)
  context.clip()
  drawHighlightedCountries(context, scene)
  drawWindArrows(context, scene)
  if (!scene.isVitals) drawRingGrid(context, scene)
  context.restore()
  if (scene.isVitals) drawVitalReading(context, scene)
}
