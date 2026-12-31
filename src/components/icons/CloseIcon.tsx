import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type CloseIconProps = SVGProps<SVGSVGElement>

export default function CloseIcon(props: CloseIconProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-8 h-8', className)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <g id="Menu / Close_SM">
        <path
          id="Vector"
          d="M16 16L12 12M12 12L8 8M12 12L16 8M12 12L8 16"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
