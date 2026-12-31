import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type TrashProps = SVGProps<SVGSVGElement>

export default function Trash(props: TrashProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M26.6667 6.66675V26.1334C26.6667 26.9821 26.3295 27.796 25.7294 28.3962C25.1293 28.9963 24.3154 29.3334' +
          ' 23.4667 29.3334H8.53333C7.68464 29.3334 6.87071 28.9963 6.27059 28.3962C5.67047 27.796 5.33333 26.9821' +
          ' 5.33333 26.1334V6.66675M20 29.3334V25.0667C20 24.7838 19.8876 24.5125 19.6876 24.3125C19.4875 24.1125' +
          ' 19.2162 24.0001 18.9333 24.0001H13.0667C12.7838 24.0001 12.5125 24.1125 12.3124 24.3125C12.1124 24.5125' +
          ' 12 24.7838 12 25.0667V29.3334M3.73333 2.66675H28.2667C28.5496 2.66675 28.8209 2.77913 29.0209 2.97917' +
          'C29.2209 3.17921 29.3333 3.45052 29.3333 3.73341V5.60008C29.3333 5.88298 29.2209 6.15429 29.0209 6.35433' +
          'C28.8209 6.55437 28.5496 6.66675 28.2667 6.66675H3.73333C3.45043 6.66675 3.17912 6.55437 2.97908 6.35433' +
          'C2.77904 6.15429 2.66666 5.88298 2.66666 5.60008V3.73341C2.66666 3.45052 2.77904 3.17921 2.97908 2.97917' +
          'C3.17912 2.77913 3.45043 2.66675 3.73333 2.66675Z'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
