import type { HTMLAttributes } from 'react'
import type { SolutionDashboard } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useLocalizedList } from '@/utils/i18nList'
import styles from './DashboardReadings.module.css'

const READING_FIELDS = ['label', 'value', 'status'] as const

export interface DashboardReadingsProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  rows: SolutionDashboard['rows']
  revealedCount: number
}

export default function DashboardReadings(props: DashboardReadingsProps) {
  const { textKey, rows, revealedCount, className, ...attributes } = props
  const { tm, rt } = useI18n()
  const columns = tm<string[]>(`${textKey}.columns`).map((column) => rt(column))
  const readings = useLocalizedList(`${textKey}.rows`, rows, READING_FIELDS)

  return (
    <div className={classNames(styles.readings, className)} {...attributes}>
      <p className={classNames(styles.readingRow, styles.isHead)}>
        {columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </p>
      {readings.map((reading, index) => (
        <p
          key={index}
          className={classNames(styles.readingRow, styles.revealStep, { [styles.isRevealed]: index < revealedCount })}
        >
          <span>{reading.label}</span>
          <b>{reading.value}</b>
          <mark className={classNames({ [styles.isAttention]: reading.tone === 'attention' })}>{reading.status}</mark>
        </p>
      ))}
    </div>
  )
}
