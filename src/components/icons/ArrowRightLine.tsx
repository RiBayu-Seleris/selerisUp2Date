import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ArrowRightLineProps = SVGProps<SVGSVGElement>

export default function ArrowRightLine(props: ArrowRightLineProps) {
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
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}
