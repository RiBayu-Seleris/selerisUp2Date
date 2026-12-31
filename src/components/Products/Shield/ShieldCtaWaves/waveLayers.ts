export type Point = [number, number]
type CurveSegment = [number, number, number, number, number, number]
type WaveMotion = [number, number, number]

export interface WaveLayer {
  start: Point
  curves: CurveSegment[]
  gradient: [number, number]
  stops: [number, string][]
  swell: WaveMotion
  ripple: WaveMotion
  bob: WaveMotion
  depth: number
}

export const ART_WIDTH = 1464
export const ART_HEIGHT = 850
export const CANVAS_SCALE = 0.35

export const WAVE_LAYERS: WaveLayer[] = [
  {
    start: [-374, 742.705],
    curves: [
      [-205.25, 422.705, 76, 316.038, 391, 380.038],
      [694.75, 444.038, 919.75, 550.705, 1201, 444.038],
      [1426, 358.705, 1707.25, 401.372, 1876, 742.705],
    ],
    gradient: [362.31, 742.705],
    stops: [
      [0, 'rgba(144,203,252,0.75)'],
      [0.5, 'rgba(150,216,255,0.95)'],
      [1, 'rgba(219,234,254,1)'],
    ],
    swell: [36, 820, 75],
    ripple: [12, 360, -120],
    bob: [9, 0.7, 0],
    depth: 0.4,
  },
  {
    start: [-261.5, 760.725],
    curves: [
      [19.75, 526.058, 301, 568.725, 582.25, 643.391],
      [919.75, 718.058, 1257.25, 568.725, 1538.5, 600.725],
      [1707.25, 622.058, 1819.75, 675.391, 1876, 760.725],
    ],
    gradient: [584.31, 760.725],
    stops: [
      [0, 'rgba(107,193,250,0.8)'],
      [1, 'rgba(185,215,253,0.95)'],
    ],
    swell: [31, 640, -120],
    ripple: [11, 300, 160],
    bob: [8, 0.9, 2.1],
    depth: 0.7,
  },
  {
    start: [-374, 870.933],
    curves: [
      [-92.75, 710.933, 188.5, 774.933, 526, 721.6],
      [863.5, 668.266, 1144.75, 796.266, 1482.25, 742.933],
      [1707.25, 710.933, 1819.75, 785.6, 1876, 870.933],
    ],
    gradient: [708.31, 870.933],
    stops: [
      [0, 'rgba(66,178,247,0.85)'],
      [1, 'rgba(142,193,252,0.95)'],
    ],
    swell: [29, 520, 160],
    ripple: [10, 250, -200],
    bob: [7, 1.1, 4.2],
    depth: 1,
  },
]
