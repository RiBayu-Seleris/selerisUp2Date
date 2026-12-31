import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { useI18n } from '@/i18n'
import { GLOBE_PLACES } from '@/Data/SolutionGlobe'
import type { GlobeMode } from '@/Data/SolutionGlobe'
import { useAnimationLoop } from '@/composables/useAnimationLoop'
import { prepareGlobeGeography } from '@/utils/asiaGlobe/geography'
import type { GlobeGeography } from '@/utils/asiaGlobe/geography'
import { renderGlobeFrame } from '@/utils/asiaGlobe/globeFrame'
import { GLOBE_PALETTES } from '@/utils/asiaGlobe/palettes'
import { createBaseLayer } from '@/utils/asiaGlobe/texture'
import { getPixelRatio } from '@/utils/canvasMath'
import { useIsDark } from '@/utils/useIsDark'

const FRAME_GAP = 30
const VISIBILITY_MARGIN = '200px'
const DEFAULT_MODE = 'asean'

interface AsiaGlobeOptions {
  canvasRef: RefObject<HTMLCanvasElement | null>
  mode: string
}

interface GlobeDrawing {
  canvas: HTMLCanvasElement
  context: CanvasRenderingContext2D | null
  canvasWidth: number
  geography: GlobeGeography
  baseLayers: Partial<Record<keyof typeof GLOBE_PALETTES, HTMLCanvasElement>>
  isVisible: boolean
}

export function useAsiaGlobe({ canvasRef, mode }: AsiaGlobeOptions) {
  const isDark = useIsDark()
  const { t, locale } = useI18n()
  const [globeMode] = useState<GlobeMode>(() => {
    const requestedMode = mode as GlobeMode
    return GLOBE_PLACES[requestedMode] ? requestedMode : DEFAULT_MODE
  })
  const placeLabels = Object.fromEntries(
    GLOBE_PLACES[globeMode].map(({ key }) => [key, t(`solutionPage.showcase.globePlaces.${key}`)]),
  )
  const drawing = useRef<GlobeDrawing | null>(null)
  const previousAppearance = useRef({ isDark, locale })

  const { requestFrame, redraw } = useAnimationLoop(canvasRef, {
    drawFrame(now, isStill) {
      const globe = drawing.current
      if (!globe?.context || !globe.canvasWidth) return
      const themeName = isDark ? 'dark' : 'light'
      const palette = GLOBE_PALETTES[themeName]
      const baseLayer = (globe.baseLayers[themeName] ||= createBaseLayer(palette, globe.geography))
      renderGlobeFrame(globe.context, {
        now,
        isStill,
        canvasWidth: globe.canvasWidth,
        pixelWidth: globe.canvas.width,
        palette,
        baseLayer,
        geography: globe.geography,
        labels: placeLabels,
      })
    },
    minFrameGap: FRAME_GAP,
    rootMargin: VISIBILITY_MARGIN,
    onVisibilityChange(isVisible) {
      if (drawing.current) drawing.current.isVisible = isVisible
    },
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const globe: GlobeDrawing = {
      canvas,
      context: canvas.getContext('2d'),
      canvasWidth: 0,
      geography: prepareGlobeGeography(globeMode),
      baseLayers: {},
      isVisible: false,
    }
    drawing.current = globe

    const resizeObserver = new ResizeObserver(() => {
      if (drawing.current !== globe || !globe.context) return
      globe.canvasWidth = canvas.clientWidth
      const size = Math.round(globe.canvasWidth * getPixelRatio())
      canvas.width = size
      canvas.height = size
      if (globe.isVisible) redraw()
    })
    resizeObserver.observe(canvas)

    return () => {
      resizeObserver.disconnect()
      drawing.current = null
    }
  }, [canvasRef, globeMode, redraw])

  useEffect(() => {
    const previous = previousAppearance.current
    if (previous.isDark === isDark && previous.locale === locale) return
    previousAppearance.current = { isDark, locale }
    if (drawing.current?.isVisible) requestFrame()
  }, [isDark, locale, requestFrame])
}
