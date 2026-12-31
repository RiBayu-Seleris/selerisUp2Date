export interface FanBlade {
  c1: [number, number]
  c2: [number, number]
  width: number
  alpha: number
  paint: string
}

export const BASE_Y = 236.93
export const PERIOD_SECONDS = 7
export const ART_WIDTH = 1864
export const MIN_WIDTH = 900
export const EDGE = 60

const START_X = 1832.37
const END_X = 32.37
const PEAK_SAMPLES = 60

export const BLADES: FanBlade[] = [
  { c1: [1053.37, -60.57], c2: [712.37, 353.43], width: 46, alpha: 1, paint: 'url(#shf-paint0)' },
  { c1: [1028.87, 33.43], c2: [752.87, 553.93], width: 46, alpha: 1, paint: 'url(#shf-paint1)' },
  { c1: [1254.37, -64.57], c2: [760.87, -0.57], width: 22, alpha: 0.9, paint: 'url(#shf-paint2)' },
  { c1: [1254.37, -64.57], c2: [803.37, 141.93], width: 22, alpha: 0.9, paint: 'url(#shf-paint3)' },
]

function peakOffset(blade: FanBlade) {
  let peak = 0
  for (let sample = 0; sample <= PEAK_SAMPLES; sample++) {
    const progress = sample / PEAK_SAMPLES
    const remaining = 1 - progress
    const y =
      remaining * remaining * remaining * BASE_Y +
      3 * remaining * remaining * progress * blade.c1[1] +
      3 * remaining * progress * progress * blade.c2[1] +
      progress * progress * progress * BASE_Y
    peak = Math.max(peak, Math.abs(y - BASE_Y))
  }
  return peak
}

export const PEAK = Math.max(...BLADES.map(peakOffset))

export function pathFor(blade: FanBlade, lift: number) {
  const y1 = BASE_Y + (blade.c1[1] - BASE_Y) * lift
  const y2 = BASE_Y + (blade.c2[1] - BASE_Y) * lift
  return `M${START_X} ${BASE_Y}C${blade.c1[0]} ${y1} ${blade.c2[0]} ${y2} ${END_X} ${BASE_Y}`
}
