import { useEffect, useEffectEvent, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { OPENING_INDEX } from './technologyLayout'

const SLIDE_DURATION_MS = 2500
const OPENING_DURATION_MS = 3000
const VISIBILITY_THRESHOLD = 0.35
const HOVER_QUERY = '(hover: hover)'

function canHover() {
  return window.matchMedia(HOVER_QUERY).matches
}

export function useTechnologyRotation(itemCount: number, wrapperRef: RefObject<HTMLElement | null>) {
  const [currentIndex, setCurrentIndex] = useState(OPENING_INDEX)
  const indexRef = useRef(OPENING_INDEX)
  const timerRef = useRef<number | null>(null)
  const isVisibleRef = useRef(false)
  const isHoveredRef = useRef(false)

  const showIndex = (index: number) => {
    indexRef.current = index
    setCurrentIndex(index)
  }

  const stopRotation = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    timerRef.current = null
  }

  const scheduleStep = () => {
    const delay = indexRef.current === OPENING_INDEX ? OPENING_DURATION_MS : SLIDE_DURATION_MS
    timerRef.current = window.setTimeout(() => {
      const isLastItem = indexRef.current === itemCount - 1
      showIndex(isLastItem ? OPENING_INDEX : indexRef.current + 1)
      scheduleStep()
    }, delay)
  }

  const startRotation = () => {
    if (timerRef.current !== null) return
    scheduleStep()
  }

  const handleVisibility = useEffectEvent((isIntersecting: boolean) => {
    isVisibleRef.current = isIntersecting
    if (isIntersecting && !isHoveredRef.current) startRotation()
    else if (!isIntersecting) {
      stopRotation()
      if (!isHoveredRef.current) showIndex(OPENING_INDEX)
    }
  })

  const stopOnUnmount = useEffectEvent(() => stopRotation())

  useEffect(() => {
    const element = wrapperRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => handleVisibility(entry.isIntersecting), {
      threshold: VISIBILITY_THRESHOLD,
    })
    observer.observe(element)
    return () => {
      observer.disconnect()
      stopOnUnmount()
    }
  }, [wrapperRef])

  const highlightItem = (index: number) => {
    if (!canHover()) return
    isHoveredRef.current = true
    stopRotation()
    showIndex(index)
  }

  const releaseHighlight = () => {
    if (!canHover()) return
    isHoveredRef.current = false
    if (isVisibleRef.current) startRotation()
  }

  return { currentIndex, highlightItem, releaseHighlight }
}
