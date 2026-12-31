import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ChevronDownProps = SVGProps<SVGSVGElement>

export default function ChevronDown(props: ChevronDownProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path d="M7 10L12 15L17 10" stroke="#6E6E6E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
