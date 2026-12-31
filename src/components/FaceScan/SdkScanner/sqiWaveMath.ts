export const WAVE_WIDTH = 200
export const WAVE_HEIGHT = 40
export const SQI_HISTORY_LIMIT = 120

const EMPTY_TIP_PERCENT = 50
const WAVE_STEP = WAVE_WIDTH / (SQI_HISTORY_LIMIT - 1)

const sqiY = (value: number) => WAVE_HEIGHT - 3 - value * (WAVE_HEIGHT - 6)

const waveStart = (history: number[]) => WAVE_WIDTH - (history.length - 1) * WAVE_STEP

export function appendSqi(history: number[], score: number) {
  const value = Math.min(1, Math.max(0, score))
  return [...history, value].slice(-SQI_HISTORY_LIMIT)
}

export function sqiLinePoints(history: number[]) {
  if (history.length < 2) return ''
  const start = waveStart(history)
  return history.map((value, index) => `${(start + index * WAVE_STEP).toFixed(2)},${sqiY(value).toFixed(2)}`).join(' ')
}

export function sqiAreaPoints(history: number[], linePoints: string) {
  if (!linePoints) return ''
  const start = waveStart(history)
  return `${start.toFixed(2)},${WAVE_HEIGHT} ${linePoints} ${WAVE_WIDTH},${WAVE_HEIGHT}`
}

export function sqiTipPercent(history: number[]) {
  if (!history.length) return EMPTY_TIP_PERCENT
  return (sqiY(history[history.length - 1]) / WAVE_HEIGHT) * 100
}
