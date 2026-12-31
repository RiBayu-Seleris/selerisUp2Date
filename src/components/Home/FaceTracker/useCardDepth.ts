import { useEffect, useLayoutEffect, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function depthProgress(element: HTMLElement) {
  const box = element.getBoundingClientRect()
  const cardCenter = box.top + box.height / 2
  const screenCenter = window.innerHeight / 2
  const normalized = (screenCenter - cardCenter) / window.innerHeight
  return Math.max(-1, Math.min(1, normalized * 2))
}

export function useCardDepth(cardRef: RefObject<HTMLDivElement | null>) {
  const [kemajuan, setKemajuan] = useState(0)
  const [kurangiGerak] = useState(prefersReducedMotion)

  useLayoutEffect(() => {
    if (cardRef.current) setKemajuan(depthProgress(cardRef.current))
  }, [cardRef])

  useEffect(() => {
    let frameId: number | null = null
    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        if (cardRef.current) setKemajuan(depthProgress(cardRef.current))
        frameId = null
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [cardRef])

  const gayaKartu: CSSProperties = {
    transform: kurangiGerak ? 'none' : `perspective(900px) rotateX(${(-kemajuan * 3).toFixed(2)}deg)`,
  }
  const gayaPetak: CSSProperties = {
    transform: kurangiGerak ? 'none' : `translate3d(0, ${(kemajuan * 10).toFixed(1)}px, 0) scale(1.08)`,
  }
  const gayaOrang: CSSProperties = {
    transform: kurangiGerak ? 'translateX(-50%)' : `translate3d(-50%, ${(-kemajuan * 18).toFixed(1)}px, 0)`,
  }

  return { gayaKartu, gayaPetak, gayaOrang }
}
