import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ArrowLeftProps = SVGProps<SVGSVGElement>

export default function ArrowLeft(props: ArrowLeftProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-[40px] h-[40px]', className)}
      viewBox="0 0 46 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d="M18.6345 34.3308L7.30383 23.0001L18.6345 11.6694"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M39.0372 23L7.62122 23"
        stroke="currentColor"
        strokeWidth="3"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
