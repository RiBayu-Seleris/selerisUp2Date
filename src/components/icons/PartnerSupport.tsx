import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnerSupportProps = SVGProps<SVGSVGElement>

export default function PartnerSupport(props: PartnerSupportProps) {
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
      <path d="M4.5 13.5V12a7.5 7.5 0 0 1 15 0v1.5" />
      <path d="M4.5 13.5h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-4Z" />
      <path d="M19.5 13.5h-2a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-4Z" />
      <path d="M18.5 18.5v.5a2.5 2.5 0 0 1-2.5 2.5h-3" />
    </svg>
  )
}
