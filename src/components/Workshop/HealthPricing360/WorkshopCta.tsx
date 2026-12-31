import type { ComponentPropsWithRef } from 'react'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { useWorkshopContent } from '@/composables/useWorkshopContent'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { useOpenRegistration } from './registrationContext'
import styles from './WorkshopCta.module.css'

export interface WorkshopCtaProps extends ComponentPropsWithRef<'section'> {
  workshop?: Workshop | null
}

const NS = 'workshop.healthpricing360'

export default function WorkshopCta(props: WorkshopCtaProps) {
  const { workshop = null, className, ...attributes } = props
  const { t } = useI18n()
  const content = useWorkshopContent(workshop)
  const openRegistration = useOpenRegistration()

  return (
    <section
      id="daftar"
      className={classNames('relative w-full px-4 sm:px-8 mt-20 lg:mt-28 scroll-mt-24', className)}
      {...attributes}
    >
      <div
        data-aos="fade-up"
        className={classNames(
          styles.ctaPanel,
          'relative isolate overflow-hidden rounded-[28px] md:rounded-[36px] px-6 py-10 sm:px-12',
          'sm:py-14 xl:px-16 text-white',
        )}
      >
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 -left-[10%] -bottom-[60%] w-[50%] aspect-square rounded-full',
            'bg-[#1AB24F]/25 blur-[110px]',
          )}
        />
        <div
          aria-hidden="true"
          className={classNames(
            'absolute -z-10 right-[5%] -top-[70%] w-[45%] aspect-square rounded-full bg-[#0071E7]/30',
            'blur-[120px]',
          )}
        />
        <svg
          aria-hidden="true"
          className="absolute -z-10 -right-24 top-1/2 w-[420px] h-[420px] -translate-y-1/2 opacity-[0.14]"
          viewBox="0 0 420 420"
          fill="none"
        >
          <circle cx="210" cy="210" r="208" stroke="white" />
          <circle cx="210" cy="210" r="160" stroke="white" strokeDasharray="2 8" />
          <circle cx="210" cy="210" r="112" stroke="white" />
          <path d="M210 2a208 208 0 0 1 208 208" stroke="#3DDC84" strokeWidth="3" strokeLinecap="round" />
        </svg>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-[720px]">
            <p
              className={classNames(
                'inline-flex items-center gap-2 font-mono text-[11px] sm:text-[12px] font-[600]',
                'uppercase tracking-[0.16em] text-[#3DDC84]',
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#3DDC84]" /> {t(`${NS}.cta.kicker`)}
            </p>
            <h2 className="mt-4 text-[24px] sm:text-[32px] xl:text-[38px] font-[700] leading-[1.2] tracking-[-0.02em]">
              {content.text('ctaTitle', `${NS}.register.title`)}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16.5px] leading-[1.7] text-white/70">
              {content.text('ctaDescription', `${NS}.register.desc`)}
            </p>
          </div>
          <button
            type="button"
            className={classNames(
              'group shrink-0 inline-flex h-14 items-center justify-center gap-2 rounded-2xl',
              'bg-[#1AB24F] px-8 text-[15.5px] font-[600] text-white',
              'shadow-[0_16px_40px_-14px_rgba(26,178,79,0.9)] transition-all hover:bg-[#16A046]',
              'active:scale-[0.98]',
            )}
            onClick={() => openRegistration()}
          >
            {t(`${NS}.cta.button`)}{' '}
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
