import type { CSSProperties, HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './CrowdVisual.module.css'

const PERSON_PATH = 'M10 0a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM1 24c0-8 4-12 9-12s9 4 9 12Z'
const CROWD_ROWS = 5
const CROWD_COLUMNS = 14
const ROW_DELAY_SECONDS = 0.1
const COLUMN_DELAY_SECONDS = 0.16

const PERSON_DELAYS = Array.from({ length: CROWD_ROWS * CROWD_COLUMNS }, (_, index) => {
  const row = Math.floor(index / CROWD_COLUMNS)
  const column = index % CROWD_COLUMNS
  const delay = row * ROW_DELAY_SECONDS + column * COLUMN_DELAY_SECONDS
  return Number(delay.toFixed(2))
})

export interface CrowdVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function CrowdVisual(props: CrowdVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <div className={styles.crowdPeople}>
        {PERSON_DELAYS.map((delay, index) => (
          <svg key={index} viewBox="0 0 20 24" style={{ '--person-delay': delay } as CSSProperties}>
            <path d={PERSON_PATH} />
          </svg>
        ))}
      </div>
      <p className={styles.crowdTag}>
        <b>{t(`${textKey}.value`)}</b>
        <span>{t(`${textKey}.label`)}</span>
      </p>
    </div>
  )
}
