import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type CircleProps = SVGProps<SVGSVGElement>

export default function Circle(props: CircleProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="559"
      height="559"
      viewBox="0 0 559 559"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M559 279.5C559 433.864 433.864 559 279.5 559C125.136 559 0 433.864 0 279.5C0 125.136 125.136 0 279.5 0' +
          'C433.864 0 559 125.136 559 279.5ZM87.8617 279.5C87.8617 385.339 173.661 471.138 279.5 471.138C385.339' +
          ' 471.138 471.138 385.339 471.138 279.5C471.138 173.661 385.339 87.8617 279.5 87.8617C173.661 87.8617' +
          ' 87.8617 173.661 87.8617 279.5Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
