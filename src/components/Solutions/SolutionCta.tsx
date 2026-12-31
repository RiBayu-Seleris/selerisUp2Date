import { useRef } from 'react'
import type { HTMLAttributes } from 'react'
import RouterLink from '@/components/RouterLink'
import { useCtaMosaic } from '@/composables/useCtaMosaic'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './SolutionCta.module.css'

export interface SolutionCtaProps extends HTMLAttributes<HTMLElement> {
  slug: string
}

export default function SolutionCta(props: SolutionCtaProps) {
  const { slug, className, ...attributes } = props
  const { t } = useI18n()
  const panelRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)
  const { triggerWave } = useCtaMosaic({ panelRef, canvasRef, copyRef })

  return (
    <section data-aos="fade-up" className={classNames('px-8 xls:px-8 2xls:px-0', className)} {...attributes}>
      <div ref={panelRef} className={styles.ctaPanel}>
        <canvas ref={canvasRef} className={styles.ctaCanvas} aria-hidden="true" />
        <div ref={copyRef} className={styles.ctaCopy}>
          <h2 className={styles.ctaTitle}>{t(`solutions.${slug}.cta.title`)}</h2>
          <p className={styles.ctaText}>{t(`solutions.${slug}.cta.subtitle`)}</p>
          <RouterLink
            to="/book-a-demo"
            className={styles.ctaButton}
            onPointerEnter={triggerWave}
            {...{ discover: 'none' }}
          >
            {t(`solutions.${slug}.cta.buttonText`)}
          </RouterLink>
        </div>
      </div>
    </section>
  )
}
