import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ShieldProps = SVGProps<SVGSVGElement>

export default function Shield(props: ShieldProps) {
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
          'M4 6.17075L16.006 2.66675L28 6.17075V13.3561C27.9995 17.0384 26.8406 20.6273 24.6872 23.6145C22.5339' +
          ' 26.6016 19.4954 28.8356 16.002 30.0001C12.5073 28.8361 9.46753 26.6019 7.3134 23.6141C5.15927 20.6262' +
          ' 4.00005 17.0362 4 13.3527V6.17075Z'
        }
        stroke="currentColor"
        strokeWidth="2.6087"
        strokeLinejoin="round"
      />
    </svg>
  )
}
