import { TAU, drawSegment, mix, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const LINK_RADIUS = 46

export function drawLinkScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const progress = (seconds / 6) % 1
  const join = smoothStep(0.08, 0.4, progress) * (1 - smoothStep(0.78, 0.96, progress))
  const offset = mix(50, 27, join)
  const lensAngle = Math.acos(offset / LINK_RADIUS)
  if (offset < LINK_RADIUS) {
    context.beginPath()
    context.arc(-offset, 0, LINK_RADIUS, -lensAngle, lensAngle)
    context.arc(offset, 0, LINK_RADIUS, Math.PI - lensAngle, Math.PI + lensAngle)
    context.closePath()
    context.fillStyle = `rgba(${palette.green},${0.9 * join})`
    context.fill()
  }
  for (const side of [-1, 1]) {
    const centerX = side * offset
    context.strokeStyle = `rgba(${palette.ink},.85)`
    context.beginPath()
    context.arc(centerX, 0, LINK_RADIUS, 0, TAU)
    context.stroke()
    context.strokeStyle = `rgba(${palette.ink},.4)`
    for (const radius of [34, 22, 10]) {
      context.beginPath()
      context.arc(centerX, 0, radius, 0, TAU)
      context.stroke()
    }
    for (let index = 0; index < 24; index++) {
      const angle = (index / 24) * TAU + side * seconds * 0.3
      context.beginPath()
      drawSegment(
        context,
        centerX + 50 * Math.cos(angle),
        50 * Math.sin(angle),
        centerX + 54 * Math.cos(angle),
        54 * Math.sin(angle),
      )
      context.stroke()
    }
  }
}
