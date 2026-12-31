import type { GlobePalette } from './constants'
import { ellipseRing } from './geometry'
import type { IconRenderer } from './icons'
import type { GlobeLayout, GlobeViewport } from './types'

export function createPillarRenderer(
  context: CanvasRenderingContext2D,
  viewport: GlobeViewport,
  layout: GlobeLayout,
  glow: HTMLCanvasElement,
  icons: IconRenderer,
) {
  function surfacePulses(
    time: number,
    centerX: number,
    centerY: number,
    squash: number,
    size: number,
    count: number,
    period: number,
  ) {
    const { ui, lw } = viewport
    for (let index = 0; index < count; index++) {
      const phase = (((time / period + index / count) % 1) + 1) % 1
      const radius = (6 + size * phase) * ui
      const alpha = 0.55 * Math.pow(1 - phase, 1.6)
      ellipseRing(context, centerX, centerY, radius, radius * squash, `rgba(42,184,87,${alpha.toFixed(3)})`, 1.6 * lw)
    }
  }

  function hubDot(centerX: number, centerY: number, squash: number, size: number) {
    const { ui } = viewport
    const glowSize = size * ui
    const squashed = Math.max(0.35, squash)
    context.drawImage(glow, centerX - glowSize / 2, centerY - (glowSize * squashed) / 2, glowSize, glowSize * squashed)
    context.fillStyle = 'rgba(42,184,87,0.95)'
    context.beginPath()
    context.ellipse(centerX, centerY, 6 * ui, 6 * ui * squashed, 0, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = '#FFFFFF'
    context.beginPath()
    context.ellipse(centerX, centerY, 2.8 * ui, 2.8 * ui * squashed, 0, 0, Math.PI * 2)
    context.fill()
  }

  function beam(centerX: number, from: number, to: number, width: number) {
    const { ui } = viewport
    const height = from - to
    if (height <= 0) return
    let gradient = context.createLinearGradient(0, from, 0, to)
    gradient.addColorStop(0, 'rgba(42,184,87,0.22)')
    gradient.addColorStop(1, 'rgba(42,184,87,0)')
    context.fillStyle = gradient
    context.fillRect(centerX - width * ui, to, 2 * width * ui, height)
    gradient = context.createLinearGradient(0, from, 0, to)
    gradient.addColorStop(0, 'rgba(255,255,255,0.95)')
    gradient.addColorStop(0.35, 'rgba(120,230,170,0.85)')
    gradient.addColorStop(1, 'rgba(42,184,87,0)')
    context.fillStyle = gradient
    context.fillRect(centerX - 1.2 * ui, to, 2.4 * ui, height)
  }

  function uplink(time: number, centerX: number, from: number, to: number, count: number, speed: number) {
    const height = from - to
    const size = 16 * viewport.ui
    for (let index = 0; index < count; index++) {
      const phase = (((time * speed + index / count) % 1) + 1) % 1
      const centerY = from - height * phase
      context.globalAlpha = Math.sin(Math.PI * phase)
      context.drawImage(glow, centerX - size / 2, centerY - size / 2, size, size)
      context.globalAlpha = 1
    }
  }

  function drawOrb(
    time: number,
    centerX: number,
    centerY: number,
    radius: number,
    since: number,
    palette: GlobePalette,
  ) {
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.2)
    const boost = since < 0 ? 0 : Math.min(1, since * 4) * Math.exp(-since * 1.1)
    const reach = radius * (2.3 + pulse * 0.3 + boost * 0.6)
    const aura = context.createRadialGradient(centerX, centerY, radius * 0.6, centerX, centerY, reach)
    aura.addColorStop(0, `rgba(42,184,87,${(0.22 + pulse * 0.08 + boost * 0.22).toFixed(3)})`)
    aura.addColorStop(1, 'rgba(42,184,87,0)')
    context.fillStyle = aura
    context.beginPath()
    context.arc(centerX, centerY, reach, 0, Math.PI * 2)
    context.fill()
    icons.ballBase(context, centerX, centerY, radius, 'core', palette, true)
    icons.drawBrain(context, centerX, centerY, radius)
    icons.ballGloss(context, centerX, centerY, radius, palette)
  }

  return function drawPillar(
    time: number,
    hubX: number,
    hubY: number,
    squash: number,
    since: number,
    palette: GlobePalette,
  ) {
    const { ui } = viewport
    const squashed = Math.max(0.28, squash)
    const height = Math.max(50 * ui, Math.min(150 * ui, layout.room - 44 * ui))
    const top = hubY - height
    surfacePulses(time, hubX, hubY, squashed, 140, 3, 2.6)
    ellipseRing(context, hubX, hubY, 30 * ui, 30 * ui * squashed, 'rgba(42,184,87,0.4)', 1, [3, 5])
    beam(hubX, hubY, top, 12)
    uplink(time, hubX, hubY, top + 20 * ui, 4, 0.5)
    hubDot(hubX, hubY, squashed, 56)
    drawOrb(time, hubX, top, 22 * ui, since, palette)
  }
}
