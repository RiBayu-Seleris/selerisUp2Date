import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ResourceWorkshopProps = SVGProps<SVGSVGElement>

export default function ResourceWorkshop(props: ResourceWorkshopProps) {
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
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M3.5 10h17" />
      <path d="M8 14h3" />
    </svg>
  )
}
