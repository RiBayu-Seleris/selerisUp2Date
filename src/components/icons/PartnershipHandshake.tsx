import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PartnershipHandshakeProps = SVGProps<SVGSVGElement>

export default function PartnershipHandshake(props: PartnershipHandshakeProps) {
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
      <path d="M3 7.5v8" />
      <path d="M21 7.5v8" />
      <path d="M21 8.5h-2.6l-2.8-1.7a2.2 2.2 0 0 0-2.2 0L9.6 8.9a1.3 1.3 0 0 0 1.3 2.3l2.6-1.4 4.9 4.6" />
      <path d="M3 8.5h2.2l2.6-1.6" />
      <path d="M3 14.5h2l4.6 4a1.3 1.3 0 0 0 1.8-1.9" />
      <path d="m11.4 16.6.9.8a1.3 1.3 0 0 0 1.8-1.9l-.9-.8" />
      <path d="M14.1 15.5a1.3 1.3 0 0 0 1.8-1.9" />
      <path d="M18.4 14.4H21" />
    </svg>
  )
}
