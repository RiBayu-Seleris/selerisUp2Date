import { Fragment } from 'react'
import type { HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './HubVisual.module.css'

const HUB_CENTER = 50
const SATELLITE_POSITIONS = [
  { horizontal: 20, vertical: 20 },
  { horizontal: 80, vertical: 20 },
  { horizontal: 20, vertical: 80 },
  { horizontal: 80, vertical: 80 },
]

export interface HubVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function HubVisual(props: HubVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const satellites = tm<string[]>(`${textKey}.satellites`).map((label, index) => ({
    label: rt(label),
    ...SATELLITE_POSITIONS[index],
  }))

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <svg className={styles.hubLinks} viewBox="0 0 100 100" preserveAspectRatio="none">
        {SATELLITE_POSITIONS.map(({ horizontal, vertical }) => (
          <Fragment key={`${horizontal}-${vertical}`}>
            <line x1={HUB_CENTER} y1={HUB_CENTER} x2={horizontal} y2={vertical} />
            <line
              className={styles.hubPulse}
              pathLength="100"
              x1={horizontal}
              y1={vertical}
              x2={HUB_CENTER}
              y2={HUB_CENTER}
            />
          </Fragment>
        ))}
      </svg>
      <span className={styles.hubCore}>{t(`${textKey}.core`)}</span>
      {satellites.map((satellite) => (
        <span
          key={`${satellite.horizontal}-${satellite.vertical}`}
          className={styles.hubSatellite}
          style={{ left: `${satellite.horizontal}%`, top: `${satellite.vertical}%` }}
        >
          <b>{satellite.label}</b>
        </span>
      ))}
    </div>
  )
}
