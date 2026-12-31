import type { GlobePoint, WorldMap } from './types'

export interface WorldMapData {
  q: number
  land: number[][]
  borders: number[][]
}

export function decodeWorld(data: WorldMapData): WorldMap {
  const q = data.q
  const decode = (arr: number[]) => {
    const n = arr.length / 2
    const out = new Float32Array(n * 3)
    let x = 0
    let y = 0
    for (let i = 0; i < n; i++) {
      if (i === 0) {
        x = arr[0]
        y = arr[1]
      } else {
        x += arr[i * 2]
        y += arr[i * 2 + 1]
      }
      const lon = (x / q) * (Math.PI / 180)
      const lat = (y / q) * (Math.PI / 180)
      out[i * 3] = Math.cos(lat) * Math.sin(lon)
      out[i * 3 + 1] = Math.sin(lat)
      out[i * 3 + 2] = Math.cos(lat) * Math.cos(lon)
    }
    return out
  }
  const landRings = data.land.map(decode)
  const borderLines = data.borders.map(decode)
  let max = 0
  const cells = new Map<number, GlobePoint[]>()
  const bin = (arr: Float32Array) => {
    max = Math.max(max, arr.length / 3)
    for (let i = 0; i < arr.length; i += 6) {
      const p = { x: arr[i], y: arr[i + 1], z: arr[i + 2] }
      const row = Math.min(21, Math.floor((p.y + 1) * 11))
      const col = Math.floor((Math.atan2(p.x, p.z) / Math.PI + 1) * 22.5) % 45
      const key = row * 45 + col
      const cell = cells.get(key)
      if (cell) cell.push(p)
      else cells.set(key, [p])
    }
  }
  for (const ring of landRings) bin(ring)
  for (const line of borderLines) bin(line)
  return {
    buffers: [new Float32Array(max), new Float32Array(max), new Float32Array(max)],
    land: landRings,
    borders: borderLines,
    pool: [...cells.values()],
  }
}
