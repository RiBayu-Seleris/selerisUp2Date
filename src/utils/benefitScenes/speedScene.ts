import { TAU, mix } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const SPEED_GRID = 11
const SPEED_RADIUS = 80

export function drawSpeedScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const open = 0.5 - 0.5 * Math.cos((seconds / 5) * TAU)
  const exponent = mix(1.05, 0.42, open)
  const front = ((seconds / 2.5) % 1) * 1.5
  const restingLines = new Path2D()
  const waveLines = new Path2D()
  for (let column = -SPEED_GRID; column <= SPEED_GRID; column++) {
    for (let row = -SPEED_GRID; row <= SPEED_GRID; row++) {
      const x = column / SPEED_GRID
      const y = row / SPEED_GRID
      const distance = Math.hypot(x, y)
      if (distance > 1.01 || !distance) continue
      const pushed = Math.pow(distance, exponent)
      const nearWave = Math.exp(-(((pushed - front) / 0.11) ** 2))
      const directionX = x / distance
      const directionY = y / distance
      const length = 0.4 + 1.3 * pushed * open + 7 * nearWave
      const path = nearWave > 0.25 ? waveLines : restingLines
      path.moveTo(directionX * pushed * SPEED_RADIUS, directionY * pushed * SPEED_RADIUS)
      path.lineTo(directionX * (pushed * SPEED_RADIUS + length), directionY * (pushed * SPEED_RADIUS + length))
    }
  }
  context.lineCap = 'round'
  context.lineWidth *= 1.6
  context.strokeStyle = `rgba(${palette.ink},.8)`
  context.stroke(restingLines)
  context.strokeStyle = `rgba(${palette.green},1)`
  context.stroke(waveLines)
}
