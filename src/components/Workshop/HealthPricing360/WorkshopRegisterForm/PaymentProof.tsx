import type { ComponentPropsWithRef, Ref } from 'react'
import { PROOF_ACCEPT } from '@/composables/useWorkshopRegistration'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'
import WorkshopField from '../WorkshopField'
import { fieldAttributes } from './fieldAttributes'

export interface PaymentProofProps extends ComponentPropsWithRef<'div'> {
  file: File | null
  proofInput: Ref<HTMLInputElement>
  preview: string
  error?: string
  dragging: boolean
  onProofChange: (file: File | null) => void
  onDraggingChange: (dragging: boolean) => void
}

const F = 'workshop.form'

export default function PaymentProof(props: PaymentProofProps) {
  const { file, proofInput, preview, error, dragging, onProofChange, onDraggingChange, className, ...attributes } =
    props
  const { t, locale } = useI18n()

  const fileSize = (bytes: number): string => {
    const intl = locale === 'id' ? 'id-ID' : 'en-GB'
    if (bytes >= 1024 * 1024) {
      const megabytes = (bytes / (1024 * 1024)).toLocaleString(intl, { maximumFractionDigits: 1 })
      return `${megabytes} MB`
    }
    return `${Math.max(1, Math.round(bytes / 1024)).toLocaleString(intl)} KB`
  }

  return (
    <WorkshopField
      id="hp-paymentProof"
      label={t(`${F}.proof.label`)}
      error={error}
      className={classNames('sm:col-span-2', className)}
      {...attributes}
    >
      <input
        ref={proofInput}
        {...fieldAttributes('paymentProof', error)}
        type="file"
        name="payment_proof"
        accept={PROOF_ACCEPT}
        className="peer sr-only"
        onChange={(event) => {
          const selected = event.currentTarget.files?.[0]
          if (selected) onProofChange(selected)
        }}
      />
      {file ? (
        <div
          className={classNames(
            'flex items-center gap-3 rounded-xl border bg-white p-3',
            'transition-[border-color,box-shadow] peer-focus-visible:ring-4',
            'peer-focus-visible:ring-[#1AB24F]/15 dark:bg-[#141819]',
            error ? 'border-[#F87171]' : 'border-[#D0D5DD] dark:border-white/10',
          )}
        >
          {preview ? (
            <img src={preview} alt="" className="w-12 h-12 shrink-0 rounded-lg object-cover" />
          ) : (
            <span
              className={classNames(
                'w-12 h-12 shrink-0 rounded-lg bg-[#F2F4F7] flex items-center justify-center',
                'text-[#667085] dark:bg-white/[0.06] dark:text-[#A3A3A3]',
              )}
            >
              <svg
                viewBox="0 0 24 24"
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 3H7.5A1.5 1.5 0 0 0 6 4.5v15A1.5 1.5 0 0 0 7.5 21h9a1.5 1.5 0 0 0 1.5-1.5V7l-4-4Z" />
                <path d="M14 3v4h4" />
              </svg>
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-[600] text-[#0F172A] dark:text-white">{file.name}</p>
            <p className="text-[12.5px] text-[#667085] dark:text-[#A3A3A3]">{fileSize(file.size)}</p>
          </div>
          <label
            htmlFor="hp-paymentProof"
            className={classNames(
              'shrink-0 cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] font-[600] text-[#159447]',
              'transition-colors hover:bg-[#1AB24F]/10 dark:text-[#5EE38F]',
            )}
          >
            {t(`${F}.proof.change`)}
          </label>
          <button
            type="button"
            className={classNames(
              'shrink-0 rounded-lg px-2.5 py-1.5 text-[13px] font-[600] text-[#667085]',
              'transition-colors hover:bg-[#F2F4F7] hover:text-[#B91C1C] dark:text-[#A3A3A3]',
              'dark:hover:bg-white/[0.06] dark:hover:text-[#FCA5A5]',
            )}
            onClick={() => onProofChange(null)}
          >
            {t(`${F}.proof.remove`)}
          </button>
        </div>
      ) : (
        <label
          htmlFor="hp-paymentProof"
          className={classNames(
            'flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2',
            'border-dashed px-4 py-6 text-center transition-colors peer-focus-visible:ring-4',
            'peer-focus-visible:ring-[#1AB24F]/15',
            error
              ? 'border-[#F87171]'
              : dragging
                ? 'border-[#1AB24F] bg-[#1AB24F]/[0.05]'
                : 'border-[#D0D5DD] hover:border-[#1AB24F]/60 hover:bg-[#1AB24F]/[0.03] dark:border-white/15',
          )}
          onDragOver={(event) => {
            event.preventDefault()
            onDraggingChange(true)
          }}
          onDragLeave={() => onDraggingChange(false)}
          onDrop={(event) => {
            event.preventDefault()
            onDraggingChange(false)
            const dropped = event.dataTransfer?.files?.[0]
            if (dropped) onProofChange(dropped)
          }}
        >
          <span
            className={classNames(
              'pointer-events-none w-10 h-10 rounded-full bg-[#1AB24F]/10 flex items-center',
              'justify-center text-[#1AB24F]',
            )}
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 15V4" />
              <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
              <path d="M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15" />
            </svg>
          </span>
          <span className="pointer-events-none text-[14px] font-[600] text-[#0F172A] dark:text-white">
            {t(`${F}.proof.choose`)}{' '}
            <span className="hidden sm:inline font-[500] text-[#667085] dark:text-[#A3A3A3]">
              {t(`${F}.proof.drop`)}
            </span>
          </span>
          <span className="pointer-events-none text-[12.5px] text-[#667085] dark:text-[#A3A3A3]">
            {t(`${F}.proof.hint`)}
          </span>
        </label>
      )}
    </WorkshopField>
  )
}
