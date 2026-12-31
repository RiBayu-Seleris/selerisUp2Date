import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface WorkshopFieldProps extends ComponentPropsWithRef<'div'> {
  id: string
  label: string
  error?: string
  optional?: boolean
}

export default function WorkshopField(props: WorkshopFieldProps) {
  const { id, label, error = '', optional = false, className, children, ...attributes } = props
  const { t } = useI18n()

  return (
    <div className={classNames('flex flex-col', className)} {...attributes}>
      <label
        htmlFor={id}
        className="flex items-center justify-between gap-3 text-[13.5px] font-[600] text-[#1F2937] dark:text-[#E5E7EB]"
      >
        {label}{' '}
        {optional ? (
          <span className="text-[11.5px] font-[500] text-[#9CA3AF] dark:text-[#737373]">
            {t('workshop.form.optional')}
          </span>
        ) : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-[500] text-[#DC2626] dark:text-[#F87171]"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7.5v5.5M12 16.5h.01" />
          </svg>{' '}
          {error}
        </p>
      ) : null}
    </div>
  )
}
