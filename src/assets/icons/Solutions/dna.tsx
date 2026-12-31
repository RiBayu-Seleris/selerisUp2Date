import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type DnaProps = SVGProps<SVGSVGElement>

export default function Dna(props: DnaProps) {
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
        d="M12.6666 12.6666L19.3333 19.3333M17.3333 11.3333L20.6666 14.6666M11.3333 17.3333L14.6666 20.6666"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={
          'M22.6667 2C21.3333 6.66667 27.3333 16.6667 22 22C19.3927 24.6073 15.67 24.506 12 23.8773M2 22.6667C3.684' +
          ' 22.1853 6.06333 22.6593 8.66667 23.2107'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d={
          'M9.33335 30C10.6667 25.3333 4.66669 15.3333 10 9.99996C12.6074 7.39263 16.3307 7.49396 20 8.1233M30 9.3333' +
          'C28.316 9.81463 25.9367 9.34063 23.3334 8.7893'
        }
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M26 5.33325L26.6666 5.99992M5.33331 25.9999L5.99998 26.6666"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
