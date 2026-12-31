import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent, RefObject } from 'react'

export const REVIEW_DURATION_MS = 6500
const REST_MS = 4000
const DRAG_START_PX = 8
const SWIPE_MIN_PX = 50
const VISIBLE_THRESHOLD = 0.35

interface DragState {
  x: number
  y: number
  id: number
  moved: boolean
  dx?: number
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useReviewCarousel(total: number, rootRef: RefObject<HTMLElement | null>) {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [visible, setVisible] = useState(false)
  const [resting, setResting] = useState(false)
  const [reduced] = useState(prefersReducedMotion)
  const [cycleKey, setCycleKey] = useState(0)
  const restTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const drag = useRef<DragState | null>(null)
  const paused = resting || !visible || reduced

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold: VISIBLE_THRESHOLD },
    )
    observer.observe(root)
    return () => {
      observer.disconnect()
      clearTimeout(restTimer.current)
    }
  }, [rootRef])

  const wrap = (index: number) => (index + total) % total

  const offsetOf = (index: number) => {
    let delta = index - active
    const half = total / 2
    if (delta > half) delta -= total
    if (delta < -half) delta += total
    return delta
  }

  const go = (index: number, nextDirection?: number) => {
    if (!total) return
    setDirection(nextDirection ?? (offsetOf(wrap(index)) >= 0 ? 1 : -1))
    setActive(wrap(index))
    setCycleKey((key) => key + 1)
  }

  const rest = () => {
    setResting(true)
    clearTimeout(restTimer.current)
    restTimer.current = setTimeout(() => {
      setResting(false)
      setCycleKey((key) => key + 1)
    }, REST_MS)
  }

  const userGo = (index: number, nextDirection?: number) => {
    go(index, nextDirection)
    rest()
  }

  const next = () => go(active + 1, 1)

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId, moved: false }
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    const dx = event.clientX - state.x
    const dy = event.clientY - state.y
    if (!state.moved && Math.abs(dx) > DRAG_START_PX && Math.abs(dx) > Math.abs(dy)) {
      state.moved = true
      event.currentTarget.setPointerCapture?.(event.pointerId)
    }
    if (state.moved) state.dx = dx
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    const dx = state.dx || 0
    drag.current = null
    if (Math.abs(dx) < SWIPE_MIN_PX) return
    if (dx < 0) userGo(active + 1, 1)
    else userGo(active - 1, -1)
  }

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      userGo(active + 1, 1)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      userGo(active - 1, -1)
    }
  }

  return {
    active,
    direction,
    paused,
    cycleKey,
    offsetOf,
    userGo,
    next,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onKey,
  }
}
