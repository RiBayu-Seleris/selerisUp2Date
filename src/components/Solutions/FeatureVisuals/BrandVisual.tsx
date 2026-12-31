import type { HTMLAttributes } from 'react'
import type { SolutionKeyFeature } from '@/Data/SolutionShowcases'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './BrandVisual.module.css'

const BRAND_SWATCHES = ['#1ab24f', '#195279', '#d9822b']

export interface BrandVisualProps extends HTMLAttributes<HTMLDivElement> {
  textKey: string
  feature: SolutionKeyFeature
}

export default function BrandVisual(props: BrandVisualProps) {
  const { textKey, feature: _feature, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const brands = tm<string[]>(`${textKey}.brands`).map((label, index) => ({
    label: rt(label),
    swatch: BRAND_SWATCHES[index],
  }))

  return (
    <div className={classNames('solution-feature-visual', className)} aria-hidden="true" {...attributes}>
      <ul className={styles.brandList}>
        {brands.map((brand) => (
          <li key={brand.swatch}>
            <i style={{ background: brand.swatch }} />
            {brand.label}
          </li>
        ))}
      </ul>
      <div className={styles.brandPhone}>
        <p className={styles.brandLogo}>
          <i />
          <b>{t(`${textKey}.ownBrand`)}</b>
        </p>
        <div className={styles.brandLine} />
        <div className={classNames(styles.brandLine, styles.isShort)} />
        <div className={styles.brandRing} />
        <div className={styles.brandButton} />
      </div>
    </div>
  )
}
