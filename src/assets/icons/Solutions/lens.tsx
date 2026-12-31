import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type LensProps = SVGProps<SVGSVGElement>

export default function Lens(props: LensProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M22.8457 22.8457L29.7143 29.7142M1.14288 13.7143C1.14288 17.0484 2.46737 20.246 4.82497 22.6036C7.18257' +
          ' 24.9612 10.3802 26.2857 13.7143 26.2857C17.0485 26.2857 20.2461 24.9612 22.6037 22.6036C24.9613 20.246' +
          ' 26.2857 17.0484 26.2857 13.7143C26.2857 10.3801 24.9613 7.18251 22.6037 4.82491C20.2461 2.46731 17.0485' +
          ' 1.14282 13.7143 1.14282C10.3802 1.14282 7.18257 2.46731 4.82497 4.82491C2.46737 7.18251 1.14288 10.3801' +
          ' 1.14288 13.7143Z'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.75085 14.0708H9.248L11.6069 9.57251L15.1794 17.8582L18.2491 14.0708H21.6777"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
