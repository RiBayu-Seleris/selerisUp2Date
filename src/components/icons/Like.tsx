import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type LikeProps = SVGProps<SVGSVGElement>

export default function Like(props: LikeProps) {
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
        d={
          'M6.4 19H7.1V9.42105H6.4C6.0287 9.42105 5.6726 9.57632 5.41005 9.85268C5.1475 10.1291 5 10.5039 5 10.8947' +
          'V17.5263C5 17.9172 5.1475 18.292 5.41005 18.5684C5.6726 18.8447 6.0287 19 6.4 19ZM17.6 9.42105H12.7' +
          'L13.4854 6.93937C13.5555 6.71788 13.5746 6.48204 13.5411 6.25127C13.5076 6.0205 13.4226 5.8014 13.2929' +
          ' 5.61202C13.1632 5.42263 12.9927 5.26839 12.7953 5.16198C12.5979 5.05558 12.3793 5.00006 12.1575 5H12L8.5' +
          ' 9.00695V19H16.2L18.9384 12.6661L19 12.3684V10.8947C19 10.5039 18.8525 10.1291 18.5899 9.85268C18.3274' +
          ' 9.57632 17.9713 9.42105 17.6 9.42105Z'
        }
        fill="currentColor"
      />
    </svg>
  )
}
