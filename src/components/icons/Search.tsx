import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type SearchProps = SVGProps<SVGSVGElement>

export default function Search(props: SearchProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('w-full h-full', className)}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d={
          'M27.9998 28.0003L22.2091 22.2096M22.2091 22.2096C23.1996 21.2191 23.9854 20.0432 24.5214 18.749C25.0575' +
          ' 17.4548 25.3334 16.0677 25.3334 14.6669C25.3334 13.2661 25.0575 11.8791 24.5214 10.5849C23.9854 9.29071' +
          ' 23.1996 8.11479 22.2091 7.12427C21.2186 6.13376 20.0427 5.34804 18.7485 4.81197C17.4543 4.27591 16.0673 4' +
          ' 14.6665 4C13.2657 4 11.8786 4.27591 10.5844 4.81197C9.29022 5.34804 8.1143 6.13376 7.12379 7.12427' +
          'C5.12335 9.12471 3.99951 11.8379 3.99951 14.6669C3.99951 17.496 5.12335 20.2092 7.12379 22.2096C9.12423' +
          ' 24.21 11.8374 25.3339 14.6665 25.3339C17.4955 25.3339 20.2087 24.21 22.2091 22.2096Z'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
