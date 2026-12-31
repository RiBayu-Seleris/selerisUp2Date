import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'
import { useI18n } from '@/i18n'
import dashboard from '@/assets/Products/images/Shield/v2/dashboard.webp'
import faceScanning from '@/assets/Products/images/Shield/v2/face-scanning.webp'
import healthResult from '@/assets/Products/images/Shield/v2/health-result.webp'
import { useContentReady } from '@/components/Products/Shield/useContentReady'
import { classNames } from '@/utils/classNames'
import styles from './ShieldShowcase.module.css'

const REVEAL_THRESHOLD = 0.2
const images = [dashboard, faceScanning, healthResult]
const tones = ['is-mint', 'is-sky', 'is-ice']

function useInViewOnce(targetRef: RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const target = targetRef.current
    if (!target) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold: REVEAL_THRESHOLD },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [targetRef])

  return inView
}

export default function ShieldShowcase() {
  const { t } = useI18n()
  const ready = useContentReady()
  const section = useRef<HTMLElement>(null)
  const inView = useInViewOnce(section)
  const revealed = ready && inView
  const cards = images.map((image, index) => ({
    image,
    tone: tones[index],
    title: t(`products.shield.landing.showcase.${index}.title`),
    description: t(`products.shield.landing.showcase.${index}.description`),
  }))

  return (
    <section
      id="about"
      ref={section}
      className={classNames(
        'relative w-full bg-[#F8FAFC] px-8 pt-[45px] md:pt-[58px] lg:pt-[65px] pb-[52px] md:pb-[77px] scroll-mt-[90px]',
        { [styles.isRevealed]: revealed },
      )}
    >
      <div className={classNames(styles.showcaseTitle, 'mx-auto max-w-[1376px] text-center')}>
        <h2 className="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[28px] xl:text-[32px] leading-tight text-balance">
          {t('products.shield.landing.showcaseTitle')}
        </h2>
        <p className="mx-auto mt-[10px] md:mt-[13px] max-w-[560px] text-[#434750] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.7] text-balance">
          {t('products.shield.landing.showcaseSubtitle')}
        </p>
      </div>
      <div className="mt-[26px] md:mt-[32px] mx-auto max-w-[1376px] grid grid-cols-1 md:grid-cols-3 gap-[16px] md:gap-[13px] lg:gap-[24px]">
        {cards.map((card, i) => (
          <div
            key={i}
            className={classNames(styles.showcaseReveal)}
            style={{ '--reveal-delay': `${i * 450}ms` } as CSSProperties}
          >
            <article
              className={classNames(
                styles.showcaseCard,
                'group relative flex flex-col h-full overflow-hidden rounded-[22px]',
                card.tone,
              )}
            >
              <div className="px-[20px] pt-[22px] md:px-[16px] md:pt-[20px] lg:px-[26px] lg:pt-[29px]">
                <h3 className="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[21px] md:text-[19px] lg:text-[22px] xl:text-[24px] leading-tight">
                  {card.title}
                </h3>
                <p className="mt-[10px] text-[#434750] text-[13px] md:text-[13px] lg:text-[14px] leading-[1.6] max-w-[275px]">
                  {card.description}
                </p>
              </div>
              <div className="mt-auto pt-[26px] md:pt-[32px] lg:pt-[39px] flex justify-center">
                <img
                  src={card.image}
                  alt={card.title}
                  width="303"
                  height="404"
                  loading="lazy"
                  decoding="async"
                  className={classNames(
                    styles.showcaseCardPhone,
                    'block w-[194px] md:w-[85%] lg:w-[78%] max-w-[246px] h-auto',
                  )}
                />
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
