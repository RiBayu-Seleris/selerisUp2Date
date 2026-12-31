import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnershipApiProps = SVGProps<SVGSVGElement>

export default function PartnershipApi(props: PartnershipApiProps) {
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
      <path d="M8.5 7.5 4 12l4.5 4.5" />
      <path d="M15.5 7.5 20 12l-4.5 4.5" />
      <path d="M13.5 5 10.5 19" />
    </svg>
  )
}
