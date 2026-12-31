import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type AboutInnovationProps = SVGProps<SVGSVGElement>

export default function AboutInnovation(props: AboutInnovationProps) {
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
      <path d="M9.5 17.5h5" />
      <path d="M10.2 20.5h3.6" />
      <path d="M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.6.5.8 1.1.8 1.8v.3h5v-.3c0-.7.2-1.3.8-1.8A5.5 5.5 0 0 0 12 3.5z" />
    </svg>
  )
}
