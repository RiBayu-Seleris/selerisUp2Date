import { TAU, drawSegment, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const BAR_HEIGHTS = [26, 38, 34, 52, 60, 74, 92, 116]
const BAR_BASELINE = 62

export function drawTrendScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const progress = (seconds / 7) % 1
  const peaks: [horizontal: number, vertical: number, growth: number][] = []
  context.strokeStyle = `rgba(${palette.ink},.35)`
  context.beginPath()
  drawSegment(context, -84, BAR_BASELINE, 84, BAR_BASELINE)
  context.stroke()
  BAR_HEIGHTS.forEach((height, index) => {
    const growth =
      smoothStep(0.04 + index * 0.05, 0.2 + index * 0.05, progress) * (1 - smoothStep(0.88, 0.98, progress))
    const x = -73.5 + index * 21
    const y = BAR_BASELINE - Math.max(2, height * growth)
    context.beginPath()
    context.rect(x - 6, y, 12, BAR_BASELINE - y)
    context.strokeStyle = `rgba(${palette.ink},.8)`
    context.stroke()
    context.beginPath()
    for (let lineY = y + 5; lineY < BAR_BASELINE; lineY += 5) {
      drawSegment(context, x - 6, lineY, x + 6, lineY)
    }
    context.strokeStyle = `rgba(${palette.ink},.25)`
    context.stroke()
    if (growth > 0.02) peaks.push([x, y - 10, growth])
  })
  context.strokeStyle = context.fillStyle = `rgba(${palette.green},1)`
  context.beginPath()
  peaks.forEach(([x, y]) => context.lineTo(x, y))
  context.stroke()
  peaks.forEach(([x, y, growth]) => {
    context.beginPath()
    context.arc(x, y, 2.6 * growth, 0, TAU)
    context.fill()
  })
}
