import { TAU, drawSegment, mix, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const STACK_RINGS = 10
const STACK_STEP = 11.5
const STACK_FLOOR = 50

export function drawCostScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const progress = (seconds / 7) % 1
  const topY = STACK_FLOOR - (STACK_RINGS - 1) * STACK_STEP
  context.setLineDash([2, 3])
  context.strokeStyle = `rgba(${palette.ink},.35)`
  context.beginPath()
  context.ellipse(0, topY, 60, 23, 0, 0, TAU)
  drawSegment(context, -60, topY, -60, STACK_FLOOR)
  drawSegment(context, 60, topY, 60, STACK_FLOOR)
  context.stroke()
  context.setLineDash([])

  let y = STACK_FLOOR
  for (let index = 0; index < STACK_RINGS; index++) {
    const lag = (index / STACK_RINGS) * 0.12
    const squeeze = smoothStep(0.08 + lag, 0.34 + lag, progress) * (1 - smoothStep(0.66 + lag, 0.86 + lag, progress))
    if (index) y -= STACK_STEP * mix(1, 0.3, squeeze)
    context.beginPath()
    context.ellipse(0, y, 60, 23, 0, 0, TAU)
    context.moveTo(52, y)
    context.ellipse(0, y, 52, 18.5, 0, 0, TAU)
    context.fillStyle = palette.card
    context.fill('evenodd')
    context.strokeStyle =
      index === STACK_RINGS - 1 ? `rgba(${palette.green},1)` : `rgba(${palette.ink},${mix(0.75, 0.95, squeeze)})`
    context.stroke()
  }
}
