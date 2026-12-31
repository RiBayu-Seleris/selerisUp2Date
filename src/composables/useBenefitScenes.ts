import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useAnimationLoop } from '@/composables/useAnimationLoop'
import { BENEFIT_PALETTES, BENEFIT_SCENES } from '@/utils/benefitScenes'
import type { BenefitScene, BenefitSceneName } from '@/utils/benefitScenes'
import { getPixelRatio } from '@/utils/canvasMath'
import { useIsDark } from '@/utils/useIsDark'

const SCENE_SIZE = 200
const FRAME_GAP = 15
const VISIBILITY_MARGIN = '0px 0px -12% 0px'

interface BenefitView {
  canvas: HTMLCanvasElement
  context: CanvasRenderingContext2D | null
  scene: BenefitScene
}

export function useBenefitScenes(boardRef: RefObject<HTMLElement | null>) {
  const isDark = useIsDark()
  const [isWaitingForReveal, setIsWaitingForReveal] = useState(true)
  const views = useRef<BenefitView[]>([])
  const previousTheme = useRef(isDark)

  const { prefersReducedMotion, redraw } = useAnimationLoop(boardRef, {
    drawFrame(now, isStill) {
      const palette = isDark ? BENEFIT_PALETTES.dark : BENEFIT_PALETTES.light
      for (const { canvas, context, scene } of views.current) {
        const unit = canvas.width / SCENE_SIZE
        if (!unit || !context) continue
        context.setTransform(1, 0, 0, 1, 0, 0)
        context.clearRect(0, 0, canvas.width, canvas.height)
        context.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2)
        context.lineWidth = SCENE_SIZE / canvas.clientWidth
        context.save()
        scene.draw(context, palette, isStill ? scene.stillSeconds : now / 1000)
        context.restore()
      }
    },
    minFrameGap: FRAME_GAP,
    rootMargin: VISIBILITY_MARGIN,
    onVisibilityChange(isVisible) {
      if (isVisible) setIsWaitingForReveal(false)
    },
  })
  const initiallyPrefersReducedMotion = useRef(prefersReducedMotion)

  useEffect(() => {
    const board = boardRef.current
    if (!board) return
    if (initiallyPrefersReducedMotion.current) setIsWaitingForReveal(false)
    const boardViews = Array.from(board.querySelectorAll<HTMLCanvasElement>('canvas[data-scene]'), (canvas) => ({
      canvas,
      context: canvas.getContext('2d'),
      scene: BENEFIT_SCENES[canvas.dataset.scene as BenefitSceneName],
    }))
    views.current = boardViews

    const resizeObserver = new ResizeObserver(() => {
      if (views.current !== boardViews) return
      const pixelRatio = getPixelRatio()
      for (const { canvas } of boardViews) {
        const size = Math.round(canvas.clientWidth * pixelRatio)
        canvas.width = size
        canvas.height = size
      }
      redraw()
    })
    resizeObserver.observe(board)

    return () => {
      resizeObserver.disconnect()
      views.current = []
    }
  }, [boardRef, redraw])

  useEffect(() => {
    if (previousTheme.current === isDark) return
    previousTheme.current = isDark
    redraw()
  }, [isDark, redraw])

  return { isWaitingForReveal }
}
