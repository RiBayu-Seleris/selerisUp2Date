import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type TechDeepVitalsProps = SVGProps<SVGSVGElement>

export default function TechDeepVitals(props: TechDeepVitalsProps) {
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
      <path d="M12 20s-7.5-4.6-7.5-10.1A4.1 4.1 0 0 1 12 7.3a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z" />
      <path d="M7.6 12.4h2.1l1.2-2 1.9 4 1.2-2h2.4" />
    </svg>
  )
}
