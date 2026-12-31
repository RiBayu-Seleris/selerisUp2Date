import type { ComponentPropsWithRef } from 'react'
import ArrowUpRight from '@/components/icons/ArrowUpRight'
import { PARTNER_REGISTER_URL } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './PartnershipClosingCta.module.css'

const NAMESPACE = 'partnershipPage.closingCta'
const RING_RADII = [120, 190, 260]

export interface PartnershipClosingCtaProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipClosingCta(props: PartnershipClosingCtaProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()

  return (
    <section
      className={classNames('px-8 lg:px-6 xl:px-8', className)}
      aria-labelledby="partnership-cta-title"
      {...attributes}
    >
      <div data-aos="fade-up">
        <div
          className={classNames(
            'relative isolate overflow-hidden rounded-[28px]',
            'bg-[linear-gradient(118deg,#064A30_0%,#0A603F_50%,#0B6B45_100%)] px-6 py-14 text-center',
            'shadow-sm sm:rounded-[32px] sm:px-10 sm:py-16 lg:py-20',
            'dark:bg-[linear-gradient(118deg,#05301F_0%,#08452D_55%,#0A5537_100%)] dark:ring-1',
            'dark:ring-white/10',
          )}
        >
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div
              className={classNames(
                'absolute inset-0',
                'bg-[radial-gradient(55%_80%_at_85%_0%,rgba(74,222,128,0.28),transparent_70%)]',
              )}
            />
            <div
              className={classNames(
                'absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1.5px)]',
                'bg-[length:22px_22px]',
                '[mask-image:radial-gradient(ellipse_45%_60%_at_15%_100%,#000_15%,transparent_75%)]',
              )}
            />
            <svg
              className="absolute -right-[140px] -top-[150px] h-[560px] w-[560px] sm:-right-[90px]"
              viewBox="0 0 560 560"
              fill="none"
            >
              {RING_RADII.map((radius) => (
                <circle key={radius} cx="280" cy="280" r={radius} className="stroke-white/[0.09]" strokeWidth="1.5" />
              ))}
              <circle cx="355" cy="186" r="5" className="hidden fill-[#4ADE80]/70 sm:inline" />
            </svg>
          </div>
          <h2
            id="partnership-cta-title"
            className={classNames(
              'mx-auto max-w-[640px] text-balance text-[length:clamp(26px,7vw,30px)] font-semibold',
              'leading-[1.2] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[38px]',
            )}
          >
            {t(`${NAMESPACE}.title`)}
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-[1.7] text-white/[0.88] sm:text-[17px]">
            {t(`${NAMESPACE}.description`)}
          </p>
          <div className="mt-8 flex flex-col items-center gap-3.5">
            <a
              href={PARTNER_REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={classNames(
                styles.ctaButton,
                'group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full',
                'bg-white px-7 text-[15px] font-semibold text-[#0A5C3C] shadow-sm focus-visible:outline',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white',
                'over-smallest:px-5 lg:h-[52px]',
              )}
            >
              {t(`${NAMESPACE}.button`)} <span className="sr-only">{t('partnershipPage.accessibility.newTab')}</span>
              <span className={classNames(styles.ctaArrow, 'h-4 w-4')} aria-hidden="true">
                <ArrowUpRight />
              </span>
            </a>
            <p className="text-[13px] text-white/[0.85] sm:text-[14px]">{t(`${NAMESPACE}.note`)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
