import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ChecklistProps = SVGProps<SVGSVGElement>

export default function Checklist(props: ChecklistProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 62 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path d="M18 32.26L26.5068 41L45 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
