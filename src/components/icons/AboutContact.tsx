import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type AboutContactProps = SVGProps<SVGSVGElement>

export default function AboutContact(props: AboutContactProps) {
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
      <path d="M5.5 5.5h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  )
}
