import type { ComponentPropsWithRef } from 'react'
import type { WorkshopEvent } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface RegistrationSuccessProps extends ComponentPropsWithRef<'div'> {
  submittedName: string
  registrationCode: string
  paidSubmission: boolean
  format: WorkshopEvent['format']
  onRegisterAgain: () => void
  onDone?: () => void
}

const F = 'workshop.form'

export default function RegistrationSuccess(props: RegistrationSuccessProps) {
  const { submittedName, registrationCode, paidSubmission, format, onRegisterAgain, onDone, className, ...attributes } =
    props
  const { t } = useI18n()
  const formatKey = format && ['online', 'onsite', 'hybrid'].includes(format) ? format : 'other'
  const successText = paidSubmission
    ? t(`${F}.result.paidText.${formatKey}`, { name: submittedName })
    : t(`${F}.result.successText`, { name: submittedName })

  return (
    <div
      tabIndex={-1}
      role="status"
      className={classNames('flex flex-col items-center justify-center text-center py-8 outline-none', className)}
      {...attributes}
    >
      <span className="w-16 h-16 rounded-full bg-[#1AB24F]/10 flex items-center justify-center text-[#1AB24F]">
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      </span>
      <h3 className="mt-6 text-[22px] sm:text-[26px] font-[700] text-[#0F172A] dark:text-white">
        {t(`${F}.result.successTitle`)}
      </h3>
      <p className="mt-3 max-w-[440px] text-[15px] leading-[1.7] text-[#4B5563] dark:text-[#A3A3A3]">{successText}</p>
      {registrationCode ? (
        <div
          className={classNames(
            'mt-6 flex flex-col items-center gap-1 rounded-2xl border border-[#1AB24F]/30',
            'bg-[#1AB24F]/[0.06] px-6 py-4',
          )}
        >
          <span
            className={classNames(
              'font-mono text-[11px] font-[600] uppercase tracking-[0.14em] text-[#667085]',
              'dark:text-[#A3A3A3]',
            )}
          >
            {t(`${F}.result.codeLabel`)}
          </span>
          <span
            className={classNames(
              'font-mono text-[22px] font-[700] tracking-[0.04em] text-[#0B1324] dark:text-white',
              'select-all',
            )}
          >
            {registrationCode}
          </span>
          <span className="text-[12.5px] text-[#667085] dark:text-[#A3A3A3]">{t(`${F}.result.codeHint`)}</span>
        </div>
      ) : null}
      <button
        type="button"
        className={classNames(
          'mt-8 inline-flex h-11 items-center rounded-xl border border-[#E5E7EB] px-5 text-[14px]',
          'font-[600] text-[#0F172A] transition-colors hover:border-[#1AB24F] hover:text-[#159447]',
          'dark:border-white/15 dark:text-white',
        )}
        onClick={onRegisterAgain}
      >
        {t(`${F}.result.again`)}
      </button>
      <button
        type="button"
        className={classNames(
          'mt-3 text-[13.5px] font-[600] text-[#667085] hover:text-[#0B1324] dark:text-[#A3A3A3]',
          'dark:hover:text-white',
        )}
        onClick={() => onDone?.()}
      >
        {t('workshop.healthpricing360.modal.close')}
      </button>
    </div>
  )
}
