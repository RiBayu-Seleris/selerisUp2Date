import { useRef } from 'react'
import type { ComponentPropsWithRef } from 'react'
import Checklist from '@/components/icons/Checklist'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BenefitGrowthVisual from '@/components/Partnership/BenefitGrowthVisual'
import BenefitsBackdrop from '@/components/Partnership/BenefitsBackdrop'
import SectionHeading from '@/components/Partnership/SectionHeading'
import { useBenefitScenes } from '@/composables/useBenefitScenes'
import { partnerBenefits } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './PartnershipBenefits.module.css'

const NAMESPACE = 'partnershipPage.benefits'
const STAGGER_MS = 100

export interface PartnershipBenefitsProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipBenefits(props: PartnershipBenefitsProps) {
  const { className, ...attributes } = props
  const { t, tm, rt } = useI18n()
  const listRef = useRef<HTMLUListElement>(null)
  useBenefitScenes(listRef)
  const benefits = partnerBenefits.map((benefit, index) => ({
    ...benefit,
    title: t(`${NAMESPACE}.items.${benefit.key}.title`),
    points: tm<string[]>(`${NAMESPACE}.items.${benefit.key}.points`).map((point) => rt(point)),
    delay: index * STAGGER_MS,
  }))

  return (
    <section
      className={classNames('relative isolate px-8 pb-24 pt-10 sm:pt-14 lg:px-6 lg:pb-32 xl:px-8', className)}
      aria-labelledby="partnership-benefits-title"
      {...attributes}
    >
      <BenefitsBackdrop />
      <SectionHeading
        headingId="partnership-benefits-title"
        eyebrow={t(`${NAMESPACE}.eyebrow`)}
        title={t(`${NAMESPACE}.title`)}
        align="start"
      />
      <ul ref={listRef} className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-12">
        {benefits.map((benefit) => {
          const Icon = benefit.icon
          return (
            <li
              key={benefit.key}
              data-aos="fade-up"
              data-aos-delay={benefit.delay}
              className={classNames(benefit.isFeatured ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2' : 'lg:col-span-5')}
            >
              <div
                className={classNames(
                  styles.benefitCard,
                  'group relative isolate flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E3ECE8]',
                  'p-6 shadow-sm transition-[border-color,transform] duration-300 sm:p-8',
                  'dark:border-white/[0.08]',
                  benefit.isFeatured
                    ? classNames(
                        'bg-gradient-to-br from-white via-white to-[#EDF8F1] sm:grid sm:grid-cols-2 sm:items-center',
                        'sm:gap-8 lg:flex lg:items-stretch dark:from-[#1D2426] dark:via-[#1D2426] dark:to-[#173026]',
                      )
                    : 'bg-white dark:bg-[#1D2426]',
                )}
              >
                <div className="flex flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={classNames(
                        'grid h-12 w-12 place-items-center rounded-2xl bg-[#E8F6EE] text-[#13924A] ring-1',
                        'ring-[#1AB24F]/10 transition-transform duration-300 group-hover:scale-[1.06]',
                        'motion-reduce:transition-none dark:bg-[#3DDC84]/10 dark:text-[#4ADE80]',
                        'dark:ring-[#3DDC84]/15',
                      )}
                      aria-hidden="true"
                    >
                      <span className="h-6 w-6">
                        <Icon />
                      </span>
                    </span>
                    {benefit.scene ? (
                      <canvas
                        data-scene={benefit.scene}
                        className="pointer-events-none -mr-1 -mt-1 h-[88px] w-[88px] shrink-0 sm:h-[100px] sm:w-[100px]"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <h3
                    className={classNames(
                      'font-semibold leading-snug text-[#0B3146] dark:text-[#F1F5F4]',
                      benefit.scene ? 'mt-3' : 'mt-5',
                      benefit.isFeatured ? 'text-[20px] sm:text-[22px] lg:text-[24px]' : 'text-[19px] sm:text-[20px]',
                    )}
                  >
                    {benefit.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {benefit.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#465766] dark:text-[#B5BEC2]"
                      >
                        <span
                          className={classNames(
                            'mt-[3px] grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full',
                            'bg-[#1AB24F]/15 text-[#0E8A42] dark:bg-[#3DDC84]/15 dark:text-[#4ADE80]',
                          )}
                          aria-hidden="true"
                        >
                          <span className="h-3 w-3">
                            <Checklist />
                          </span>
                        </span>{' '}
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                {benefit.isFeatured ? (
                  <>
                    <BackdropGlow
                      className={classNames(
                        '-bottom-[140px] -right-[100px] -z-10 h-[380px] w-[460px]',
                        'bg-[radial-gradient(closest-side,rgba(26,178,79,0.16),transparent)]',
                        'dark:bg-[radial-gradient(closest-side,rgba(61,220,132,0.1),transparent)]',
                      )}
                    />
                    <div
                      className={classNames(
                        'mt-6 aspect-[640/240] sm:mt-0 sm:aspect-auto sm:h-[210px] lg:mt-auto lg:h-auto',
                        'lg:min-h-[190px] lg:flex-1 lg:pt-8',
                      )}
                    >
                      <BenefitGrowthVisual />
                    </div>
                  </>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
