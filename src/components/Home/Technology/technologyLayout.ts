import type { CSSProperties } from 'react'

export const OPENING_INDEX = -1
const BLUR_PER_STEP_PX = 1.1
const OPENING_SPACING_PERCENT = 17

export function itemBlur(index: number, currentIndex: number) {
  if (currentIndex === OPENING_INDEX) return 'none'
  return `blur(${Math.abs(index - currentIndex) * BLUR_PER_STEP_PX}px)`
}

export function itemPosition(index: number, currentIndex: number, itemCount: number): CSSProperties {
  if (currentIndex === OPENING_INDEX) {
    const middle = (itemCount - 1) / 2
    return {
      top: `${50 + (index - middle) * OPENING_SPACING_PERCENT}%`,
      transform: 'translateY(-50%)',
    }
  }
  const band = 100 / itemCount
  if (index === currentIndex) return { top: `${index * band}%`, transform: 'none' }
  return { top: `${(index + 0.5) * band}%`, transform: 'translateY(-50%)' }
}
