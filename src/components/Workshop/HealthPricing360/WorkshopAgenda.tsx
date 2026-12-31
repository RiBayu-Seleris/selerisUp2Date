import { useState } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useHpDays } from '@/composables/useHpDays'
import { useHpModules } from '@/composables/useHpModules'
import type { HpModuleType } from '@/composables/useHpModules'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import AgendaPanel from './WorkshopAgenda/AgendaPanel'
import type { AgendaDay } from './WorkshopAgenda/AgendaPanel'
import WorkshopEyebrow from './WorkshopEyebrow'
import styles from './WorkshopAgenda.module.css'

export interface WorkshopAgendaProps extends ComponentPropsWithRef<'section'> {
  workshop: Workshop
}

const NS = 'workshop.healthpricing360'

const METHOD_ICONS = [
  ['M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5v-13Z', 'M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5'],
  [
    'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5Z',
    'M14 3v5h5',
    'M8.5 13h7M8.5 16.5h5',
  ],
  ['M4 7h9', 'M17 7h3', 'M15 5v4', 'M4 12h3', 'M11 12h9', 'M9 10v4', 'M4 17h11', 'M19 17h1', 'M17 15v4'],
]

const tone = (day: number) =>
  day === 1
    ? {
        ring: 'border-[#1AB24F] bg-[#1AB24F]/[0.06] shadow-[0_18px_40px_-28px_rgba(26,178,79,0.9)]',
        chip: 'bg-[#1AB24F] text-white',
      }
    : {
        ring: 'border-[#0071E7] bg-[#0071E7]/[0.05] shadow-[0_18px_40px_-28px_rgba(0,113,231,0.9)]',
        chip: 'bg-[#0071E7] text-white',
      }

export default function WorkshopAgenda(props: WorkshopAgendaProps) {
  const { workshop, className, ...attributes } = props
  const { t, tm, rt, locale } = useI18n()
  const content = useWorkshopContent(workshop)
  const hpModules = useHpModules(workshop)
  const hpDays = useHpDays(workshop)
  const [activeDay, setActiveDay] = useState(1)

  const methods = content.list('learningMethods', `${NS}.agenda.methods`).map((label, index) => ({
    label,
    icon: METHOD_ICONS[index % METHOD_ICONS.length],
  }))

  const dayDate = (dayNumber: number): string | null => {
    const start = workshop.event.startDate
    if (!start) return null
    const [year, month, day] = String(start).split('-').map(Number)
    if (!year || !month || !day) return null
    const date = new Date(year, month - 1, day + dayNumber - 1)
    return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date)
  }

  const typeOf = (moduleNumber: number): HpModuleType => {
    if (moduleNumber === workshop.handsOnModule) return 'handsOn'
    if (moduleNumber === workshop.handsOnModule + 1) return 'simulation'
    return 'lecture'
  }

  const sessions = tm<string[]>(`${NS}.agenda.sessions`).map((message) => rt(message))
  const fromSentris = (workshop.modules || []).length > 0
  const byNumber = new Map(hpModules.map((module) => [module.number, module]))
  const titleOf = (moduleNumber: number) =>
    (fromSentris && byNumber.get(moduleNumber)?.title) ||
    sessions[moduleNumber - 1] ||
    byNumber.get(moduleNumber)?.title ||
    ''

  const days: AgendaDay[] = workshop.agenda.map((day) => {
    const numbers = day.sessions.map((session) => session.module)
    return {
      day: day.day,
      title: hpDays.title(day.day),
      summary: hpDays.summary(day.day),
      date: dayDate(day.day),
      from: String(Math.min(...numbers)).padStart(2, '0'),
      to: String(Math.max(...numbers)).padStart(2, '0'),
      sessions: day.sessions.map((session, index) => ({
        n: index + 1,
        time: session.time,
        title: titleOf(session.module),
        scope: byNumber.get(session.module)?.scope || '',
        module: String(session.module).padStart(2, '0'),
        type: byNumber.get(session.module)?.type || typeOf(session.module),
      })),
    }
  })
  const current = days.find((day) => day.day === activeDay) || days[0]

  return (
    <section
      id="agenda"
      className={classNames('relative w-full px-4 sm:px-8 mt-20 lg:mt-32 scroll-mt-24', className)}
      {...attributes}
    >
      <div data-aos="fade-up" className="mx-auto max-w-[820px] text-center flex flex-col items-center">
        <WorkshopEyebrow index="03" label={t(`${NS}.agenda.eyebrow`)} />
        <h2
          className={classNames(
            'mt-6 text-[26px] sm:text-[34px] xl:text-[44px] font-[700] leading-[1.15]',
            'tracking-[-0.02em] text-[#0B1324] dark:text-white',
          )}
        >
          {content.text('agendaTitle', `${NS}.agenda.title`)}
        </h2>
        <p className="mt-4 text-[14.5px] sm:text-[16px] text-[#475467] dark:text-[#A3A3A3]">
          {t(`${NS}.agenda.format`)}
        </p>
      </div>

      <div
        data-aos="fade-up"
        role="tablist"
        aria-label={t(`${NS}.agenda.eyebrow`)}
        className="mx-auto mt-10 grid max-w-[1100px] grid-cols-2 gap-3 sm:gap-4"
      >
        {days.map((day) => (
          <button
            id={`agenda-tab-${day.day}`}
            key={day.day}
            type="button"
            role="tab"
            aria-selected={activeDay === day.day}
            aria-controls={`agenda-panel-${day.day}`}
            className={classNames(
              'group relative overflow-hidden rounded-[20px] border-2 p-4 sm:p-6 text-left transition-all duration-300',
              activeDay === day.day
                ? tone(day.day).ring
                : classNames(
                    'border-[#E4E7EC] bg-white hover:border-[#D0D5DD] dark:border-white/10 dark:bg-[#1D2426]',
                    'dark:hover:border-white/20',
                  ),
            )}
            onClick={() => setActiveDay(day.day)}
          >
            <span
              aria-hidden="true"
              className={classNames(
                'pointer-events-none absolute -right-2 -top-6 font-[700] leading-none tracking-[-0.06em]',
                'text-[96px] sm:text-[128px] transition-colors',
                activeDay === day.day
                  ? day.day === 1
                    ? 'text-[#1AB24F]/[0.09]'
                    : 'text-[#0071E7]/[0.09]'
                  : 'text-[#0B1324]/[0.04] dark:text-white/[0.04]',
              )}
            >
              0{day.day}
            </span>
            <span className="relative flex flex-wrap items-center gap-2">
              <span
                className={classNames(
                  'rounded-md px-2 py-0.5 font-mono text-[10.5px] sm:text-[11px] font-[700] uppercase',
                  'tracking-[0.12em]',
                  activeDay === day.day
                    ? tone(day.day).chip
                    : 'bg-[#F2F4F7] text-[#475467] dark:bg-white/[0.06] dark:text-[#C9C9C9]',
                )}
              >
                {t(`${NS}.hero.dial.day`, { n: day.day })}
              </span>
              <span
                className={classNames(
                  'hidden sm:inline font-mono text-[11px] font-[500] uppercase tracking-[0.1em]',
                  'text-[#98A2B3]',
                )}
              >
                {day.date || t(`${NS}.agenda.dateTba`)}
              </span>
            </span>
            <span
              className={classNames(
                'relative mt-3 block text-[14.5px] sm:text-[18px] xl:text-[20px] font-[700]',
                'leading-[1.3] text-[#0B1324] dark:text-white',
              )}
            >
              {day.title}
            </span>
            <span
              className={classNames(
                'relative mt-2 block font-mono text-[11px] sm:text-[12px] font-[500] text-[#667085]',
                'dark:text-[#A3A3A3]',
              )}
            >
              {t(`${NS}.agenda.dayModules`, { from: day.from, to: day.to, n: day.sessions.length })}
            </span>
          </button>
        ))}
      </div>

      <div className={classNames(styles.agStack, 'mx-auto mt-6 grid max-w-[1100px]')}>
        {days.map((panel) => (
          <AgendaPanel key={panel.day} panel={panel} methods={methods} active={panel.day === current.day} />
        ))}
      </div>
    </section>
  )
}
