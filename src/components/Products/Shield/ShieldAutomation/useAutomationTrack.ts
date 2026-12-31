import { useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DESKTOP = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
const TOLERANCE = 1.5
const CONTENT_READY_EVENT = 'seleris:content-ready'

interface AutomationTrackRefs {
  sectionRef: RefObject<HTMLElement | null>
  viewportRef: RefObject<HTMLDivElement | null>
  trackRef: RefObject<HTMLUListElement | null>
}

function centerLine() {
  return document.documentElement.clientWidth / 2
}

function refreshScrollTriggers() {
  ScrollTrigger.refresh()
}

export function useAutomationTrack({ sectionRef, viewportRef, trackRef }: AutomationTrackRefs) {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const lastOffsets = useRef<number[]>([])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    let frameId = 0

    const detectCenter = () => {
      const items = trackRef.current?.children
      if (!items?.length) return
      const middle = centerLine()
      const offsets: number[] = []
      let hit = -1
      for (let index = 0; index < items.length; index++) {
        const rect = items[index].getBoundingClientRect()
        const offset = rect.left + rect.width / 2 - middle
        offsets.push(offset)
        const previous = lastOffsets.current[index]
        const crossed = previous !== undefined && Math.sign(previous) !== Math.sign(offset)
        if (Math.abs(offset) <= TOLERANCE || crossed) {
          if (hit === -1 || Math.abs(offset) < Math.abs(offsets[hit])) hit = index
        }
      }
      lastOffsets.current = offsets
      if (hit !== -1) setActive(hit)
    }

    const resetDetection = () => {
      lastOffsets.current = []
      detectCenter()
    }

    const handleNativeScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        frameId = 0
        const element = viewportRef.current
        if (!element) return
        const maxScroll = element.scrollWidth - element.clientWidth
        setProgress(maxScroll > 0 ? element.scrollLeft / maxScroll : 0)
        detectCenter()
      })
    }

    const media = gsap.matchMedia()
    media.add(DESKTOP, () => {
      const track = trackRef.current
      const view = viewportRef.current
      if (!track || !view) return

      const centers = () => {
        const items = track.children as HTMLCollectionOf<HTMLElement>
        const base = view.getBoundingClientRect().left
        const first = items[0].offsetLeft
        const last = items[items.length - 1]
        return {
          first: base + items[0].offsetWidth / 2,
          last: base + (last.offsetLeft - first) + last.offsetWidth / 2,
        }
      }
      const startX = () => centerLine() - centers().first
      const endX = () => centerLine() - centers().last
      const distance = () => Math.max(0, startX() - endX())

      const sync = () => {
        const totalDistance = distance()
        const x = Number(gsap.getProperty(track, 'x'))
        setProgress(totalDistance > 0 ? Math.min(1, Math.max(0, (startX() - x) / totalDistance)) : 0)
        detectCenter()
      }

      gsap.fromTo(
        track,
        { x: startX },
        {
          x: endX,
          ease: 'none',
          onUpdate: sync,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        },
      )

      const afterRefresh = () => {
        lastOffsets.current = []
        sync()
      }
      ScrollTrigger.addEventListener('refresh', afterRefresh)
      resetDetection()

      return () => {
        ScrollTrigger.removeEventListener('refresh', afterRefresh)
        setProgress(0)
        requestAnimationFrame(resetDetection)
      }
    })

    viewport?.addEventListener('scroll', handleNativeScroll, { passive: true })
    document.addEventListener(CONTENT_READY_EVENT, refreshScrollTriggers)
    window.addEventListener('load', refreshScrollTriggers)
    requestAnimationFrame(resetDetection)

    return () => {
      media.revert()
      if (frameId) cancelAnimationFrame(frameId)
      viewport?.removeEventListener('scroll', handleNativeScroll)
      document.removeEventListener(CONTENT_READY_EVENT, refreshScrollTriggers)
      window.removeEventListener('load', refreshScrollTriggers)
    }
  }, [sectionRef, viewportRef, trackRef])

  const goTo = (index: number) => {
    const view = viewportRef.current
    const card = trackRef.current?.children[index]
    if (!view || !card) return
    const viewRect = view.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const left = view.scrollLeft + (cardRect.left + cardRect.width / 2) - (viewRect.left + viewRect.width / 2)
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    view.scrollTo({ left, behavior: smooth ? 'smooth' : 'auto' })
  }

  return { active, progress, goTo }
}
