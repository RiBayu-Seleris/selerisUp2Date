import { useRef } from 'react'
import type { HTMLAttributes } from 'react'
import RouterLink from '@/components/RouterLink'
import { useHeroRibbon } from '@/composables/useHeroRibbon'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionHero.module.css'

export interface SolutionHeroProps extends HTMLAttributes<HTMLElement> {
  slug: string
}

export default function SolutionHero(props: SolutionHeroProps) {
  const { slug, className, ...attributes } = props
  const { t } = useI18n()
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  useHeroRibbon({ sectionRef, canvasRef, copyRef, titleRef, artRef })

  return (
    <section ref={sectionRef} className={classNames(styles.solutionHero, className)} {...attributes}>
      <canvas ref={canvasRef} className={styles.heroCanvas} aria-hidden="true" />
      <div ref={copyRef} className={styles.heroCopy}>
        <h1 ref={titleRef} className={styles.heroTitle}>
          <span>{t(`solutions.${slug}.showcase.heroTitle.lead`)}</span>
          <span>{t(`solutions.${slug}.showcase.heroTitle.main`)}</span>
        </h1>
        <p className={styles.heroSubtitle}>{`"${t(`solutions.${slug}.hero.subtitle`)}"`}</p>
        <RouterLink to="/book-a-demo" className={styles.heroButton} {...{ discover: 'none' }}>
          {t(`solutions.${slug}.cta.buttonText`)}
        </RouterLink>
      </div>
      <div ref={artRef} className={styles.heroArt} aria-hidden="true" />
    </section>
  )
}
