import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react'

const ARROW_TOLERANCE_PX = 2
const FALLBACK_STEP_RATIO = 0.8
const DRAG_SPEED = 1.2
const CLICK_BLOCK_DISTANCE_PX = 5

export type CarouselDirection = 'left' | 'right'

export interface Carousel {
  pasangEl: (element: HTMLElement | null) => void
  bisaKeKiri: boolean
  bisaKeKanan: boolean
  geser: (direction: CarouselDirection) => void
  seretMulai: (event: MouseEvent) => void
  seretGerak: (event: MouseEvent) => void
  seretSelesai: () => void
  tahanKlik: (event: MouseEvent) => void
  segarkan: (resetToStart?: boolean) => Promise<void>
}

interface DragState {
  isDragging: boolean
  startX: number
  startScroll: number
  distance: number
}

function getScrollStep(container: HTMLElement): number {
  const firstVisibleChild = Array.from(container.children).find((child) => child.getBoundingClientRect().width > 0)
  if (!firstVisibleChild) return container.clientWidth * FALLBACK_STEP_RATIO
  const style = getComputedStyle(container)
  const gap = parseFloat(style.columnGap || style.gap || '0') || 0
  return firstVisibleChild.getBoundingClientRect().width + gap
}

export function useCarousel(): Carousel {
  const containerRef = useRef<HTMLElement | null>(null)
  const dragRef = useRef<DragState>({ isDragging: false, startX: 0, startScroll: 0, distance: 0 })
  const [bisaKeKiri, setBisaKeKiri] = useState(false)
  const [bisaKeKanan, setBisaKeKanan] = useState(false)

  const pasangEl = useCallback((element: HTMLElement | null) => {
    containerRef.current = element
  }, [])

  const updateArrows = useCallback(() => {
    const container = containerRef.current
    if (!container) return
    const maxScroll = container.scrollWidth - container.clientWidth
    setBisaKeKiri(container.scrollLeft > ARROW_TOLERANCE_PX)
    setBisaKeKanan(container.scrollLeft < maxScroll - ARROW_TOLERANCE_PX)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let frameId = 0
    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        updateArrows()
        frameId = 0
      })
    }

    updateArrows()
    container.addEventListener('scroll', handleScroll, { passive: true })
    const observer = new ResizeObserver(updateArrows)
    observer.observe(container)
    for (const child of container.children) observer.observe(child)

    return () => {
      container.removeEventListener('scroll', handleScroll)
      observer.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [updateArrows])

  const geser = useCallback((direction: CarouselDirection) => {
    const container = containerRef.current
    if (!container) return
    const step = getScrollStep(container)
    container.scrollBy({ left: direction === 'right' ? step : -step, behavior: 'smooth' })
  }, [])

  const seretMulai = useCallback((event: MouseEvent) => {
    const container = containerRef.current
    if (!container) return
    dragRef.current = { isDragging: true, startX: event.pageX, startScroll: container.scrollLeft, distance: 0 }
    container.style.cursor = 'grabbing'
    container.style.userSelect = 'none'
    container.style.scrollBehavior = 'auto'
    container.classList.remove('snap-x', 'snap-mandatory')
  }, [])

  const seretGerak = useCallback((event: MouseEvent) => {
    const drag = dragRef.current
    const container = containerRef.current
    if (!drag.isDragging || !container) return
    event.preventDefault()
    const offset = event.pageX - drag.startX
    drag.distance = Math.max(drag.distance, Math.abs(offset))
    container.scrollLeft = drag.startScroll - offset * DRAG_SPEED
  }, [])

  const seretSelesai = useCallback(() => {
    const drag = dragRef.current
    const container = containerRef.current
    if (!drag.isDragging || !container) return
    drag.isDragging = false
    container.style.cursor = 'grab'
    container.style.userSelect = ''
    container.style.scrollBehavior = ''
    container.classList.add('snap-x', 'snap-mandatory')
  }, [])

  const tahanKlik = useCallback((event: MouseEvent) => {
    if (dragRef.current.distance <= CLICK_BLOCK_DISTANCE_PX) return
    event.stopPropagation()
    event.preventDefault()
    dragRef.current.distance = 0
  }, [])

  const segarkan = useCallback(
    async (resetToStart = false) => {
      await Promise.resolve()
      const container = containerRef.current
      if (!container) return
      if (resetToStart) container.scrollLeft = 0
      updateArrows()
    },
    [updateArrows],
  )

  return { pasangEl, bisaKeKiri, bisaKeKanan, geser, seretMulai, seretGerak, seretSelesai, tahanKlik, segarkan }
}
