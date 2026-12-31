import { useCallback, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useAnimationLoop } from '@/composables/useAnimationLoop'
import { getPixelRatio } from '@/utils/canvasMath'
import { layoutCtaDonut, paintDonutTiles } from '@/utils/donutTiles'
import type { DonutTile } from '@/utils/donutTiles'

const FRAME_GAP = 32
const WAVE_INTERVAL = 5
const WAVE_SPREAD = 1.5
const WIDE_LAYOUT_QUERY = '(min-width: 1024px)'

interface CtaMosaicOptions {
  panelRef: RefObject<HTMLElement | null>
  canvasRef: RefObject<HTMLCanvasElement | null>
  copyRef: RefObject<HTMLElement | null>
}

interface CtaDrawing {
  context: CanvasRenderingContext2D | null
  tiles: DonutTile[]
}

const textRightEdge = (panel: HTMLElement, copy: HTMLElement) => {
  const textRange = document.createRange()
  textRange.selectNodeContents(copy)
  return textRange.getBoundingClientRect().right - panel.getBoundingClientRect().left
}

export function useCtaMosaic({ panelRef, canvasRef, copyRef }: CtaMosaicOptions) {
  const drawing = useRef<CtaDrawing | null>(null)
  const sentAt = useRef(0)

  const paint = useCallback(
    (seconds: number) => {
      const panel = panelRef.current
      const mosaic = drawing.current
      if (!panel || !mosaic?.context) return
      paintDonutTiles(mosaic.context, mosaic.tiles, {
        width: panel.clientWidth,
        height: panel.clientHeight,
        seconds,
        sentAt: sentAt.current,
      })
    },
    [panelRef],
  )

  const { getLastFrameTime } = useAnimationLoop(panelRef, {
    drawFrame(now) {
      const seconds = now / 1000
      if (seconds - sentAt.current > WAVE_INTERVAL) sentAt.current = seconds
      paint(seconds)
    },
    minFrameGap: FRAME_GAP,
  })

  useEffect(() => {
    const panel = panelRef.current
    const canvas = canvasRef.current
    const copy = copyRef.current
    if (!panel || !canvas || !copy) return
    const context = canvas.getContext('2d')
    const mosaic: CtaDrawing = { context, tiles: [] }
    drawing.current = mosaic
    const wideLayoutQuery = window.matchMedia(WIDE_LAYOUT_QUERY)

    const resizeObserver = new ResizeObserver(() => {
      if (drawing.current !== mosaic || !context) return
      const width = panel.clientWidth
      const height = panel.clientHeight
      const pixelRatio = getPixelRatio()
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const isStacked = !wideLayoutQuery.matches
      mosaic.tiles = layoutCtaDonut({
        width,
        height,
        isStacked,
        copyBottom: copy.offsetTop + copy.offsetHeight,
        textRight: isStacked ? 0 : textRightEdge(panel, copy),
      })
      paint(getLastFrameTime() / 1000)
    })
    resizeObserver.observe(panel)
    resizeObserver.observe(copy)

    return () => {
      resizeObserver.disconnect()
      drawing.current = null
      sentAt.current = 0
    }
  }, [panelRef, canvasRef, copyRef, getLastFrameTime, paint])

  const triggerWave = () => {
    const seconds = getLastFrameTime() / 1000
    if (seconds - sentAt.current > WAVE_SPREAD) sentAt.current = seconds
  }

  return { triggerWave }
}
