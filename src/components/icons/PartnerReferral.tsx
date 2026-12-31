import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnerReferralProps = SVGProps<SVGSVGElement>

export default function PartnerReferral(props: PartnerReferralProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <circle cx="12" cy="7.6" r="2.9" />
      <path d="M7.4 19.5v-1.3a4.6 4.6 0 0 1 9.2 0v1.3Z" />
      <circle cx="5.4" cy="9.4" r="2.1" />
      <path d="M2.6 17.6v-.6a3.1 3.1 0 0 1 4.4-2.8" />
      <circle cx="18.6" cy="9.4" r="2.1" />
      <path d="M21.4 17.6v-.6a3.1 3.1 0 0 0-4.4-2.8" />
    </svg>
  )
}
