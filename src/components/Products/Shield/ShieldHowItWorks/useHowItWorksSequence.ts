import { useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from '../ShieldHowItWorks.module.css'

gsap.registerPlugin(ScrollTrigger)

const CYCLE_MS = 3800

interface SequenceRefs {
  rootRef: RefObject<HTMLDivElement | null>
  stageRef: RefObject<HTMLDivElement | null>
}

export function useHowItWorksSequence(stepCount: number, { rootRef, stageRef }: SequenceRefs) {
  const [active, setActive] = useState(0)
  const [revealed, setRevealed] = useState(0)
  const [complete, setComplete] = useState(false)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const cycle = useRef<ReturnType<typeof setInterval> | null>(null)
  const picked = useRef(false)

  const stopCycle = () => {
    if (cycle.current) clearInterval(cycle.current)
    cycle.current = null
  }

  const startCycle = () => {
    stopCycle()
    if (picked.current) return
    cycle.current = setInterval(() => {
      setActive((current) => (current + 1) % stepCount)
    }, CYCLE_MS)
  }

  const finish = () => {
    setRevealed(stepCount)
    setComplete(true)
    startCycle()
  }

  const pick = (index: number) => {
    picked.current = true
    stopCycle()
    const currentTimeline = timeline.current
    if (currentTimeline && currentTimeline.progress() < 1) currentTimeline.progress(1)
    setActive(index)
  }

  const onSequenceFinish = useEffectEvent(finish)

  useLayoutEffect(() => {
    const stage = stageRef.current
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !stage) {
      onSequenceFinish()
      return () => {
        if (cycle.current) clearInterval(cycle.current)
        cycle.current = null
      }
    }

    const offsetToCenter = (element: HTMLElement) => ({
      x: stage.clientWidth / 2 - (element.offsetLeft + element.offsetWidth / 2),
      y: stage.clientHeight / 2 - (element.offsetTop + element.offsetHeight / 2),
    })

    const context = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(`.${styles.hwIllus}`)
      const lines = gsap.utils.toArray<SVGLineElement>(`.${styles.hwLine}`)
      const logo = stage.querySelector(`.${styles.hwLogo}`)
      const orbit = stage.querySelector('.hw-orbit')

      gsap.set(items, { autoAlpha: 0 })
      gsap.set(lines, { strokeDashoffset: 1 })
      gsap.set(logo, { autoAlpha: 0, scale: 0.4 })
      gsap.set(orbit, { autoAlpha: 0, scale: 0.85, transformOrigin: '50% 50%' })

      const sequence = gsap.timeline({ paused: true, onComplete: () => onSequenceFinish() })
      timeline.current = sequence

      items.forEach((element, index) => {
        sequence.call(
          () => {
            setActive(index)
            setRevealed(index + 1)
          },
          undefined,
          index === 0 ? 0 : '>-0.15',
        )
        sequence.fromTo(
          element,
          {
            x: () => offsetToCenter(element).x,
            y: () => offsetToCenter(element).y,
            scale: 0.55,
            autoAlpha: 0,
          },
          {
            x: () => offsetToCenter(element).x,
            y: () => offsetToCenter(element).y,
            scale: 1.12,
            autoAlpha: 1,
            duration: 0.55,
            ease: 'power2.out',
            immediateRender: false,
          },
        )
        sequence.to(element, { x: 0, y: 0, scale: 1, duration: 0.75, ease: 'power3.inOut' }, '+=0.4')
        sequence.to(lines[index], { strokeDashoffset: 0, duration: 0.5, ease: 'power1.out' }, '<0.4')
      })

      sequence.to(orbit, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, '+=0.05')
      sequence.to(logo, { autoAlpha: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' }, '<0.15')

      ScrollTrigger.create({
        trigger: stage,
        start: 'top 72%',
        once: true,
        onEnter: () => {
          sequence.play()
        },
      })
    }, rootRef.current ?? undefined)

    return () => {
      if (cycle.current) clearInterval(cycle.current)
      cycle.current = null
      context.revert()
      timeline.current = null
    }
  }, [rootRef, stageRef])

  return { active, revealed, complete, pick }
}
