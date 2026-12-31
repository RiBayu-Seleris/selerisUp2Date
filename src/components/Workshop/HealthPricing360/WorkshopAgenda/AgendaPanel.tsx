import type { ComponentPropsWithRef } from 'react'
import type { HpModuleType } from '@/composables/useHpModules'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from '../WorkshopAgenda.module.css'

interface AgendaSession {
  n: number
  time: string | null
  title: string
  scope: string
  module: string
  type: HpModuleType
}

interface LearningMethod {
  label: string
  icon: string[]
}

export interface AgendaDay {
  day: number
  title: string
  summary: string
  date: string | null
  from: string
  to: string
  sessions: AgendaSession[]
}

export interface AgendaPanelProps extends ComponentPropsWithRef<'div'> {
  panel: AgendaDay
  methods: LearningMethod[]
  active: boolean
}

const NS = 'workshop.healthpricing360'

export default function AgendaPanel(props: AgendaPanelProps) {
  const { panel, methods, active, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div
      id={`agenda-panel-${panel.day}`}
      role="tabpanel"
      aria-labelledby={`agenda-tab-${panel.day}`}
      className={classNames(
        styles.agPanel,
        'grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6',
        { [styles.isActive]: active },
        className,
      )}
      {...attributes}
    >
      <aside
        className={classNames(
          styles.agOverview,
          'relative isolate overflow-hidden lg:col-span-4 rounded-[24px] p-6 sm:p-7 text-white self-start',
        )}
      >
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -right-16 -top-16 w-56 h-56 rounded-full blur-[80px]',
            panel.day === 1 ? 'bg-[#1AB24F]/35' : 'bg-[#0071E7]/40',
          )}
        />
        <p
          className={classNames(
            'font-mono text-[11px] font-[600] uppercase tracking-[0.16em]',
            panel.day === 1 ? 'text-[#3DDC84]' : 'text-[#4AA8FF]',
          )}
        >
          {t(`${NS}.agenda.overviewTitle`)}
        </p>
        <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-white/85">{panel.summary}</p>
        <p className="sm:hidden mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">
          {panel.date || t(`${NS}.agenda.dateTba`)}
        </p>
        <div className="mt-6 border-t border-white/10 pt-5">
          <ul className="flex flex-col gap-3">
            {methods.map((method) => (
              <li key={method.label} className="flex items-center gap-3 text-[13.5px] font-[500] text-white/85">
                <span
                  className={classNames(
                    'inline-flex w-8 h-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.08]',
                    panel.day === 1 ? 'text-[#3DDC84]' : 'text-[#4AA8FF]',
                  )}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {method.icon.map((path, index) => (
                      <path key={index} d={path} />
                    ))}
                  </svg>
                </span>{' '}
                {method.label}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <ol className="relative lg:col-span-8">
        <span
          aria-hidden="true"
          className={classNames(
            'absolute left-[19px] sm:left-[111px] top-6 bottom-6 w-px bg-gradient-to-b',
            panel.day === 1
              ? 'from-[#1AB24F]/50 via-[#1AB24F]/20 to-transparent'
              : 'from-[#0071E7]/50 via-[#0071E7]/20 to-transparent',
          )}
        />
        {panel.sessions.map((session) => (
          <li key={session.n} className="relative flex items-stretch gap-4 sm:gap-0 pb-3 last:pb-0">
            <div className="hidden sm:flex w-[92px] shrink-0 flex-col items-end pr-5 pt-5 text-right">
              <span className="font-mono text-[12.5px] font-[700] text-[#0B1324] dark:text-white">
                {session.time || t(`${NS}.agenda.session`, { n: session.n })}
              </span>
              {!session.time ? (
                <span className="mt-1 text-[11px] leading-tight text-[#98A2B3]">{t(`${NS}.agenda.timeTba`)}</span>
              ) : null}
            </div>

            <span
              className={classNames(
                'relative z-10 mt-4 sm:mt-5 shrink-0 flex w-10 h-10 sm:w-10 sm:h-10 items-center',
                'justify-center rounded-full border-4 border-[#F9FAFB] font-mono text-[11.5px]',
                'font-[700] text-white dark:border-[#17181A]',
                session.type === 'handsOn' ? 'bg-[#0071E7]' : panel.day === 1 ? 'bg-[#1AB24F]' : 'bg-[#0B2D5C]',
              )}
            >
              {session.module}
            </span>

            <div
              className={classNames(
                'min-w-0 flex-1 sm:ml-4 rounded-[18px] border p-4 sm:p-5 transition-colors',
                session.type === 'handsOn'
                  ? 'border-[#0071E7]/30 bg-gradient-to-br from-[#0071E7]/[0.07] to-white dark:to-[#1D2426]'
                  : 'border-[#E4E7EC] bg-white hover:border-[#D0D5DD] dark:border-white/10 dark:bg-[#1D2426]',
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="sm:hidden font-mono text-[11px] font-[700] text-[#0B1324] dark:text-white">
                  {session.time || t(`${NS}.agenda.session`, { n: session.n })}
                </span>
                <span
                  className={classNames(
                    'rounded-full px-2 py-0.5 font-mono text-[10px] font-[700] uppercase tracking-[0.1em]',
                    session.type === 'handsOn'
                      ? 'bg-[#0071E7] text-white'
                      : session.type === 'simulation'
                        ? 'bg-[#071427] text-[#3DDC84] dark:bg-white/10'
                        : 'bg-[#F2F4F7] text-[#475467] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                  )}
                >
                  {t(`${NS}.curriculum.types.${session.type}`)}
                </span>
              </div>
              <p className="mt-2 text-[15.5px] sm:text-[17px] font-[600] leading-[1.35] text-[#0B1324] dark:text-white">
                {session.title}
              </p>
              <p className="mt-1.5 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#667085] dark:text-[#A3A3A3]">
                {session.scope}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
