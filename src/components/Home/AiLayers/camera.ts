export const CYC = 14.2

interface CameraPosition {
  rx: number
  ry: number
  s: number
  g: number
  cx: number
  cy: number
}

interface CameraKeyframe extends CameraPosition {
  t: number
}

export const clampUnit = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value)
export const out3 = (progress: number) => 1 - Math.pow(1 - progress, 3)

const keyframes = (
  front: CameraPosition,
  aiA: CameraPosition,
  aiB: CameraPosition,
  result: CameraPosition,
  end: CameraPosition,
): CameraKeyframe[] => [
  { t: 0, ...front },
  { t: 3, ...front, ry: -13, g: 12 },
  { t: 4.8, ...aiA },
  { t: 7.6, ...aiB },
  { t: 9.4, ...result },
  { t: 12.8, ...end },
  { t: 13.35, ...end },
  { t: 13.4, ...front },
  { t: CYC, ...front },
]

export const KF_WIDE = keyframes(
  { rx: 5, ry: -10, s: 1.15, g: 8, cx: -124, cy: 9 },
  { rx: 3, ry: -40, s: 1, g: 50, cx: 41, cy: 0 },
  { rx: 2.6, ry: -42, s: 1.08, g: 52, cx: 319, cy: 0 },
  { rx: 2, ry: -44, s: 1.08, g: 54, cx: 476, cy: 0 },
  { rx: 2, ry: -45, s: 1.08, g: 55, cx: 481, cy: 0 },
)
export const KF_NARROW = keyframes(
  { rx: 5, ry: -10, s: 0.86, g: 8, cx: -128, cy: 10 },
  { rx: 3, ry: -40, s: 1, g: 50, cx: 194, cy: 0 },
  { rx: 2.6, ry: -42, s: 0.96, g: 52, cx: 398, cy: 0 },
  { rx: 2, ry: -44, s: 0.96, g: 54, cx: 550, cy: 0 },
  { rx: 2, ry: -45, s: 0.96, g: 55, cx: 553, cy: 0 },
)

const KEYS = ['rx', 'ry', 's', 'g', 'cx', 'cy'] as const
const ease = (value: number) => (value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2)

export function sampleCamera(camera: CameraPosition, frames: CameraKeyframe[], tau: number) {
  let i = 0
  while (i < frames.length - 2 && tau > frames[i + 1].t) i++
  const a = frames[i]
  const b = frames[i + 1]
  const u = ease(clampUnit((tau - a.t) / (b.t - a.t)))
  for (const key of KEYS) camera[key] = a[key] + (b[key] - a[key]) * u
  return camera
}
