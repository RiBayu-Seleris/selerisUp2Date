import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type CommentProps = SVGProps<SVGSVGElement>

export default function Comment(props: CommentProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d={
          'M5 6.98534C5 6.45879 5.20801 5.95381 5.57828 5.58149C5.94854 5.20917 6.45073 5 6.97436 5H17.0256C17.5493 5' +
          ' 18.0515 5.20917 18.4217 5.58149C18.792 5.95381 19 6.45879 19 6.98534V14.2047C19 14.7313 18.792 15.2363' +
          ' 18.4217 15.6086C18.0515 15.9809 17.5493 16.1901 17.0256 16.1901H9.10021C8.82738 16.1901 8.56964 16.315' +
          ' 8.39949 16.5294L6.72667 18.6324C6.15374 19.3515 5 18.945 5 18.0238V6.98534Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
