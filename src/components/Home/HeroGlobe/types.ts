export interface GlobePoint {
  x: number
  y: number
  z: number
}

export interface GlobeCenter {
  x: number
  y: number
  r: number
}

export interface Rotation {
  ct: number
  st: number
  ca: number
  sa: number
}

export type Projection = (point: GlobePoint) => GlobePoint

export interface GlobeViewport {
  W: number
  H: number
  dpr: number
  lw: number
  ui: number
}

export interface GlobeLayout {
  cx: number
  cy: number
  r: number
  horizon: number
  top: number
  tilt: number
  room: number
  ground: number
}

export interface CanvasLayer {
  c: HTMLCanvasElement
  g: CanvasRenderingContext2D
}

export interface WorldMap {
  buffers: [Float32Array, Float32Array, Float32Array]
  land: Float32Array[]
  borders: Float32Array[]
  pool: GlobePoint[][]
}
