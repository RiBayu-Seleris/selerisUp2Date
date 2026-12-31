export const LIGHT = {
  halo: ['rgba(42,184,87,0.22)', 'rgba(46,196,182,0.08)'],
  body: ['rgba(255,255,255,0.86)', 'rgba(234,242,247,0.78)', 'rgba(208,223,233,0.74)'],
  landFill: ['rgba(42,184,87,0.3)', 'rgba(25,82,121,0.3)', 'rgba(25,82,121,0.42)'],
  coast: 'rgba(25,82,121,0.55)',
  border: 'rgba(255,255,255,0.9)',
  back: 'rgba(25,82,121,0.07)',
  grid: 'rgba(25,82,121,0.09)',
  emboss: 'rgba(10,40,60,0.22)',
  shade: ['rgba(14,45,70,0.06)', 'rgba(14,45,70,0.34)'],
  spec: 'rgba(255,255,255,0.5)',
  atmo: 'rgba(90,190,235,0.38)',
  air: 'rgba(120,205,250,0.14)',
  airLine: 'rgba(120,210,250,0.85)',
  rimHi: 'rgba(42,184,87,0.45)',
  arc: '25,82,121',
  arcA: 0.24,
  track: 0.26,
  link: '90,169,214',
  glass: ['rgba(255,255,255,0.62)', 'rgba(255,255,255,0.3)'],
  edge: ['rgba(255,255,255,0.95)', 'rgba(25,82,121,0.14)'],
  shadow: 'rgba(25,82,121,0.08)',
}

export const DARK = {
  halo: ['rgba(42,184,87,0.3)', 'rgba(46,196,182,0.1)'],
  body: ['rgba(44,48,54,0.9)', 'rgba(30,33,38,0.84)', 'rgba(20,22,26,0.82)'],
  landFill: ['rgba(120,230,170,0.32)', 'rgba(70,180,145,0.28)', 'rgba(45,130,115,0.34)'],
  coast: 'rgba(150,225,185,0.65)',
  border: 'rgba(18,19,22,0.75)',
  back: 'rgba(150,225,185,0.06)',
  grid: 'rgba(255,255,255,0.07)',
  emboss: 'rgba(0,0,0,0.38)',
  shade: ['rgba(0,0,0,0.12)', 'rgba(0,0,0,0.5)'],
  spec: 'rgba(255,255,255,0.12)',
  atmo: 'rgba(80,220,170,0.36)',
  air: 'rgba(80,220,170,0.12)',
  airLine: 'rgba(110,230,190,0.6)',
  rimHi: 'rgba(60,255,122,0.4)',
  arc: '255,255,255',
  arcA: 0.18,
  track: 0.32,
  link: '130,195,235',
  glass: ['rgba(255,255,255,0.16)', 'rgba(255,255,255,0.05)'],
  edge: ['rgba(255,255,255,0.5)', 'rgba(255,255,255,0.12)'],
  shadow: 'rgba(0,0,0,0.18)',
}

export const STYLES = {
  teal: ['#B5F3EC', '#2EC4B6', '#117A71'],
  navy: ['#8DBBDA', '#1F5F8A', '#0D3150'],
  green: ['#BDF3CF', '#2AB857', '#14773A'],
  sky: ['#D3ECFA', '#5AA9D6', '#27638B'],
  core: ['#AEF2CB', '#1E9E77', '#123F63'],
} as const

export const ICON_PATHS = {
  heart: 'M12 20s-6.6-4.1-8.7-8.1A4.8 4.8 0 0 1 12 6.7a4.8 4.8 0 0 1 8.7 5.2C18.6 15.9 12 20 12 20z',
  pulse: 'M6.2 12.4h2.6l1.3-2.4 2.1 4.6 1.5-3 1 1.1h3.1',
  wind: 'M3 8.5h10.5a2.75 2.75 0 1 0-2.75-2.75M3 12.5h15a3 3 0 1 1-3 3M3 16.5h6.5',
  shield: 'M12 3.5l6.5 2.8v5c0 4-2.7 7.4-6.5 8.9-3.8-1.5-6.5-4.9-6.5-8.9v-5z',
  check: 'M9.2 12l2 2 3.8-3.9',
  page: 'M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z',
  fold: 'M14 3.5v4h4z',
  lines: 'M9 12.5h6M9 16h4',
  plus:
    'M10 5.5h4a1 1 0 0 1 1 1V9h2.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H15' +
    'v2.5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V15H6.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1H9V6.5a1 1 0 0 1 1-1z',
  body: 'M4.8 20.2c.6-3.9 3.6-6.2 7.2-6.2s6.6 2.3 7.2 6.2z',
  tower: 'M6.5 20.5V6a1.5 1.5 0 0 1 1.5-1.5h6A1.5 1.5 0 0 1 15.5 6v14.5z',
  wing: 'M15.5 10h2.5a1.5 1.5 0 0 1 1.5 1.5v9h-4z',
  drop: 'M12 3.5s6 6.4 6 10.3a6 6 0 0 1-12 0C6 9.9 12 3.5 12 3.5z',
  brainL:
    'M12 4.6A2.9 2.9 0 0 0 7 5.5A3.3 3.3 0 0 0 3.9 10.1A3.2 3.2 0 0 0 4.6 15.6' +
    'A3.1 3.1 0 0 0 8.6 19.3A2.6 2.6 0 0 0 12 18.6Z',
  brainR:
    'M12 4.6A2.9 2.9 0 0 1 17 5.5A3.3 3.3 0 0 1 20.1 10.1A3.2 3.2 0 0 1 19.4 15.6' +
    'A3.1 3.1 0 0 1 15.4 19.3A2.6 2.6 0 0 1 12 18.6Z',
  foldsL:
    'M9.6 6.6c-.9.5-1.3 1.6-.8 2.6M5.3 10.8c1.3-.3 2.5.3 3 1.5M4.9 14.4c1-.1 1.9.5 2.2 1.4' +
    'M7.4 17.7c.6-.9 1.8-1.3 2.9-.9M10.3 12.3c-.8.5-1 1.5-.5 2.3',
  circuit: 'M12 7h3.1l1.4 1.4h1.9M15.1 7V5.7M16.7 12.1h1.5l1.2-1.2M12 17.2h2.6l1.5-1.5h1.6M14.6 17.2v1.1',
} as const

export const CIRCUIT_NODES = [
  [18.4, 8.4],
  [15.1, 5.7],
  [19.4, 10.9],
  [17.7, 15.7],
  [14.6, 18.3],
] as const

export const CITIES = [
  [-6.2, 106.8],
  [1.35, 103.8],
  [3.6, 98.7],
  [-3.0, 104.8],
  [-7.25, 112.75],
  [-8.65, 115.2],
  [-1.27, 116.8],
  [-0.03, 109.3],
  [-5.15, 119.4],
  [1.47, 124.8],
  [-3.7, 128.2],
  [-2.53, 140.7],
  [-10.2, 123.6],
] as const

export const NODES = [
  [3.14, 101.69],
  [13.75, 100.5],
  [10.82, 106.63],
  [14.6, 120.98],
  [22.32, 114.17],
  [3.6, 98.67],
  [-7.25, 112.75],
  [-5.15, 119.41],
  [-12.46, 130.84],
  [-2.53, 140.7],
  [16.84, 96.17],
  [-8.65, 115.22],
  [4.94, 114.95],
  [7.07, 125.61],
  [-31.95, 115.86],
] as const

export const ICON_CYCLE = [
  { icon: 'heart', st: 'pearl' },
  { icon: 'shield', st: 'navy' },
  { icon: 'cross', st: 'green' },
  { icon: 'doc', st: 'pearl' },
  { icon: 'wind', st: 'teal' },
  { icon: 'user', st: 'pearl' },
  { icon: 'building', st: 'sky' },
  { icon: 'drop', st: 'pearl' },
] as const

export const HUB = [-6.2, 106.8] as const
export const CENTER = -(HUB[1] * Math.PI) / 180
export const SWAY = 0.2
export const SWING = 24
export const HOLD = 0.45
export const GROW = 1.6
export const FROM = 0.7
export const CAP_MIN = 180
export const STILL_T = 9

export type GlobePalette = typeof LIGHT
export type OrbStyle = keyof typeof STYLES | 'pearl'
export type GlobeIcon = (typeof ICON_CYCLE)[number]['icon']
