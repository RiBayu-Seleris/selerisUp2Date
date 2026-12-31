import { useEffect, useImperativeHandle, useLayoutEffect, useRef } from 'react'
import type { ComponentPropsWithoutRef, Ref } from 'react'
import { classNames } from '@/utils/classNames'
import { useIsDark } from '@/utils/useIsDark'
import { mountGlobe } from './HeroGlobe/mountGlobe'
import type { GlobeCenter } from './HeroGlobe/types'

export interface HeroGlobeHandle {
  canvas: HTMLCanvasElement | null
  center: () => GlobeCenter
  play: () => void
}

export interface HeroGlobeProps extends ComponentPropsWithoutRef<'canvas'> {
  ref?: Ref<HeroGlobeHandle>
  onNeed?: (need: number) => void
}

export default function HeroGlobe(props: HeroGlobeProps) {
  const { className, ref, onNeed, ...rootProps } = props
  const isDark = useIsDark()
  const canvas = useRef<HTMLCanvasElement>(null)
  const center = useRef<GlobeCenter>({ x: 0, y: 0, r: 0 })
  const dark = useRef(isDark)
  const needCallback = useRef(onNeed)
  const lastNeed = useRef(0)
  const enterTime = useRef<number | null>(null)
  const drawing = useRef<ReturnType<typeof mountGlobe>>(null)

  useImperativeHandle(
    ref,
    () => ({
      canvas: canvas.current,
      center: () => center.current,
      play() {
        if (drawing.current?.still || enterTime.current !== null) return
        const time = performance.now() / 1000
        enterTime.current = time
        drawing.current?.play(time)
      },
    }),
    [],
  )

  useLayoutEffect(() => {
    needCallback.current = onNeed
  }, [onNeed])

  useEffect(() => {
    if (dark.current === isDark) return
    dark.current = isDark
    drawing.current?.setDark(isDark)
  }, [isDark])

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const renderer = mountGlobe(element, center.current, dark.current, (need) => {
      if (need !== lastNeed.current) {
        lastNeed.current = need
        needCallback.current?.(need)
      }
    })
    if (!renderer) return
    drawing.current = renderer
    if (!renderer.still && enterTime.current !== null) renderer.play(enterTime.current)
    return () => {
      drawing.current = null
      renderer.destroy()
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      className={classNames(
        'pointer-events-none absolute top-0 left-[calc(50%-50vw)] z-0 block h-full w-screen',
        className,
      )}
      aria-hidden="true"
      {...rootProps}
    />
  )
}
