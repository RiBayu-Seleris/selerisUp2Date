import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type AboutTeamProps = SVGProps<SVGSVGElement>

export default function AboutTeam(props: AboutTeamProps) {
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
      <path d="M9 11.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
      <path d="M15.5 5.8a3 3 0 0 1 0 5.4" />
      <path d="M17 14.2a5.5 5.5 0 0 1 3.5 5.3" />
    </svg>
  )
}
