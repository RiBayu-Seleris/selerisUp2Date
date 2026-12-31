import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'

const DARK_GRADIENT_STOPS = '#1a1a1a 0%, #4a4a4a 25%, #e8e8e8 45%, #ffffff 50%, #e8e8e8 55%, #4a4a4a 75%, #1a1a1a 100%'
const LIGHT_GRADIENT_STOPS = '#eaf8ee 0%, #dff4e6 25%, #bde9cb 50%, #2ab857 75%, #eaf8ee 100%'
const FULL_TURN_DEGREES = 360

function isDocumentDark() {
  return document.documentElement.classList.contains('dark')
}

function paintGradient(element: HTMLElement, angle: number, isDark: boolean) {
  const darkGradient = `conic-gradient(from ${angle}deg, ${DARK_GRADIENT_STOPS})`
  const lightGradient = `conic-gradient(from ${angle}deg, ${LIGHT_GRADIENT_STOPS})`
  element.style.setProperty('--active-card-background', isDark ? darkGradient : 'none')
  element.style.setProperty('--active-card-glow', isDark ? 'none' : lightGradient)
  element.style.setProperty('--active-card-glow-display', isDark ? 'none' : 'block')
}

export function useActiveCardGradient(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const element = rootRef.current
    if (!element) return
    let angle = 0
    let frameId = 0
    const animate = () => {
      angle = (angle + 1) % FULL_TURN_DEGREES
      paintGradient(element, angle, isDocumentDark())
      frameId = requestAnimationFrame(animate)
    }
    animate()
    return () => cancelAnimationFrame(frameId)
  }, [rootRef])
}
