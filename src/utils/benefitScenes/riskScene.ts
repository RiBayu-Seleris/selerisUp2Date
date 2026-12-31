import { TAU, drawSegment, mix, pseudoRandom, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const TARGET_RINGS = [
  [20, 8],
  [42, 16],
  [64, 24],
]
const MARK_HALF_LENGTH = 6
const STRAY_MARKS = 9

function drawAligningMarks(
  context: CanvasRenderingContext2D,
  palette: BenefitPalette,
  seconds: number,
  progress: number,
): void {
  const spin = seconds * 0.25
  const tips = new Path2D()
  let markIndex = 0
  context.strokeStyle = `rgba(${palette.ink},.85)`
  for (const [radius, count] of TARGET_RINGS) {
    for (let index = 0; index < count; index++, markIndex++) {
      const lag = pseudoRandom(markIndex, 3) * 0.14
      const fit =
        smoothStep(0.12 + lag, 0.34 + lag, progress) * (1 - smoothStep(0.78 + lag * 0.5, 0.92 + lag * 0.5, progress))
      const targetAngle = (index / count) * TAU + spin * (radius === 42 ? -1 : 1)
      const scatterAngle = pseudoRandom(markIndex, 1) * TAU
      const scatterRadius = 14 + 66 * Math.sqrt(pseudoRandom(markIndex, 2))
      const x = mix(Math.cos(scatterAngle + spin * 0.4) * scatterRadius, Math.cos(targetAngle) * radius, fit)
      const y = mix(Math.sin(scatterAngle + spin * 0.4) * scatterRadius, Math.sin(targetAngle) * radius, fit)
      const heading = mix(pseudoRandom(markIndex, 4) * TAU + seconds * 0.5, targetAngle + Math.PI / 2, fit)
      const tipX = x + Math.cos(heading) * MARK_HALF_LENGTH
      const tipY = y + Math.sin(heading) * MARK_HALF_LENGTH
      context.beginPath()
      drawSegment(
        context,
        x - Math.cos(heading) * MARK_HALF_LENGTH,
        y - Math.sin(heading) * MARK_HALF_LENGTH,
        tipX,
        tipY,
      )
      context.stroke()
      tips.moveTo(tipX + 1.3, tipY)
      tips.arc(tipX, tipY, 1.3, 0, TAU)
    }
  }
  context.fillStyle = `rgba(${palette.ink},.85)`
  context.fill(tips)
}

export function drawRiskScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const progress = (seconds / 8) % 1
  drawAligningMarks(context, palette, seconds, progress)

  const hit = smoothStep(0.42, 0.52, progress) * (1 - smoothStep(0.76, 0.84, progress))
  for (let index = 0; index < STRAY_MARKS; index++) {
    const angle = pseudoRandom(index, 9) * TAU + index
    const pushOut = smoothStep(0.16, 0.44, progress)
    const radius = mix(18 + 50 * pseudoRandom(index, 8), 96, pushOut)
    const opacity = 0.45 * (1 - pushOut) + 0.45 * smoothStep(0.92, 1, progress)
    context.strokeStyle = `rgba(${palette.ink},${opacity})`
    context.beginPath()
    drawSegment(
      context,
      Math.cos(angle) * radius - 3,
      Math.sin(angle) * radius - 3,
      Math.cos(angle) * radius + 3,
      Math.sin(angle) * radius + 3,
    )
    context.stroke()
  }

  context.fillStyle = context.strokeStyle = `rgba(${palette.green},${hit})`
  context.beginPath()
  context.arc(0, 0, 5 * hit, 0, TAU)
  context.fill()
  context.beginPath()
  context.arc(0, 0, mix(5, 80, smoothStep(0.46, 0.66, progress)), 0, TAU)
  context.strokeStyle = `rgba(${palette.green},${hit * (1 - smoothStep(0.56, 0.7, progress))})`
  context.stroke()
}
