import { useRef } from 'react'
import { useAutomationTrack } from './ShieldAutomation/useAutomationTrack'
import { useI18n } from '@/i18n'
import medical from '@/assets/Products/images/Shield/v2/medical-data-automation.webp'
import claims from '@/assets/Products/images/Shield/v2/claims-prediction.webp'
import fraud from '@/assets/Products/images/Shield/v2/fraud-detection.webp'
import regulatory from '@/assets/Products/images/Shield/v2/regulatory-compliance.webp'
import risk from '@/assets/Products/images/Shield/v2/risk-stratification.webp'
import scalable from '@/assets/Products/images/Shield/v2/scalable-integration.webp'
import { classNames } from '@/utils/classNames'
import styles from './ShieldAutomation.module.css'

const images: [string, number, number][] = [
  [medical, 241, 213],
  [claims, 271, 216],
  [fraud, 256, 221],
  [regulatory, 248, 214],
  [risk, 239, 207],
  [scalable, 239, 207],
]

export default function ShieldAutomation() {
  const { t } = useI18n()
  const section = useRef<HTMLElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const { active, progress, goTo } = useAutomationTrack({ sectionRef: section, viewportRef: viewport, trackRef: track })
  const cards = images.map(([image, w, h], index) => ({
    image,
    w,
    h,
    title: t(`products.shield.healthCheck.${index}.title`),
    description: t(`products.shield.healthCheck.${index}.description`),
  }))

  return (
    <section ref={section} id="automation" className={classNames(styles.auSection, 'relative w-full bg-[#F8FAFC]')}>
      <div
        className={classNames(
          styles.auInner,
          'flex flex-col justify-center py-[52px] md:py-[65px] lg:pt-[110px] lg:pb-[45px]',
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] px-8">
          <div>
            <h2 className="text-[#0B2C5D] font-medium tracking-[-0.01em] text-[22px] md:text-[28px] xl:text-[34px] leading-[1.15]">
              {t('products.shield.landing.automation.title')}
            </h2>
            <p className="mt-[10px] md:mt-[13px] max-w-[502px] text-[#434750] text-[13px] md:text-[14px] xl:text-[15px] leading-[1.7]">
              {t('products.shield.landing.automation.description')}
            </p>
          </div>
          <div className="relative">
            <div
              ref={viewport}
              className={classNames(
                styles.auViewport,
                'mt-[26px] md:mt-[32px] xl:mt-[45px] -mx-8 px-8 lg:mx-0 lg:px-0',
              )}
            >
              <ul ref={track} className={classNames(styles.auTrack, 'flex w-max')}>
                {cards.map((card, i) => (
                  <li
                    key={i}
                    className={classNames(
                      styles.auCard,
                      'group relative flex flex-col overflow-hidden rounded-[22px]',
                      { [styles.isActive]: active === i },
                    )}
                  >
                    <div className="au-card__media flex items-end justify-center h-[162px] md:h-[178px] xl:h-[212px] px-[20px] pt-[20px]">
                      <img
                        src={card.image}
                        alt={card.title}
                        width={card.w}
                        height={card.h}
                        loading="lazy"
                        decoding="async"
                        className={classNames(styles.auCardImg, 'block h-auto max-h-full max-w-full object-contain')}
                        style={{ width: `${card.w}px` }}
                      />
                    </div>
                    <div className="px-[20px] pt-[13px] pb-[22px] xl:px-[29px] xl:pb-[29px]">
                      <h3
                        className={classNames(
                          styles.auCardTitle,
                          'text-[17px] xl:text-[21px] font-normal leading-snug',
                        )}
                      >
                        {card.title}
                      </h3>
                      <p
                        className={classNames(styles.auCardDesc, 'mt-[6px] text-[13px] xl:text-[15px] leading-[1.65]')}
                      >
                        {card.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className={classNames(styles.auArrow, styles.auNav, styles.auArrowPrev)}
              disabled={active === 0}
              aria-label={t('products.shield.landing.reviews.previous')}
              onClick={() => {
                goTo(active - 1)
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M12 5l-5 5 5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className={classNames(styles.auArrow, styles.auNav, styles.auArrowNext)}
              disabled={active === cards.length - 1}
              aria-label={t('products.shield.landing.reviews.next')}
              onClick={() => {
                goTo(active + 1)
              }}
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M8 5l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div className="mt-[26px] xl:mt-[32px] flex items-center">
            <div className="ml-auto flex items-center gap-[10px] w-full max-w-[211px]" aria-hidden="true">
              <span className="text-[#0071E7] text-[13px] font-medium tabular-nums tracking-wide">
                {String(active + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}
              </span>
              <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[#E3E8EF]">
                <span
                  className={classNames(styles.auBar, 'absolute inset-0 rounded-full bg-[#0071E7]')}
                  style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
