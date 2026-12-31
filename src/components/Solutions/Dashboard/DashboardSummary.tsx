import type { HTMLAttributes } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './DashboardSummary.module.css'

export interface DashboardSummaryProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  scorePercent: number
  isScoreRevealed: boolean
  isVerdictRevealed: boolean
}

export default function DashboardSummary(props: DashboardSummaryProps) {
  const { textKey, scorePercent, isScoreRevealed, isVerdictRevealed, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames(styles.summary, className)} {...attributes}>
      <div className={classNames(styles.revealStep, { [styles.isRevealed]: isScoreRevealed })}>
        <p className={styles.muted}>{t(`${textKey}.score.label`)}</p>
        <b>{t(`${textKey}.score.value`)}</b>
        <div className={styles.meter}>
          <em style={{ width: `${scorePercent}%` }} />
        </div>
      </div>
      <div className={classNames(styles.revealStep, { [styles.isRevealed]: isVerdictRevealed })}>
        <p className={styles.muted}>{t(`${textKey}.verdict.label`)}</p>
        <b>{t(`${textKey}.verdict.value`)}</b>
      </div>
    </div>
  )
}
