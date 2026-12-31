import { CITIES } from './constants'
import type { GlobePalette } from './constants'
import { arcLine, vec } from './geometry'
import type { GlobePoint, GlobeViewport, Projection, WorldMap } from './types'

interface Ripple {
  to: GlobePoint
  t0: number
}

interface LiveArc extends Ripple {
  lift: number
  dur: number
  hit: boolean
  P: Float32Array
}

export function createMarkRenderer(
  ctx: CanvasRenderingContext2D,
  viewport: GlobeViewport,
  hub: GlobePoint,
  glow: HTMLCanvasElement,
  still: boolean,
) {
  const homes = [vec(1.35, 103.8)]
  const seeds = CITIES.map(([lat, lon]) => vec(lat, lon))
  let live: LiveArc[] = []
  let ripples: Ripple[] = []
  let nextSpawn = 0

  function pickTarget(world: WorldMap | null): GlobePoint {
    const cells = world && world.pool.length ? world.pool : null
    if (!cells) return seeds[Math.floor(Math.random() * seeds.length)]
    const c = cells[Math.floor(Math.random() * cells.length)]
    return c[Math.floor(Math.random() * c.length)]
  }

  function spawnArc(
    t: number,
    proj: Projection,
    cx: number,
    cy: number,
    R: number,
    world: WorldMap | null,
    age?: number,
  ) {
    const { W, H } = viewport
    const minAng = Math.min(0.3, 60 / R)
    for (let k = 0; k < 60; k++) {
      const a = Math.random() < 0.1 ? homes[Math.floor(Math.random() * homes.length)] : pickTarget(world)
      const q = proj(a)
      if (q.z < 0.04) continue
      const sx = cx + q.x * R
      const sy = cy - q.y * R
      if (sx < -0.04 * W || sx > 1.04 * W || sy > H * 1.25) continue
      const ang = Math.acos(Math.max(-1, Math.min(1, q.x * hub.x + q.y * hub.y + q.z * hub.z)))
      if (ang < minAng || ang > 1.4) continue
      const dur = 2.4 + Math.random() * 1.2
      live.push({
        to: a,
        lift: (0.05 + ang * 0.22) * Math.min(1, 320 / R),
        t0: t - (age || 0) * dur,
        dur,
        hit: !!age,
        P: new Float32Array(99),
      })
      return
    }
  }

  function drawMarks(
    t: number,
    cx: number,
    cy: number,
    R: number,
    pal: GlobePalette,
    proj: Projection,
    world: WorldMap | null,
  ) {
    const { lw } = viewport
    ctx.lineCap = 'round'
    if (!still && t >= nextSpawn && live.length < 14) {
      nextSpawn = t + 0.2 + Math.random() * 0.35
      spawnArc(t, proj, cx, cy, R, world)
    }
    if (still && !live.length) {
      for (let k = 0; k < 12; k++) spawnArc(t, proj, cx, cy, R, world, 0.5)
    }
    live = live.filter((a) => t - a.t0 < a.dur)
    const glowSize = 18 * lw
    for (const arc of live) {
      const k = (t - arc.t0) / arc.dur
      const A = Math.min(1, (t - arc.t0) / 0.3) * (k > 0.7 ? Math.max(0, (1 - k) / 0.3) : 1)
      const q1 = proj(arc.to)
      const P = arc.P
      arcLine(hub, q1, arc.lift, P)
      ctx.strokeStyle = `rgba(${pal.arc},${(pal.arcA * A).toFixed(3)})`
      ctx.lineWidth = lw
      ctx.beginPath()
      let pen = false
      for (let i = 0; i <= 32; i++) {
        const x = P[i * 3]
        const y = P[i * 3 + 1]
        if (P[i * 3 + 2] > 0 || x * x + y * y > 1) {
          const px = cx + x * R
          const py = cy - y * R
          if (pen) ctx.lineTo(px, py)
          else ctx.moveTo(px, py)
          pen = true
        } else {
          pen = false
        }
      }
      ctx.stroke()
      const v = k / 0.62
      if (!arc.hit && v >= 1) {
        arc.hit = true
        ripples.push({ to: arc.to, t0: t })
      }
      const head = Math.min(1, v) * 32
      const tail = Math.min(head, Math.max(0, v - 0.42) * 32)
      for (let i = Math.floor(tail); i < Math.floor(head) && i < 32; i++) {
        const xa = P[i * 3]
        const ya = P[i * 3 + 1]
        const xb = P[i * 3 + 3]
        const yb = P[i * 3 + 4]
        if (!(P[i * 3 + 2] > 0 || xa * xa + ya * ya > 1)) continue
        if (!(P[i * 3 + 5] > 0 || xb * xb + yb * yb > 1)) continue
        const f = Math.max(0, (i - tail) / Math.max(1, head - tail))
        ctx.strokeStyle = `rgba(31,166,78,${((0.18 + 0.75 * f) * A).toFixed(3)})`
        ctx.lineWidth = (1.2 + 1.5 * f) * lw
        ctx.beginPath()
        ctx.moveTo(cx + xa * R, cy - ya * R)
        ctx.lineTo(cx + xb * R, cy - yb * R)
        ctx.stroke()
      }
      if (v < 1) {
        const j = Math.min(32, Math.floor(head)) * 3
        const x = P[j]
        const y = P[j + 1]
        if (P[j + 2] > 0 || x * x + y * y > 1) {
          ctx.drawImage(glow, cx + x * R - glowSize / 2, cy - y * R - glowSize / 2, glowSize, glowSize)
        }
      }
      if (q1.z >= 0.08) {
        ctx.fillStyle = `rgba(31,166,78,${(0.9 * A).toFixed(3)})`
        ctx.beginPath()
        ctx.arc(cx + q1.x * R, cy - q1.y * R, 2.2 * lw, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ripples = ripples.filter((r) => t >= r.t0 && t - r.t0 < 1.3)
    for (const r of ripples) {
      const q = proj(r.to)
      if (q.z < 0.1) continue
      const k = (t - r.t0) / 1.3
      ctx.strokeStyle = `rgba(31,166,78,${(0.55 * (1 - k)).toFixed(3)})`
      ctx.lineWidth = 1.3 * lw
      ctx.beginPath()
      ctx.arc(cx + q.x * R, cy - q.y * R, (3 + 16 * k) * lw, 0, Math.PI * 2)
      ctx.stroke()
    }
    for (const hb of homes) {
      const q = proj(hb)
      if (q.z < 0.08) continue
      const hx = cx + q.x * R
      const hy = cy - q.y * R
      const k = (t * 0.7) % 1
      ctx.fillStyle = 'rgba(31,166,78,0.95)'
      ctx.beginPath()
      ctx.arc(hx, hy, 3 * lw, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = `rgba(31,166,78,${(0.55 * (1 - k)).toFixed(3)})`
      ctx.lineWidth = 1.3 * lw
      ctx.beginPath()
      ctx.arc(hx, hy, (4 + 14 * k) * lw, 0, Math.PI * 2)
      ctx.stroke()
    }
  }

  function play(time: number) {
    nextSpawn = time
  }

  return { drawMarks, play }
}
