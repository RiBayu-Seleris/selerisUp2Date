import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnerMarketingProps = SVGProps<SVGSVGElement>

export default function PartnerMarketing(props: PartnerMarketingProps) {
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
      <path d="M4 10v4a1 1 0 0 0 1 1h2.5l7 4V5l-7 4H5a1 1 0 0 0-1 1Z" />
      <path d="M7.5 15v3.5a1.5 1.5 0 0 0 3 0V16.4" />
      <path d="M18 9.2a4 4 0 0 1 0 5.6" />
    </svg>
  )
}
