import type { CSSProperties } from 'react'
import { FACE_FEATURE_EDGES, FACE_MESH_EDGES, FACE_POINTS } from '@/Data/AiFaceMesh'

export const BW = 680
export const BH = 330
export const IW = 1024
export const IH = 683
export const OXN = 363
export const STAGES = ['scan', 'ai', 'result'] as const

const PW = 360
const PH = (PW * IH) / IW
const PXO = -130
const SX = 76
const SY = -92
const HX = 255
const HY = [-120, -72, -24, 24, 72, 120]
const OX = 564

export const px = (value: number) => `${Math.round(value * 10) / 10}px`

const ip = (x: number, y: number): [number, number] => [(x * PW) / IW - PW / 2 + PXO, (y * PH) / IH - PH / 2]
const at = (x: number, y: number) => ({ left: px(x + BW / 2), top: px(y + BH / 2) })
const pane = (depth: number) =>
  ({
    left: px(-BW / 2),
    top: px(-BH / 2),
    width: px(BW),
    height: px(BH),
    '--zi': depth,
  }) as CSSProperties

export const panes = {
  back: pane(-4.35),
  result: pane(-4),
  outputs: pane(-3),
  hidden: pane(-2),
  signal: pane(-1),
  marks: pane(1),
  photo: {
    left: px(PXO - PW / 2),
    top: px(-PH / 2),
    width: px(PW),
    height: px(PH),
    '--zi': 0,
  } as CSSProperties,
}

export const meshWrap = { left: px(BW / 2 + PXO - PW / 2), top: px(BH / 2 - PH / 2), width: px(PW), height: px(PH) }
export const scanLine = {
  left: `${((440 / IW) * 100).toFixed(2)}%`,
  right: `${(100 - (708 / IW) * 100).toFixed(2)}%`,
}

function box(bounds: [number, number, number, number], classes: ('f' | 'g' | 'bl' | 'br')[], delay: number) {
  const [x1, y1] = ip(bounds[0], bounds[1])
  const [x2, y2] = ip(bounds[2], bounds[3])
  return {
    classes,
    cx: (x1 + x2) / 2,
    cy: (y1 + y2) / 2,
    style: {
      left: px(x1 + BW / 2),
      top: px(y1 + BH / 2),
      width: px(x2 - x1),
      height: px(y2 - y1),
      '--d': `${delay}s`,
    } as CSSProperties,
  }
}

export const faceBox = box([418, 40, 730, 470], ['f', 'bl'], 0.7)
export const rois = [
  { key: 'forehead', ...box([524, 124, 626, 170], ['g'], 2.05) },
  { key: 'cheek', ...box([452, 258, 512, 312], ['g', 'bl'], 2.2) },
  { key: 'cheek', ...box([638, 258, 698, 312], ['g', 'br'], 2.35) },
]
export const checks = ['light', 'distance', 'motion'].map((key, index) => {
  const [x, y] = ip(64, 196 + index * 84)
  return { key, style: { ...at(x, y), '--d': `${(0.15 + index * 0.22).toFixed(2)}s` } as CSSProperties }
})

function edgePath(edges: number[]): string {
  let d = ''
  for (let i = 0; i < edges.length; i += 2) {
    const a = edges[i] * 2
    const b = edges[i + 1] * 2
    d += `M${FACE_POINTS[a]} ${FACE_POINTS[a + 1]}L${FACE_POINTS[b]} ${FACE_POINTS[b + 1]}`
  }
  return d
}

function dotPath(from: number, to: number, step: number, r: number): string {
  let d = ''
  for (let i = from; i < to; i += step) {
    const x = (FACE_POINTS[i * 2] - r).toFixed(1)
    d += `M${x} ${FACE_POINTS[i * 2 + 1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
  }
  return d
}

export const meshD = edgePath(FACE_MESH_EDGES)
export const featD = edgePath(FACE_FEATURE_EDGES)
export const dotD = dotPath(0, 468, 2, 2.3) + dotPath(468, 478, 1, 3.2)

let seed = 11
const rnd = () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
const rawWave = (phase: number) =>
  Array.from({ length: 44 }, (_, k) => {
    const u = k / 44
    return 0.4 * Math.sin(Math.PI * 6 * u + phase) + 0.28 * Math.sin(Math.PI * 2 * u + phase * 2) + (rnd() - 0.5) * 0.75
  })
const ppgWave = () =>
  Array.from({ length: 120 }, (_, k) => {
    const p = ((k / 120) * 3) % 1
    const sys = Math.exp(-(((p - 0.18) / 0.075) ** 2))
    const dia = 0.4 * Math.exp(-(((p - 0.47) / 0.09) ** 2))
    return 1.25 * (sys + dia) - 0.5
  })

function wavePath(w: number, h: number, samples: number[]): string {
  const n = samples.length
  let d = ''
  for (let k = 0; k <= n * 2; k++) {
    const x = ((k / n) * w).toFixed(1)
    const y = (h / 2 - samples[k % n] * h * 0.4).toFixed(1)
    d += `${k ? 'L' : 'M'}${x} ${y}`
  }
  return d
}

export const strips = ['r', 'g', 'b'].map((color, index) => ({
  color,
  label: color.toUpperCase(),
  d: wavePath(100, 16, rawWave(index * 1.7)),
  style: {
    top: px(16 + index * 20),
    '--c': `var(--fl-${color})`,
    '--sp': `${(1.5 + index * 0.3).toFixed(1)}s`,
  } as CSSProperties,
}))
export const ppgD = wavePath(116, 34, ppgWave())

export const blockStyle = at(SX, SY)
export const aiTitleStyle = at(HX, -151)
export const hidden = HY.map((y, index) => ({
  style: {
    ...at(HX, y),
    '--d': `${(index * 0.07).toFixed(2)}s`,
    '--fd': `${(((index * 0.61) % 1.5) + 0.2).toFixed(2)}s`,
  } as CSSProperties,
}))
export const outputs = (
  [
    { key: 'hrv', y: -90 },
    { key: 'pulse', y: -30 },
    { key: 'resp', y: 30 },
    { key: 'stress', y: 90 },
  ] as const
).map((output, index) => ({
  ...output,
  nodeStyle: { ...at(OXN, output.y), '--d': `${(index * 0.12).toFixed(2)}s` } as CSSProperties,
  labelStyle: { ...at(OXN + 12, output.y), '--d': `${(0.1 + index * 0.12).toFixed(2)}s` } as CSSProperties,
}))
export const resultStyle = at(OX, 0)

type WirePoint = [number, number, number]
type WireSet = 'fa' | 'rh' | 'ho' | 'or'

interface Wire {
  set: WireSet
  a: WirePoint
  b: WirePoint
  bend: number
  pulse: boolean
  style: CSSProperties
}

export const wires: Wire[] = []

function addWire(set: WireSet, a: WirePoint, b: WirePoint, bend: number, wd: number, pd: number, pulse = true) {
  wires.push({
    set,
    a,
    b,
    bend,
    pulse,
    style: { '--wd': `${wd.toFixed(2)}s`, '--pd': `${pd.toFixed(2)}s` } as CSSProperties,
  })
}

rois.forEach((roi, index) =>
  addWire('fa', [roi.cx, roi.cy, -0.05], [SX - 5, SY + 44, -1], 40 + index * 10, index * 0.12, index * 0.45),
)
HY.forEach((y, index) =>
  addWire('rh', [SX + 118, SY + 141, -1], [HX - 5, y, -2], 16, index * 0.06, 0.15 + index * 0.29),
)
HY.forEach((yh, i) =>
  outputs.forEach((output, j) =>
    addWire(
      'ho',
      [HX + 5, yh, -2],
      [OXN - 6, output.y, -3],
      10,
      (i + j) * 0.04,
      ((i * 4 + j) * 0.37) % 2.1,
      (i * 4 + j) % 3 === 0,
    ),
  ),
)
export const orWire = outputs.map((output, index) => {
  const th = Math.PI + Math.sign(output.y) * (0.25 + (0.2 * Math.abs(output.y)) / 90)
  addWire(
    'or',
    [OXN + 60, output.y, -3],
    [OX + 38 * Math.cos(th), 38 * Math.sin(th), -4],
    12,
    index * 0.08,
    0.4 + index * 0.33,
  )
  return wires.length - 1
})
