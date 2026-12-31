import type { RgbColor } from '@/utils/canvasMath'

export interface GlobePalette {
  sea: RgbColor
  cloud: RgbColor
  lowland: RgbColor
  highland: RgbColor
  ridge: RgbColor
  ink: string
  contour: string
  dot: string
  teal: string
  navy: string
  pink: string
  green: string
}

export type GlobePalettes = Record<'light' | 'dark', GlobePalette>

export const GLOBE_PALETTES: GlobePalettes = {
  light: {
    sea: [250, 252, 252],
    cloud: [206, 219, 222],
    lowland: [226, 240, 241],
    highland: [166, 201, 206],
    ridge: [38, 62, 78],
    ink: '20,33,43',
    contour: '72,98,132',
    dot: '37,62,84',
    teal: '88,146,142',
    navy: '72,84,150',
    pink: '196,122,166',
    green: '26,178,79',
  },
  dark: {
    sea: [26, 30, 35],
    cloud: [44, 53, 60],
    lowland: [42, 62, 69],
    highland: [76, 112, 120],
    ridge: [186, 222, 228],
    ink: '232,236,243',
    contour: '140,166,200',
    dot: '190,214,232',
    teal: '112,186,180',
    navy: '134,148,224',
    pink: '222,150,194',
    green: '61,220,132',
  },
}
