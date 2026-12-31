import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type TechDeepRiskProps = SVGProps<SVGSVGElement>

export default function TechDeepRisk(props: TechDeepRiskProps) {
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
      <path d="M4.5 16.5a7.5 7.5 0 1 1 15 0" />
      <path d="M12 16.5l3.4-4.4" />
      <path d="M4.5 19.5h15" />
    </svg>
  )
}
