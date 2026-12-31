import type { CSSProperties, HTMLAttributes } from 'react'
import FeaturePanel from '@/components/Solutions/FeatureVisuals/FeaturePanel'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './GaugeVisual.module.css'

const GAUGE_ARC = 'M20 130a110 110 0 0 1 220 0'

export interface GaugeVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'gauge' }>
}

export default function GaugeVisual(props: GaugeVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <FeaturePanel title={t(`${textKey}.title`)} note={t(`${textKey}.note`)}>
        <svg className={styles.gaugeArc} viewBox="0 0 260 142">
          <path className={styles.gaugeRail} d={GAUGE_ARC} />
          <path
            className={styles.gaugeFill}
            pathLength="100"
            style={{ '--gauge-share': feature.share } as CSSProperties}
            d={GAUGE_ARC}
          />
        </svg>
        <p className={styles.gaugeValue}>{t(`${textKey}.value`)}</p>
        <p className={styles.gaugeUnit}>{t(`${textKey}.unit`)}</p>
        <p className={styles.gaugeFoot}>
          <span>{t(`${textKey}.footLabel`)}</span>
          <b>{t(`${textKey}.footValue`)}</b>
        </p>
      </FeaturePanel>
    </div>
  )
}
