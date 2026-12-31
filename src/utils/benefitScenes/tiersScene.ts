import { drawSegment, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const TIER_COUNT = 4
const TIER_HALF_WIDTH = 68
const TIER_DEPTH = 32
const TIER_THICKNESS = 7

export function drawTiersScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const position = (seconds / 1.8) % TIER_COUNT
  for (let index = 0; index < TIER_COUNT; index++) {
    const offset = Math.abs(position - index - 0.5)
    const distance = Math.min(offset, TIER_COUNT - offset)
    const lift = 1 - smoothStep(0.25, 0.75, distance)
    const y = 46 - index * 28 - lift * 9
    context.beginPath()
    context.moveTo(-TIER_HALF_WIDTH, y)
    context.lineTo(0, y + TIER_DEPTH)
    context.lineTo(TIER_HALF_WIDTH, y)
    context.lineTo(TIER_HALF_WIDTH, y + TIER_THICKNESS)
    context.lineTo(0, y + TIER_DEPTH + TIER_THICKNESS)
    context.lineTo(-TIER_HALF_WIDTH, y + TIER_THICKNESS)
    context.closePath()
    context.fillStyle = palette.card
    context.fill()
    context.strokeStyle = `rgba(${palette.ink},.8)`
    context.stroke()
    context.beginPath()
    drawSegment(context, 0, y + TIER_DEPTH, 0, y + TIER_DEPTH + TIER_THICKNESS)
    context.stroke()
    context.beginPath()
    context.moveTo(-TIER_HALF_WIDTH, y)
    context.lineTo(0, y - TIER_DEPTH)
    context.lineTo(TIER_HALF_WIDTH, y)
    context.lineTo(0, y + TIER_DEPTH)
    context.closePath()
    context.fillStyle = palette.card
    context.fill()
    context.fillStyle = `rgba(${palette.green},${0.85 * lift})`
    context.fill()
    context.stroke()
  }
}
