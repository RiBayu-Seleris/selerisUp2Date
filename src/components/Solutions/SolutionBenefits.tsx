import { useRef } from 'react'
import type { HTMLAttributes } from 'react'
import { useBenefitScenes } from '@/composables/useBenefitScenes'
import { useI18n } from '@/i18n'
import type { BenefitSceneName } from '@/utils/benefitScenes'
import { classNames } from '@/utils/classNames'
import styles from './SolutionBenefits.module.css'

export interface SolutionBenefitsProps extends HTMLAttributes<HTMLElement> {
  slug: string
  scenes: BenefitSceneName[]
}

export default function SolutionBenefits(props: SolutionBenefitsProps) {
  const { slug, scenes, className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const boardRef = useRef<HTMLDivElement>(null)
  const { isWaitingForReveal } = useBenefitScenes(boardRef)
  const cardTitles = tm<string[]>(`solutions.${slug}.showcase.benefitTitles`).map((title) => rt(title))

  return (
    <section className={classNames('px-8 xls:px-8 2xls:px-0', className)} {...attributes}>
      <div ref={boardRef} className={classNames(styles.benefitsBoard, { [styles.isWaiting]: isWaitingForReveal })}>
        <div className={styles.benefitsHead}>
          <h2 className={styles.benefitsTitle}>{t('solutionPage.businessBenefitsSubtitle')}</h2>
          <p className="text-[#1AB24F] font-[500] text-[14px] sm:text-[18px]">
            {t('solutionPage.businessBenefitsTitle')}
          </p>
        </div>
        <div className={styles.benefitsGrid}>
          {scenes.map((scene, index) => (
            <article key={index} className={styles.benefitCard}>
              <canvas data-scene={scene} aria-hidden="true" />
              <h3>{cardTitles[index]}</h3>
              <p>{t(`solutions.${slug}.businessBenefits.${index}.label`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
