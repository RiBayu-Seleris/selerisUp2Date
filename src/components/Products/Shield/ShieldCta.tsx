import ShieldCtaWaves from '@/components/Products/Shield/ShieldCtaWaves'
import { classNames } from '@/utils/classNames'
import styles from './ShieldCta.module.css'
import { useI18n } from '@/i18n'

export default function ShieldCta() {
  const { t } = useI18n()
  return (
    <section id="bookdemo" className="relative w-full px-8 pt-[20px] md:pt-[32px]">
      <div
        className={classNames(
          styles.ctaCard,
          'relative mx-auto max-w-[1376px] overflow-hidden rounded-[22px] md:rounded-[29px] bg-white',
        )}
      >
        <div className={classNames(styles.ctaWaves)}>
          <ShieldCtaWaves />
        </div>
        <div className="relative z-10 mx-auto max-w-[729px] px-[20px] pt-[122px] pb-[89px] md:pt-[186px] md:pb-[105px] xl:pt-[219px] xl:pb-[122px] text-center">
          <h2
            data-aos="fade-up"
            className="text-[#0B1B33] font-medium tracking-[-0.02em] text-[24px] leading-[1.15] md:text-[36px] xl:text-[45px] xl:leading-[1.12]"
          >
            <span className="block">{t('products.shield.landing.cta.titleLine1')}</span>
            <span className="block">{t('products.shield.landing.cta.titleLine2')}</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="mx-auto mt-[16px] max-w-[421px] text-[#3B4250] text-[14px] md:text-[15px] xl:text-[16px] leading-[1.6]"
          >
            {t('products.shield.landing.cta.description')}
          </p>
          <div data-aos="fade-up" data-aos-delay="180" className="mt-[29px] md:mt-[36px]">
            <a
              href="/book-a-demo"
              target="_blank"
              rel="noopener noreferrer"
              className={classNames(
                styles.ctaButton,
                'inline-flex items-center gap-[6px] h-[44px] md:h-[46px] px-[26px] rounded-full bg-[#0071E7] text-white text-[14px] font-medium',
              )}
            >
              {t('products.shield.landing.cta.button')}{' '}
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className={classNames(styles.ctaButtonArrow, 'h-[13px] w-[13px]')}
                aria-hidden="true"
              >
                <path
                  d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
