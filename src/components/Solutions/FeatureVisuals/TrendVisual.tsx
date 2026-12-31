import type { HTMLAttributes } from 'react'
import FeaturePanel from '@/components/Solutions/FeatureVisuals/FeaturePanel'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './TrendVisual.module.css'

const GRID_LINES = 'M0 10H400M0 55H400M0 100H400M0 145H400'
const CHART_FLOOR = 'V150H0Z'

export interface TrendVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'trend' }>
}

export default function TrendVisual(props: TrendVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const { t } = useI18n()
  const areaPath = `${feature.line}${CHART_FLOOR}`

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <FeaturePanel title={t(`${textKey}.title`)} note={t(`${textKey}.note`)}>
        <svg className={styles.trendChart} viewBox="0 0 400 150" preserveAspectRatio="none">
          <path className={styles.trendGrid} d={GRID_LINES} />
          <path className={styles.trendArea} d={areaPath} />
          <path className={styles.trendBaseline} d={feature.baseline} />
          <path className={styles.trendLine} pathLength="100" d={feature.line} />
        </svg>
        <p className={styles.trendFoot}>
          <span>{t(`${textKey}.start`)}</span>
          <span>{t(`${textKey}.end`)}</span>
        </p>
      </FeaturePanel>
    </div>
  )
}
