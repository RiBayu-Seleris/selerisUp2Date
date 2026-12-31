import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type Circle2Props = SVGProps<SVGSVGElement>

export default function Circle2(props: Circle2Props) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="400"
      height="400"
      viewBox="0 0 559 559"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M559 279.5C559 433.864 433.864 559 279.5 559C125.136 559 0 433.864 0 279.5C0 125.136 125.136 0 279.5 0' +
          'C433.864 0 559 125.136 559 279.5ZM114.524 279.5C114.524 370.614 188.386 444.476 279.5 444.476C370.614' +
          ' 444.476 444.476 370.614 444.476 279.5C444.476 188.386 370.614 114.524 279.5 114.524C188.386 114.524' +
          ' 114.524 188.386 114.524 279.5Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
