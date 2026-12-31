import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, CSSProperties, KeyboardEvent, PointerEvent } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import FacilitatorGlassCard from './FacilitatorGlassCard'
import type { FacilitatorCardPerson } from './FacilitatorGlassCard'
import styles from './FacilitatorCoverflow.module.css'

export interface FacilitatorCoverflowProps extends ComponentPropsWithRef<'div'> {
  people: readonly FacilitatorCardPerson[]
}

const NS = 'workshop.healthpricing360.facilitators'
const XS = [0, 190, 345, 470, 570]
const SCALES = [1, 0.86, 0.74, 0.64, 0.56]

function stageConfig(width: number) {
  if (width >= 1100) return { card: 300, factor: 1, visible: 4 }
  if (width >= 700) return { card: 260, factor: 0.78, visible: 3 }
  return { card: 230, factor: 0.5, visible: 2 }
}

export default function FacilitatorCoverflow(props: FacilitatorCoverflowProps) {
  const { people, className, onKeyDown, ...attributes } = props
  const { t } = useI18n()
  const [active, setActive] = useState(0)
  const [width, setWidth] = useState(1296)
  const stage = useRef<HTMLDivElement>(null)
  const startX = useRef<number | null>(null)
  const swiped = useRef(false)
  const previousCount = useRef(people.length)
  const { card, factor, visible } = stageConfig(width)

  const offsetOf = (index: number) => {
    const count = people.length
    const half = Math.floor(count / 2)
    return ((((index - active) % count) + count + half) % count) - half
  }

  const visibilityOf = (distance: number) => {
    if (distance < visible) return 1
    if (distance === visible) return 0.45
    return 0
  }

  const styleFor = (offset: number, distance: number, opacity: number): CSSProperties => {
    const base = XS[Math.min(distance, 4)] + Math.max(0, distance - 4) * 40
    const translation = Math.sign(offset) * base * factor
    const scale = SCALES[Math.min(distance, 4)]
    const rotation = Math.max(-24, Math.min(24, offset * 6))
    return {
      width: `${card}px`,
      transform: `translateX(${translation}px) scale(${scale}) rotateY(${rotation}deg)`,
      zIndex: 50 - distance,
      opacity,
      pointerEvents: opacity === 0 ? 'none' : undefined,
    }
  }

  const go = (delta: number) => {
    const count = people.length
    setActive((index) => (index + delta + count) % count)
  }

  const focus = (index: number) => {
    if (swiped.current) {
      swiped.current = false
      return
    }
    setActive(index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
    onKeyDown?.(event)
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    startX.current = event.clientX
    swiped.current = false
  }

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    const distance = event.clientX - startX.current
    startX.current = null
    if (Math.abs(distance) > 40) {
      swiped.current = true
      go(distance < 0 ? 1 : -1)
    }
  }

  useLayoutEffect(() => {
    if (previousCount.current === people.length) return
    previousCount.current = people.length
    setActive(0)
  }, [people.length])

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(entry.contentRect.width)
    })
    if (stage.current) observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t(`${NS}.title`)}
      onKeyDown={handleKeyDown}
      className={classNames(className) || undefined}
      {...attributes}
    >
      <div
        ref={stage}
        className={classNames(styles.cfStage, 'relative w-full select-none py-4')}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          startX.current = null
        }}
        onPointerLeave={() => {
          startX.current = null
        }}
      >
        <ul className="grid">
          {people.map((person, index) => {
            const offset = offsetOf(index)
            const distance = Math.abs(offset)
            const opacity = visibilityOf(distance)
            return (
              <li
                key={person.name}
                className={classNames(styles.cfItem, 'relative col-start-1 row-start-1 justify-self-center')}
                style={styleFor(offset, distance, opacity)}
                aria-hidden={opacity === 0 ? 'true' : undefined}
                aria-current={offset === 0 ? 'true' : undefined}
              >
                {offset === 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -inset-4 -z-10 rounded-[40px] bg-[#3DDC84]/25 blur-2xl"
                  />
                ) : null}
                <FacilitatorGlassCard person={person} variant="cover" index={index} />
                <span
                  aria-hidden="true"
                  className={classNames(
                    'pointer-events-none absolute inset-0 z-[3] rounded-[28px] bg-[#040c1a] transition-opacity',
                    'duration-500',
                  )}
                  style={{ opacity: Math.min(distance * 0.16, 0.6) }}
                />
                {offset !== 0 ? (
                  <button
                    type="button"
                    className={classNames(
                      'absolute inset-0 z-[4] cursor-pointer rounded-[28px] focus-visible:outline',
                      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3DDC84]',
                    )}
                    tabIndex={distance === 1 ? 0 : -1}
                    aria-label={t(`${NS}.focus`, { name: person.name })}
                    onClick={() => focus(index)}
                  />
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={t(`${NS}.prev`)}
          className={classNames(
            'inline-flex w-11 h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06]',
            'text-white backdrop-blur-md transition-colors hover:bg-white/15',
          )}
          onClick={() => go(-1)}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            {people.map((person, index) => (
              <button
                key={person.name}
                type="button"
                aria-label={t(`${NS}.focus`, { name: person.name })}
                aria-current={active === index ? 'true' : undefined}
                className={classNames(
                  'h-2 rounded-full transition-all duration-300',
                  active === index ? 'w-6 bg-[#3DDC84]' : 'w-2 bg-white/30 hover:bg-white/60',
                )}
                onClick={() => setActive(index)}
              />
            ))}
          </div>
          <p className="font-mono text-[11px] font-[600] uppercase tracking-[0.14em] text-white/45" aria-live="polite">
            {t(`${NS}.counter`, { n: active + 1, total: people.length })}
          </p>
        </div>
        <button
          type="button"
          aria-label={t(`${NS}.next`)}
          className={classNames(
            'inline-flex w-11 h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06]',
            'text-white backdrop-blur-md transition-colors hover:bg-white/15',
          )}
          onClick={() => go(1)}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  )
}
