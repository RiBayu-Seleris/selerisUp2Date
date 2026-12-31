import type { HTMLAttributes } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './DashboardSubject.module.css'

export interface DashboardSubjectProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  readingCount: number
  revealedCount: number
}

export default function DashboardSubject(props: DashboardSubjectProps) {
  const { textKey, readingCount, revealedCount, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const details = tm<string[]>(`${textKey}.details`).map((detail) => rt(detail))
  const steps = tm<string[]>(`${textKey}.steps`).map((step) => rt(step))

  return (
    <div className={classNames(styles.subject, className)} {...attributes}>
      <p>
        <b>{t(`${textKey}.subject`)}</b>
        {'   '}
        <b>{t(`${textKey}.subjectTag`)}</b>
      </p>
      <p className={styles.muted}>{details.join(' · ')}</p>
      <p className={styles.steps}>
        {steps.map((step, index) => (
          <span key={step} className={classNames({ [styles.isDone]: revealedCount >= readingCount + index })}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <b>{step}</b>
          </span>
        ))}
      </p>
    </div>
  )
}
