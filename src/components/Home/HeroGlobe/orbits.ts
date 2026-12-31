import type { GlobePalette } from './constants'
import type { GlobeLayout, GlobePoint, GlobeViewport } from './types'

export function sprite(rgb: string): HTMLCanvasElement {
  const sp = document.createElement('canvas')
  sp.width = 64
  sp.height = 64
  const g = sp.getContext('2d')!
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, 'rgba(255,255,255,1)')
  grad.addColorStop(0.18, `rgba(${rgb},0.95)`)
  grad.addColorStop(0.5, `rgba(${rgb},0.3)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, 64, 64)
  return sp
}
export function createOrbitRenderer(ctx: CanvasRenderingContext2D, viewport: GlobeViewport, geo: GlobeLayout) {
  const ringDefinitions = [
    {
      k: 1.045,
      f: 0.34,
      psi: -0.34,
      phi: 1.05,
      side: 1,
      wob: 0,
      rgb: '42,184,87',
      comets: [
        { s: 0, T: 6.5 },
        { s: 0.5, T: 6.5 },
      ],
    },
    {
      k: 1.075,
      f: 0.52,
      psi: 0.26,
      phi: 1.2,
      side: -1,
      wob: 2.1,
      rgb: '46,196,182',
      comets: [{ s: 0.3, T: 7.5 }],
    },
    {
      k: 1.105,
      f: 0.7,
      psi: -0.04,
      phi: 0.92,
      side: 1,
      wob: 4.2,
      rgb: '90,169,214',
      comets: [{ s: 0.7, T: 8.5 }],
    },
  ]
  const rings = ringDefinitions.map((ring) => ({ ...ring, glow: sprite(ring.rgb) }))

  return function drawOrbits(t: number, cx: number, cy: number, R: number, pal: GlobePalette, sway: number) {
    const { W, H, lw } = viewport
    const free = Math.max(24, geo.horizon - geo.top)
    const R2 = R * R
    const P = { x: 0, y: 0, z: 0 }
    ctx.lineCap = 'round'
    for (const ring of rings) {
      const rho = R + Math.min((ring.k - 1) * R, ring.f * free)
      const d = sway + 0.12 * Math.sin((t * Math.PI * 2) / 31 + ring.wob)
      const cd = Math.cos(d)
      const sd = Math.sin(d)
      const sp = Math.sin(ring.psi)
      const cp = Math.cos(ring.psi)
      const wx = ring.side * Math.cos(ring.phi) * cp
      const wy = -ring.side * Math.cos(ring.phi) * sp
      const wz = Math.sin(ring.phi)
      const ax = rho * sp * cd
      const ay = rho * cp
      const az = -rho * sp * sd
      const bx = rho * (wx * cd + wz * sd)
      const by = rho * wy
      const bz = rho * (wz * cd - wx * sd)
      const at = (th: number) => {
        const c = Math.cos(th)
        const s = Math.sin(th)
        P.x = ax * c + bx * s
        P.y = ay * c + by * s
        P.z = az * c + bz * s
        return P
      }
      const shown = (p: GlobePoint) => p.z >= 0 || p.x * p.x + p.y * p.y >= R2
      const inside = (p: GlobePoint) => {
        const X = cx + p.x
        const Y = cy - p.y
        return X > -12 && X < W + 12 && Y > -12 && Y < H + 12
      }
      let a = 0
      while (a > -Math.PI && shown(at(a - 0.02)) && inside(P)) a -= 0.02
      let b = 0
      while (b < Math.PI && inside(at(b + 0.02))) b += 0.02

      const n = Math.max(8, Math.ceil((b - a) / 0.02))
      const step = (b - a) / n
      const back = new Path2D()
      const front = new Path2D()
      let mode = 0
      let lx = 0
      let ly = 0
      let fx0 = 0
      let fy0 = 0
      let fx1 = 0
      let fy1 = 0
      let hasFront = false
      for (let i = 0; i <= n; i++) {
        const p = at(a + step * i)
        const X = cx + p.x
        const Y = cy - p.y
        if (!shown(p)) {
          mode = 0
          continue
        }
        const next = p.z < 0 ? 1 : 2
        const path = next === 1 ? back : front
        if (mode === next) path.lineTo(X, Y)
        else if (mode) {
          path.moveTo(lx, ly)
          path.lineTo(X, Y)
        } else path.moveTo(X, Y)
        if (next === 2) {
          if (!hasFront) {
            fx0 = X
            fy0 = Y
            hasFront = true
          }
          fx1 = X
          fy1 = Y
        }
        mode = next
        lx = X
        ly = Y
      }
      ctx.setLineDash([3 * lw, 6 * lw])
      ctx.lineWidth = 1.1 * lw
      ctx.strokeStyle = `rgba(${ring.rgb},${(pal.track * 0.55).toFixed(3)})`
      ctx.stroke(back)
      if (hasFront) {
        const near = `rgba(${ring.rgb},${Math.min(1, pal.track * 1.7).toFixed(3)})`
        if (Math.hypot(fx1 - fx0, fy1 - fy0) > 1) {
          const g = ctx.createLinearGradient(fx0, fy0, fx1, fy1)
          g.addColorStop(0, `rgba(${ring.rgb},${(pal.track * 0.9).toFixed(3)})`)
          g.addColorStop(1, near)
          ctx.strokeStyle = g
        } else {
          ctx.strokeStyle = near
        }
        ctx.lineWidth = 1.3 * lw
        ctx.stroke(front)
      }
      ctx.setLineDash([])

      const trail = Math.min(0.9, 420 / rho)
      const s0 = a - 0.12
      const span = b + trail - s0
      for (const cm of ring.comets) {
        const phase = (((cm.s + t / cm.T) % 1) + 1) % 1
        const head = s0 + span * phase
        let px = 0
        let py = 0
        let pz = 0
        let ok = false
        for (let i = 0; i <= 24; i++) {
          const f = i / 24
          const p = at(head - trail * (1 - f))
          const X = cx + p.x
          const Y = cy - p.y
          const zf = p.z / rho
          const vis = shown(p)
          if (i && vis && ok) {
            const fade = (0.06 + 0.86 * f * f) * (zf < 0 ? 0.6 : 1)
            ctx.strokeStyle = `rgba(${ring.rgb},${fade.toFixed(3)})`
            ctx.lineWidth = (0.8 + 2.2 * f) * lw * (0.75 + 0.35 * zf)
            ctx.beginPath()
            ctx.moveTo(px, py)
            ctx.lineTo(X, Y)
            ctx.stroke()
          }
          px = X
          py = Y
          pz = zf
          ok = vis
        }
        if (!ok) continue
        const near = Math.max(0, pz)
        const size = 30 * lw * (0.8 + 0.5 * near)
        ctx.globalAlpha = pz < 0 ? 0.6 : 1
        ctx.drawImage(ring.glow, px - size / 2, py - size / 2, size, size)
        ctx.fillStyle = '#FFFFFF'
        ctx.beginPath()
        ctx.arc(px, py, 2.2 * lw * (0.85 + 0.4 * near), 0, Math.PI * 2)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }
  }
}
