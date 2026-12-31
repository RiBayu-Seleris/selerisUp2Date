import type { CSSProperties, HTMLAttributes } from 'react'
import FeaturePanel from '@/components/Solutions/FeatureVisuals/FeaturePanel'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useLocalizedList } from '@/utils/i18nList'
import styles from './PanelBarsVisual.module.css'

const BAR_FIELDS = ['label', 'value'] as const

export interface PanelBarsVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: Extract<SolutionKeyFeature, { visual: 'panelBars' }>
}

export default function PanelBarsVisual(props: PanelBarsVisualProps) {
  const { textKey, feature, className, ...attributes } = props
  const { t } = useI18n()
  const bars = useLocalizedList(`${textKey}.bars`, feature.bars, BAR_FIELDS)

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <FeaturePanel title={t(`${textKey}.title`)} note={t(`${textKey}.note`)}>
        {bars.map((bar, index) => (
          <div
            key={index}
            className={classNames(styles.barRow, { [styles.isHighlighted]: bar.isHighlighted })}
            style={{ '--bar-index': index } as CSSProperties}
          >
            <p>
              <span>{bar.label}</span>
              <b>{bar.value}</b>
            </p>
            <u>
              <em style={{ width: `${bar.share}%` }} />
            </u>
          </div>
        ))}
      </FeaturePanel>
    </div>
  )
}
