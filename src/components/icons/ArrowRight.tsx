import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ArrowRightProps = SVGProps<SVGSVGElement>

export default function ArrowRight(props: ArrowRightProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 46 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d="M27.1767 34.3308L38.5073 23.0001L27.1767 11.6694"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.77395 23L38.1899 23"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
