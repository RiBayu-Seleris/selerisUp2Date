import type { HTMLAttributes } from 'react'
import WorkshopCard from '@/components/Workshop/List/WorkshopCard'
import type { WorkshopListItem, WorkshopListState } from '@/composables/useWorkshopList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface WorkshopResultsProps extends HTMLAttributes<HTMLElement> {
  state: WorkshopListState
  workshops: WorkshopListItem[]
  itemCount: number
  isFiltering: boolean
  reload: () => void
  resetFilters: () => void
}

const NS = 'workshop.list'
const GRID_CLASS = 'mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5'
const PANEL_CLASS = classNames(
  'mt-6 flex flex-col items-center rounded-[22px] border border-dashed border-[#D0D5DD]',
  'px-6 py-12 text-center dark:border-white/15',
)
const BUTTON_CLASS = classNames(
  'mt-5 inline-flex h-11 items-center rounded-xl bg-[#071427] px-5 text-[14px] font-[600]',
  'text-white transition-colors hover:bg-[#0A1B36] dark:bg-[#1AB24F]',
  'dark:hover:bg-[#16A046]',
)

const SOCIALS = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/seleris-meditekno-internasional-smi/posts/?feedView=all',
  },
  { name: 'Instagram', url: 'https://www.instagram.com/selerisindonesia/' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@selerisindonesia?lang=id-ID' },
]

const CALENDAR_ICON_OUTLINE =
  'M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-11Z'

export default function WorkshopResults(props: WorkshopResultsProps) {
  const { state, workshops, itemCount, isFiltering, reload, resetFilters, className, ...attributes } = props
  const { t } = useI18n()

  if (state === 'loading') {
    return (
      <ul key="loading" aria-hidden="true" className={classNames(GRID_CLASS, className)} {...attributes}>
        {[1, 2, 3].map((number) => (
          <li
            key={number}
            className={classNames(
              'h-[300px] animate-pulse rounded-[22px] border border-[#E4E7EC] bg-white',
              'motion-reduce:animate-none dark:border-white/10 dark:bg-[#1D2426]',
            )}
          />
        ))}
      </ul>
    )
  }

  if (state === 'error') {
    return (
      <div key="error" className={classNames(PANEL_CLASS, className)} {...attributes}>
        <p className="text-[16px] font-[700] text-[#0B1324] dark:text-white">{t(`${NS}.error.title`)}</p>
        <button type="button" className={BUTTON_CLASS} onClick={reload}>
          {t(`${NS}.error.retry`)}
        </button>
      </div>
    )
  }

  if (workshops.length) {
    return (
      <ul key="results" className={classNames(GRID_CLASS, className)} {...attributes}>
        {workshops.map((workshop) => (
          <li key={workshop.slug}>
            <WorkshopCard workshop={workshop} />
          </li>
        ))}
      </ul>
    )
  }

  if (isFiltering) {
    return (
      <div key="no-result" className={classNames(PANEL_CLASS, className)} {...attributes}>
        <p className="text-[16px] font-[700] text-[#0B1324] dark:text-white">{t(`${NS}.filter.noResult`)}</p>
        <p className="mt-2 max-w-[420px] text-[14px] leading-[1.65] text-[#475467] dark:text-[#A3A3A3]">
          {t(`${NS}.filter.noResultHint`)}
        </p>
        <button type="button" className={BUTTON_CLASS} onClick={resetFilters}>
          {t(`${NS}.filter.reset`)}
        </button>
      </div>
    )
  }

  return (
    <div key="empty" className={classNames(PANEL_CLASS, className)} {...attributes}>
      <span
        className={classNames(
          'inline-flex w-12 h-12 items-center justify-center rounded-2xl bg-[#1AB24F]/10',
          'text-[#138A3D] dark:text-[#5EE38F]',
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d={CALENDAR_ICON_OUTLINE} />
          <path d="M8 3.5V8M16 3.5V8M4 11h16M12 14v4M10 16h4" />
        </svg>
      </span>
      <p className="mt-4 text-[16px] sm:text-[17px] font-[700] text-[#0B1324] dark:text-white">
        {itemCount ? t(`${NS}.next.title`) : t(`${NS}.empty.title`)}
      </p>
      <p className="mt-2 max-w-[440px] text-[14px] leading-[1.65] text-[#475467] dark:text-[#A3A3A3]">
        {itemCount ? t(`${NS}.next.desc`) : t(`${NS}.empty.desc`)}
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
        {SOCIALS.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={classNames(
                'inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E4E7EC] bg-white',
                'px-4 py-2.5 text-[14px] font-[600] text-[#0B1324] transition-colors',
                'hover:border-[#1AB24F]/50 hover:text-[#138A3D] dark:border-white/10 dark:bg-[#1D2426]',
                'dark:text-white dark:hover:border-[#3DDC84]/40 dark:hover:text-[#5EE38F]',
              )}
            >
              {social.name}{' '}
              <svg
                viewBox="0 0 24 24"
                className="w-3.5 h-3.5 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
