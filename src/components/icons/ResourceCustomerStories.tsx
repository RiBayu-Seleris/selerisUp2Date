import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ResourceCustomerStoriesProps = SVGProps<SVGSVGElement>

export default function ResourceCustomerStories(props: ResourceCustomerStoriesProps) {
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
      <path d="M20.5 14.5a2 2 0 0 1-2 2H8l-4.5 4V5.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
      <path d="M8.5 13a1.8 1.8 0 0 0 1.8-1.8V7.8H8.5" />
      <path d="M13.7 13a1.8 1.8 0 0 0 1.8-1.8V7.8h-1.8" />
    </svg>
  )
}
