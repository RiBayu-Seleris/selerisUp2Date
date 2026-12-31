import type { HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './AlarmVisual.module.css'

const THRESHOLD_PATH = 'M0 46H560'
const SIGNAL_PATH = 'M0 108L40 98 76 112 118 92 160 104 204 88 246 98 290 78 330 84 372 58 412 34 452 22 500 30 560 18'
const ALERT_MARK = '!'

export interface AlarmVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function AlarmVisual(props: AlarmVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <svg className={styles.alarmChart} viewBox="0 0 560 150" preserveAspectRatio="none">
        <path className={styles.alarmThreshold} d={THRESHOLD_PATH} />
        <path className={styles.alarmSignal} pathLength="100" d={SIGNAL_PATH} />
      </svg>
      <div className={styles.alarmNote}>
        <i className="avatar tone-high">{ALERT_MARK}</i>
        <span>
          <b>{t(`${textKey}.title`)}</b>
          <small>{t(`${textKey}.caption`)}</small>
        </span>
        <mark className="tone-high">{t(`${textKey}.status`)}</mark>
      </div>
    </div>
  )
}
