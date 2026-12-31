import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ChevronsDownProps = SVGProps<SVGSVGElement>

export default function ChevronsDown(props: ChevronsDownProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path d="m7 6.5 5 5 5-5" />
      <path d="m7 12.5 5 5 5-5" />
    </svg>
  )
}
