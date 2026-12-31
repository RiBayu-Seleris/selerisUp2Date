import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const READING_INTERVAL = 550
const SUMMARY_INTERVAL = READING_INTERVAL * 2
const HOLD_DURATION = 6000
const VISIBILITY_THRESHOLD = 0.15

interface DashboardRevealOptions {
  totalSteps: number
  readingSteps: number
}

export function useDashboardReveal(
  targetRef: RefObject<HTMLElement | null>,
  { totalSteps, readingSteps }: DashboardRevealOptions,
) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const [revealedCount, setRevealedCount] = useState(prefersReducedMotion ? totalSteps : 0)
  const timerId = useRef(0)
  const isVisible = useRef(false)
  const reducedMotion = useRef(prefersReducedMotion)

  const revealFrom = useCallback(
    function revealFrom(count = 0) {
      window.clearTimeout(timerId.current)
      if (reducedMotion.current) {
        setRevealedCount(totalSteps)
        return
      }
      setRevealedCount(count)
      const nextCount = count === totalSteps ? 0 : count + 1
      const delay = count === totalSteps ? HOLD_DURATION : count < readingSteps ? READING_INTERVAL : SUMMARY_INTERVAL
      timerId.current = window.setTimeout(() => revealFrom(nextCount), delay)
    },
    [totalSteps, readingSteps],
  )

  useEffect(() => {
    const target = targetRef.current
    if (!target) return
    let isObserving = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        if (!isObserving || entry.isIntersecting === isVisible.current) return
        isVisible.current = entry.isIntersecting
        if (isVisible.current) {
          revealFrom()
          return
        }
        window.clearTimeout(timerId.current)
      },
      { threshold: VISIBILITY_THRESHOLD },
    )
    visibilityObserver.observe(target)

    return () => {
      isObserving = false
      isVisible.current = false
      window.clearTimeout(timerId.current)
      visibilityObserver.disconnect()
    }
  }, [targetRef, revealFrom])

  useLayoutEffect(() => {
    if (reducedMotion.current === prefersReducedMotion) return
    reducedMotion.current = prefersReducedMotion
    if (isVisible.current) revealFrom()
  }, [prefersReducedMotion, revealFrom])

  return revealedCount
}
