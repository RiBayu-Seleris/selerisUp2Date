import type { HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './ScanVisual.module.css'

const HEARTBEAT = 'h26l5-4 5 4h8l4 5 6-30 7 38 5-13h9l6-7 7 7h26'
const BEATS_PER_LINE = 6
const WAVE_LINES = [
  { vertical: 34, opacity: 1 },
  { vertical: 84, opacity: 0.7 },
  { vertical: 134, opacity: 0.4 },
].map((line) => ({
  ...line,
  path: `M-20 ${line.vertical}${HEARTBEAT.repeat(BEATS_PER_LINE)}`,
}))

type ScanReadingMessage = {
  label: string
  value: string
}

export interface ScanVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function ScanVisual(props: ScanVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const readings = tm<ScanReadingMessage[]>(`${textKey}.readings`).map((reading) => ({
    label: rt(reading.label),
    value: rt(reading.value),
  }))

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <svg className={styles.scanWave} viewBox="0 0 560 170" preserveAspectRatio="xMidYMin slice">
        {WAVE_LINES.map((line) => (
          <path key={line.vertical} d={line.path} opacity={line.opacity} />
        ))}
      </svg>
      <div className={styles.scanSweep}>
        <svg className={styles.scanWave} viewBox="0 0 560 170" preserveAspectRatio="xMidYMin slice">
          {WAVE_LINES.map((line) => (
            <path key={line.vertical} d={line.path} opacity={line.opacity} />
          ))}
        </svg>
      </div>
      <div className={styles.scanWindow}>
        <p className={styles.scanWindowHead}>
          <b>{t(`${textKey}.title`)}</b>
          <b>{t(`${textKey}.duration`)}</b>
        </p>
        {readings.map((reading) => (
          <p key={reading.label}>
            <span>{reading.label}</span>
            <b>{reading.value}</b>
          </p>
        ))}
      </div>
      <div className={styles.scanPulse}>
        <i />
        <i />
        <span>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21C-3 11 3 3 7.500 3 10 3 12 5.500 12 5.500S14 3 16.500 3C21 3 27 11 12 21Z" />
          </svg>
        </span>
      </div>
    </div>
  )
}
