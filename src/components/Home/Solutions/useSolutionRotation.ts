import { useCallback, useEffect, useRef, useState } from 'react'

const ROTATE_INTERVAL_MS = 2000

export function useSolutionRotation(count: number) {
  const [activeIndex, setActiveIndex] = useState(0)
  const hoveredIndexRef = useRef<number | null>(null)
  const intervalRef = useRef<number | undefined>(undefined)

  const startInterval = useCallback(() => {
    window.clearInterval(intervalRef.current)
    intervalRef.current = window.setInterval(() => {
      if (hoveredIndexRef.current !== null) return
      setActiveIndex((current) => (current + 1) % count)
    }, ROTATE_INTERVAL_MS)
  }, [count])

  useEffect(() => {
    startInterval()
    return () => window.clearInterval(intervalRef.current)
  }, [startInterval])

  const onMouseEnter = (index: number) => {
    hoveredIndexRef.current = index
    setActiveIndex(index)
  }

  const onMouseLeave = () => {
    hoveredIndexRef.current = null
    setActiveIndex((current) => (current + 1) % count)
    startInterval()
  }

  return { activeIndex, onMouseEnter, onMouseLeave }
}
