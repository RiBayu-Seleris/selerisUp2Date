import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { HTMLAttributes, Ref } from 'react'
import RouterLink from '@/components/RouterLink'
import WorkshopEyebrow from '@/components/Workshop/HealthPricing360/WorkshopEyebrow'
import WorkshopFeatured from '@/components/Workshop/List/WorkshopFeatured'
import type { WorkshopFeaturedProps } from '@/components/Workshop/List/WorkshopFeatured'
import { usePageMeta } from '@/composables/usePageMeta'
import { useWorkshopList } from '@/composables/useWorkshopList'
import type { WorkshopListItem } from '@/composables/useWorkshopList'
import { WORKSHOP_LIST_PATH } from '@/Data/workshops'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import type { WorkshopStatus } from '@/utils/workshopStatus'
import WorkshopResults from './Workshops/WorkshopResults'

export interface WorkshopsProps extends HTMLAttributes<HTMLDivElement> {
  ref?: Ref<HTMLDivElement>
}

type StatusFilter = 'all' | WorkshopStatus

const NS = 'workshop.list'
const FILTER_MIN = 4
const STATUS_FILTERS: WorkshopStatus[] = ['open', 'full', 'closed', 'past']

export default function Workshops(props: WorkshopsProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()
  const { items, state, reload } = useWorkshopList()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')

  const keyword = query.trim().toLowerCase()
  const isFiltering = keyword !== '' || statusFilter !== 'all'
  const featured =
    items.find((item): item is WorkshopFeaturedProps['workshop'] =>
      Boolean(item.featured && item.path && item.status !== 'past'),
    ) ||
    items.find((item): item is WorkshopFeaturedProps['workshop'] => Boolean(item.path && item.status === 'open')) ||
    null
  const others = items.filter((item) => item.slug !== featured?.slug)
  const showDirectory = state === 'ready' && others.length > 0
  const showFilters = items.length >= FILTER_MIN
  const statusOptions = useMemo<StatusFilter[]>(
    () => ['all', ...STATUS_FILTERS.filter((status) => items.some((item) => item.status === status))],
    [items],
  )
  const previousOptions = useRef(statusOptions)
  const previousShowFilters = useRef(showFilters)
  const resetFilters = useCallback(() => {
    setQuery('')
    setStatusFilter('all')
  }, [])

  useEffect(() => {
    if (statusOptions === previousOptions.current) return
    previousOptions.current = statusOptions
    setStatusFilter((current) => (statusOptions.includes(current) ? current : 'all'))
  }, [statusOptions])

  useEffect(() => {
    const wasShowingFilters = previousShowFilters.current
    previousShowFilters.current = showFilters
    if (wasShowingFilters && !showFilters) {
      setQuery('')
      setStatusFilter('all')
    }
  }, [showFilters])

  const matches = (item: WorkshopListItem): boolean => {
    if (statusFilter !== 'all' && item.status !== statusFilter) return false
    if (!keyword) return true
    return [item.name, item.subtitle, item.summary, item.organizer].join(' ').toLowerCase().includes(keyword)
  }
  const results = isFiltering ? items.filter(matches) : others

  usePageMeta({ title: t(`${NS}.seo.title`), description: t(`${NS}.seo.description`), path: WORKSHOP_LIST_PATH })

  return (
    <div className={classNames('relative w-full pb-8', className)} {...attributes}>
      <section className="relative w-full px-4 sm:px-8 pt-[92px] md:pt-[100px] xl:pt-[108px]">
        <nav
          aria-label={t(`${NS}.breadcrumb.workshops`)}
          className={classNames(
            'flex flex-wrap items-center gap-x-2 gap-y-1 px-1 font-mono text-[11px] sm:text-[12px]',
            'font-[500] uppercase tracking-[0.08em] text-[#667085] dark:text-[#A3A3A3]',
          )}
        >
          <RouterLink
            to="/"
            {...{ discover: 'none' }}
            className="transition-colors hover:text-[#138A3D] dark:hover:text-[#5EE38F]"
          >
            {t(`${NS}.breadcrumb.home`)}
          </RouterLink>
          <span aria-hidden="true" className="text-[#D0D5DD] dark:text-white/20">
            /
          </span>
          <span>{t(`${NS}.breadcrumb.resources`)}</span>
          <span aria-hidden="true" className="text-[#D0D5DD] dark:text-white/20">
            /
          </span>
          <span aria-current="page" className="font-[700] text-[#138A3D] dark:text-[#5EE38F]">
            {t(`${NS}.breadcrumb.workshops`)}
          </span>
        </nav>

        <div data-aos="fade-up" className="mt-8 sm:mt-10 max-w-[860px] px-1">
          <WorkshopEyebrow index="01" label={t(`${NS}.eyebrow`)} />
          <h1
            className={classNames(
              'mt-6 text-[32px] sm:text-[46px] xl:text-[58px] font-[700] leading-[1.05]',
              'tracking-[-0.03em] text-[#0B1324] dark:text-white',
            )}
          >
            {t(`${NS}.title`)}{' '}
            <span
              className={classNames(
                'bg-gradient-to-r from-[#1AB24F] via-[#16A046] to-[#0071E7] bg-clip-text',
                'text-transparent dark:from-[#5EE38F] dark:via-[#3DDC84] dark:to-[#4AA8FF]',
              )}
            >
              {t(`${NS}.titleAccent`)}
            </span>
          </h1>
          <p className="mt-5 max-w-[640px] text-[15px] sm:text-[17px] leading-[1.7] text-[#475467] dark:text-[#A3A3A3]">
            {t(`${NS}.lead`)}
          </p>
        </div>
      </section>

      {featured ? (
        <section
          className="relative w-full px-4 sm:px-8 mt-10 lg:mt-14"
          style={{ display: isFiltering ? 'none' : undefined }}
        >
          <div data-aos="fade-up">
            <WorkshopFeatured workshop={featured} />
          </div>
        </section>
      ) : null}

      <section
        className={classNames(
          'relative w-full px-4 sm:px-8',
          featured && !showDirectory ? 'mt-10 lg:mt-14' : 'mt-20 lg:mt-28',
        )}
      >
        {showDirectory ? (
          <div className="max-w-[860px] px-1">
            <WorkshopEyebrow
              index="02"
              label={featured ? t(`${NS}.directory.eyebrow`) : t(`${NS}.directory.allEyebrow`)}
            />
            <h2
              className={classNames(
                'mt-6 text-[26px] sm:text-[34px] xl:text-[42px] font-[700] leading-[1.15]',
                'tracking-[-0.02em] text-[#0B1324] dark:text-white',
              )}
            >
              {featured ? t(`${NS}.directory.title`) : t(`${NS}.directory.allTitle`)}
            </h2>
            <p
              className={classNames(
                'mt-4 max-w-[640px] text-[15px] sm:text-[16px] leading-[1.7] text-[#475467]',
                'dark:text-[#A3A3A3]',
              )}
            >
              {t(`${NS}.directory.desc`)}
            </p>
          </div>
        ) : null}

        {showFilters && state === 'ready' ? (
          <div
            className={classNames(
              'mt-8 rounded-[22px] border border-[#E4E7EC] bg-white p-3 sm:p-4 dark:border-white/10',
              'dark:bg-[#1D2426]',
            )}
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <label className="relative block flex-1 md:max-w-[420px]">
                <span className="sr-only">{t(`${NS}.filter.search`)}</span>
                <svg
                  viewBox="0 0 24 24"
                  className="pointer-events-none absolute left-4 top-1/2 w-4 h-4 -translate-y-1/2 text-[#98A2B3]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4" />
                </svg>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.currentTarget.value)}
                  type="search"
                  placeholder={t(`${NS}.filter.searchPh`)}
                  className={classNames(
                    'h-11 w-full rounded-xl border border-[#E4E7EC] bg-[#F9FAFB] pl-11 pr-4 text-[14px]',
                    'text-[#0B1324] outline-none transition placeholder:text-[#98A2B3]',
                    'focus:border-[#1AB24F]/60 focus:bg-white focus:ring-4 focus:ring-[#1AB24F]/10',
                    'dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:bg-white/[0.07]',
                  )}
                />
              </label>
              <div role="group" aria-label={t(`${NS}.filter.status`)} className="flex flex-wrap gap-1.5 md:ml-auto">
                {statusOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={statusFilter === option}
                    className={classNames(
                      'rounded-xl px-3.5 py-2 text-[13px] font-[600] transition-colors',
                      statusFilter === option
                        ? 'bg-[#071427] text-white dark:bg-[#1AB24F]'
                        : 'text-[#475467] hover:bg-[#F2F4F7] dark:text-[#A3A3A3] dark:hover:bg-white/5',
                    )}
                    onClick={() => setStatusFilter(option)}
                  >
                    {option === 'all' ? t(`${NS}.filter.all`) : t(`${NS}.status.${option}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}

        {isFiltering ? (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-[13.5px] font-[600] text-[#475467] dark:text-[#A3A3A3]">
              {t(`${NS}.filter.count`, { n: results.length, total: items.length })}
            </p>
            <button
              type="button"
              className="text-[13px] font-[600] text-[#138A3D] hover:underline dark:text-[#5EE38F]"
              onClick={resetFilters}
            >
              {t(`${NS}.filter.reset`)}
            </button>
          </div>
        ) : null}

        <WorkshopResults
          state={state}
          workshops={results}
          itemCount={items.length}
          isFiltering={isFiltering}
          reload={reload}
          resetFilters={resetFilters}
        />
      </section>
    </div>
  )
}
