import type { FocusEvent, KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { openProductTab } from '@/components/AppShell/gateController'
import { computeOrbitLayout, measureCaptionLines, paintOrbitNodes } from './orbitLayout'
import type { OrbitGeometry, OrbitRing } from './orbitLayout'
import { ORBIT_ITEMS, wrapIndex } from './orbitMath'
import {
  advanceMotion,
  baseIndex,
  beginDrag,
  createOrbitMotion,
  finishDrag,
  moveDrag,
  nearestTarget,
  startTween,
} from './orbitMotion'

const MAX_FRAME_SECONDS = 0.05
const DEFAULT_HUB_WIDTH = 160
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const TABLET_QUERY = '(min-width: 768px) and (max-width: 1023.98px)'
const PHONE_QUERY = '(max-width: 767.98px)'
const VIEWPORT_MARGIN = '120px 0px'

interface OrbitCallbacks {
  setActive: (index: number) => void
  setLines: (lines: number) => void
  setRing: (ring: OrbitRing) => void
}

export type OrbitEngine = ReturnType<typeof createOrbitEngine>

export function createOrbitEngine({ setActive, setLines, setRing }: OrbitCallbacks) {
  const motion = createOrbitMotion()
  const nodes: (HTMLElement | null)[] = []
  const descriptions: (HTMLElement | null)[] = []
  let root: HTMLElement | null = null
  let stage: HTMLElement | null = null
  let hub: HTMLElement | null = null
  let dashRing: SVGElement | null = null
  let captionBox: HTMLElement | null = null
  let geometry: OrbitGeometry | null = null
  let activeIndex = 0
  let frameId = 0
  let lastFrame = 0
  let inView = false
  let lastWidth = -1
  let dashUnit = 0
  let motionQuery: MediaQueryList | null = null
  let tabletQuery: MediaQueryList | null = null
  let phoneQuery: MediaQueryList | null = null

  const measureLines = () => {
    if (!captionBox) return
    const lines = measureCaptionLines(captionBox, descriptions)
    if (lines !== null) setLines(lines)
  }

  const render = (now: number) => {
    if (!geometry) return
    paintOrbitNodes(nodes, motion.position, geometry, now / 1000, motion.reduceMotion)
    if (dashRing) dashRing.style.strokeDashoffset = (-motion.position * dashUnit).toFixed(2)
    const index = wrapIndex(motion.position)
    if (index === activeIndex) return
    activeIndex = index
    setActive(index)
  }

  const layoutOrbit = (element: HTMLElement, k: number) => {
    element.style.width = ''
    const width = element.clientWidth
    if (!width) return false
    const result = computeOrbitLayout({
      width,
      k,
      hubRadius: (hub?.offsetWidth || DEFAULT_HUB_WIDTH * k) / 2,
      isPhone: !!phoneQuery?.matches,
      isTablet: !!tabletQuery?.matches,
    })
    element.style.height = `${result.stageHeight}px`
    geometry = result.geometry
    dashUnit = result.dashUnit
    setRing(result.ring)
    return true
  }

  const layout = () => {
    if (!stage || !root) return
    lastWidth = root.clientWidth
    const k = parseFloat(getComputedStyle(stage).getPropertyValue('--k')) || 1
    if (layoutOrbit(stage, k)) render(performance.now())
    measureLines()
  }

  const tick = (now: number) => {
    frameId = 0
    const dt = lastFrame ? Math.min(MAX_FRAME_SECONDS, (now - lastFrame) / 1000) : 0
    lastFrame = now
    advanceMotion(motion, now, dt)
    render(now)
    const keepsMoving = !motion.reduceMotion || motion.tween || motion.drag
    if (inView && keepsMoving) frameId = requestAnimationFrame(tick)
  }

  const start = () => {
    if (frameId || !inView) return
    lastFrame = 0
    frameId = requestAnimationFrame(tick)
  }

  const stop = () => {
    if (frameId) cancelAnimationFrame(frameId)
    frameId = 0
  }

  const goTo = (target: number) => {
    startTween(motion, target, performance.now())
    start()
  }

  const select = (index: number) => goTo(nearestTarget(motion, index))

  const shift = (delta: number) => goTo(baseIndex(motion) + delta)

  const clickProductLink = (event: MouseEvent, url: string) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.button) return
    event.preventDefault()
    void openProductTab(url)
  }

  const clickCard = (index: number) => {
    if (motion.suppressClick) return
    if (index === activeIndex && !motion.tween) {
      const { url } = ORBIT_ITEMS[index]
      if (url) void openProductTab(url)
      return
    }
    select(index)
  }

  const pointerDown = (event: PointerEvent) => {
    motion.suppressClick = false
    if (event.pointerType === 'mouse' && event.button !== 0) return
    beginDrag(motion, event)
  }

  const pointerMove = (event: PointerEvent) => {
    const startedMoving = moveDrag(motion, event, geometry?.rx)
    if (!startedMoving) return
    stage?.setPointerCapture?.(event.pointerId)
    start()
  }

  const endDrag = (event: PointerEvent) => {
    const target = finishDrag(motion, event)
    if (target !== null) goTo(target)
  }

  const linkEnter = (event: PointerEvent) => {
    if (event.pointerType === 'mouse') motion.linkHover = true
  }

  const linkLeave = () => {
    motion.linkHover = false
  }

  const focusIn = (event: FocusEvent) => {
    if ((event.target as Element | null)?.matches?.(':focus-visible')) motion.focused = true
  }

  const focusOut = (event: FocusEvent) => {
    if (!root?.contains(event.relatedTarget as Node | null)) motion.focused = false
  }

  const keyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      shift(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      shift(-1)
    }
  }

  const handleMotionChange = () => {
    motion.reduceMotion = !!motionQuery?.matches
    render(performance.now())
    start()
  }

  const mount = () => {
    motionQuery = window.matchMedia(REDUCED_MOTION_QUERY)
    motion.reduceMotion = motionQuery.matches
    motionQuery.addEventListener('change', handleMotionChange)
    tabletQuery = window.matchMedia(TABLET_QUERY)
    tabletQuery.addEventListener('change', layout)
    phoneQuery = window.matchMedia(PHONE_QUERY)
    phoneQuery.addEventListener('change', layout)
    layout()
    document.fonts?.ready?.then(measureLines)
    const resizeObserver = new ResizeObserver(() => {
      if (root && root.clientWidth !== lastWidth) layout()
    })
    if (root) resizeObserver.observe(root)
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView) start()
        else stop()
      },
      { rootMargin: VIEWPORT_MARGIN },
    )
    if (stage) intersectionObserver.observe(stage)

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      motionQuery?.removeEventListener('change', handleMotionChange)
      tabletQuery?.removeEventListener('change', layout)
      phoneQuery?.removeEventListener('change', layout)
    }
  }

  return {
    mount,
    measureLines,
    select,
    shift,
    clickCard,
    clickProductLink,
    pointerDown,
    pointerMove,
    endDrag,
    linkEnter,
    linkLeave,
    focusIn,
    focusOut,
    keyDown,
    attachRoot: (element: HTMLElement | null) => {
      root = element
    },
    attachStage: (element: HTMLElement | null) => {
      stage = element
    },
    attachHub: (element: HTMLElement | null) => {
      hub = element
    },
    attachDashRing: (element: SVGElement | null) => {
      dashRing = element
    },
    attachCaptionBox: (element: HTMLElement | null) => {
      captionBox = element
    },
    attachNode: (index: number, element: HTMLElement | null) => {
      nodes[index] = element
    },
    attachDescription: (index: number, element: HTMLElement | null) => {
      descriptions[index] = element
    },
  }
}
