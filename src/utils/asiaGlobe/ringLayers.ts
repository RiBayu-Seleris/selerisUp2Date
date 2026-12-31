import { TAU, mix } from '@/utils/canvasMath'
import type { GlobeScene } from '@/utils/asiaGlobe/globeFrame'
import { DISC_RADIUS } from '@/utils/asiaGlobe/mapLayers'
import { DEGREE } from '@/utils/asiaGlobe/projection'

const RING_RADIUS = 236
const LABEL_RADIUS = 252.5
const LABEL_FONT = 'Poppins, sans-serif'

export function drawPointer(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, place, middleAngle, progress, seconds, thinLine } = scene
  const startX = place.x * DISC_RADIUS
  const startY = place.y * DISC_RADIUS
  context.strokeStyle = `rgba(${palette.green},${progress})`
  context.lineWidth = Math.max(1.2, thinLine * 1.4)
  context.beginPath()
  context.arc(startX, startY, 7 + 2 * Math.sin(seconds * 4), 0, TAU)
  context.stroke()
  context.beginPath()
  context.moveTo(startX, startY)
  context.lineTo(mix(startX, 234 * Math.cos(middleAngle), progress), mix(startY, 234 * Math.sin(middleAngle), progress))
  context.stroke()
}

const tickLength = (degree: number): number => {
  if (degree % 10 === 0) return 245
  return degree % 5 === 0 ? 241.5 : 239.5
}

export function drawMeasuringRing(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, thinLine, places, startAngle, sector } = scene
  context.strokeStyle = `rgba(${palette.ink},.55)`
  context.lineWidth = thinLine * 0.8
  context.beginPath()
  context.arc(0, 0, RING_RADIUS, 0, TAU)
  context.stroke()

  context.beginPath()
  for (let degree = 0; degree < 360; degree++) {
    const angle = degree * DEGREE
    const outer = tickLength(degree)
    context.moveTo(RING_RADIUS * Math.cos(angle), RING_RADIUS * Math.sin(angle))
    context.lineTo(outer * Math.cos(angle), outer * Math.sin(angle))
  }
  context.stroke()

  context.strokeStyle = `rgba(${palette.ink},.85)`
  context.lineWidth = thinLine * 1.1
  context.beginPath()
  for (let index = 0; index < places.length; index++) {
    const angle = startAngle + index * sector
    context.moveTo(230 * Math.cos(angle), 230 * Math.sin(angle))
    context.lineTo(262 * Math.cos(angle), 262 * Math.sin(angle))
  }
  context.stroke()
}

function drawArcText(context: CanvasRenderingContext2D, text: string, middleAngle: number, fontSize: number): void {
  context.font = `500 ${fontSize}px ${LABEL_FONT}`
  const letters = [...text]
  const letterSpacing = fontSize * 0.22
  const widths = letters.map((letter) => context.measureText(letter).width + letterSpacing)
  const totalWidth = widths.reduce((sum, width) => sum + width, 0)
  const direction = Math.sin(middleAngle) > 0 ? -1 : 1
  let angle = middleAngle - (direction * totalWidth) / 2 / LABEL_RADIUS
  letters.forEach((letter, index) => {
    angle += (direction * widths[index]) / 2 / LABEL_RADIUS
    context.save()
    context.rotate(angle)
    context.translate(LABEL_RADIUS, 0)
    context.rotate((direction * Math.PI) / 2)
    context.fillText(letter, 0, 0)
    context.restore()
    angle += (direction * widths[index]) / 2 / LABEL_RADIUS
  })
}

export function drawPlaceLabels(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, places, activeIndex, startAngle, sector, isSmall } = scene
  places.forEach((place, index) => {
    if (isSmall && index !== activeIndex) return
    context.fillStyle = index === activeIndex ? `rgba(${palette.ink},1)` : `rgba(${palette.ink},.55)`
    drawArcText(
      context,
      scene.labelFor(place.key).toUpperCase(),
      startAngle + (index + 0.5) * sector,
      isSmall ? 15 : 8.6,
    )
  })
}

export function drawActiveSector(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, activeIndex, startAngle, sector, progress } = scene
  const fromAngle = startAngle + activeIndex * sector + 0.012
  const toAngle = fromAngle + (sector - 0.024) * Math.max(0.02, progress)
  context.strokeStyle = `rgba(${palette.ink},.95)`
  context.lineWidth = Math.max(1.6, scene.thinLine * 1.7)
  context.beginPath()
  context.arc(0, 0, 232, fromAngle, toAngle)
  context.arc(0, 0, scene.isSmall ? 264 : 260, toAngle, fromAngle, true)
  context.closePath()
  context.stroke()
}

export function drawFrameMarks(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  context.lineWidth = Math.max(1.4, scene.thinLine * 1.5)
  context.beginPath()
  for (const sideX of [-1, 1]) {
    for (const sideY of [-1, 1]) {
      context.moveTo(sideX * 211, sideY * 87)
      context.lineTo(sideX * 219, sideY * 87)
      context.lineTo(sideX * 219, sideY * 79)
    }
  }
  for (const y of [-87, 87]) {
    context.moveTo(-4, y)
    context.lineTo(4, y)
  }
  if (!scene.isVitals) {
    context.moveTo(-4, 0)
    context.lineTo(4, 0)
    context.moveTo(0, -4)
    context.lineTo(0, 4)
  }
  for (const side of [-1, 1]) {
    context.moveTo(side * 283, -3)
    context.lineTo(side * 283, 3)
    context.moveTo(-3, side * 268)
    context.lineTo(3, side * 268)
  }
  context.stroke()
}

function drawWavyLoop(
  context: CanvasRenderingContext2D,
  radius: number,
  waves: readonly [frequency: number, amplitude: number, phase: number][],
  centerX: number = 0,
  centerY: number = 0,
): void {
  context.beginPath()
  for (let step = 0; step <= 180; step++) {
    const angle = (step / 180) * TAU
    let distance = radius
    for (const [frequency, amplitude, phase] of waves) {
      distance += amplitude * Math.cos(frequency * angle - phase)
    }
    context.lineTo(centerX + distance * Math.cos(angle), centerY + distance * Math.sin(angle))
  }
  context.stroke()
}

const fadingStroke = (context: CanvasRenderingContext2D, rgb: string): CanvasGradient => {
  const gradient = context.createLinearGradient(-300, 0, 300, 0)
  gradient.addColorStop(0, `rgba(${rgb},1)`)
  gradient.addColorStop(1, `rgba(${rgb},.45)`)
  return gradient
}

export function drawOuterCurves(context: CanvasRenderingContext2D, scene: GlobeScene): void {
  const { palette, seconds } = scene
  const drift = seconds * 0.16
  context.lineWidth = scene.thinLine
  context.strokeStyle = fadingStroke(context, palette.teal)
  drawWavyLoop(context, 302, [
    [1, 34, 2.7 + 0.3 * Math.sin(drift)],
    [2, 14, 5.4 + 0.5 * Math.sin(drift * 1.3)],
    [3, 14, 1.2 + drift * 0.6],
  ])
  context.strokeStyle = fadingStroke(context, palette.navy)
  drawWavyLoop(context, 287, [
    [1, 24, 2.6 + 0.3 * Math.sin(drift + 1)],
    [2, 9, 5 + 0.5 * Math.cos(drift)],
    [3, 7, 0.6 - drift * 0.5],
  ])
  context.strokeStyle = fadingStroke(context, palette.pink)
  drawWavyLoop(context, 267, [
    [1, 4, 2 + drift],
    [2, 2.5, 1 - drift],
  ])
  context.strokeStyle = fadingStroke(context, palette.navy)
  drawWavyLoop(context, 271, [
    [1, 6, 3.4 - drift * 0.8],
    [2, 3, drift],
  ])
  context.strokeStyle = `rgba(${palette.ink},.75)`
  context.setLineDash([1.6, 2.6])
  context.lineDashOffset = -seconds * 3
  drawWavyLoop(context, 276, [], 6 * Math.cos(drift) + 4, -22 + 5 * Math.sin(drift))
  context.strokeStyle = `rgba(${palette.ink},.35)`
  context.setLineDash([0.9, 2.4])
  drawWavyLoop(context, 271, [], 4, -14)
  context.setLineDash([])
}
