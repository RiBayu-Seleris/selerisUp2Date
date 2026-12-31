import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { ComponentPropsWithRef, KeyboardEvent } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './CurriculumDial.module.css'

interface DialModule {
  day?: number | null
  title: string
  scope: string
}

export interface CurriculumDialProps extends ComponentPropsWithRef<'div'> {
  modules: readonly DialModule[]
  autoplay?: boolean
}

const SIZE = 400
const CENTER = SIZE / 2
const R_SEGMENT = 158
const R_TICKS = 190
const R_LABEL = 118
const GAP = 4
const DAY_COLORS = ['#3DDC84', '#4AA8FF']
const INTERVAL_MS = 2800

function point(radius: number, degrees: number): [number, number] {
  const radians = (degrees * Math.PI) / 180
  return [CENTER + radius * Math.sin(radians), CENTER - radius * Math.cos(radians)]
}

function arc(radius: number, startAngle: number, endAngle: number): string {
  const [startX, startY] = point(radius, startAngle)
  const [endX, endY] = point(radius, endAngle)
  const startPoint = `${startX.toFixed(2)} ${startY.toFixed(2)}`
  const endPoint = `${endX.toFixed(2)} ${endY.toFixed(2)}`
  const large = endAngle - startAngle > 180 ? 1 : 0
  return `M ${startPoint} A ${radius} ${radius} 0 ${large} 1 ${endPoint}`
}

const ticks = Array.from({ length: 72 }, (_, index) => {
  const degrees = index * 5
  const major = degrees % 36 === 0
  const [startX, startY] = point(R_TICKS, degrees)
  const [endX, endY] = point(R_TICKS - (major ? 12 : 6), degrees)
  return { startX, startY, endX, endY, major }
})

export default function CurriculumDial(props: CurriculumDialProps) {
  const { modules, autoplay = true, className, onMouseEnter, onMouseLeave, onFocus, onBlur, ...attributes } = props
  const { t } = useI18n()
  const moduleLabel = t('workshop.healthpricing360.hero.dial.module')
  const [active, setActive] = useState(0)
  const paused = useRef(false)
  const reduceMotion = useRef(false)
  const timer = useRef<number | null>(null)
  const moduleCount = useRef(modules.length)
  const step = 360 / modules.length
  const [pointerAngle, setPointerAngle] = useState((active + 0.5) * step)
  const previousPointer = useRef({ active, step })

  const segments = modules.map((module, index) => {
    const startAngle = index * step + GAP / 2
    const endAngle = (index + 1) * step - GAP / 2
    const [labelX, labelY] = point(R_LABEL, (startAngle + endAngle) / 2)
    const day = module.day ?? (index < modules.length / 2 ? 1 : 2)
    return {
      index,
      path: arc(R_SEGMENT, startAngle, endAngle),
      labelX,
      labelY,
      color: DAY_COLORS[day - 1],
      day,
      number: String(index + 1).padStart(2, '0'),
    }
  })
  const current = segments[active]
  const currentModule = modules[active]

  useLayoutEffect(() => {
    moduleCount.current = modules.length
  }, [modules.length])

  useLayoutEffect(() => {
    if (previousPointer.current.active === active && previousPointer.current.step === step) return
    previousPointer.current = { active, step }
    const target = (active + 0.5) * step
    setPointerAngle((angle) => {
      const turn = ((((target - angle) % 360) + 540) % 360) - 180
      return angle + turn
    })
  }, [active, step])

  const stop = () => {
    if (timer.current !== null) window.clearInterval(timer.current)
    timer.current = null
  }

  const start = () => {
    stop()
    if (!autoplay || reduceMotion.current) return
    timer.current = window.setInterval(() => {
      if (!paused.current && !document.hidden) {
        const count = moduleCount.current
        setActive((index) => (index + 1) % count)
      }
    }, INTERVAL_MS)
  }

  const startOnMount = useEffectEvent(() => {
    reduceMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    start()
    return stop
  })
  useEffect(() => startOnMount(), [])

  const select = (index: number) => {
    setActive(index)
    start()
  }

  const onKey = (event: KeyboardEvent<SVGPathElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      select(index)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault()
      const next = (index + 1) % modules.length
      select(next)
      document.getElementById(`dial-seg-${next}`)?.focus()
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault()
      const previous = (index - 1 + modules.length) % modules.length
      select(previous)
      document.getElementById(`dial-seg-${previous}`)?.focus()
    }
  }

  return (
    <div
      className={classNames('flex flex-col items-center w-full', className)}
      onMouseEnter={(event) => {
        paused.current = true
        onMouseEnter?.(event)
      }}
      onMouseLeave={(event) => {
        paused.current = false
        onMouseLeave?.(event)
      }}
      onFocus={(event) => {
        paused.current = true
        onFocus?.(event)
      }}
      onBlur={(event) => {
        paused.current = false
        onBlur?.(event)
      }}
      {...attributes}
    >
      <div className="relative w-full max-w-[300px] sm:max-w-[380px] xl:max-w-[370px] 2xls:max-w-[430px] aspect-square">
        <div
          aria-hidden="true"
          className="absolute inset-[14%] rounded-full blur-[48px] opacity-60 transition-colors duration-700"
          style={{ backgroundColor: current.color + '55' }}
        />
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="relative w-full h-full overflow-visible"
          role="group"
          aria-label={t('workshop.healthpricing360.hero.dial.label')}
        >
          <g className={styles.dialTicks}>
            {ticks.map((tick, index) => (
              <line
                key={index}
                x1={tick.startX}
                y1={tick.startY}
                x2={tick.endX}
                y2={tick.endY}
                stroke={tick.major ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.16)'}
                strokeWidth={tick.major ? 1.6 : 1}
                strokeLinecap="round"
              />
            ))}
          </g>
          <circle cx={CENTER} cy={CENTER} r={R_SEGMENT} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="30" />
          <g>
            {segments.map((segment) => (
              <path
                id={`dial-seg-${segment.index}`}
                key={segment.index}
                d={segment.path}
                fill="none"
                stroke={segment.color}
                style={{ color: segment.color }}
                strokeLinecap="round"
                className={classNames(styles.dialSeg, 'cursor-pointer outline-none', {
                  [styles.isActive]: segment.index === active,
                })}
                strokeWidth={segment.index === active ? 26 : 18}
                strokeOpacity={segment.index === active ? 1 : 0.32}
                tabIndex={0}
                role="button"
                aria-pressed={segment.index === active}
                aria-label={`${moduleLabel} ${segment.number}: ${modules[segment.index].title}`}
                onClick={() => select(segment.index)}
                onMouseEnter={() => select(segment.index)}
                onKeyDown={(event) => onKey(event, segment.index)}
              />
            ))}
          </g>
          <g aria-hidden="true">
            {segments.map((segment) => (
              <text
                key={`l-${segment.index}`}
                x={segment.labelX}
                y={segment.labelY}
                textAnchor="middle"
                dominantBaseline="central"
                className={styles.dialLabel}
                fill={segment.index === active ? '#FFFFFF' : 'rgba(255,255,255,0.42)'}
                fontWeight={segment.index === active ? 700 : 500}
              >
                {segment.number}
              </text>
            ))}
          </g>
          <g aria-hidden="true" className={styles.dialPointer} style={{ transform: `rotate(${pointerAngle}deg)` }}>
            <circle cx={CENTER} cy={CENTER - R_SEGMENT - 22} r="4" fill={current.color} />
          </g>
          <circle cx={CENTER} cy={CENTER} r="92" fill="rgba(4,12,26,0.62)" stroke="rgba(255,255,255,0.12)" />
          <circle cx={CENTER} cy={CENTER} r="80" fill="none" stroke="rgba(255,255,255,0.08)" strokeDasharray="2 6" />
        </svg>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <span className="text-[10px] sm:text-[11px] font-[600] uppercase tracking-[0.2em] text-white/55">
            {moduleLabel}
          </span>
          <span className="mt-0.5 flex items-baseline gap-1 text-white">
            <span
              key={current.number}
              className={classNames(
                styles.dialNumber,
                'text-[40px] sm:text-[52px] xl:text-[58px] font-[700] leading-none tracking-tight',
              )}
            >
              {current.number}
            </span>
            <span className="text-[13px] sm:text-[15px] font-[500] text-white/45">{`/${modules.length}`}</span>
          </span>
          <span
            className={classNames(
              'mt-2 sm:mt-2.5 rounded-full px-2.5 py-[3px] text-[10px] sm:text-[11px] font-[600] tracking-[0.04em]',
              'transition-colors duration-500',
            )}
            style={{ backgroundColor: current.color + '26', color: current.color }}
          >
            {t('workshop.healthpricing360.hero.dial.day', { n: current.day })}
          </span>
        </div>
      </div>
      <div
        className={classNames(
          'relative mt-4 sm:mt-5 w-full max-w-[440px] min-h-[104px] sm:min-h-[96px] rounded-2xl border border-white/10',
          'bg-white/[0.06] backdrop-blur-sm px-4 py-3.5 sm:px-5 sm:py-4',
        )}
        aria-live="polite"
      >
        <span
          aria-hidden="true"
          className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full transition-colors duration-500"
          style={{ backgroundColor: current.color }}
        />
        <p className="sr-only">{`${currentModule.title}. ${currentModule.scope}`}</p>
        <div aria-hidden="true" className={classNames(styles.dialCaptions, 'grid')}>
          {modules.map((caption, index) => (
            <div key={index} className={classNames(styles.dialCaption, { [styles.isActive]: index === active })}>
              <p className="text-[14px] sm:text-[15px] font-[600] leading-snug text-white">{caption.title}</p>
              <p className="mt-1 text-[12.5px] sm:text-[13px] leading-relaxed text-white/65">{caption.scope}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
