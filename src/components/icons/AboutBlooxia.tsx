import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type AboutBlooxiaProps = SVGProps<SVGSVGElement>

export default function AboutBlooxia(props: AboutBlooxiaProps) {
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
      <path d="M9 3.5h6" />
      <path d="M10 3.5v5.4l-4.6 8.3a2.2 2.2 0 0 0 1.9 3.3h9.4a2.2 2.2 0 0 0 1.9-3.3L14 8.9V3.5" />
      <path d="M6.9 14.5h10.2" />
    </svg>
  )
}
