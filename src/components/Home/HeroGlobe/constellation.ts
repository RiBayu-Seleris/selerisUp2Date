import { GROW, HOLD, ICON_CYCLE, NODES } from './constants'
import type { GlobePalette } from './constants'
import { arcLine, ellipseRing, vec } from './geometry'
import { smooth01 } from './icons'
import type { IconRenderer } from './icons'
import type { CanvasLayer, GlobeLayout, GlobePoint, GlobeViewport, Projection } from './types'

interface ConstellationNode {
  vector: GlobePoint
  path: Float32Array
  projected: GlobePoint | null
  screenX: number
  screenY: number
  alpha: number
}

interface ConstellationLink {
  key: string
  from: number
  to: number
}

interface ConstellationPulse {
  index: number
  start: number
  duration: number
}

interface ConstellationChip {
  index: number
  start: number
  pin: (typeof ICON_CYCLE)[number]
}

export function createConstellationRenderer(
  context: CanvasRenderingContext2D,
  viewport: GlobeViewport,
  layout: GlobeLayout,
  hub: GlobePoint,
  glow: HTMLCanvasElement,
  icons: IconRenderer,
  still: boolean,
) {
  const nodes: ConstellationNode[] = NODES.map(([latitude, longitude]) => ({
    vector: vec(latitude, longitude),
    path: new Float32Array(99),
    projected: null,
    screenX: 0,
    screenY: 0,
    alpha: 0,
  }))
  const links: ConstellationLink[] = []
  nodes.forEach((node, index) => {
    const nearby = nodes
      .map((other, otherIndex) => ({
        index: otherIndex,
        dot: node.vector.x * other.vector.x + node.vector.y * other.vector.y + node.vector.z * other.vector.z,
      }))
      .filter((other) => other.index !== index)
      .sort((first, second) => second.dot - first.dot)
      .slice(0, 2)
    for (const other of nearby) {
      const key = `${Math.min(index, other.index)}-${Math.max(index, other.index)}`
      if (!links.some((link) => link.key === key)) links.push({ key, from: index, to: other.index })
    }
  })
  let pulses: ConstellationPulse[] = []
  let chips: ConstellationChip[] = []
  let nextChip = 0
  let iconTurn = 0
  let work: CanvasLayer | null = null

  function withWork(
    left: number,
    top: number,
    right: number,
    bottom: number,
    paint: (workContext: CanvasRenderingContext2D, offsetX: number, offsetY: number) => void,
  ) {
    const { canvas } = context
    const { dpr } = viewport
    const offsetX = Math.max(0, Math.floor(left * dpr))
    const offsetY = Math.max(0, Math.floor(top * dpr))
    const width = Math.min(canvas.width, Math.ceil(right * dpr)) - offsetX
    const height = Math.min(canvas.height, Math.ceil(bottom * dpr)) - offsetY
    if (width <= 0 || height <= 0) return
    if (!work) {
      const workCanvas = document.createElement('canvas')
      work = { c: workCanvas, g: workCanvas.getContext('2d')! }
    }
    if (work.c.width < width || work.c.height < height) {
      work.c.width = Math.max(width, work.c.width)
      work.c.height = Math.max(height, work.c.height)
    }
    const workContext = work.g
    workContext.setTransform(1, 0, 0, 1, 0, 0)
    workContext.clearRect(0, 0, work.c.width, work.c.height)
    workContext.drawImage(canvas, offsetX, offsetY, width, height, 0, 0, width, height)
    workContext.setTransform(dpr, 0, 0, dpr, -offsetX, -offsetY)
    paint(workContext, offsetX, offsetY)
    context.save()
    context.setTransform(1, 0, 0, 1, 0, 0)
    context.clearRect(offsetX, offsetY, width, height)
    context.drawImage(work.c, 0, 0, width, height, offsetX, offsetY, width, height)
    context.restore()
  }

  function drawConstellation(
    time: number,
    centerX: number,
    centerY: number,
    radius: number,
    palette: GlobePalette,
    project: Projection,
    hubX: number,
    hubY: number,
  ) {
    const { W, H, ui, lw } = viewport
    const lift = 0.035 * Math.min(1, 320 / radius)
    for (const node of nodes) {
      const projected = project(node.vector)
      node.projected = projected
      node.screenX = centerX + projected.x * radius
      node.screenY = centerY - projected.y * radius
      const inside = node.screenX > -20 && node.screenX < W + 20 && node.screenY < H + 20
      node.alpha = inside ? smooth01(0.04, 0.2, projected.z) : 0
    }
    context.lineCap = 'round'
    context.lineWidth = 0.9 * lw
    context.setLineDash([2 * lw, 4 * lw])
    for (const link of links) {
      const from = nodes[link.from]
      const to = nodes[link.to]
      const alpha = Math.min(from.alpha, to.alpha)
      if (alpha <= 0.01) continue
      context.strokeStyle = `rgba(${palette.link},${(0.32 * alpha).toFixed(3)})`
      context.beginPath()
      context.moveTo(from.screenX, from.screenY)
      context.lineTo(to.screenX, to.screenY)
      context.stroke()
    }
    context.setLineDash([])
    for (const node of nodes) {
      if (node.alpha <= 0.01) continue
      arcLine(hub, node.projected!, lift, node.path)
      context.strokeStyle = `rgba(42,184,87,${(0.2 * node.alpha).toFixed(3)})`
      context.lineWidth = lw
      context.beginPath()
      let pen = false
      for (let index = 0; index <= 32; index++) {
        const pathX = node.path[index * 3]
        const pathY = node.path[index * 3 + 1]
        if (node.path[index * 3 + 2] > 0 || pathX * pathX + pathY * pathY > 1) {
          if (pen) context.lineTo(centerX + pathX * radius, centerY - pathY * radius)
          else context.moveTo(centerX + pathX * radius, centerY - pathY * radius)
          pen = true
        } else {
          pen = false
        }
      }
      context.stroke()
    }
    const open = (index: number) =>
      nodes[index].alpha > 0.6 &&
      nodes[index].screenY - 60 * ui > layout.top + 8 &&
      Math.hypot(nodes[index].screenX - hubX, nodes[index].screenY - hubY) > 70 * ui
    if (!still && time >= nextChip) {
      nextChip = time + 1.25 + Math.random() * 0.5
      const pool = nodes
        .map((_node, index) => index)
        .filter((index) => open(index) && !chips.some((chip) => chip.index === index))
      if (pool.length) {
        pulses.push({ index: pool[Math.floor(Math.random() * pool.length)], start: time, duration: 1 })
      }
    }
    if (still && !chips.length) {
      nodes
        .map((_node, index) => index)
        .filter(open)
        .slice(0, 2)
        .forEach((index, offset) => chips.push({ index, start: time - 0.8, pin: ICON_CYCLE[offset] }))
    }
    pulses = pulses.filter((pulse) => {
      if (time - pulse.start < pulse.duration) return true
      chips.push({ index: pulse.index, start: time, pin: ICON_CYCLE[iconTurn++ % ICON_CYCLE.length] })
      return false
    })
    for (const pulse of pulses) {
      const node = nodes[pulse.index]
      if (!node.projected || node.alpha <= 0.01) continue
      const head = ((time - pulse.start) / pulse.duration) * 32
      const tail = Math.max(0, head - 10)
      for (let index = Math.floor(tail); index < Math.floor(head) && index < 32; index++) {
        const fraction = (index - tail) / Math.max(1, head - tail)
        context.strokeStyle = `rgba(31,166,78,${((0.2 + 0.75 * fraction) * node.alpha).toFixed(3)})`
        context.lineWidth = (1.2 + 1.6 * fraction) * lw
        context.beginPath()
        context.moveTo(centerX + node.path[index * 3] * radius, centerY - node.path[index * 3 + 1] * radius)
        context.lineTo(centerX + node.path[index * 3 + 3] * radius, centerY - node.path[index * 3 + 4] * radius)
        context.stroke()
      }
      const tip = Math.min(32, Math.floor(head)) * 3
      const size = 18 * lw
      context.drawImage(
        glow,
        centerX + node.path[tip] * radius - size / 2,
        centerY - node.path[tip + 1] * radius - size / 2,
        size,
        size,
      )
    }
    for (const node of nodes) {
      if (node.alpha <= 0.01) continue
      const squash = Math.max(0.25, node.projected!.z)
      const phase = (time * 0.6 + node.vector.x * 3) % 1
      const ringRadius = (4 + 9 * phase) * lw
      ellipseRing(
        context,
        node.screenX,
        node.screenY,
        ringRadius,
        ringRadius * squash,
        `rgba(42,184,87,${(0.5 * (1 - phase) * node.alpha).toFixed(3)})`,
        1.1,
      )
      context.globalAlpha = node.alpha
      const size = 14 * lw
      context.drawImage(glow, node.screenX - size / 2, node.screenY - size / 2, size, size)
      context.fillStyle = '#FFFFFF'
      context.beginPath()
      context.arc(node.screenX, node.screenY, 2.2 * lw, 0, Math.PI * 2)
      context.fill()
      context.globalAlpha = 1
    }
  }

  function drawChips(time: number, palette: GlobePalette) {
    const { ui } = viewport
    chips = chips.filter((chip) => time - chip.start < 2.4)
    for (const chip of chips) {
      const node = nodes[chip.index]
      if (!node || node.alpha <= 0.01) continue
      const age = time - chip.start
      const alpha = Math.min(1, age / 0.3) * (age > 2 ? Math.max(0, (2.4 - age) / 0.4) : 1) * node.alpha
      if (alpha <= 0.01) continue
      const radius = 16 * ui * (0.85 + 0.15 * Math.min(1, age / 0.3))
      const ballY = node.screenY - 28 * ui - radius
      context.globalAlpha = alpha
      context.strokeStyle = 'rgba(42,184,87,0.7)'
      context.lineWidth = 1.2
      context.beginPath()
      context.moveTo(node.screenX, node.screenY)
      context.lineTo(node.screenX, ballY + radius)
      context.stroke()
      context.globalAlpha = 1
      withWork(
        node.screenX - radius * 1.6,
        ballY - radius * 1.6,
        node.screenX + radius * 1.6,
        ballY + radius * 1.6,
        (workContext, offsetX, offsetY) => {
          workContext.globalAlpha = alpha
          icons.ballBase(workContext, node.screenX, ballY, radius, chip.pin.st, palette, false, offsetX, offsetY)
          icons.drawIcon(workContext, chip.pin.icon, node.screenX, ballY, radius)
          icons.ballGloss(workContext, node.screenX, ballY, radius, palette)
          workContext.globalAlpha = 1
        },
      )
    }
  }

  function play(time: number) {
    nextChip = time + HOLD + GROW * 0.6
  }

  return { drawConstellation, drawChips, play }
}
