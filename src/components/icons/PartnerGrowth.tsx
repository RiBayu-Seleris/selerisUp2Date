import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnerGrowthProps = SVGProps<SVGSVGElement>

export default function PartnerGrowth(props: PartnerGrowthProps) {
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
      <path d="M3.5 17.5 9 12l3.5 3.5 8-8" />
      <path d="M14.5 7.5h6v6" />
    </svg>
  )
}
