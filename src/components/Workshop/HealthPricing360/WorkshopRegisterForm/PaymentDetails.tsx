import type { ComponentPropsWithRef } from 'react'
import { formatRupiah } from '@/composables/useWorkshopInfo'
import type { WorkshopRegistrationValues } from '@/composables/useWorkshopRegistration'
import type { WorkshopBankAccount, WorkshopEvent, WorkshopPayment } from '@/Data/workshops/healthpricing360'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import { pickText } from '@/utils/workshopText'

export interface PaymentDetailsProps extends ComponentPropsWithRef<'section'> {
  payment: WorkshopPayment
  price: WorkshopEvent['price']
  priceLabel: string | null
  form: Pick<WorkshopRegistrationValues, 'participation' | 'teamSize'>
  copied: number
  onCopyNumber: (account: WorkshopBankAccount, index: number) => void
}

const F = 'workshop.form'

const COPY_ICON_OUTLINE =
  'M9.5 8h9A1.5 1.5 0 0 1 20 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 18.5v-9A1.5 1.5 0 0 1 9.5 8Z'

export default function PaymentDetails(props: PaymentDetailsProps) {
  const { payment, price, priceLabel, form, copied, onCopyNumber, className, ...attributes } = props
  const { t, locale } = useI18n()
  const amount = price === 0 ? '' : priceLabel || ''
  const isTeam = form.participation === 'team'
  const teamSize = Number(form.teamSize)
  const teamCount = isTeam && Number.isInteger(teamSize) && teamSize >= 2 && teamSize <= 500 ? teamSize : 0
  const teamTotal = teamCount && typeof price === 'number' && price > 0 ? formatRupiah(price * teamCount) : ''
  const paymentNote = pickText(payment.instructions, locale)

  return (
    <section
      aria-labelledby="hp-payment-title"
      className={classNames(
        'sm:col-span-2 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 sm:p-5',
        'dark:border-white/10 dark:bg-white/[0.03]',
        className,
      )}
      {...attributes}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 id="hp-payment-title" className="text-[14.5px] font-[700] text-[#0F172A] dark:text-white">
          {t(`${F}.payment.title`)}
        </h3>
        {amount ? (
          <div className="text-right">
            <p className="text-[15px] font-[700] text-[#0B1324] dark:text-white">
              <span className="sr-only">{teamTotal ? t(`${F}.payment.total`) : t('workshop.info.price')}: </span>
              {teamTotal || amount}
            </p>
            {isTeam ? (
              <p className="mt-0.5 text-[12px] leading-snug text-[#667085] dark:text-[#A3A3A3]">
                {teamTotal ? t(`${F}.payment.perTeam`, { n: teamCount, price: amount }) : t(`${F}.payment.perPerson`)}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
      <p className="mt-1 text-[13px] leading-[1.6] text-[#6B7280] dark:text-[#A3A3A3]">
        {payment.accounts.length > 1 ? t(`${F}.payment.leadMany`) : t(`${F}.payment.lead`)}
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {payment.accounts.map((account, index) => (
          <li
            key={`${account.bank}-${account.number}`}
            className={classNames(
              'flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white',
              'px-4 py-3 dark:border-white/10 dark:bg-[#141819]',
            )}
          >
            <div className="min-w-0">
              {account.bank ? (
                <p
                  className={classNames(
                    'font-mono text-[11px] font-[600] uppercase tracking-[0.14em] text-[#667085]',
                    'dark:text-[#A3A3A3]',
                  )}
                >
                  {account.bank}
                </p>
              ) : null}
              <p
                id={`hp-account-${index}`}
                className={classNames(
                  'mt-1 font-mono text-[18px] sm:text-[20px] font-[700] tracking-[0.04em] text-[#0B1324]',
                  'dark:text-white select-all break-all',
                )}
              >
                {account.number}
              </p>
              {account.holder ? (
                <p className="mt-0.5 text-[12.5px] leading-snug text-[#667085] dark:text-[#A3A3A3]">
                  {t(`${F}.payment.holder`, { name: account.holder })}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              className={classNames(
                'shrink-0 inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px]',
                'font-[600] transition-colors',
                copied === index
                  ? 'border-[#1AB24F] bg-[#1AB24F]/[0.08] text-[#138A3D] dark:text-[#5EE38F]'
                  : classNames(
                      'border-[#E5E7EB] text-[#0F172A] hover:border-[#1AB24F] hover:text-[#159447]',
                      'dark:border-white/15 dark:text-white',
                    ),
              )}
              aria-label={t(`${F}.payment.copyLabel`, { number: account.number })}
              onClick={() => onCopyNumber(account, index)}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {copied === index ? (
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                ) : (
                  <>
                    <path d={COPY_ICON_OUTLINE} />
                    <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />
                  </>
                )}
              </svg>{' '}
              {copied === index ? t(`${F}.payment.copied`) : t(`${F}.payment.copy`)}
            </button>
          </li>
        ))}
      </ul>
      {paymentNote ? (
        <p className="mt-3 whitespace-pre-line text-[12.5px] leading-[1.6] text-[#6B7280] dark:text-[#A3A3A3]">
          {paymentNote}
        </p>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {copied >= 0 ? t(`${F}.payment.copied`) : ''}
      </span>
    </section>
  )
}
