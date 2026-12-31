import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { buildProfiles, drawWaves, parallaxFor } from './drawWaves'
import { CANVAS_SCALE } from './waveLayers'

const VISIBILITY_ROOT_MARGIN = '120px 0px'

export function useOceanWaves(
  rootRef: RefObject<HTMLDivElement | null>,
  canvasRef: RefObject<HTMLCanvasElement | null>,
) {
  useLayoutEffect(() => {
    const root = rootRef.current
    const canvas = canvasRef.current
    if (!root || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startTime = performance.now()
    const profiles = buildProfiles()
    let frameId = 0
    let visible = false
    let width = 0
    let height = 0

    const draw = (now: number) => {
      drawWaves({
        canvas,
        profiles,
        width,
        height,
        elapsedSeconds: (now - startTime) / 1000,
        parallax: reduced ? 0 : parallaxFor(root),
      })
    }

    const resize = () => {
      width = root.clientWidth
      height = root.clientHeight
      canvas.width = Math.max(1, Math.round(width * CANVAS_SCALE))
      canvas.height = Math.max(1, Math.round(height * CANVAS_SCALE))
      if (reduced || !frameId) draw(performance.now())
    }

    const loop = (now: number) => {
      frameId = requestAnimationFrame(loop)
      draw(now)
    }

    const play = () => {
      if (frameId || reduced || !visible || document.hidden) return
      frameId = requestAnimationFrame(loop)
    }

    const pause = () => {
      if (frameId) cancelAnimationFrame(frameId)
      frameId = 0
    }

    const handleVisibilityChange = () => {
      if (document.hidden) pause()
      else play()
    }

    resize()
    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(root)

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible) play()
        else pause()
      },
      { rootMargin: VISIBILITY_ROOT_MARGIN },
    )
    observer.observe(root)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      pause()
      observer.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [rootRef, canvasRef])
}
