import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ShareProps = SVGProps<SVGSVGElement>

export default function Share(props: ShareProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M13 6.91394V2.58594L17.707 7.29294L21.481 11.0669L17.64 14.2679L13 18.1349V13.8999C4.85396 13.2859 1.99996' +
          ' 17.9999 1.99996 17.9999C1.99996 15.0629 2.24196 12.0149 4.55096 9.70694C7.23496 7.02194 11.122 6.83194 13' +
          ' 6.91394Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
