import type { FunctionComponent, HTMLAttributes } from 'react'
import { FEATURE_VISUALS } from '@/components/Solutions/FeatureVisuals/featureVisuals'
import type { FeatureVisualProps } from '@/components/Solutions/FeatureVisuals/featureVisuals'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionKeyFeatures.module.css'
import './FeatureVisuals/sharedVisual.css'

export interface SolutionKeyFeaturesProps extends HTMLAttributes<HTMLElement> {
  slug: string
  features: SolutionKeyFeature[]
}

function renderFeatureVisual<VisualName extends SolutionKeyFeature['visual']>(
  feature: SolutionKeyFeature & { visual: VisualName },
  textKey: string,
) {
  const Visual: FunctionComponent<FeatureVisualProps<VisualName>> = FEATURE_VISUALS[feature.visual]
  return <Visual className={styles.solutionFeatureVisual} textKey={textKey} feature={feature} />
}

export default function SolutionKeyFeatures(props: SolutionKeyFeaturesProps) {
  const { slug, features, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <section
      data-aos="fade-up"
      className={classNames('flex flex-col w-full h-auto gap-y-3 px-8 xls:px-8 2xls:px-0', className)}
      {...attributes}
    >
      <h2 className="text-[#1AB24F] font-[500] text-[18px]">{t('solutionPage.keyFeatures')}</h2>
      <div className={styles.featureGrid}>
        {features.map((feature, index) => (
          <article key={index} className={styles.featureCard}>
            <h3>{t(`solutions.${slug}.keyFeatures.${index}.title`)}</h3>
            <p className={styles.featureDescription}>{t(`solutions.${slug}.keyFeatures.${index}.description`)}</p>
            {renderFeatureVisual(feature, `solutions.${slug}.showcase.featureVisuals.${index}`)}
          </article>
        ))}
      </div>
    </section>
  )
}
