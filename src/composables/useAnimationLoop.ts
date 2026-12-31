import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

export interface AnimationLoopOptions {
  drawFrame: (now: number, prefersReducedMotion: boolean) => void
  minFrameGap?: number
  rootMargin?: string
  onVisibilityChange?: (isVisible: boolean) => void
}

export function useAnimationLoop(targetRef: RefObject<Element | null>, options: AnimationLoopOptions) {
  const { drawFrame, minFrameGap = 0, rootMargin = '0px', onVisibilityChange } = options
  const prefersReducedMotion = usePrefersReducedMotion()
  const [isVisible, setIsVisible] = useState(false)
  const visibility = useRef(false)
  const frameId = useRef(0)
  const lastFrameTime = useRef(0)
  const previousPreference = useRef(prefersReducedMotion)
  const frameOptions = useRef({ drawFrame, minFrameGap, prefersReducedMotion, onVisibilityChange })

  useLayoutEffect(() => {
    frameOptions.current = { drawFrame, minFrameGap, prefersReducedMotion, onVisibilityChange }
  }, [drawFrame, minFrameGap, prefersReducedMotion, onVisibilityChange])

  const requestFrame = useCallback(() => {
    if (frameId.current) return

    function renderFrame(now: number) {
      const { drawFrame, minFrameGap, prefersReducedMotion } = frameOptions.current
      if (now - lastFrameTime.current > minFrameGap) {
        lastFrameTime.current = now
        drawFrame(now, prefersReducedMotion)
      }
      frameId.current = visibility.current && !prefersReducedMotion ? requestAnimationFrame(renderFrame) : 0
    }

    frameId.current = requestAnimationFrame(renderFrame)
  }, [])

  const redraw = useCallback(() => {
    const { drawFrame, prefersReducedMotion } = frameOptions.current
    drawFrame(lastFrameTime.current, prefersReducedMotion)
  }, [])

  const getLastFrameTime = useCallback(() => lastFrameTime.current, [])

  useEffect(() => {
    const target = targetRef.current
    let isObserving = true
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!isObserving || entry.isIntersecting === visibility.current) return
        visibility.current = entry.isIntersecting
        setIsVisible(entry.isIntersecting)
        frameOptions.current.onVisibilityChange?.(entry.isIntersecting)
        if (entry.isIntersecting) requestFrame()
      },
      { rootMargin },
    )

    if (target) observer.observe(target)

    return () => {
      isObserving = false
      observer.disconnect()
      cancelAnimationFrame(frameId.current)
      frameId.current = 0
      lastFrameTime.current = 0
      visibility.current = false
    }
  }, [targetRef, rootMargin, requestFrame])

  useEffect(() => {
    if (previousPreference.current === prefersReducedMotion) return
    previousPreference.current = prefersReducedMotion
    if (visibility.current) requestFrame()
  }, [prefersReducedMotion, requestFrame])

  return { isVisible, prefersReducedMotion, requestFrame, redraw, getLastFrameTime }
}
