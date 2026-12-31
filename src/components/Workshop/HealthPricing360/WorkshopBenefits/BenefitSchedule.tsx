import type { ComponentPropsWithRef } from 'react'
import { useHpDays } from '@/composables/useHpDays'
import { useWorkshopInfo } from '@/composables/useWorkshopInfo'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from '../WorkshopBenefits.module.css'

interface BenefitScheduleItem {
  title: string
  desc: string
}

export interface BenefitScheduleProps extends ComponentPropsWithRef<'article'> {
  workshop: Workshop
  item: BenefitScheduleItem
}

const NS = 'workshop.healthpricing360'

export default function BenefitSchedule(props: BenefitScheduleProps) {
  const { workshop, item, className, ...attributes } = props
  const { t } = useI18n()
  const { dateLabel } = useWorkshopInfo(workshop)
  const hpDays = useHpDays(workshop)
  const days = workshop.agenda.map((day) => {
    const numbers = day.sessions.map((session) => session.module)
    return {
      day: day.day,
      title: hpDays.title(day.day),
      sessions: day.sessions.length,
      from: String(Math.min(...numbers)).padStart(2, '0'),
      to: String(Math.max(...numbers)).padStart(2, '0'),
    }
  })

  return (
    <article
      data-aos="fade-up"
      className={classNames(styles.bnCard, 'md:col-span-2 lg:col-span-4 flex flex-col', className)}
      {...attributes}
    >
      <div className="grid grid-cols-2 gap-3 p-5 sm:p-6 pb-0 sm:pb-0">
        {days.map((day) => (
          <div
            key={day.day}
            className={classNames(
              'rounded-2xl border p-4 sm:p-5',
              day.day === 1 ? 'border-[#1AB24F]/20 bg-[#1AB24F]/[0.06]' : 'border-[#0071E7]/20 bg-[#0071E7]/[0.05]',
            )}
          >
            <span
              className={classNames(
                'rounded-md px-2 py-0.5 font-mono text-[10.5px] font-[700] uppercase tracking-[0.12em] text-white',
                day.day === 1 ? 'bg-[#1AB24F]' : 'bg-[#0071E7]',
              )}
            >
              {t(`${NS}.benefits.illus.day`, { n: day.day })}
            </span>
            <p className="mt-3 text-[13px] sm:text-[14.5px] font-[600] leading-snug text-[#0B1324] dark:text-white">
              {day.title}
            </p>
            <div className="mt-4 flex gap-1">
              {Array.from({ length: day.sessions }, (_, index) => index + 1).map((sessionNumber) => (
                <span
                  key={sessionNumber}
                  className={classNames('h-1.5 flex-1 rounded-full', day.day === 1 ? 'bg-[#1AB24F]' : 'bg-[#0071E7]')}
                  style={{ opacity: 0.35 + sessionNumber * 0.13 }}
                />
              ))}
            </div>
            <p className="mt-2 font-mono text-[10.5px] sm:text-[11px] text-[#667085] dark:text-[#A3A3A3]">
              {t(`${NS}.curriculum.dayRange`, { from: day.from, to: day.to })}
            </p>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-end p-5 sm:p-6">
        <p className="font-mono text-[11px] font-[600] uppercase tracking-[0.12em] text-[#98A2B3]">
          {dateLabel || t('workshop.healthpricing360.popup.scheduleTba')}
        </p>
        <h3 className={classNames(styles.bnTitle, 'mt-2')}>{item.title}</h3>
        <p className={styles.bnDesc}>{item.desc}</p>
      </div>
    </article>
  )
}
