import { useCallback, useEffect, useRef } from 'react'
import type { RefObject } from 'react'
import { useI18n } from '@/i18n'
import { useAnimationLoop } from '@/composables/useAnimationLoop'
import { getPixelRatio, smoothStep } from '@/utils/canvasMath'
import { createRibbonGrid, drawRibbonDots, narrowRibbonAreas, projectRibbon, wideRibbonAreas } from '@/utils/heroRibbon'
import type { RibbonAreas, RibbonGrid } from '@/utils/heroRibbon'
import { useIsDark } from '@/utils/useIsDark'

const LOOP_DURATION = 18000
const STILL_PHASE = 0.12
const INTRO_DURATION = 900
const WIDE_LAYOUT_MIN_WIDTH = 1024

const COLORS = {
  light: { ink: '#195279', accent: '#1AB24F' },
  dark: { ink: '#E8ECF3', accent: '#3DDC84' },
}

interface HeroRibbonOptions {
  sectionRef: RefObject<HTMLElement | null>
  canvasRef: RefObject<HTMLCanvasElement | null>
  copyRef: RefObject<HTMLElement | null>
  titleRef: RefObject<HTMLElement | null>
  artRef: RefObject<HTMLElement | null>
}

interface RibbonDrawing {
  context: CanvasRenderingContext2D | null
  grid: RibbonGrid | null
  areas: RibbonAreas | null
  startTime: number
}

function measureWideLayout(copy: HTMLElement, title: HTMLElement, width: number, height: number, sectionTop: number) {
  const copyParts = Array.from(copy.children, (part) => part.getBoundingClientRect())
  return wideRibbonAreas({
    width,
    height,
    textTop: copyParts[0].top - sectionTop,
    textBottom: copyParts[copyParts.length - 1].bottom - sectionTop,
    titleWidth: title.getBoundingClientRect().width,
  })
}

function measureNarrowLayout(art: HTMLElement, copy: HTMLElement, width: number, sectionTop: number) {
  const artBounds = art.getBoundingClientRect()
  const copyBounds = copy.getBoundingClientRect()
  return narrowRibbonAreas({
    width,
    artTop: artBounds.top - sectionTop,
    artHeight: artBounds.height,
    copyTop: copyBounds.top - sectionTop,
    copyHeight: copyBounds.height,
  })
}

export function useHeroRibbon({ sectionRef, canvasRef, copyRef, titleRef, artRef }: HeroRibbonOptions) {
  const isDark = useIsDark()
  const { locale } = useI18n()
  const drawing = useRef<RibbonDrawing | null>(null)
  const previousAppearance = useRef({ isDark, locale })

  const { requestFrame } = useAnimationLoop(sectionRef, {
    drawFrame(now, isStill) {
      const ribbon = drawing.current
      if (!ribbon?.context || !ribbon.grid || !ribbon.areas) return
      if (!ribbon.startTime) ribbon.startTime = now
      const elapsed = isStill ? LOOP_DURATION * STILL_PHASE : now - ribbon.startTime
      projectRibbon(ribbon.grid, ribbon.areas.ribbonArea, (elapsed / LOOP_DURATION) % 1)
      drawRibbonDots(ribbon.context, ribbon.grid, {
        clearArea: ribbon.areas.clearArea,
        intro: isStill ? 1 : smoothStep(0, INTRO_DURATION, elapsed),
        colors: isDark ? COLORS.dark : COLORS.light,
      })
    },
  })

  const refresh = useCallback(() => {
    const ribbon = drawing.current
    const section = sectionRef.current
    const canvas = canvasRef.current
    const copy = copyRef.current
    const title = titleRef.current
    const art = artRef.current
    if (!ribbon?.context || !section || !canvas || !copy || !title || !art) return

    const width = section.clientWidth
    const height = section.clientHeight
    const pixelRatio = getPixelRatio()
    canvas.width = width * pixelRatio
    canvas.height = height * pixelRatio
    ribbon.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

    const isWide = width >= WIDE_LAYOUT_MIN_WIDTH
    ribbon.grid = createRibbonGrid(width, height, isWide)
    const sectionTop = section.getBoundingClientRect().top
    ribbon.areas = isWide
      ? measureWideLayout(copy, title, width, height, sectionTop)
      : measureNarrowLayout(art, copy, width, sectionTop)
    requestFrame()
  }, [sectionRef, canvasRef, copyRef, titleRef, artRef, requestFrame])

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return
    const ribbon: RibbonDrawing = { context: canvas.getContext('2d'), grid: null, areas: null, startTime: 0 }
    drawing.current = ribbon
    const refreshMountedLayout = () => {
      if (drawing.current === ribbon) refresh()
    }
    const resizeObserver = new ResizeObserver(refreshMountedLayout)
    resizeObserver.observe(section)
    void document.fonts?.ready.then(refreshMountedLayout)

    return () => {
      resizeObserver.disconnect()
      drawing.current = null
    }
  }, [sectionRef, canvasRef, refresh])

  useEffect(() => {
    const previous = previousAppearance.current
    previousAppearance.current = { isDark, locale }
    if (previous.isDark !== isDark) refresh()
    if (previous.locale !== locale) refresh()
  }, [isDark, locale, refresh])
}
