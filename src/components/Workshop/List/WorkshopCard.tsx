import type { AnchorHTMLAttributes } from 'react'
import RouterLink from '@/components/RouterLink'
import { useWorkshopInfo } from '@/composables/useWorkshopInfo'
import type { WorkshopListItem } from '@/composables/useWorkshopList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import WorkshopStatusBadge from './WorkshopStatusBadge'

export interface WorkshopCardProps extends AnchorHTMLAttributes<HTMLElement> {
  workshop: WorkshopListItem
}

const CALENDAR_ICON_OUTLINE =
  'M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-11Z'

export default function WorkshopCard(props: WorkshopCardProps) {
  const { workshop, className, ...attributes } = props
  const { t } = useI18n()
  const { dateLabel, formatLabel } = useWorkshopInfo(workshop)
  const place = [formatLabel, workshop.event.venue].filter(Boolean).join(' · ')
  const Component = workshop.path ? RouterLink : 'div'
  const rootClassName = classNames(
    'group flex h-full flex-col rounded-[22px] border border-[#E4E7EC] bg-white p-6',
    'transition-all duration-300 dark:border-white/10 dark:bg-[#1D2426]',
    workshop.path
      ? classNames(
          'hover:-translate-y-0.5 hover:border-[#1AB24F]/40',
          'hover:shadow-[0_24px_50px_-34px_rgba(7,20,39,0.45)] dark:hover:border-[#3DDC84]/30',
        )
      : '',
    className,
  )

  const content = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <WorkshopStatusBadge status={workshop.status} />
        {workshop.organizer ? (
          <span
            className={classNames(
              'font-mono text-[10.5px] font-[600] uppercase tracking-[0.14em] text-[#98A2B3]',
              'dark:text-[#8A8A8A]',
            )}
          >
            {workshop.organizer}
          </span>
        ) : null}
      </div>

      <h3
        className={classNames(
          'mt-5 text-[19px] sm:text-[20px] font-[700] leading-[1.25] tracking-[-0.01em]',
          'text-[#0B1324] dark:text-white',
        )}
      >
        {workshop.name}
      </h3>
      {workshop.subtitle ? (
        <p
          className={classNames(
            'mt-2 font-mono text-[10.5px] sm:text-[11px] font-[600] uppercase tracking-[0.12em]',
            'leading-[1.6] text-[#138A3D] dark:text-[#5EE38F]',
          )}
        >
          {workshop.subtitle}
        </p>
      ) : null}
      {workshop.summary ? (
        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.65] text-[#475467] dark:text-[#A3A3A3]">
          {workshop.summary}
        </p>
      ) : null}

      <ul
        className={classNames(
          'mt-5 flex flex-col gap-2.5 border-t border-[#F2F4F7] pt-4 text-[13.5px] leading-snug',
          'dark:border-white/10',
        )}
      >
        <li className="flex items-start gap-2.5">
          <svg
            viewBox="0 0 24 24"
            className="mt-px w-4 h-4 shrink-0 text-[#98A2B3] dark:text-[#8A8A8A]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={CALENDAR_ICON_OUTLINE} />
            <path d="M8 3.5V8M16 3.5V8M4 11h16" />
          </svg>
          <span
            className={
              dateLabel ? 'font-[600] text-[#344054] dark:text-white/90' : 'text-[#98A2B3] dark:text-[#8A8A8A]'
            }
          >
            {dateLabel || t('workshop.list.scheduleTba')}
          </span>
        </li>
        {place ? (
          <li className="flex items-start gap-2.5">
            <svg
              viewBox="0 0 24 24"
              className="mt-px w-4 h-4 shrink-0 text-[#98A2B3] dark:text-[#8A8A8A]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
              <path d="M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
            </svg>
            <span className="text-[#475467] dark:text-[#A3A3A3]">{place}</span>
          </li>
        ) : null}
      </ul>

      <div className="mt-auto pt-6">
        {workshop.path ? (
          <span className="inline-flex items-center gap-1.5 text-[14px] font-[600] text-[#138A3D] dark:text-[#5EE38F]">
            {t('workshop.list.viewDetail')}{' '}
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        ) : (
          <span
            className={classNames(
              'font-mono text-[10.5px] font-[600] uppercase tracking-[0.12em] text-[#98A2B3]',
              'dark:text-[#8A8A8A]',
            )}
          >
            {t('workshop.list.detailSoon')}
          </span>
        )}
      </div>
    </>
  )

  return Component === 'div' ? (
    <Component className={rootClassName} {...attributes}>
      {content}
    </Component>
  ) : (
    <Component to={workshop.path!} {...{ discover: 'none' }} className={rootClassName} {...attributes}>
      {content}
    </Component>
  )
}
