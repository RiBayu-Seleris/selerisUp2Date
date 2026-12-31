import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ResourceBlogProps = SVGProps<SVGSVGElement>

export default function ResourceBlog(props: ResourceBlogProps) {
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
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h10A1.5 1.5 0 0 1 17 5.5V19a1 1 0 0 0 1 1H6a2 2 0 0 1-2-2V5.5Z" />
      <path d="M17 9h2a1 1 0 0 1 1 1v8a2 2 0 0 1-2 2" />
      <path d="M7.5 8h6" />
      <path d="M7.5 11.5h6" />
      <path d="M7.5 15h3.5" />
    </svg>
  )
}
