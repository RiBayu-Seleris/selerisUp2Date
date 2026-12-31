export interface GradientLine {
  x1: number
  y1: number
  x2: number
  y2: number
}

export interface GradientRadius {
  cx: number
  cy: number
  r: number
}

export interface ThemeStop {
  offset: number
  style: {
    '--stop-light': string
    '--stop-light-opacity': number
    '--stop-dark': string
    '--stop-dark-opacity': number
  }
}

export interface LinearThemeGradient {
  id: string
  type: 'linearGradient'
  geometry: GradientLine
  stops: ThemeStop[]
}

export interface RadialThemeGradient {
  id: string
  type: 'radialGradient'
  geometry: GradientRadius
  stops: ThemeStop[]
}

export type ThemeGradient = LinearThemeGradient | RadialThemeGradient
export type WaveGradientName = 'haze' | 'silk' | 'green' | 'sheen' | 'accent' | 'veil'

type StopValues = [offset: number, light: string, lightOpacity: number, dark: string, darkOpacity: number]

const HORIZONTAL = { x1: 0, y1: 0, x2: 1, y2: 0 }
const VERTICAL = { x1: 0, y1: 0, x2: 0, y2: 1 }

const toThemeStops = (stops: StopValues[]): ThemeStop[] =>
  stops.map(([offset, light, lightOpacity, dark, darkOpacity]) => ({
    offset,
    style: {
      '--stop-light': light,
      '--stop-light-opacity': lightOpacity,
      '--stop-dark': dark,
      '--stop-dark-opacity': darkOpacity,
    },
  }))

const linear = (id: string, geometry: GradientLine, stops: StopValues[]): LinearThemeGradient => ({
  id,
  type: 'linearGradient',
  geometry,
  stops: toThemeStops(stops),
})

const radial = (id: string, geometry: GradientRadius, stops: StopValues[]): RadialThemeGradient => ({
  id,
  type: 'radialGradient',
  geometry,
  stops: toThemeStops(stops),
})

export const PLATFORM_GRADIENTS: ThemeGradient[] = [
  linear('partnership-platform-face', { x1: 0.2, y1: 0, x2: 0.55, y2: 1 }, [
    [0, '#FFFFFF', 1, '#2C3836', 1],
    [0.55, '#F5FAF7', 1, '#212C2B', 1],
    [1, '#DFF0E6', 1, '#182221', 1],
  ]),
  linear('partnership-platform-glass', HORIZONTAL, [
    [0, '#D6EEE0', 1, '#19302A', 1],
    [0.5, '#FAFFFC', 1, '#2A4439', 1],
    [1, '#D0EBDB', 1, '#172C26', 1],
  ]),
  linear('partnership-platform-body', HORIZONTAL, [
    [0, '#12923F', 1, '#0C6630', 1],
    [0.5, '#3AD275', 1, '#1FAE57', 1],
    [1, '#10893B', 1, '#0A5A2A', 1],
  ]),
  linear('partnership-platform-base', HORIZONTAL, [
    [0, '#A6E1BE', 1, '#0B2D1D', 1],
    [0.5, '#E6F9ED', 1, '#165634', 1],
    [1, '#9EDBB6', 1, '#0A2A1B', 1],
  ]),
  linear('partnership-platform-rim', VERTICAL, [
    [0, '#FFFFFF', 1, '#3B4A48', 1],
    [1, '#B9E4CA', 1, '#2E8F57', 1],
  ]),
  radial('partnership-platform-shade', { cx: 0.5, cy: 1, r: 0.62 }, [
    [0, '#A9DDC0', 0.5, '#1AB24F', 0.16],
    [1, '#A9DDC0', 0, '#1AB24F', 0],
  ]),
  radial('partnership-platform-sheen', { cx: 0.32, cy: 0.2, r: 0.62 }, [
    [0, '#FFFFFF', 0.95, '#FFFFFF', 0.08],
    [1, '#FFFFFF', 0, '#FFFFFF', 0],
  ]),
]

export const WAVE_GRADIENTS: Record<WaveGradientName, LinearThemeGradient> = {
  haze: linear('partnership-wave-haze', VERTICAL, [
    [0, '#DDF1E8', 0, '#0E2A1D', 0],
    [0.4, '#DDF1E8', 0.5, '#0E2A1D', 0.3],
    [1, '#E6F5ED', 0.9, '#0E2A1D', 0.55],
  ]),
  silk: linear('partnership-wave-silk', HORIZONTAL, [
    [0, '#FFFFFF', 0.9, '#1AB24F', 0.06],
    [0.4, '#D2EFE0', 0.75, '#3DDC84', 0.12],
    [0.7, '#FFFFFF', 0.8, '#1AB24F', 0.06],
    [1, '#CBEEDB', 0.85, '#3DDC84', 0.1],
  ]),
  green: linear('partnership-wave-green', HORIZONTAL, [
    [0, '#E3F6EA', 0.5, '#0A2318', 0.45],
    [0.12, '#C4EDD4', 0.7, '#0D3522', 0.6],
    [0.22, '#8FDDB0', 0.82, '#12603A', 0.75],
    [0.28, '#4FC982', 0.94, '#179049', 0.88],
    [0.315, '#1E9F52', 1, '#1DB359', 1],
    [0.345, '#5BCB8C', 0.9, '#14773F', 0.85],
    [0.4, '#BFEBD1', 0.78, '#0E3D26', 0.65],
    [0.455, '#45BE77', 0.94, '#158A46', 0.9],
    [0.48, '#17904A', 1, '#1BAA55', 1],
    [0.51, '#5CC88A', 0.9, '#136C3B', 0.85],
    [0.58, '#C9EFD9', 0.72, '#0D3A25', 0.6],
    [0.72, '#A8E5C3', 0.78, '#0F4A2D', 0.7],
    [0.82, '#5ACB8B', 0.9, '#157F43', 0.85],
    [0.885, '#1FA556', 1, '#1DB359', 1],
    [0.93, '#36B868', 0.95, '#148A46', 0.9],
    [1, '#B6EACB', 0.8, '#0D3D26', 0.65],
  ]),
  sheen: linear('partnership-wave-sheen', VERTICAL, [
    [0, '#FFFFFF', 0.55, '#FFFFFF', 0.1],
    [0.45, '#FFFFFF', 0, '#FFFFFF', 0],
  ]),
  accent: linear('partnership-wave-accent', HORIZONTAL, [
    [0, '#9FE2BC', 0, '#1DB359', 0],
    [0.5, '#2DB35F', 0.55, '#1DB359', 0.5],
    [1, '#9FE2BC', 0.35, '#1DB359', 0.25],
  ]),
  veil: linear('partnership-wave-veil', HORIZONTAL, [
    [0, '#FFFFFF', 0.92, '#17181A', 0.75],
    [0.5, '#EEF8F2', 0.8, '#17181A', 0.5],
    [1, '#FFFFFF', 0.88, '#17181A', 0.7],
  ]),
}
