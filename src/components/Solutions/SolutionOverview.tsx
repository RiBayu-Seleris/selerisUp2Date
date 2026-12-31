import type { HTMLAttributes } from 'react'
import RouterLink from '@/components/RouterLink'
import SolutionDashboard from '@/components/Solutions/SolutionDashboard'
import type { SolutionStat } from '@/Data/SolutionLists'
import type { SolutionDashboard as DashboardData } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionOverview.module.css'

export interface SolutionOverviewProps extends HTMLAttributes<HTMLElement> {
  slug: string
  stats: SolutionStat[]
  dashboard: DashboardData
}

export default function SolutionOverview(props: SolutionOverviewProps) {
  const { slug, stats, dashboard, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const localizedValues = tm(`solutions.${slug}.showcase.overview.statValues`)
  const statValues = stats.map((stat, index) =>
    Array.isArray(localizedValues) ? rt(localizedValues[index]) : stat.value,
  )

  return (
    <section data-aos="fade-up" className={classNames('px-8 xls:px-8 2xls:px-0', className)} {...attributes}>
      <div className={styles.overviewPanel}>
        <div className={styles.overviewCopy}>
          <p className="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">{t('solutionPage.overview')}</p>
          <h2 className={styles.overviewTitle}>{t(`solutions.${slug}.showcase.overview.title`)}</h2>
          <p className={styles.overviewText}>{t(`solutions.${slug}.showcase.overview.description`)}</p>
          <dl className={styles.overviewStats}>
            {statValues.map((statValue, index) => (
              <div key={index}>
                <dt>{t(`solutions.${slug}.overview.stats.${index}.label`)}</dt>
                <dd>{statValue}</dd>
              </div>
            ))}
          </dl>
          <RouterLink to="/book-a-demo" className={styles.overviewLink} {...{ discover: 'none' }}>
            <span>{t('solutionPage.showcase.bookDemo')}</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </RouterLink>
        </div>
        <SolutionDashboard slug={slug} dashboard={dashboard} />
      </div>
    </section>
  )
}
