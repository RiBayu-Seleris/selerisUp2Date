import type { CSSProperties, HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { classNames } from '@/utils/classNames'
import { useLocalizedList } from '@/utils/i18nList'
import styles from './ChecklistVisual.module.css'

const CHECKLIST_FIELDS = ['label', 'status'] as const
const TONE_CLASSES = { low: 'tone-low', medium: 'tone-medium', high: 'tone-high' }

export interface ChecklistVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'checklist' }>
}

export default function ChecklistVisual(props: ChecklistVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const items = useLocalizedList(`${textKey}.items`, feature.items, CHECKLIST_FIELDS)

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      {items.map((item, index) => (
        <p key={index} className={styles.checklistItem} style={{ '--item-index': index } as CSSProperties}>
          <span className="check-badge">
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
          </span>
          <i className={classNames('avatar', TONE_CLASSES[item.tone])}>{item.initial}</i>
          <b>{item.label}</b>
          <mark className={TONE_CLASSES[item.tone]}>{item.status}</mark>
        </p>
      ))}
    </div>
  )
}
