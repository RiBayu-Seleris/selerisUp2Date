import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type CompanyPrivacyProps = SVGProps<SVGSVGElement>

export default function CompanyPrivacy(props: CompanyPrivacyProps) {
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
      <path d="M12 3l7 3v5.5c0 4.2-2.9 7.9-7 9.5-4.1-1.6-7-5.3-7-9.5V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  )
}
