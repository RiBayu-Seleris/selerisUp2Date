import { useLayoutEffect } from 'react'
import type { RefObject } from 'react'
import { ART_WIDTH, BASE_Y, BLADES, EDGE, MIN_WIDTH, PEAK, PERIOD_SECONDS, pathFor } from './fanBlades'

interface HeroFanRefs {
  rootRef: RefObject<HTMLDivElement | null>
  svgRef: RefObject<SVGSVGElement | null>
  groupRef: RefObject<SVGGElement | null>
  pathsRef: RefObject<(SVGPathElement | null)[]>
}

export function useHeroFan({ rootRef, svgRef, groupRef, pathsRef }: HeroFanRefs) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const startTime = performance.now() - (PERIOD_SECONDS * 1000) / 8
    let reach = 1
    let frameId = 0
    let visible = true
    let observer: IntersectionObserver | null = null

    const fit = () => {
      const box = svgRef.current
      if (!box) return
      const width = root.clientWidth
      const height = root.clientHeight
      const drawnWidth = Math.max(width, MIN_WIDTH)
      const viewHeight = (ART_WIDTH * height) / drawnWidth
      box.setAttribute('viewBox', `0 ${BASE_Y - viewHeight / 2} ${ART_WIDTH} ${viewHeight}`)
      box.style.width = `${drawnWidth}px`
      box.style.height = `${height}px`
      reach = Math.max(1, (viewHeight / 2 - EDGE) / PEAK)
    }

    const render = (now: number) => {
      const group = groupRef.current
      const elapsedSeconds = (now - startTime) / 1000
      const turn = (elapsedSeconds / PERIOD_SECONDS) * Math.PI * 2
      const order = BLADES.map((blade, index) => {
        const theta = turn + (index * Math.PI * 2) / BLADES.length
        const lift = Math.sin(theta) * reach
        const depth = Math.cos(theta)
        const facing = (depth + 1) / 2
        const path = pathsRef.current[index]
        path?.setAttribute('d', pathFor(blade, lift))
        path?.setAttribute('stroke-width', (blade.width * (0.55 + 0.45 * facing)).toFixed(2))
        path?.setAttribute('opacity', ((0.35 + 0.65 * facing) * blade.alpha).toFixed(3))
        return { path, depth }
      })
      order.sort((first, second) => first.depth - second.depth)
      for (const { path } of order) {
        if (path && group && group.lastElementChild !== path) group.appendChild(path)
      }
    }

    const renderStatic = () => {
      BLADES.forEach((blade, index) => {
        const path = pathsRef.current[index]
        path?.setAttribute('d', pathFor(blade, reach))
        path?.setAttribute('stroke-width', String(blade.width))
        path?.setAttribute('opacity', String(blade.alpha))
      })
    }

    const loop = (now: number) => {
      frameId = requestAnimationFrame(loop)
      render(now)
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

    const cleanup = () => {
      pause()
      observer?.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }

    fit()
    const resizeObserver = new ResizeObserver(() => {
      fit()
      if (reduced) renderStatic()
      else if (!frameId) render(performance.now())
    })
    resizeObserver.observe(root)
    if (reduced) {
      renderStatic()
      return cleanup
    }

    render(performance.now())
    observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) play()
      else pause()
    })
    observer.observe(root)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    play()
    return cleanup
  }, [rootRef, svgRef, groupRef, pathsRef])
}
