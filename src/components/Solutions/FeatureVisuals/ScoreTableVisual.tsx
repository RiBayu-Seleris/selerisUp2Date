import type { CSSProperties, HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useLocalizedList } from '@/utils/i18nList'
import styles from './ScoreTableVisual.module.css'

const SCORE_ROW_FIELDS = ['subject', 'label'] as const
const TONE_CLASSES = { low: 'tone-low', medium: 'tone-medium', high: 'tone-high' }

export interface ScoreTableVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'scoreTable' }>
}

export default function ScoreTableVisual(props: ScoreTableVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const { tm, rt } = useI18n()
  const columns = tm<string[]>(`${textKey}.columns`).map((column) => rt(column))
  const rows = useLocalizedList(`${textKey}.rows`, feature.rows, SCORE_ROW_FIELDS)
  const Subject = feature.isWide ? 'b' : 'span'

  return (
    <div
      className={classNames('solution-feature-visual', { [styles.isWide]: feature.isWide }, className)}
      aria-hidden="true"
      {...attributes}
    >
      <div className={styles.scoreSheet}>
        <p className={classNames(styles.scoreRow, styles.isHead)}>
          {columns.map((column) => (
            <span key={column}>{column}</span>
          ))}
        </p>
        {rows.map((row, index) => (
          <p
            key={index}
            className={styles.scoreRow}
            style={{ '--row-index': index, '--score-width': `${row.score}%` } as CSSProperties}
          >
            <span>
              <i className={classNames('avatar', TONE_CLASSES[row.tone])}>{row.initial}</i>
              <Subject>{row.subject}</Subject>
            </span>
            <span className={styles.scoreValue}>
              <u>
                <em />
              </u>
              <b>{row.score}</b>
            </span>
            <span>
              <mark className={TONE_CLASSES[row.tone]}>{row.label}</mark>
            </span>
          </p>
        ))}
      </div>
    </div>
  )
}
