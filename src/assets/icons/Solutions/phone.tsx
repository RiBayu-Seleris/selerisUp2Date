import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type PhoneProps = SVGProps<SVGSVGElement>

export default function Phone(props: PhoneProps) {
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
          'M5.33331 13.3334C5.33331 8.30541 5.33331 5.79075 6.89598 4.22941C8.45865 2.66808 10.972 2.66675 16 2.66675' +
          'C21.028 2.66675 23.5426 2.66675 25.104 4.22941C26.6653 5.79208 26.6666 8.30541 26.6666 13.3334V18.6667' +
          'C26.6666 23.6947 26.6666 26.2094 25.104 27.7707C23.5413 29.3321 21.028 29.3334 16 29.3334C10.972 29.3334' +
          ' 8.45731 29.3334 6.89598 27.7707C5.33465 26.2081 5.33331 23.6947 5.33331 18.6667V13.3334Z'
        }
        stroke="currentColor"
        strokeWidth="2"
      />
      <path opacity="0.5" d="M20 25.3335H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
