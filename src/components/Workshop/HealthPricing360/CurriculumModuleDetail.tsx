import type { ComponentPropsWithRef, CSSProperties } from 'react'
import Transition from '@/components/motion/Transition'
import type { HpModuleType } from '@/composables/useHpModules'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './CurriculumModuleDetail.module.css'

export interface CurriculumModule {
  index: number
  number: string
  title: string
  scope: string
  topics: string[]
  icon: string[]
  type: HpModuleType
  day: number
  session: number
  time: string | null
}

export interface CurriculumModuleDetailProps extends Omit<ComponentPropsWithRef<'div'>, 'onSelect'> {
  module: CurriculumModule
  total: number
  modules: readonly CurriculumModule[]
  compact?: boolean
  onPrev?: () => void
  onNext?: () => void
  onSelect?: (index: number) => void
}

const NS = 'workshop.healthpricing360'

export default function CurriculumModuleDetail(props: CurriculumModuleDetailProps) {
  const { module, total, modules, compact = false, onPrev, onNext, onSelect, className, ...attributes } = props
  const { t } = useI18n()
  const accent = module.day === 1 ? '#3DDC84' : '#4AA8FF'

  const segmentStyle = (segment: CurriculumModule): CSSProperties => {
    const color = segment.day === 1 ? '#3DDC84' : '#4AA8FF'
    if (segment.index === module.index) return { backgroundColor: color, boxShadow: `0 0 14px ${color}` }
    return {
      backgroundColor: color,
      opacity: segment.index < module.index ? 0.45 : 0.14,
    }
  }

  return (
    <div
      className={classNames(
        styles.cmPanel,
        'relative isolate overflow-hidden text-white',
        compact ? 'rounded-[18px] p-5' : 'rounded-[28px] p-7 sm:p-9 xl:p-10 min-h-[520px] flex flex-col',
        className,
      )}
      {...attributes}
    >
      <div
        aria-hidden="true"
        className={classNames(
          'absolute -z-10 -right-20 -top-24 w-80 h-80 rounded-full blur-[100px] opacity-40 transition-colors',
          'duration-700',
        )}
        style={{ backgroundColor: accent }}
      />
      <Transition name="cm-fade" classes={styles}>
        {!compact ? (
          <span
            key={module.number}
            aria-hidden="true"
            className={classNames(
              styles.cmWatermark,
              'pointer-events-none absolute -right-3 -top-8 select-none font-[700] leading-none tracking-[-0.06em]',
            )}
          >
            {module.number}
          </span>
        ) : null}
      </Transition>

      <div className={classNames(styles.cmStack, 'relative grid')}>
        <Transition name="cm-swap" classes={styles}>
          <div key={module.index} className="relative flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-1 font-mono text-[10.5px] font-[600] uppercase tracking-[0.12em]"
                style={{ backgroundColor: accent + '22', color: accent }}
              >
                {t(`${NS}.curriculum.sessionOf`, { day: module.day, n: module.session })}
                {module.time ? ` · ${module.time}` : null}
              </span>
              {module.type !== 'lecture' ? (
                <span
                  className={classNames(
                    'rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10.5px] font-[700] uppercase',
                    'tracking-[0.08em] text-white',
                  )}
                >
                  {t(`${NS}.curriculum.types.${module.type}`)}
                </span>
              ) : null}
              <span className="ml-auto font-mono text-[11px] font-[500] uppercase tracking-[0.12em] text-white/45">
                {t(`${NS}.curriculum.position`, { n: module.number, total })}
              </span>
            </div>

            <div className={classNames('flex items-start gap-4', compact ? 'mt-4' : 'mt-6')}>
              {!compact ? (
                <span
                  className={classNames(
                    'shrink-0 inline-flex w-14 h-14 items-center justify-center rounded-2xl border border-white/10',
                    'bg-white/[0.06]',
                  )}
                  style={{ color: accent }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {module.icon.map((path, index) => (
                      <path key={index} d={path} />
                    ))}
                  </svg>
                </span>
              ) : null}
              <h3
                className={classNames(
                  'font-[700] leading-[1.25] tracking-[-0.015em]',
                  compact ? 'text-[18px]' : 'text-[22px] sm:text-[26px] xl:text-[28px]',
                )}
              >
                {module.title}
              </h3>
            </div>

            <p
              className={classNames(
                'font-mono text-[10.5px] font-[600] uppercase tracking-[0.16em] text-white/45',
                compact ? 'mt-4' : 'mt-7',
              )}
            >
              {t(`${NS}.curriculum.scope`)}
            </p>
            <p
              className={classNames(
                'mt-2 leading-[1.7] text-white/80',
                compact ? 'text-[14px]' : 'text-[15.5px] sm:text-[17px]',
              )}
            >
              {module.scope}
            </p>

            <p
              className={classNames(
                'font-mono text-[10.5px] font-[600] uppercase tracking-[0.16em] text-white/45',
                compact ? 'mt-4' : 'mt-6',
              )}
            >
              {t(`${NS}.curriculum.topics`)}
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {module.topics.map((topic) => (
                <li
                  key={topic}
                  className={classNames(
                    'inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1.5',
                    'text-[12.5px] sm:text-[13px] font-[500] text-white/85',
                  )}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                  {` ${topic}`}
                </li>
              ))}
            </ul>
          </div>
        </Transition>
      </div>

      {!compact ? (
        <div className="mt-auto pt-10">
          <ol className="flex gap-1.5">
            {modules.map((segment) => (
              <li key={segment.index} className="flex-1">
                <button
                  type="button"
                  aria-label={`${t(`${NS}.curriculum.module`)} ${segment.number}: ${segment.title}`}
                  aria-current={segment.index === module.index ? 'step' : undefined}
                  className="block h-1.5 w-full rounded-full transition-all duration-500 hover:!opacity-100"
                  style={segmentStyle(segment)}
                  onClick={() => onSelect?.(segment.index)}
                />
              </li>
            ))}
          </ol>
          <div className="mt-2.5 flex justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">
            <span>{t(`${NS}.hero.dial.day`, { n: 1 })}</span>
            <span>{t(`${NS}.hero.dial.day`, { n: 2 })}</span>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              className={classNames(
                'inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 px-4 text-[13.5px] font-[600]',
                'text-white/85 transition-colors hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent',
              )}
              disabled={module.index === 0}
              onClick={() => onPrev?.()}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {` ${t(`${NS}.curriculum.prev`)}`}
            </button>
            <button
              type="button"
              className={classNames(
                'inline-flex h-11 items-center gap-2 rounded-xl px-4 text-[13.5px] font-[700] text-[#041B12]',
                'transition-transform active:scale-[0.97] disabled:opacity-30',
              )}
              style={{ backgroundColor: accent }}
              disabled={module.index === total - 1}
              onClick={() => onNext?.()}
            >
              {`${t(`${NS}.curriculum.next`)} `}
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
