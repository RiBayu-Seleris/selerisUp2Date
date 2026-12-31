import type { CSSProperties, HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './FlowVisual.module.css'

const FORM_LINES = [
  { width: 88 },
  { width: 72, isTyping: true },
  { width: 80 },
  { width: 54 },
  { width: 84 },
  { width: 66 },
]

type FlowStepMessage = {
  title: string
  caption: string
}

export interface FlowVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function FlowVisual(props: FlowVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const steps = tm<FlowStepMessage[]>(`${textKey}.steps`).map((step) => ({
    title: rt(step.title),
    caption: rt(step.caption),
  }))

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <div className={styles.flowForm}>
        <p className={styles.flowBadge}>
          <b>{t(`${textKey}.badge`)}</b>
        </p>
        {FORM_LINES.map((line, index) => (
          <i
            key={index}
            className={classNames({ [styles.isTyping]: line.isTyping })}
            style={{ '--line-width': `${line.width}%` } as CSSProperties}
          />
        ))}
      </div>
      <ol className={styles.flowSteps}>
        {steps.map((step, index) => (
          <li key={index} style={{ '--step-index': index } as CSSProperties}>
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
            <span>
              <b>{step.title}</b>
              <small>{step.caption}</small>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
