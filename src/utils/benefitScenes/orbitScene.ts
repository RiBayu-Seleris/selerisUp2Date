import { TAU } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

const ORBITS = [
  [30, 0.9],
  [48, 0.6],
  [66, 0.42],
  [84, 0.3],
]

export function drawOrbitScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  ORBITS.forEach(([radius, speed], index) => {
    context.save()
    context.rotate(-0.42 + index * 0.12)
    context.strokeStyle = `rgba(${palette.ink},.5)`
    context.beginPath()
    context.ellipse(0, 0, radius, radius * 0.42, 0, 0, TAU)
    context.stroke()
    const satellites = index + 1
    for (let satellite = 0; satellite < satellites; satellite++) {
      const angle = seconds * speed + (satellite / satellites) * TAU + index
      context.strokeStyle = `rgba(${palette.green},.9)`
      context.beginPath()
      context.ellipse(0, 0, radius, radius * 0.42, 0, angle - 0.5, angle)
      context.stroke()
      context.beginPath()
      context.arc(radius * Math.cos(angle), radius * 0.42 * Math.sin(angle), 3.4, 0, TAU)
      context.fillStyle = satellite ? palette.card : `rgba(${palette.green},1)`
      context.fill()
      context.strokeStyle = `rgba(${palette.ink},.85)`
      context.stroke()
    }
    context.restore()
  })
  context.fillStyle = `rgba(${palette.green},1)`
  context.beginPath()
  context.arc(0, 0, 7 + 1.4 * Math.sin(seconds * 2.4), 0, TAU)
  context.fill()
}
