import { VITAL_SAMPLES } from '@/Data/AiVitalSamples'
import { clampUnit } from './camera'

const jitter = (value: number, delta: number, low: number, high: number) =>
  Math.min(high, Math.max(low, value + Math.round((Math.random() * 2 - 1) * delta)))

const stressOf = (hr: number, hrv: number) =>
  hrv >= 45 && hr <= 76 ? 'low' : hrv < 28 || hr >= 86 ? 'high' : 'moderate'

const STRESS_POINTS = { low: 1, moderate: 0.6, high: 0.2 }

function scoreOf(hr: number, rr: number, hrv: number) {
  const sHr = hr <= 72 ? 1 : clampUnit(1 - (hr - 72) / 30)
  const sHrv = clampUnit((hrv - 20) / 45)
  const sRr = rr <= 16 ? 1 : clampUnit(1 - (rr - 16) / 8)
  const sSt = STRESS_POINTS[stressOf(hr, hrv)]
  return Math.round(50 + 45 * (0.3 * sHr + 0.35 * sHrv + 0.15 * sRr + 0.2 * sSt))
}

const levelOf = (score: number) => (score >= 80 ? 'good' : score >= 65 ? 'fair' : 'poor')

export function createVitalPicker() {
  let sampleIndex = -1

  return function pickSample(first: boolean) {
    let pool = VITAL_SAMPLES.map((_, index) => index).filter((index) => index !== sampleIndex)
    if (first) {
      pool = pool.filter((index) => {
        const sample = VITAL_SAMPLES[index]
        return scoreOf(sample.hr, sample.rr, sample.hrv) >= 80
      })
    }
    sampleIndex = pool[Math.floor(Math.random() * pool.length)]
    const sample = VITAL_SAMPLES[sampleIndex]
    const hr = jitter(sample.hr, 2, 56, 95)
    const rr = jitter(sample.rr, 1, 12, 20)
    const hrv = jitter(sample.hrv, 3, 20, 70)
    const score = scoreOf(hr, rr, hrv)
    return {
      hr,
      rr,
      hrv,
      stress: stressOf(hr, hrv),
      score,
      level: levelOf(score),
      conf: (0.96 + Math.floor(Math.random() * 4) / 100).toFixed(2),
    }
  }
}

export type Vital = ReturnType<ReturnType<typeof createVitalPicker>>
