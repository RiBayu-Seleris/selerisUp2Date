import { useRef } from 'react'
import type { HTMLAttributes } from 'react'
import { useAsiaGlobe } from '@/composables/useAsiaGlobe'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionGlobe.module.css'

export interface SolutionGlobeProps extends HTMLAttributes<HTMLElement> {
  slug: string
  mode: string
  featureCount?: number
}

export default function SolutionGlobe(props: SolutionGlobeProps) {
  const { slug, mode, featureCount = 1, className, ...attributes } = props
  const { t } = useI18n()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useAsiaGlobe({ canvasRef, mode })

  return (
    <section data-aos="fade-up" className={classNames('px-8 xls:px-8 2xls:px-0', className)} {...attributes}>
      <div className={styles.globeCard}>
        <canvas ref={canvasRef} className={styles.globeCanvas} aria-hidden="true" />
        <div className={styles.globeCopy}>
          <p className="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">{t('solutionPage.moreFeatures')}</p>
          <h2 className={styles.globeTitle}>{t(`solutions.${slug}.moreFeatures.0.title`)}</h2>
          <p className={styles.globeText}>{t(`solutions.${slug}.moreFeatures.0.description`)}</p>
          {Array.from({ length: featureCount - 1 }, (_, index) => index + 1).map((index) => (
            <div key={index} className={styles.globeNext}>
              <h3>{t(`solutions.${slug}.moreFeatures.${index}.title`)}</h3>
              <p className={styles.globeText}>{t(`solutions.${slug}.moreFeatures.${index}.description`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
