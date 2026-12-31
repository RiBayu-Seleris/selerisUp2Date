import { createConstellationRenderer } from './constellation'
import { CAP_MIN, CENTER, DARK, FROM, GROW, HOLD, HUB, LIGHT, STILL_T, SWAY, SWING } from './constants'
import { vec } from './geometry'
import { createIconRenderer } from './icons'
import { createMarkRenderer } from './marks'
import { createOrbitRenderer, sprite } from './orbits'
import { createPillarRenderer } from './pillar'
import { createSurfaceRenderer } from './surface'
import type { GlobeCenter, GlobeLayout, GlobeViewport, Projection, Rotation, WorldMap } from './types'
import { decodeWorld } from './worldMap'
import type { WorldMapData } from './worldMap'

export function mountGlobe(
  canvas: HTMLCanvasElement,
  center: GlobeCenter,
  initialDark: boolean,
  onNeed: (need: number) => void,
) {
  const canvasContext = canvas.getContext('2d')
  const host = canvas.parentElement
  if (!canvasContext || !host) return null
  const context = canvasContext
  const grip = host.querySelector<HTMLElement>('[data-hero-visual]')
  const tailElement = host.querySelector<HTMLElement>('[data-hero-tail]')
  const still = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const widthAttribute = canvas.getAttribute('width')
  const heightAttribute = canvas.getAttribute('height')
  const viewport: GlobeViewport = { W: 0, H: 0, dpr: 1, lw: 1, ui: 1 }
  const layout: GlobeLayout = { cx: 0, cy: 0, r: 0, horizon: 0, top: 0, tilt: 0, room: 120, ground: 0 }
  const hub = { x: 0, y: 0, z: 1 }
  const hubGeo = vec(HUB[0], HUB[1])
  const drawOrbits = createOrbitRenderer(context, viewport, layout)
  const icons = createIconRenderer(viewport)
  const surface = createSurfaceRenderer(context, viewport, still)
  const glow = sprite('42,184,87')
  const marks = createMarkRenderer(context, viewport, hub, glow, still)
  const constellation = createConstellationRenderer(context, viewport, layout, hub, glow, icons, still)
  const drawPillar = createPillarRenderer(context, viewport, layout, glow, icons)
  let world: WorldMap | null = null
  let fade: CanvasGradient | null = null
  let frame = 0
  let shown = true
  let dead = false
  let isDark = initialDark
  let enterTime: number | null = null

  function draw(time: number) {
    const { W: width, H: height } = viewport
    if (!width || !layout.r) return
    const palette = isDark ? DARK : LIGHT
    context.clearRect(0, 0, width, height)

    const elapsed = still || enterTime === null ? HOLD + GROW + 2 : time - enterTime
    const progress = Math.min(1, Math.max(0, (elapsed - HOLD) / GROW))
    const eased = progress < 0.5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2
    const growth = FROM + (1 - FROM) * eased
    const radius = layout.r * growth
    const centerX = layout.cx
    const centerY = layout.ground + (layout.cy - layout.ground) * growth
    const clock = still ? 0 : elapsed - HOLD - GROW
    const since = still ? -1 : clock
    const angle = CENTER + SWAY * Math.sin((clock * Math.PI * 2) / SWING)
    const ct = Math.cos(angle)
    const st = Math.sin(angle)
    const ca = Math.cos(layout.tilt)
    const sa = Math.sin(layout.tilt)
    const rotation: Rotation = { ct, st, ca, sa }
    const project: Projection = (point) => {
      const rotatedX = point.x * ct + point.z * st
      const rotatedZ = -point.x * st + point.z * ct
      return { x: rotatedX, y: point.y * ca - rotatedZ * sa, z: point.y * sa + rotatedZ * ca }
    }

    const projectedHub = project(hubGeo)
    hub.x = projectedHub.x
    hub.y = projectedHub.y
    hub.z = projectedHub.z
    const hubX = centerX + projectedHub.x * radius
    const hubY = centerY - projectedHub.y * radius
    const squash = Math.max(0.2, projectedHub.z)

    const settled = progress >= 1
    surface.drawUnder(centerX, centerY, radius, palette, settled)
    surface.drawLand(time, centerX, centerY, radius, palette, rotation)
    surface.drawOver(centerX, centerY, radius, palette, settled)
    marks.drawMarks(time, centerX, centerY, radius, palette, project, world)
    constellation.drawConstellation(time, centerX, centerY, radius, palette, project, hubX, hubY)
    drawOrbits(time, centerX, centerY, radius, palette, angle - CENTER)
    drawPillar(time, hubX, hubY, squash, since, palette)
    constellation.drawChips(time, palette)
    if (fade) {
      context.save()
      context.globalCompositeOperation = 'destination-out'
      context.fillStyle = fade
      context.fillRect(0, layout.ground, width, height - layout.ground)
      context.restore()
    }
  }

  function resize() {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const dpr = Math.max(0.75, Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(3.2e6 / (width * height))))
    const bitmapWidth = Math.round(width * dpr)
    const bitmapHeight = Math.round(height * dpr)
    if (bitmapWidth !== canvas.width || bitmapHeight !== canvas.height || dpr !== viewport.dpr) {
      canvas.width = bitmapWidth
      canvas.height = bitmapHeight
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    viewport.W = width
    viewport.H = height
    viewport.dpr = dpr

    const top = grip ? grip.offsetTop - canvas.offsetTop : height * 0.5
    const centerX = grip ? grip.offsetLeft - canvas.offsetLeft + grip.offsetWidth / 2 : width / 2
    const tail = tailElement ? Math.min(tailElement.offsetHeight, height * 0.4) : 0
    const ground = height - tail
    const narrow = width < 640
    const shrink = narrow ? 0.82 : 1
    viewport.ui = Math.min(1.1, Math.max(0.78, Math.sqrt(width / 1440)))
    const gap = Math.min(104, Math.max(64, ground * 0.11)) * shrink
    const halfWidth = Math.max(centerX, width - centerX)
    const capHeight = Math.max(80, Math.min(halfWidth, ground - Math.min(top + gap, ground * 0.74)))
    const horizon = ground - capHeight
    const radius = (halfWidth * halfWidth + capHeight * capHeight) / (2 * capHeight)
    const focus = narrow ? 0.5 : 0.52
    const lift = Math.max(-1, Math.min(1, (radius - focus * capHeight) / radius))
    layout.cx = centerX
    layout.r = radius
    layout.cy = horizon + radius
    layout.horizon = horizon
    layout.top = top
    layout.tilt = (HUB[0] * Math.PI) / 180 - Math.asin(lift)
    layout.room = Math.max(60, horizon + focus * capHeight - top - 14)
    layout.ground = ground
    fade = null
    if (tail > 0) {
      fade = context.createLinearGradient(0, ground, 0, height)
      fade.addColorStop(0, 'rgba(0,0,0,0)')
      fade.addColorStop(0.25, 'rgba(0,0,0,0.16)')
      fade.addColorStop(0.5, 'rgba(0,0,0,0.5)')
      fade.addColorStop(0.75, 'rgba(0,0,0,0.84)')
      fade.addColorStop(1, 'rgba(0,0,0,1)')
    }
    center.x = centerX
    center.y = layout.cy
    center.r = radius
    viewport.lw = Math.min(1.6, Math.max(1, Math.pow(radius / 300, 0.3)))
    const base = top + 64 * shrink
    const need = Math.ceil(Math.max(base / 0.74, base + Math.min(CAP_MIN, halfWidth)))
    onNeed(need)
    if (still) draw(STILL_T)
  }

  function loop(milliseconds: number) {
    if (dead) return
    frame = requestAnimationFrame(loop)
    if (enterTime === null || !shown || document.hidden) return
    draw(milliseconds / 1000)
  }

  resize()
  fetch('/assets/data/world.json')
    .then((response) => response.json() as Promise<WorldMapData>)
    .then((data) => {
      if (dead) return
      world = decodeWorld(data)
      surface.setWorld(world)
      if (still) draw(STILL_T)
    })
    .catch(() => undefined)
  const resizeObserver = new ResizeObserver(() => {
    if (!dead) resize()
  })
  resizeObserver.observe(host)
  if (grip) resizeObserver.observe(grip)
  const intersectionObserver = new IntersectionObserver((entries) => {
    if (!dead) shown = entries[entries.length - 1].isIntersecting
  })
  intersectionObserver.observe(canvas)
  if (still) draw(STILL_T)
  else frame = requestAnimationFrame(loop)

  return {
    still,
    play(time: number) {
      enterTime = time
      marks.play(time)
      constellation.play(time)
    },
    setDark(next: boolean) {
      isDark = next
      if (still) draw(STILL_T)
    },
    destroy() {
      dead = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      canvas.setAttribute('width', widthAttribute ?? String(canvas.width))
      if (widthAttribute === null) canvas.removeAttribute('width')
      if (heightAttribute === null) canvas.removeAttribute('height')
      else canvas.setAttribute('height', heightAttribute)
    },
  }
}
