import { useCallback, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useAnimationLoop } from '@/composables/useAnimationLoop'
import { ASK_PALETTES, measureAskGrid, paintAskGrid } from '@/utils/askTiles'
import type { AskGrid } from '@/utils/askTiles'
import { getPixelRatio } from '@/utils/canvasMath'
import { useIsDark } from '@/utils/useIsDark'

const FRAME_GAP = 32
const NEVER_SENT = -99

interface AskMosaicOptions {
  boxRef: RefObject<HTMLElement | null>
  canvasRef: RefObject<HTMLCanvasElement | null>
}

interface AskDrawing {
  context: CanvasRenderingContext2D | null
  grid: AskGrid | null
}

export function useAskMosaic({ boxRef, canvasRef }: AskMosaicOptions) {
  const isDark = useIsDark()
  const drawing = useRef<AskDrawing | null>(null)
  const sentAt = useRef(NEVER_SENT)
  const previousTheme = useRef(isDark)

  const { isVisible, prefersReducedMotion, redraw } = useAnimationLoop(boxRef, {
    drawFrame(now) {
      const mosaic = drawing.current
      if (!mosaic?.context || !mosaic.grid) return
      paintAskGrid(mosaic.context, mosaic.grid, {
        palette: isDark ? ASK_PALETTES.dark : ASK_PALETTES.light,
        seconds: now / 1000,
        sentAt: sentAt.current,
      })
    },
    minFrameGap: FRAME_GAP,
  })

  useEffect(() => {
    const box = boxRef.current
    const canvas = canvasRef.current
    if (!box || !canvas) return
    const mosaic: AskDrawing = { context: canvas.getContext('2d'), grid: null }
    drawing.current = mosaic

    const resizeObserver = new ResizeObserver(() => {
      const context = mosaic.context
      if (drawing.current !== mosaic || !context) return
      const width = box.clientWidth
      const height = box.clientHeight
      const pixelRatio = getPixelRatio()
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      mosaic.grid = measureAskGrid(width, height)
      redraw()
    })
    resizeObserver.observe(box)

    return () => {
      resizeObserver.disconnect()
      drawing.current = null
      sentAt.current = NEVER_SENT
    }
  }, [boxRef, canvasRef, redraw])

  useEffect(() => {
    if (previousTheme.current === isDark) return
    previousTheme.current = isDark
    redraw()
  }, [isDark, redraw])

  const triggerWave = useCallback(() => {
    sentAt.current = performance.now() / 1000
  }, [])

  return { triggerWave, isVisible, prefersReducedMotion }
}
