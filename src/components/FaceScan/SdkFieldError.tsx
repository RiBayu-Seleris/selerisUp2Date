import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface SdkFieldErrorProps extends ComponentPropsWithRef<'p'> {
  pesan?: string
}

export default function SdkFieldError(props: SdkFieldErrorProps) {
  const { pesan = '', className, ...attributes } = props

  return pesan ? (
    <p
      className={classNames(
        'flex items-start gap-1.5 text-[12px] leading-snug text-red-600 dark:text-red-400',
        className,
      )}
      {...attributes}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5 shrink-0 mt-px"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </svg>
      <span>{pesan}</span>
    </p>
  ) : null
}
