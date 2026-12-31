import { TAU, drawSegment, pseudoRandom } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

export function drawDetectScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const sweepAngle = ((seconds / 5) % 1) * TAU
  context.strokeStyle = `rgba(${palette.ink},.4)`
  for (const radius of [22, 44, 66, 84]) {
    context.beginPath()
    context.arc(0, 0, radius, 0, TAU)
    context.stroke()
  }
  context.beginPath()
  drawSegment(context, -84, 0, 84, 0)
  drawSegment(context, 0, -84, 0, 84)
  context.strokeStyle = `rgba(${palette.ink},.18)`
  context.stroke()
  for (let index = 0; index < 26; index++) {
    context.beginPath()
    context.moveTo(0, 0)
    context.arc(0, 0, 84, sweepAngle - (index + 1) * 0.035, sweepAngle - index * 0.035)
    context.closePath()
    context.fillStyle = `rgba(${palette.green},${0.2 * (1 - index / 26)})`
    context.fill()
  }
  context.beginPath()
  drawSegment(context, 0, 0, 84 * Math.cos(sweepAngle), 84 * Math.sin(sweepAngle))
  context.strokeStyle = `rgba(${palette.green},1)`
  context.stroke()
  drawRadarBlips(context, palette, sweepAngle)
}

function drawRadarBlips(context: CanvasRenderingContext2D, palette: BenefitPalette, sweepAngle: number): void {
  for (let index = 0; index < 34; index++) {
    const angle = pseudoRandom(index, 11) * TAU
    const radius = 14 + 64 * Math.sqrt(pseudoRandom(index, 12))
    const x = radius * Math.cos(angle)
    const y = radius * Math.sin(angle)
    const sinceSweep = ((((sweepAngle - angle) % TAU) + TAU) % TAU) / TAU
    const isAtRisk = index % 6 === 0
    context.beginPath()
    context.arc(x, y, isAtRisk ? 3 : 1.7, 0, TAU)
    context.fillStyle = isAtRisk
      ? `rgba(${palette.green},${1 - 0.75 * sinceSweep})`
      : `rgba(${palette.ink},${0.85 - 0.5 * sinceSweep})`
    context.fill()
    if (isAtRisk && sinceSweep < 0.4) {
      context.beginPath()
      context.arc(x, y, 3 + 34 * sinceSweep, 0, TAU)
      context.strokeStyle = `rgba(${palette.green},${1 - sinceSweep / 0.4})`
      context.stroke()
    }
  }
}
