import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ArrowUpRightProps = SVGProps<SVGSVGElement>

export default function ArrowUpRight(props: ArrowUpRightProps) {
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
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  )
}
