import type { CSSProperties, ComponentPropsWithRef } from 'react'
import ArrowRightLine from '@/components/icons/ArrowRightLine'
import Checklist from '@/components/icons/Checklist'
import { useI18n } from '@/i18n'
import { PARTNER_REGISTER_URL } from '@/Data/PartnershipList'
import type { PartnerPath } from '@/Data/PartnershipList'
import { classNames } from '@/utils/classNames'
import styles from './PartnerPathCard.module.css'

export interface PartnerPathCardProps extends ComponentPropsWithRef<'li'> {
  path: PartnerPath & {
    number: string
    title: string
    tagline: string
    description: string
    suitableFor: string[]
    delay: number
  }
}

export default function PartnerPathCard(props: PartnerPathCardProps) {
  const { path, className, style, ...attributes } = props
  const { t } = useI18n()
  const Icon = path.icon

  return (
    <li
      data-aos="fade-up"
      data-aos-delay={path.delay}
      className={classNames(
        styles.pathCard,
        'group relative isolate flex flex-col p-6 over-smallest:p-5 sm:p-7 md:grid',
        'md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-x-10 lg:row-span-5 lg:grid-cols-1',
        'lg:grid-rows-subgrid lg:gap-y-0 lg:p-6 xl:p-7',
        className,
      )}
      style={{ '--path-delay': `${path.delay}ms`, ...style } as CSSProperties}
      {...attributes}
    >
      <span
        className={classNames(
          styles.pathSurface,
          'absolute inset-0 -z-10 rounded-[24px] border border-white/10 bg-white/[0.045]',
          'group-focus-within:border-[#4ADE80]/50 dark:bg-white/[0.035]',
        )}
        aria-hidden="true"
      />
      <span
        className={classNames(
          styles.pathAccent,
          'absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#4ADE80]/80 to-transparent',
        )}
        aria-hidden="true"
      />
      <div className="flex flex-col lg:contents">
        <div className="flex items-center justify-between">
          <span
            className={classNames(
              styles.pathIcon,
              'grid h-12 w-12 place-items-center rounded-2xl bg-[#1AB24F]/15 text-[#4ADE80] ring-1',
              'ring-[#4ADE80]/20',
            )}
            aria-hidden="true"
          >
            <span className="h-6 w-6">
              <Icon />
            </span>
          </span>
          <span className="text-[14px] font-semibold tracking-[0.08em] text-white/55" aria-hidden="true">
            {path.number}
          </span>
        </div>
        <div className="mt-6">
          <h3 className="text-[20px] font-semibold leading-snug text-white sm:text-[22px]">{path.title}</h3>
          <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#4ADE80] sm:text-[16px]">{path.tagline}</p>
        </div>
        <p className="mt-3 text-[15px] leading-[1.7] text-white/70">{path.description}</p>
      </div>
      <div className="mt-6 flex flex-col md:mt-0 lg:contents">
        <div className="border-t border-white/10 pt-5 md:border-t-0 md:pt-0 lg:mt-6 lg:border-t lg:pt-5">
          <p className="text-[13px] font-semibold text-white/60">{t('partnershipPage.paths.suitableFor')}</p>
          <ul className="mt-3 space-y-2.5">
            {path.suitableFor.map((audience) => (
              <li key={audience} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-white/85">
                <span
                  className={classNames(
                    'mt-[1px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[#1AB24F]/20',
                    'text-[#4ADE80]',
                  )}
                  aria-hidden="true"
                >
                  <span className="h-3 w-3">
                    <Checklist />
                  </span>
                </span>{' '}
                {audience}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={PARTNER_REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={classNames(
            'group/cta mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 self-start',
            'rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-center text-[15px]',
            'font-semibold leading-snug text-white transition-colors duration-300 hover:border-white',
            'hover:bg-white hover:text-[#0B3146] focus-visible:outline focus-visible:outline-2',
            'focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80] over-smallest:text-[14px]',
            'sm:w-auto sm:px-6 md:mt-8 md:w-full lg:mt-7 lg:self-end lg:whitespace-nowrap lg:px-4',
            'lg:text-[14px] xl:px-6 xl:text-[15px]',
          )}
        >
          {t('partnershipPage.paths.cta')} <span className="sr-only">{t('partnershipPage.accessibility.newTab')}</span>
          <span
            className={classNames(
              'h-4 w-4 shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1',
              'motion-reduce:transition-none',
            )}
            aria-hidden="true"
          >
            <ArrowRightLine />
          </span>
        </a>
      </div>
    </li>
  )
}
