import { useRef, useState } from 'react'
import type { HTMLAttributes } from 'react'
import DashboardReadings from '@/components/Solutions/Dashboard/DashboardReadings'
import DashboardSubject from '@/components/Solutions/Dashboard/DashboardSubject'
import DashboardSummary from '@/components/Solutions/Dashboard/DashboardSummary'
import { useDashboardReveal } from '@/composables/useDashboardReveal'
import type { SolutionDashboard as DashboardData } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionDashboard.module.css'

export interface SolutionDashboardProps extends HTMLAttributes<HTMLDivElement> {
  slug: string
  dashboard: DashboardData
}

export default function SolutionDashboard(props: SolutionDashboardProps) {
  const { slug, dashboard, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const dashboardRef = useRef<HTMLDivElement>(null)
  const textKey = `solutions.${slug}.showcase.dashboard`
  const actions = tm<string[]>(`${textKey}.actions`).map((action) => rt(action))
  const [readingCount] = useState(() => dashboard.rows.length)
  const scoreStep = readingCount
  const verdictStep = readingCount + 1
  const revealedCount = useDashboardReveal(dashboardRef, { totalSteps: readingCount + 2, readingSteps: readingCount })
  const brand = t('solutionPage.showcase.brand')

  return (
    <div ref={dashboardRef} className={classNames(styles.dashboard, className)} aria-hidden="true" {...attributes}>
      <p className={styles.dashboardBar}>
        <i>{brand.charAt(0)}</i>
        <b>{brand}</b>
        <span>{t(`${textKey}.app`)}</span>
      </p>
      <div className={styles.dashboardBody}>
        <div>
          <p className={styles.dashboardTitle}>{t(`${textKey}.title`)}</p>
          <p className={styles.dashboardMuted}>{t(`${textKey}.subtitle`)}</p>
        </div>
        <DashboardSubject
          className={styles.dashboardBox}
          textKey={textKey}
          readingCount={readingCount}
          revealedCount={revealedCount}
        />
        <DashboardReadings
          className={styles.dashboardBox}
          textKey={textKey}
          rows={dashboard.rows}
          revealedCount={revealedCount}
        />
        <DashboardSummary
          className={styles.dashboardBox}
          textKey={textKey}
          scorePercent={dashboard.scorePercent}
          isScoreRevealed={scoreStep < revealedCount}
          isVerdictRevealed={verdictStep < revealedCount}
        />
        <p className={styles.dashboardActions}>
          {actions.map((action) => (
            <span key={action}>{action}</span>
          ))}
        </p>
      </div>
    </div>
  )
}
