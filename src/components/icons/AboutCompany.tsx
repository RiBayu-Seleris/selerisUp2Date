import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type AboutCompanyProps = SVGProps<SVGSVGElement>

export default function AboutCompany(props: AboutCompanyProps) {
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
      <path d="M4 20h16" />
      <path d="M6 20V5.5A1.5 1.5 0 0 1 7.5 4h6A1.5 1.5 0 0 1 15 5.5V20" />
      <path d="M15 9h2.5A1.5 1.5 0 0 1 19 10.5V20" />
      <path d="M9 8h3" />
      <path d="M9 11.5h3" />
      <path d="M9 15h3" />
    </svg>
  )
}
