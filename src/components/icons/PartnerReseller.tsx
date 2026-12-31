import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnerResellerProps = SVGProps<SVGSVGElement>

export default function PartnerReseller(props: PartnerResellerProps) {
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
      <path d="M4.5 10.5v9h15v-9" />
      <path d="M3 10.5 4.8 4.5h14.4l1.8 6" />
      <path d="M3 10.5a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M10 19.5v-4.5h4v4.5" />
    </svg>
  )
}
