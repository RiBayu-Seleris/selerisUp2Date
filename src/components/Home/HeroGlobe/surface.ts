import { DARK } from './constants'
import type { GlobePalette } from './constants'
import { addLine, addRing, makeGridLines } from './geometry'
import type { CanvasLayer, GlobeViewport, Rotation, WorldMap } from './types'

export function createSurfaceRenderer(ctx: CanvasRenderingContext2D, viewport: GlobeViewport, still: boolean) {
  const gridLines = makeGridLines()
  let world: WorldMap | null = null
  let landT0: number | null = null
  let under: CanvasLayer | null = null
  let over: CanvasLayer | null = null
  let layerTop = 0
  let layerKey = ''

  function light(cx: number, cy: number, R: number) {
    const { W, H } = viewport
    const span = Math.min(R, W * 0.5)
    const top = cy - R
    const capH = Math.min(2 * R, H - top)
    const x0 = Math.max(0, cx - R)
    const y0 = Math.max(0, top)
    return {
      span,
      lx: cx - 0.35 * span,
      ly: Math.min(cy - 0.5 * R, top + 0.3 * capH),
      LR: Math.min(1.05 * R, W),
      x0,
      y0,
      fw: Math.min(W, cx + R) - x0,
      fh: Math.min(H, cy + R) - y0,
    }
  }

  function paintUnder(g: CanvasRenderingContext2D, cx: number, cy: number, R: number, pal: GlobePalette) {
    const L = light(cx, cy, R)
    const inner = Math.max(0, R - 0.08 * L.span)
    const outer = R + 0.2 * L.span
    const halo = g.createRadialGradient(cx, cy, inner, cx, cy, outer)
    halo.addColorStop(0, pal.halo[0])
    halo.addColorStop(0.4, pal.halo[1])
    halo.addColorStop(1, 'rgba(46,196,182,0)')
    g.fillStyle = halo
    g.beginPath()
    g.arc(cx, cy, outer, 0, Math.PI * 2)
    g.fill()
    const body = g.createRadialGradient(L.lx, L.ly, L.LR * 0.05, L.lx, L.ly, L.LR * 1.1)
    body.addColorStop(0, pal.body[0])
    body.addColorStop(0.6, pal.body[1])
    body.addColorStop(1, pal.body[2])
    g.fillStyle = body
    g.beginPath()
    g.arc(cx, cy, R, 0, Math.PI * 2)
    g.fill()
  }

  function paintOver(g: CanvasRenderingContext2D, cx: number, cy: number, R: number, pal: GlobePalette) {
    const { W, lw } = viewport
    const L = light(cx, cy, R)
    if (L.fw > 0 && L.fh > 0) {
      g.save()
      g.beginPath()
      g.arc(cx, cy, R, 0, Math.PI * 2)
      g.clip()
      const shade = g.createRadialGradient(
        L.lx - 0.1 * L.span,
        L.ly,
        L.LR * 0.1,
        L.lx + 0.25 * L.span,
        L.ly + 0.4 * L.span,
        L.LR * 1.35,
      )
      shade.addColorStop(0, 'rgba(0,0,0,0)')
      shade.addColorStop(0.55, pal.shade[0])
      shade.addColorStop(1, pal.shade[1])
      g.fillStyle = shade
      g.fillRect(L.x0, L.y0, L.fw, L.fh)
      const sx = L.lx - 0.07 * L.span
      const sy = L.ly + 0.02 * L.span
      const spec = g.createRadialGradient(sx, sy, 0, sx, sy, 0.55 * Math.min(R, 0.6 * W))
      spec.addColorStop(0, pal.spec)
      spec.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = spec
      g.fillRect(L.x0, L.y0, L.fw, L.fh)
      const atmo = g.createRadialGradient(cx, cy, Math.max(0, R - 0.16 * L.span), cx, cy, R)
      atmo.addColorStop(0, 'rgba(255,255,255,0)')
      atmo.addColorStop(1, pal.atmo)
      g.fillStyle = atmo
      g.fillRect(L.x0, L.y0, L.fw, L.fh)
      g.restore()
    }
    g.strokeStyle = pal.air
    g.lineWidth = 10 * lw
    g.beginPath()
    g.arc(cx, cy, R + 2 * lw, 0, Math.PI * 2)
    g.stroke()
    g.strokeStyle = pal.airLine
    g.lineWidth = 1.6 * lw
    g.beginPath()
    g.arc(cx, cy, R, 0, Math.PI * 2)
    g.stroke()
    g.strokeStyle = pal.rimHi
    g.lineWidth = 2 * lw
    g.beginPath()
    g.arc(cx, cy, R + 0.5, -Math.PI * 0.86, -Math.PI * 0.42)
    g.stroke()
  }

  function makeLayer(old: CanvasLayer | null, h: number) {
    const { W, dpr } = viewport
    const bw = Math.max(1, Math.round(W * dpr))
    const bh = Math.max(1, Math.round(h * dpr))
    const c = old && old.c.width === bw && old.c.height === bh ? old.c : null
    const cv = c || document.createElement('canvas')
    if (!c) {
      cv.width = bw
      cv.height = bh
    }
    const g = cv.getContext('2d')!
    g.setTransform(1, 0, 0, 1, 0, 0)
    g.clearRect(0, 0, bw, bh)
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    return { c: cv, g }
  }

  function ensureLayers(cx: number, cy: number, R: number, pal: GlobePalette) {
    const { W, H, dpr } = viewport
    const key = [W, H, dpr, cx, cy, R, pal === DARK ? 1 : 0].map((v) => Math.round(v * 10)).join(',')
    if (key === layerKey) return
    layerKey = key
    const span = Math.min(R, W * 0.5)
    layerTop = Math.max(0, Math.floor(cy - R - 0.2 * span - 12))
    const h = Math.max(1, H - layerTop)
    under = makeLayer(under, h)
    under.g.translate(0, -layerTop)
    paintUnder(under.g, cx, cy, R, pal)
    over = makeLayer(over, h)
    over.g.translate(0, -layerTop)
    paintOver(over.g, cx, cy, R, pal)
  }

  function drawLand(t: number, cx: number, cy: number, R: number, pal: GlobePalette, rot: Rotation) {
    const { dpr, lw } = viewport
    let fade = 0
    if (world) {
      if (landT0 === null) landT0 = t
      fade = still ? 1 : Math.min(1, (t - landT0) / 0.9)
      const backPath = new Path2D()
      for (const ring of world.land) {
        addRing(backPath, ring, rot, cx, cy, R, world.buffers, true)
      }
      ctx.globalAlpha = fade
      ctx.fillStyle = pal.back
      ctx.fill(backPath)
      ctx.globalAlpha = 1
    }

    const gridPath = new Path2D()
    for (const line of gridLines) addLine(gridPath, line, rot, cx, cy, R)
    ctx.strokeStyle = pal.grid
    ctx.lineWidth = 0.8 * lw
    ctx.stroke(gridPath)

    if (world) {
      const L = light(cx, cy, R)
      const landPath = new Path2D()
      for (const ring of world.land) addRing(landPath, ring, rot, cx, cy, R, world.buffers)
      const fill = ctx.createRadialGradient(L.lx, L.ly, L.LR * 0.05, L.lx, L.ly, L.LR)
      fill.addColorStop(0, pal.landFill[0])
      fill.addColorStop(0.6, pal.landFill[1])
      fill.addColorStop(1, pal.landFill[2])
      ctx.globalAlpha = fade
      ctx.save()
      ctx.shadowColor = pal.emboss
      ctx.shadowBlur = 3 * dpr * lw
      ctx.shadowOffsetX = 1.2 * dpr * lw
      ctx.shadowOffsetY = 1.8 * dpr * lw
      ctx.fillStyle = fill
      ctx.fill(landPath)
      ctx.restore()
      ctx.strokeStyle = pal.coast
      ctx.lineWidth = 0.8 * lw
      ctx.lineJoin = 'round'
      ctx.stroke(landPath)
      const borderPath = new Path2D()
      for (const line of world.borders) addLine(borderPath, line, rot, cx, cy, R)
      ctx.strokeStyle = pal.border
      ctx.lineWidth = 0.7 * lw
      ctx.stroke(borderPath)
      ctx.globalAlpha = 1
    }
  }

  function drawUnder(cx: number, cy: number, R: number, pal: GlobePalette, settled: boolean) {
    if (settled) {
      ensureLayers(cx, cy, R, pal)
      ctx.drawImage(under!.c, 0, layerTop, viewport.W, viewport.H - layerTop)
    } else {
      paintUnder(ctx, cx, cy, R, pal)
    }
  }

  function drawOver(cx: number, cy: number, R: number, pal: GlobePalette, settled: boolean) {
    if (settled) {
      ctx.drawImage(over!.c, 0, layerTop, viewport.W, viewport.H - layerTop)
    } else {
      paintOver(ctx, cx, cy, R, pal)
    }
  }

  function setWorld(next: WorldMap) {
    world = next
    landT0 = null
  }

  return { drawUnder, drawLand, drawOver, setWorld }
}
