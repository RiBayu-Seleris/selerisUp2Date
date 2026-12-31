import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnershipLicenseProps = SVGProps<SVGSVGElement>

export default function PartnershipLicense(props: PartnershipLicenseProps) {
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
      <path d="M12.5 20.5H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h6.5L18 8v2" />
      <path d="M13.5 3.5V8H18" />
      <path d="M8.5 12h4" />
      <path d="M8.5 15.5h2" />
      <circle cx="17" cy="15" r="2.6" />
      <path d="m15.4 17.1-.9 3.4 2.5-1.2 2.5 1.2-.9-3.4" />
    </svg>
  )
}
