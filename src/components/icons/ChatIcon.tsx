import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type ChatIconProps = SVGProps<SVGSVGElement>

export default function ChatIcon(props: ChatIconProps) {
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
          'M29.3334 14.3334V18.3334C29.3334 23.6667 26.6667 26.3334 21.3334 26.3334H20.6667C20.2534 26.3334 19.8534' +
          ' 26.5334 19.6 26.8667L17.6 29.5334C16.72 30.7067 15.28 30.7067 14.4 29.5334L12.4 26.8667C12.1867 26.5734' +
          ' 11.6934 26.3334 11.3334 26.3334H10.6667C5.33335 26.3334 2.66669 25.0001 2.66669 18.3334V11.6667C2.66669' +
          ' 6.33341 5.33335 3.66675 10.6667 3.66675H18.6667'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={
          'M26 10.3334C27.841 10.3334 29.3334 8.84103 29.3334 7.00008C29.3334 5.15913 27.841 3.66675 26 3.66675' +
          'C24.1591 3.66675 22.6667 5.15913 22.6667 7.00008C22.6667 8.84103 24.1591 10.3334 26 10.3334Z'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.3286 15.6667H21.3406"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.994 15.6667H16.006"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.6593 15.6667H10.6713"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
