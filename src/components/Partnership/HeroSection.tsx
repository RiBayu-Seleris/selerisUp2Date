import type { ComponentPropsWithRef } from 'react'
import { useRef, useImperativeHandle } from 'react'
import type { MouseEvent } from 'react'
import ArrowDownLine from '@/components/icons/ArrowDownLine'
import ArrowUpRight from '@/components/icons/ArrowUpRight'
import ChevronsDown from '@/components/icons/ChevronsDown'
import PartnershipHandshake from '@/components/icons/PartnershipHandshake'
import HeroBackground from '@/components/Partnership/HeroBackground'
import PartnershipEcosystem from '@/components/Partnership/PartnershipEcosystem'
import { PARTNER_PATHS_SECTION_ID, PARTNER_REGISTER_URL } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { scrollToSection } from '@/utils/scrollToSection'
import { classNames } from '@/utils/classNames'
import styles from './HeroSection.module.css'

const NAVBAR_CLEARANCE = 96

export interface HeroSectionProps extends ComponentPropsWithRef<'section'> {}

export default function HeroSection(props: HeroSectionProps) {
  const { ref, className, ...attributes } = props
  const { t } = useI18n()
  const heroSection = useRef<HTMLElement>(null)
  useImperativeHandle(ref, () => heroSection.current!, [])

  const scrollToPartnerPaths = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    event.stopPropagation()
    scrollToSection(PARTNER_PATHS_SECTION_ID)
  }

  const scrollPastHero = () => {
    const heroBottom = heroSection.current!.getBoundingClientRect().bottom + window.scrollY
    window.scrollTo({ top: heroBottom - NAVBAR_CLEARANCE, behavior: 'smooth' })
  }

  return (
    <section
      ref={heroSection}
      className={classNames('relative isolate w-full', className)}
      aria-labelledby="partnership-hero-title"
      {...attributes}
    >
      <HeroBackground />
      <div
        className={classNames(
          'relative flex flex-col justify-center px-8 pb-[clamp(132px,30vw,190px)] pt-[116px] sm:pt-[132px]',
          'lg:min-h-[clamp(700px,100svh,940px)] lg:px-6 lg:pb-[clamp(120px,11vw,160px)] lg:pt-[112px] xl:px-8',
        )}
      >
        <div
          className={classNames(
            'grid w-full items-center gap-y-12 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-x-6',
            'xl:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] xl:gap-x-10',
          )}
        >
          <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div data-aos="fade-up">
              <span
                className={classNames(
                  'inline-flex items-center gap-2 rounded-full bg-[#E2F2E8] py-1.5 pl-2 pr-4 text-[13px]',
                  'font-semibold text-[#0B6B45] ring-1 ring-[#1AB24F]/15 sm:text-[14px] dark:bg-[#3DDC84]/10',
                  'dark:text-[#5EE38F] dark:ring-[#3DDC84]/20',
                )}
              >
                <span className="h-[22px] w-[22px] text-[#13924A] dark:text-[#5EE38F]" aria-hidden="true">
                  <PartnershipHandshake />
                </span>{' '}
                {t('partnershipPage.hero.eyebrow')}
              </span>
            </div>
            <h1
              id="partnership-hero-title"
              data-aos="fade-up"
              data-aos-delay="100"
              className={classNames(
                'mt-6 text-[length:clamp(28px,8.6vw,40px)] font-semibold leading-[1.1] tracking-[-0.03em]',
                'text-[#0B3146] sm:text-[46px] lg:text-[length:clamp(38px,3.6vw,54px)] dark:bg-gradient-to-br',
                'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA] dark:bg-clip-text',
                'dark:text-transparent',
              )}
            >
              <span className="block">{t('partnershipPage.hero.title')}</span>{' '}
              <span className="block text-[#0A8C42] dark:text-[#3DDC84]">
                {t('partnershipPage.hero.titleHighlight')}
              </span>
            </h1>
            <p
              data-aos="fade-up"
              data-aos-delay="200"
              className={classNames(
                'mt-5 max-w-[520px] text-[15px] leading-[1.7] text-[#56636F] sm:text-[17px] xl:text-[18px]',
                'dark:text-[#B5B5B5]',
              )}
            >
              {t('partnershipPage.hero.description')}
            </p>
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className={classNames(
                'mt-8 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap',
                'sm:items-center sm:justify-center lg:justify-start',
              )}
            >
              <a
                href={PARTNER_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={classNames(
                  'group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full',
                  'bg-[#0A6B45] px-7 text-[15px] over-smallest:gap-2 over-smallest:px-4',
                  'over-smallest:text-[13.5px] font-semibold text-white shadow-sm',
                  'transition-[background-color,transform] duration-300 hover:-translate-y-0.5',
                  'hover:bg-[#08583A] focus-visible:outline focus-visible:outline-2',
                  'focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F] active:translate-y-0',
                  'active:scale-[0.98] motion-reduce:transition-none motion-reduce:hover:translate-y-0',
                  'lg:h-[52px] dark:bg-[#0F7A4C] dark:shadow-[0_0_0_1px_rgba(61,220,132,0.35)]',
                  'dark:hover:bg-[#0C6A41] dark:focus-visible:outline-[#3DDC84]',
                )}
              >
                {t('partnershipPage.hero.primaryCta')}{' '}
                <span className="sr-only">{t('partnershipPage.accessibility.newTab')}</span>
                <span
                  className={classNames(
                    'h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5',
                    'group-hover:translate-x-0.5 motion-reduce:transition-none',
                  )}
                  aria-hidden="true"
                >
                  <ArrowUpRight />
                </span>
              </a>
              <a
                href={`#${PARTNER_PATHS_SECTION_ID}`}
                className={classNames(
                  'group inline-flex h-12 items-center justify-center gap-2.5 whitespace-nowrap rounded-full',
                  'border-[1.5px] border-[#2B7A5B]/70 bg-white/70 px-7 text-[15px] over-smallest:gap-2',
                  'over-smallest:px-4 over-smallest:text-[13.5px] font-semibold text-[#0B3146]',
                  'transition-colors duration-300 hover:border-[#0A6B45] hover:bg-white focus-visible:outline',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F]',
                  'active:scale-[0.98] lg:h-[52px] dark:border-white/25 dark:bg-white/[0.04] dark:text-white',
                  'dark:hover:border-[#3DDC84]/60 dark:hover:bg-white/[0.08]',
                  'dark:focus-visible:outline-[#3DDC84]',
                )}
                onClick={scrollToPartnerPaths}
              >
                {t('partnershipPage.hero.secondaryCta')}{' '}
                <span
                  className={classNames(
                    'h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5',
                    'motion-reduce:transition-none',
                  )}
                  aria-hidden="true"
                >
                  <ArrowDownLine />
                </span>
              </a>
            </div>
          </div>
          <PartnershipEcosystem />
        </div>
      </div>
      <button
        type="button"
        className={classNames(
          'absolute bottom-[clamp(36px,4.2vw,64px)] left-1/2 z-10 hidden h-11 w-11 -translate-x-1/2',
          'place-items-center rounded-full bg-white text-[#13924A] shadow-sm ring-1 ring-[#1AB24F]/15',
          'transition-colors duration-300 hover:bg-[#F2FBF5] focus-visible:outline focus-visible:outline-2',
          'focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F] lg:grid dark:bg-[#1F2A29]',
          'dark:text-[#5EE38F] dark:ring-white/10 dark:hover:bg-[#25322F]',
          'dark:focus-visible:outline-[#3DDC84]',
        )}
        aria-label={t('partnershipPage.hero.scrollCue')}
        onClick={scrollPastHero}
      >
        <span className={classNames(styles.scrollCueIcon, 'h-5 w-5')} aria-hidden="true">
          <ChevronsDown />
        </span>
      </button>
    </section>
  )
}
