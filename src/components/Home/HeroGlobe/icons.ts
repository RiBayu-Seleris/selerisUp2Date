import { CIRCUIT_NODES, ICON_PATHS, STYLES } from './constants'
import type { GlobeIcon, GlobePalette, OrbStyle } from './constants'
import type { GlobeViewport } from './types'

const hexA = (hex: string, a: number) => {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

export const smooth01 = (a: number, b: number, v: number) => {
  const k = Math.max(0, Math.min(1, (v - a) / (b - a)))
  return k * k * (3 - 2 * k)
}

export function createIconRenderer(viewport: GlobeViewport) {
  const paths = Object.fromEntries(Object.entries(ICON_PATHS).map(([key, data]) => [key, new Path2D(data)]))

  function backdrop(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, offX: number, offY: number) {
    const { dpr } = viewport
    const el = ctx.canvas
    const pad = r * 0.4
    const sx = Math.max(0, Math.floor((x - r - pad) * dpr - offX))
    const sy = Math.max(0, Math.floor((y - r - pad) * dpr - offY))
    const sw = Math.min(el.width - sx, Math.ceil((r + pad) * 2 * dpr))
    const sh = Math.min(el.height - sy, Math.ceil((r + pad) * 2 * dpr))
    if (sw <= 0 || sh <= 0) return
    ctx.save()
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.clip()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.filter = `blur(${Math.max(3, r * 0.22 * dpr).toFixed(1)}px)`
    ctx.drawImage(el, sx, sy, sw, sh, sx, sy, sw, sh)
    ctx.restore()
  }

  function ballBase(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number,
    name: OrbStyle,
    pal: GlobePalette,
    solid: boolean,
    offX = 0,
    offY = 0,
  ) {
    if (!solid) backdrop(ctx, x, y, r, offX, offY)
    ctx.save()
    ctx.shadowColor = pal.shadow
    ctx.shadowBlur = r * 0.3
    ctx.shadowOffsetY = r * 0.08
    const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r)
    if (name === 'pearl') {
      g.addColorStop(0, pal.glass[0])
      g.addColorStop(1, pal.glass[1])
    } else {
      const st = STYLES[name]
      g.addColorStop(0, hexA(st[1], solid ? 0.94 : 0.52))
      g.addColorStop(1, hexA(st[2], solid ? 0.96 : 0.36))
    }
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  function ballGloss(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, pal: GlobePalette) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.clip()
    const sheen = ctx.createLinearGradient(x - r, y - r, x + r * 0.3, y + r * 0.3)
    sheen.addColorStop(0, 'rgba(255,255,255,0.32)')
    sheen.addColorStop(0.55, 'rgba(255,255,255,0.06)')
    sheen.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = sheen
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
    ctx.restore()
    const lw = Math.max(1, r * 0.04)
    const edge = ctx.createLinearGradient(x - r, y - r, x + r, y + r)
    edge.addColorStop(0, pal.edge[0])
    edge.addColorStop(1, pal.edge[1])
    ctx.strokeStyle = edge
    ctx.lineWidth = lw
    ctx.beginPath()
    ctx.arc(x, y, r - lw / 2, 0, Math.PI * 2)
    ctx.stroke()
  }

  function drawBrain(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
    const { dpr } = viewport
    const k = (r * 1.62) / 24
    const px = k * dpr
    ctx.save()
    ctx.translate(x - 12 * k, y - 11.6 * k)
    ctx.scale(k, k)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.shadowColor = 'rgba(160,255,210,0.8)'
    ctx.shadowBlur = px
    ctx.strokeStyle = 'rgba(255,255,255,0.97)'
    ctx.lineWidth = 1.15
    ctx.stroke(paths.brainL)
    ctx.stroke(paths.brainR)
    ctx.strokeStyle = 'rgba(255,255,255,0.86)'
    ctx.lineWidth = 0.95
    ctx.stroke(paths.foldsL)
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'
    ctx.lineWidth = 0.8
    ctx.stroke(paths.circuit)
    for (const [nx, ny] of CIRCUIT_NODES) {
      ctx.shadowColor = 'rgba(110,255,180,0.95)'
      ctx.shadowBlur = 1.3 * px
      ctx.fillStyle = '#A9F6CC'
      ctx.beginPath()
      ctx.arc(nx, ny, 0.85, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowColor = 'rgba(0,0,0,0)'
      ctx.shadowBlur = 0
      ctx.fillStyle = '#FFFFFF'
      ctx.beginPath()
      ctx.arc(nx, ny, 0.34, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.fillStyle = '#FFFFFF'
    for (const jy of [7, 17.2]) {
      ctx.beginPath()
      ctx.arc(12, jy, 0.45, 0, Math.PI * 2)
      ctx.fill()
    }
    const pw = 9.6
    const ph = 5.8
    const x0 = 12 - pw / 2
    const y0 = 12.1 - ph / 2
    const rr = ph / 2
    ctx.shadowColor = 'rgba(4,36,48,0.3)'
    ctx.shadowBlur = 0.9 * px
    ctx.shadowOffsetY = 0.3 * px
    ctx.beginPath()
    ctx.moveTo(x0 + rr, y0)
    ctx.arcTo(x0 + pw, y0, x0 + pw, y0 + ph, rr)
    ctx.arcTo(x0 + pw, y0 + ph, x0, y0 + ph, rr)
    ctx.arcTo(x0, y0 + ph, x0, y0, rr)
    ctx.arcTo(x0, y0, x0 + pw, y0, rr)
    ctx.closePath()
    const pill = ctx.createLinearGradient(0, y0, 0, y0 + ph)
    pill.addColorStop(0, '#FFFFFF')
    pill.addColorStop(1, '#E4F7EC')
    ctx.fillStyle = pill
    ctx.fill()
    ctx.shadowColor = 'rgba(0,0,0,0)'
    ctx.shadowBlur = 0
    ctx.shadowOffsetY = 0
    ctx.font = '700 4.5px Poppins, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#195279'
    ctx.fillText('AI', 12, 12.3)
    ctx.restore()
  }

  function drawIcon(ctx: CanvasRenderingContext2D, kind: GlobeIcon, x: number, y: number, r: number) {
    const k = (r * 1.12) / 24
    ctx.save()
    ctx.translate(x - 12 * k, y - 12 * k)
    ctx.scale(k, k)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const lift = (color: string) => {
      ctx.shadowColor = color
      ctx.shadowBlur = 3
      ctx.shadowOffsetY = 1
    }
    const flat = () => {
      ctx.shadowColor = 'rgba(0,0,0,0)'
      ctx.shadowBlur = 0
      ctx.shadowOffsetY = 0
    }
    const grad = (top: string, bottom: string, y0: number, y1: number) => {
      const g = ctx.createLinearGradient(12, y0, 12, y1)
      g.addColorStop(0, top)
      g.addColorStop(1, bottom)
      return g
    }
    if (kind === 'heart') {
      lift('rgba(217,70,111,0.35)')
      ctx.fillStyle = grad('#FF94B0', '#D9466F', 6, 20)
      ctx.fill(paths.heart)
      flat()
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'
      ctx.lineWidth = 1.5
      ctx.stroke(paths.pulse)
    } else if (kind === 'wind') {
      lift('rgba(10,90,84,0.35)')
      ctx.strokeStyle = '#FFFFFF'
      ctx.lineWidth = 2.3
      ctx.stroke(paths.wind)
      flat()
    } else if (kind === 'shield') {
      lift('rgba(5,30,50,0.4)')
      ctx.fillStyle = grad('#FFFFFF', '#CFE3F1', 3.5, 20.2)
      ctx.fill(paths.shield)
      flat()
      ctx.strokeStyle = '#1F5F8A'
      ctx.lineWidth = 2
      ctx.stroke(paths.check)
    } else if (kind === 'doc') {
      lift('rgba(25,82,121,0.3)')
      ctx.fillStyle = grad('#3A7FAE', '#195279', 3.5, 20.5)
      ctx.fill(paths.page)
      flat()
      ctx.fillStyle = '#9CC6E2'
      ctx.fill(paths.fold)
      ctx.strokeStyle = 'rgba(255,255,255,0.95)'
      ctx.lineWidth = 1.5
      ctx.stroke(paths.lines)
    } else if (kind === 'cross') {
      lift('rgba(10,80,40,0.35)')
      ctx.fillStyle = grad('#FFFFFF', '#DDF6E6', 5.5, 18.5)
      ctx.fill(paths.plus)
      flat()
    } else if (kind === 'user') {
      lift('rgba(19,138,128,0.3)')
      ctx.fillStyle = grad('#6FE0D3', '#138A80', 4.5, 20.2)
      ctx.beginPath()
      ctx.arc(12, 8.4, 3.6, 0, Math.PI * 2)
      ctx.fill()
      ctx.fill(paths.body)
      flat()
    } else if (kind === 'building') {
      lift('rgba(15,60,95,0.35)')
      ctx.fillStyle = '#FFFFFF'
      ctx.fill(paths.tower)
      ctx.fillStyle = 'rgba(255,255,255,0.86)'
      ctx.fill(paths.wing)
      flat()
      ctx.fillStyle = '#5AA9D6'
      for (const wy of [7, 10, 13]) {
        ctx.fillRect(8.4, wy, 2, 1.8)
        ctx.fillRect(11.6, wy, 2, 1.8)
      }
      ctx.fillRect(16.7, 12.6, 1.6, 1.6)
      ctx.fillRect(16.7, 15.6, 1.6, 1.6)
      ctx.fillRect(10.2, 17, 1.6, 3.5)
    } else if (kind === 'drop') {
      lift('rgba(30,158,74,0.35)')
      ctx.fillStyle = grad('#8DE6B0', '#1E9E4A', 3.5, 19.8)
      ctx.fill(paths.drop)
      flat()
      ctx.fillStyle = 'rgba(255,255,255,0.75)'
      ctx.beginPath()
      ctx.ellipse(9.9, 14.2, 1.2, 2.1, 0.35, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.restore()
  }

  return { ballBase, ballGloss, drawBrain, drawIcon }
}

export type IconRenderer = ReturnType<typeof createIconRenderer>
