import { TAU, drawSegment, mix, pseudoRandom, smoothStep } from '@/utils/canvasMath'
import type { BenefitPalette } from '@/utils/benefitScenes'

interface NetworkNode {
  x: number
  y: number
  ring: number
  lag: number
  parent?: NetworkNode
}

const NETWORK_RINGS = 4

function createNetworkNodes(): NetworkNode[] {
  const nodes: NetworkNode[] = []
  for (let column = -NETWORK_RINGS; column <= NETWORK_RINGS; column++) {
    for (let row = -NETWORK_RINGS; row <= NETWORK_RINGS; row++) {
      const ring = Math.max(Math.abs(column), Math.abs(row), Math.abs(column + row))
      if (ring > NETWORK_RINGS) continue
      nodes.push({
        x: (column + row / 2) * 19.5,
        y: row * 16.9,
        ring,
        lag: ring ? pseudoRandom(column + 9, row + 5) * 0.45 : 0,
      })
    }
  }
  nodes.sort((first, second) => first.ring - second.ring)
  for (const node of nodes) {
    if (!node.ring) continue
    const parents = nodes.filter(
      (other) => other.ring === node.ring - 1 && Math.hypot(other.x - node.x, other.y - node.y) < 21,
    )
    node.parent = parents[Math.floor(pseudoRandom(node.x, node.y) * parents.length)]
  }
  return nodes
}

const NETWORK_NODES = createNetworkNodes()

export function drawAccessScene(context: CanvasRenderingContext2D, palette: BenefitPalette, seconds: number): void {
  const progress = (seconds / 7) % 1
  const reach = smoothStep(0.04, 0.62, progress) * 5.2
  const fadeOut = smoothStep(0.86, 0.98, progress)
  for (const node of NETWORK_NODES) {
    const grown = smoothStep(node.ring - 0.1 + node.lag, node.ring + 0.75 + node.lag, reach) * (1 - fadeOut)
    if (!node.parent || grown <= 0) continue
    context.strokeStyle = `rgba(${palette.green},${0.75 * grown})`
    context.beginPath()
    drawSegment(
      context,
      node.parent.x,
      node.parent.y,
      mix(node.parent.x, node.x, grown),
      mix(node.parent.y, node.y, grown),
    )
    context.stroke()
  }
  for (const node of NETWORK_NODES) {
    const lit =
      smoothStep(node.ring + 0.35 + node.lag, node.ring + 0.85 + node.lag, reach + (node.ring ? 0 : 1)) *
      (1 - (node.ring ? fadeOut : 0))
    const radius = 3 + 1.4 * Math.sin(lit * Math.PI) + 0.6 * lit
    context.beginPath()
    context.arc(node.x, node.y, radius, 0, TAU)
    context.fillStyle = palette.card
    context.fill()
    context.fillStyle = `rgba(${palette.green},${lit})`
    context.fill()
    context.strokeStyle = lit > 0.5 ? `rgba(${palette.green},1)` : `rgba(${palette.ink},.55)`
    context.stroke()
  }
}
