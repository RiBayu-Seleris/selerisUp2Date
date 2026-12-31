import ShieldHeroFan from '@/components/Products/Shield/ShieldHeroFan'
import { useContentReady } from '@/components/Products/Shield/useContentReady'
import { scrollToSection } from '@/utils/scrollToSection'
import { classNames } from '@/utils/classNames'
import styles from './ShieldHero.module.css'
import { useI18n } from '@/i18n'

export default function ShieldHero() {
  const { t } = useI18n()
  const ready = useContentReady()
  return (
    <section
      id="hero"
      className={classNames(
        styles.shieldHero,
        'relative flex w-full min-h-svh flex-col justify-center overflow-hidden',
        { [styles.isReady]: ready },
      )}
    >
      <div className="absolute inset-0 z-0">
        <ShieldHeroFan />
      </div>
      <div className="relative z-10 mx-auto max-w-[1180px] px-8 w-full pt-[100px] md:pt-[110px] pb-[43px] md:pb-[50px] text-center">
        <h1 className="shield-hero__title text-[#253F65] font-medium tracking-[-0.01em] text-[30px] leading-[1.18] sm:text-[36px] md:text-[46px] lg:text-[50px] xl:text-[56px] xl:leading-[1.12]">
          <span className={classNames(styles.shieldHeroLine)}>
            <span>{t('products.shield.landing.hero.titleLine1')}</span>
          </span>
          <span className={classNames(styles.shieldHeroLine)}>
            <span>{t('products.shield.landing.hero.titleLine2')}</span>
          </span>
        </h1>
        <p
          className={classNames(
            styles.shieldHeroFade,
            styles.shieldHeroFade1,
            'mx-auto mt-[18px] md:mt-[23px] max-w-[558px] text-[#434750] text-[15px] md:text-[17px] xl:text-[19px] leading-[1.7]',
          )}
        >
          {t('products.shield.hero.description')}
        </p>
        <div
          className={classNames(
            styles.shieldHeroFade,
            styles.shieldHeroFade2,
            'mt-[29px] md:mt-[36px] flex flex-wrap justify-center gap-[11px] md:gap-[13px]',
          )}
        >
          <a
            href="/book-a-demo"
            target="_blank"
            rel="noopener noreferrer"
            className={classNames(
              styles.shieldHeroCta,
              'inline-flex items-center gap-[9px] h-[44px] md:h-[48px] px-[24px] md:px-[28px] rounded-full text-white text-[14px] md:text-[16px] font-medium',
            )}
          >
            {t('products.shield.landing.demoButton')}{' '}
            <svg viewBox="0 0 20 20" fill="none" className="h-[14px] w-[14px]" aria-hidden="true">
              <path
                d="M4 10h12m0 0-4.5-4.5M16 10l-4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a
            href="#how-it-works"
            className={classNames(
              styles.shieldHeroGhost,
              'inline-flex items-center h-[44px] md:h-[48px] px-[24px] md:px-[28px] rounded-full text-[#0B2C5D] text-[14px] md:text-[16px] font-medium',
            )}
            onClick={(event) => {
              event.preventDefault()
              event.stopPropagation()
              scrollToSection('how-it-works')
            }}
          >
            {t('products.shield.landing.howButton')}
          </a>
        </div>
      </div>
    </section>
  )
}
