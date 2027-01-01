import { useCallback, useEffect, useRef } from 'react'
import { clamp } from '@/utils/canvasMath'
import { subscribeToSmoothScroll } from '@/utils/smoothScroll'

type RingRefCallback = (ring: SVGCircleElement | null) => void

const BOTTOM_SNAP_DISTANCE_PX = 2

function readScrollProgress(): number {
  const root = document.documentElement
  const scrollableDistance = root.scrollHeight - root.clientHeight
  if (scrollableDistance <= 0) return 0

  const position = window.scrollY || root.scrollTop
  if (scrollableDistance - position <= BOTTOM_SNAP_DISTANCE_PX) return 1

  return clamp(position / scrollableDistance, 0, 1)
}

function paintRing(ring: SVGCircleElement, circumference: number): void {
  ring.style.strokeDashoffset = String(circumference * (1 - readScrollProgress()))
}

export function useScrollProgressRing(circumference: number): RingRefCallback {
  const ringRef = useRef<SVGCircleElement | null>(null)

  useEffect(() => {
    function repaintRing(): void {
      if (ringRef.current) paintRing(ringRef.current, circumference)
    }

    window.addEventListener('scroll', repaintRing, { passive: true })
    window.addEventListener('resize', repaintRing, { passive: true })
    const unsubscribeFromSmoothScroll = subscribeToSmoothScroll(repaintRing)

    return () => {
      window.removeEventListener('scroll', repaintRing)
      window.removeEventListener('resize', repaintRing)
      unsubscribeFromSmoothScroll()
    }
  }, [circumference])

  return useCallback(
    (ring: SVGCircleElement | null) => {
      ringRef.current = ring
      if (ring) paintRing(ring, circumference)
    },
    [circumference],
  )
}
