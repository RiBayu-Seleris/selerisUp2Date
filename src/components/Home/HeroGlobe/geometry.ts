import type { GlobePoint, Rotation, WorldMap } from './types'

export function vec(lat: number, lon: number): GlobePoint {
  const a = (lat * Math.PI) / 180
  const b = (lon * Math.PI) / 180
  return {
    x: Math.cos(a) * Math.sin(b),
    y: Math.sin(a),
    z: Math.cos(a) * Math.cos(b),
  }
}

export function makeGridLines(): Float32Array[] {
  const toLine = (pairs: [number, number][]) => {
    const out = new Float32Array(pairs.length * 3)
    pairs.forEach(([lat, lon], i) => {
      const v = vec(lat, lon)
      out[i * 3] = v.x
      out[i * 3 + 1] = v.y
      out[i * 3 + 2] = v.z
    })
    return out
  }
  const gridLines: Float32Array[] = []
  for (let lon = -180; lon < 180; lon += 30) {
    const pairs: [number, number][] = []
    for (let lat = -80; lat <= 80; lat += 4) pairs.push([lat, lon])
    gridLines.push(toLine(pairs))
  }
  for (const lat of [-60, -30, 0, 30, 60]) {
    const pairs: [number, number][] = []
    for (let lon = -180; lon <= 180; lon += 4) pairs.push([lat, lon])
    gridLines.push(toLine(pairs))
  }
  return gridLines
}

export function addRing(
  path: Path2D,
  ring: Float32Array,
  rot: Rotation,
  cx: number,
  cy: number,
  R: number,
  [BX, BY, BZ]: WorldMap['buffers'],
  flip = false,
) {
  const n = ring.length / 3
  const sign = flip ? -1 : 1
  let visible = 0
  let s = -1
  for (let i = 0; i < n; i++) {
    const x = ring[i * 3]
    const y = ring[i * 3 + 1]
    const z = ring[i * 3 + 2]
    const x1 = x * rot.ct + z * rot.st
    const z1 = -x * rot.st + z * rot.ct
    BX[i] = x1
    BY[i] = y * rot.ca - z1 * rot.sa
    BZ[i] = sign * (y * rot.sa + z1 * rot.ca)
    if (BZ[i] >= 0) {
      visible++
      if (s < 0) s = i
    }
  }
  if (!visible) return
  if (visible === n) {
    path.moveTo(cx + BX[0] * R, cy - BY[0] * R)
    for (let i = 1; i < n; i++) path.lineTo(cx + BX[i] * R, cy - BY[i] * R)
    path.closePath()
    return
  }
  path.moveTo(cx + BX[s] * R, cy - BY[s] * R)
  let exit = 0
  for (let k = 0; k < n; k++) {
    const a = (s + k) % n
    const b = (s + k + 1) % n
    const za = BZ[a]
    const zb = BZ[b]
    if (za >= 0 && zb >= 0) {
      path.lineTo(cx + BX[b] * R, cy - BY[b] * R)
      continue
    }
    if (za < 0 && zb < 0) continue
    const f = za / (za - zb)
    let ex = BX[a] + (BX[b] - BX[a]) * f
    let ey = BY[a] + (BY[b] - BY[a]) * f
    const l = Math.hypot(ex, ey) || 1
    ex /= l
    ey /= l
    const ang = Math.atan2(-ey, ex)
    if (za >= 0) {
      path.lineTo(cx + ex * R, cy - ey * R)
      exit = ang
    } else {
      let d = ang - exit
      while (d > Math.PI) d -= Math.PI * 2
      while (d < -Math.PI) d += Math.PI * 2
      path.arc(cx, cy, R, exit, exit + d, d < 0)
      path.lineTo(cx + BX[b] * R, cy - BY[b] * R)
    }
  }
  path.closePath()
}

export function addLine(path: Path2D, line: Float32Array, rot: Rotation, cx: number, cy: number, R: number) {
  const n = line.length / 3
  let pen = false
  for (let i = 0; i < n; i++) {
    const x = line[i * 3]
    const y = line[i * 3 + 1]
    const z = line[i * 3 + 2]
    const x1 = x * rot.ct + z * rot.st
    const z1 = -x * rot.st + z * rot.ct
    if (y * rot.sa + z1 * rot.ca < 0) {
      pen = false
      continue
    }
    const sx = cx + x1 * R
    const sy = cy - (y * rot.ca - z1 * rot.sa) * R
    if (pen) path.lineTo(sx, sy)
    else path.moveTo(sx, sy)
    pen = true
  }
}

export function arcLine(hub: GlobePoint, q: GlobePoint, lift: number, out: Float32Array) {
  const ang = Math.acos(Math.max(-1, Math.min(1, q.x * hub.x + q.y * hub.y + q.z * hub.z)))
  const tiny = ang < 1e-3
  const sinA = Math.sin(ang)
  for (let i = 0; i <= 32; i++) {
    const u = i / 32
    const A = tiny ? 1 - u : Math.sin((1 - u) * ang) / sinA
    const B = tiny ? u : Math.sin(u * ang) / sinA
    const h = 1 + lift * Math.sin(Math.PI * u)
    out[i * 3] = (A * hub.x + B * q.x) * h
    out[i * 3 + 1] = (A * hub.y + B * q.y) * h
    out[i * 3 + 2] = (A * hub.z + B * q.z) * h
  }
}

export function ellipseRing(
  context: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  radiusX: number,
  radiusY: number,
  color: string,
  width: number,
  dash?: number[],
) {
  context.save()
  context.strokeStyle = color
  context.lineWidth = width
  if (dash) context.setLineDash(dash)
  context.beginPath()
  context.ellipse(centerX, centerY, Math.max(0.1, radiusX), Math.max(0.1, radiusY), 0, 0, Math.PI * 2)
  context.stroke()
  context.restore()
}
