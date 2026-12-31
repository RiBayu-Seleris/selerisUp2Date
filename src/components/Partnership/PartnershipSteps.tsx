import type { ComponentPropsWithRef, CSSProperties } from 'react'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import SectionHeading from '@/components/Partnership/SectionHeading'
import { joinSteps } from '@/Data/PartnershipList'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import styles from './PartnershipSteps.module.css'

const NAMESPACE = 'partnershipPage.steps'
const STEP_INTERVAL_MS = 450

const steps = joinSteps.map((key, index) => ({
  key,
  number: String(index + 1).padStart(2, '0'),
  isLast: index === joinSteps.length - 1,
  style: { '--step-delay': `${index * STEP_INTERVAL_MS}ms` } as CSSProperties,
}))

export interface PartnershipStepsProps extends ComponentPropsWithRef<'section'> {}

export default function PartnershipSteps(props: PartnershipStepsProps) {
  const { className, ...attributes } = props
  const { t } = useI18n()

  return (
    <section
      className={classNames('relative isolate px-8 pb-24 lg:px-6 lg:pb-32 xl:px-8', className)}
      aria-labelledby="partnership-steps-title"
      {...attributes}
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <BackdropGrid className="inset-x-0 top-[30%] h-[380px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_10%,transparent_75%)]" />
        <BackdropGlow
          className={classNames(
            'left-[calc(50%-320px)] top-[calc(50%-200px)] h-[440px] w-[640px]',
            'bg-[radial-gradient(closest-side,rgba(26,178,79,0.1),transparent)]',
            'dark:bg-[radial-gradient(closest-side,rgba(61,220,132,0.07),transparent)]',
          )}
        />
      </div>
      <SectionHeading
        headingId="partnership-steps-title"
        eyebrow={t(`${NAMESPACE}.eyebrow`)}
        title={t(`${NAMESPACE}.title`)}
      />
      <ol
        data-aos="partnership-steps"
        className={classNames(
          styles.stepsTimeline,
          'mx-auto mt-12 grid max-w-[1080px] md:mt-16 md:grid-cols-3 md:gap-x-8',
        )}
      >
        {steps.map((step) => (
          <li
            key={step.key}
            className={classNames(
              'relative grid grid-cols-[48px_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 md:row-span-3',
              'md:grid-cols-1 md:grid-rows-subgrid md:justify-items-center md:gap-y-0 md:pb-0 md:text-center',
            )}
            style={step.style}
          >
            {!step.isLast ? (
              <span
                className={classNames(
                  'step-connector absolute bottom-2 left-[23px] top-[56px] w-[2px] overflow-hidden',
                  'rounded-full bg-[#D5E8DD] md:bottom-auto md:left-[calc(50%+40px)]',
                  'md:right-[calc(-50%+8px)] md:top-[27px] md:h-[2px] md:w-auto dark:bg-white/10',
                )}
                aria-hidden="true"
              >
                <span
                  className={classNames(
                    styles.stepConnectorFill,
                    'absolute inset-0 bg-gradient-to-b from-[#1AB24F] to-[#0A8C42] md:bg-gradient-to-r',
                    'dark:from-[#3DDC84] dark:to-[#1AB24F]',
                  )}
                />
              </span>
            ) : null}
            {!step.isLast ? <span className={styles.stepFlow} aria-hidden="true" /> : null}
            <span
              className={classNames(
                styles.stepNode,
                'relative row-span-2 grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br',
                'from-[#10844A] to-[#0A6B45] text-[15px] font-semibold text-white shadow-sm ring-[6px]',
                'ring-[#1AB24F]/10 md:row-span-1 md:h-14 md:w-14 md:text-[16px] dark:ring-[#3DDC84]/10',
              )}
              aria-hidden="true"
            >
              {step.number}
            </span>
            <h3
              className={classNames(
                styles.stepCopy,
                'pt-2.5 text-[18px] font-semibold leading-snug text-[#0B3146] sm:text-[19px] md:mt-6 md:pt-0',
                'dark:text-[#F1F5F4]',
              )}
            >
              {t(`${NAMESPACE}.items.${step.key}.title`)}
            </h3>
            <p
              className={classNames(
                styles.stepCopy,
                'mt-2 max-w-[320px] text-[15px] leading-[1.7] text-[#56636F] dark:text-[#B5B5B5]',
              )}
            >
              {t(`${NAMESPACE}.items.${step.key}.description`)}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
