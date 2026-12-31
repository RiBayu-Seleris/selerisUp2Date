import type { ComponentPropsWithRef } from 'react'
import ArrowRightLine from '@/components/icons/ArrowRightLine'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import SectionHeading from '@/components/Partnership/SectionHeading'
import RouterLink from '@/components/RouterLink'
import { otherPartnershipOptions } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './PartnershipOtherOptions.module.css'

const NAMESPACE = 'partnershipPage.otherOpportunities'
const BASE_DELAY_MS = 100
const STAGGER_MS = 100

const options = otherPartnershipOptions.map((option, index) => ({
  ...option,
  delay: BASE_DELAY_MS + index * STAGGER_MS,
}))

export interface PartnershipOtherOptionsProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipOtherOptions(props: PartnershipOtherOptionsProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()

  return (
    <section
      className={classNames('px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8', className)}
      aria-labelledby="partnership-other-title"
      {...attributes}
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-12">
        <SectionHeading headingId="partnership-other-title" title={t(`${NAMESPACE}.title`)} align="start" />
        <ul className={classNames('grid gap-4', options.length > 1 ? 'sm:grid-cols-2' : '')}>
          {options.map((option) => {
            const Icon = option.icon
            return (
              <li key={option.key} data-aos="fade-up" data-aos-delay={option.delay}>
                <RouterLink
                  to={option.url}
                  className={classNames(
                    styles.optionCard,
                    'group relative isolate flex h-full flex-col overflow-hidden rounded-[20px] border',
                    'border-[#E3ECE8] bg-white p-5 shadow-sm',
                    'transition-colors duration-300 hover:border-[#1AB24F]/40 focus-visible:outline',
                    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AB24F]',
                    'sm:p-6 dark:border-white/[0.08] dark:bg-[#1D2426] dark:hover:border-[#3DDC84]/40',
                    'dark:focus-visible:outline-[#3DDC84]',
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
                    <BackdropGrid className="inset-0 [mask-image:radial-gradient(ellipse_60%_90%_at_100%_0%,#000_5%,transparent_70%)]" />
                  </div>
                  <span className="flex items-center justify-between">
                    <span
                      className={classNames(
                        'grid h-11 w-11 place-items-center rounded-xl bg-[#E8F6EE] text-[#13924A]',
                        'transition-colors duration-300 group-hover:bg-[#13924A] group-hover:text-white',
                        'dark:bg-[#3DDC84]/10 dark:text-[#4ADE80] dark:group-hover:bg-[#13924A]',
                        'dark:group-hover:text-white',
                      )}
                      aria-hidden="true"
                    >
                      <span className="h-[22px] w-[22px]">
                        <Icon />
                      </span>
                    </span>
                    <span
                      className={classNames(
                        styles.optionArrow,
                        'h-5 w-5 text-[#0B3146]/40 transition-[color,transform] duration-300',
                        'group-hover:text-[#13924A] dark:text-white/40 dark:group-hover:text-[#4ADE80]',
                      )}
                      aria-hidden="true"
                    >
                      <ArrowRightLine />
                    </span>
                  </span>
                  <h3
                    className={classNames(
                      'mt-4 text-[17px] font-semibold leading-snug text-[#0B3146] sm:text-[18px]',
                      'dark:text-[#F1F5F4]',
                    )}
                  >
                    {t(`${NAMESPACE}.items.${option.key}.title`)}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#56636F] dark:text-[#B5B5B5]">
                    {t(`${NAMESPACE}.items.${option.key}.description`)}
                  </p>
                </RouterLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
