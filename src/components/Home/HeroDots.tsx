import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'
import type { ComponentPropsWithoutRef, Ref } from 'react'
import type { HeroGlobeHandle } from '@/components/Home/HeroGlobe'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'

interface DotsOptions {
  globe?: HeroGlobeHandle | null
  section?: HTMLElement | null
  block?: HTMLElement | null
  live?: boolean
  lamps?: number | string
  lampScale?: number | string
}

export interface HeroDotsHandle {
  canvas: HTMLCanvasElement | null
}

export interface HeroDotsProps extends ComponentPropsWithoutRef<'canvas'>, DotsOptions {
  ref?: Ref<HeroDotsHandle>
}

interface Point {
  x: number
  y: number
}

type LampBand = [number, number]
type LampRoute = [Point, Point, Point, Point]

const GAP = 24
const LIGHT = { dot: '25,82,121', dotA: 0.22, glow: '42,184,87', haloA: 0.15, litA: 0.9 }
const DARK = { dot: '200,214,224', dotA: 0.14, glow: '60,214,120', haloA: 0.13, litA: 0.85 }

function pageOffset(element: HTMLElement): Point {
  let x = 0
  let y = 0
  for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.offsetParent as HTMLElement | null) {
    x += ancestor.offsetLeft
    y += ancestor.offsetTop
  }
  return { x, y }
}

function spline(p0: number, p1: number, p2: number, p3: number, time: number) {
  return (
    0.5 *
    (2 * p1 +
      (p2 - p0) * time +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * time * time +
      (3 * p1 - p0 - 3 * p2 + p3) * time * time * time)
  )
}

function mountDots(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D, options: DotsOptions, isDark: boolean) {
  let W = 0
  let H = 0
  let dpr = 1
  let raf = 0
  let last = 0
  let shown = true
  let dead = false
  const still = !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const G = { x: 0, y: 0, r: 0 }
  const B = { x0: 0, y0: 0, x1: 0, y1: 0 }
  let bottom = 0
  let pts: (Point & { f: number })[] = []
  let base: ReturnType<typeof layer>
  let baseKey = ''
  let mask: ReturnType<typeof layer>
  let maskKey = ''
  const routes: { band: LampBand; points: LampRoute; progress: number }[] = []
  const watchFrames = new Set<number>()

  function layer() {
    const canvasLayer = document.createElement('canvas')
    canvasLayer.width = Math.max(1, Math.round(W * dpr))
    canvasLayer.height = Math.max(1, Math.round(H * dpr))
    const context = canvasLayer.getContext('2d')!
    context.setTransform(dpr, 0, 0, dpr, 0, 0)
    return { canvas: canvasLayer, context }
  }

  function locate() {
    const at = pageOffset(canvas)
    const { globe, block, section } = options
    if (globe?.canvas) {
      const center = globe.center()
      const origin = pageOffset(globe.canvas)
      G.x = origin.x - at.x + center.x
      G.y = origin.y - at.y + center.y
      G.r = center.r
    }
    if (block) {
      const origin = pageOffset(block)
      B.x0 = origin.x - at.x
      B.y0 = origin.y - at.y
      B.x1 = B.x0 + block.offsetWidth
      B.y1 = B.y0 + block.offsetHeight
    }
    bottom = section ? pageOffset(section).y - at.y + section.offsetHeight : H
  }

  function paintDots(pal: typeof LIGHT) {
    pts = []
    const cols = Math.ceil(W / GAP) + 1
    const rows = Math.ceil(H / GAP) + 1
    const ox = (W - (cols - 1) * GAP) / 2
    const fall = Math.max(240, H * 0.6)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = ox + c * GAP
        const y = 10 + r * GAP
        const d = Math.hypot(x - G.x, y - G.y)
        if (G.r && d < G.r * 1.03) continue
        const near = G.r ? Math.max(0, 1 - (d - G.r) / fall) : 0
        pts.push({ x, y, f: 0.5 + 0.5 * near })
      }
    }
    base = layer()
    for (const p of pts) {
      base.context.fillStyle = `rgba(${pal.dot},${(pal.dotA * p.f).toFixed(3)})`
      base.context.beginPath()
      base.context.arc(p.x, p.y, 1.1, 0, Math.PI * 2)
      base.context.fill()
    }
  }

  function buildMask() {
    mask = layer()
    const m = mask.context
    m.save()
    m.shadowColor = 'rgba(0,0,0,0.66)'
    m.shadowBlur = 60 * dpr
    m.shadowOffsetX = 10000 * dpr
    m.fillStyle = '#000000'
    m.fillRect(B.x0 - 40 - 10000, B.y0 - 28, B.x1 - B.x0 + 80, B.y1 - B.y0 + 56)
    m.restore()
    const top = bottom - 130
    const fade = m.createLinearGradient(0, top, 0, bottom + 20)
    fade.addColorStop(0, 'rgba(0,0,0,0)')
    fade.addColorStop(1, 'rgba(0,0,0,1)')
    m.fillStyle = fade
    m.fillRect(0, top, W, Math.max(0, H - top))
    if (G.r > 0) {
      m.fillStyle = '#000000'
      m.beginPath()
      m.arc(G.x, G.y, G.r, 0, Math.PI * 2)
      m.fill()
    }
  }

  function pick(from: Point, band: LampBand): Point {
    const diag = Math.hypot(W, H) || 1
    let found: Point | null = null
    for (let k = 0; k < 24; k++) {
      const c = { x: 0.08 + Math.random() * 0.84, y: band[0] + Math.random() * (band[1] - band[0]) }
      if (G.r && Math.hypot(c.x * W - G.x, c.y * H - G.y) < G.r * 0.95) continue
      found = c
      const dist = Math.hypot((c.x - from.x) * W, (c.y - from.y) * H) / diag
      if (dist > 0.22 && dist < 0.5) break
    }
    return found || { x: 0.3, y: 0.4 }
  }

  function lamp(i: number, dt: number): Point {
    if (!routes[i]) {
      const n = Math.max(1, Number(options.lamps || 1))
      const band: LampBand = n === 1 ? [0.12, 0.88] : [0.08 + (0.84 * i) / n, 0.08 + (0.84 * (i + 1)) / n]
      const start = { x: 0.5, y: n === 1 ? 0.25 : (band[0] + band[1]) / 2 }
      const second = pick(start, band)
      routes[i] = { band, points: [start, start, second, pick(second, band)], progress: 0 }
    }
    const route = routes[i]
    route.progress += dt / 8
    while (route.progress >= 1) {
      route.progress -= 1
      route.points.shift()
      route.points.push(pick(route.points[2], route.band))
    }
    const [a, b, c, d] = route.points
    return {
      x: spline(a.x, b.x, c.x, d.x, route.progress) * W,
      y: spline(a.y, b.y, c.y, d.y, route.progress) * H,
    }
  }

  function frame(dt: number) {
    if (!W) return
    locate()
    const pal = isDark ? DARK : LIGHT
    const bk = [W, H, G.x, G.y, G.r, isDark ? 1 : 0].map(Math.round).join(',')
    if (bk !== baseKey) {
      baseKey = bk
      paintDots(pal)
    }
    const mk = [W, H, G.x, G.y, G.r, B.x0, B.y0, B.x1, B.y1, bottom].map(Math.round).join(',')
    if (mk !== maskKey) {
      maskKey = mk
      buildMask()
    }
    ctx.clearRect(0, 0, W, H)
    ctx.drawImage(base.canvas, 0, 0, W, H)
    const LR = Math.max(150, Math.min(W * 0.23, 340)) * (Number(options.lampScale) || 1)
    const lights: Point[] = []
    for (let i = 0; i < Math.max(1, Number(options.lamps || 1)); i++) {
      const L = lamp(i, dt)
      lights.push(L)
      const halo = ctx.createRadialGradient(L.x, L.y, 0, L.x, L.y, LR)
      halo.addColorStop(0, `rgba(${pal.glow},${pal.haloA})`)
      halo.addColorStop(1, `rgba(${pal.glow},0)`)
      ctx.fillStyle = halo
      ctx.fillRect(L.x - LR, L.y - LR, LR * 2, LR * 2)
    }
    for (const p of pts) {
      let s = 0
      for (const L of lights) {
        const dx = p.x - L.x
        const dy = p.y - L.y
        const q = (dx * dx + dy * dy) / (LR * LR)
        if (q < 1) s = Math.max(s, (1 - q) * (1 - q))
      }
      if (s <= 0) continue
      ctx.fillStyle = `rgba(${pal.glow},${(pal.litA * s).toFixed(3)})`
      ctx.beginPath()
      ctx.arc(p.x, p.y, 1.1 + 1.4 * s, 0, Math.PI * 2)
      ctx.fill()
    }
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.globalCompositeOperation = 'destination-out'
    ctx.drawImage(mask.canvas, 0, 0)
    ctx.restore()
  }

  function resize() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const d = Math.max(0.75, Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.2e6 / (w * h))))
    const bw = Math.round(w * d)
    const bh = Math.round(h * d)
    if (bw === canvas.width && bh === canvas.height && d === dpr && w === W && h === H) return
    dpr = d
    W = w
    H = h
    canvas.width = bw
    canvas.height = bh
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    baseKey = ''
    maskKey = ''
    if (still && options.live) frame(0)
  }

  function loop(ms: number) {
    if (dead) return
    raf = requestAnimationFrame(loop)
    if (!options.live || !shown || document.hidden) {
      last = 0
      return
    }
    if (last && ms - last < 30) return
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0
    last = ms
    frame(dt)
  }

  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver((list) => {
    shown = list[list.length - 1].isIntersecting
  })
  io.observe(canvas)
  if (!still) raf = requestAnimationFrame(loop)

  return {
    update(next: DotsOptions) {
      const changed =
        next.globe !== options.globe ||
        next.section !== options.section ||
        next.block !== options.block ||
        next.live !== options.live
      options = next
      if (!changed || !still || !options.live) return
      const watchFrame = requestAnimationFrame(() => {
        watchFrames.delete(watchFrame)
        frame(0)
      })
      watchFrames.add(watchFrame)
    },
    setDark(next: boolean) {
      if (next === isDark) return
      isDark = next
      baseKey = ''
      if (still && options.live) frame(0)
    },
    destroy() {
      dead = true
      cancelAnimationFrame(raf)
      watchFrames.forEach((watchFrame) => cancelAnimationFrame(watchFrame))
      ro.disconnect()
      io.disconnect()
    },
  }
}

export default function HeroDots(props: HeroDotsProps) {
  const { globe, section, block, live, lamps, lampScale, ref, className, ...rootProps } = props
  const isDark = useIsDark()
  const canvas = useRef<HTMLCanvasElement>(null)
  const options = useRef<DotsOptions>({ globe, section, block, live, lamps, lampScale })
  const dark = useRef(isDark)
  const drawing = useRef<ReturnType<typeof mountDots> | null>(null)

  useImperativeHandle(ref, () => ({ canvas: canvas.current }), [])

  useLayoutEffect(() => {
    options.current = { globe, section, block, live, lamps, lampScale }
    drawing.current?.update(options.current)
  }, [globe, section, block, live, lamps, lampScale])

  useLayoutEffect(() => {
    dark.current = isDark
    drawing.current?.setDark(isDark)
  }, [isDark])

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    const renderer = mountDots(element, context, options.current, dark.current)
    drawing.current = renderer
    return () => {
      drawing.current = null
      renderer.destroy()
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      className={classNames(
        'pointer-events-none absolute top-0 left-[calc(50%-50vw)] z-0 block h-full w-screen',
        className,
      )}
      aria-hidden="true"
      {...rootProps}
    />
  )
}
