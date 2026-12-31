import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type FilterProps = SVGProps<SVGSVGElement>

export default function Filter(props: FilterProps) {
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
          'M14.6668 14.667L22.3468 4.82699C22.5634 4.54903 22.6611 4.19667 22.6186 3.8469C22.5761 3.49713 22.3969' +
          ' 3.17839 22.1202 2.96033C21.8964 2.78039 21.6205 2.67751 21.3335 2.66699H2.66684C2.36609 2.66874 2.07476' +
          ' 2.77211 1.84017 2.96033C1.56342 3.17839 1.38423 3.49713 1.34176 3.8469C1.29929 4.19667 1.39699 4.54903' +
          ' 1.61351 4.82699L9.33351 14.667V22.4937C9.30938 22.6954 9.33168 22.9 9.39869 23.0918C9.46571 23.2836' +
          ' 9.57567 23.4575 9.72017 23.6003L12.3868 26.267C12.6367 26.5153 12.9746 26.6547 13.3268 26.6547C13.6791' +
          ' 26.6547 14.017 26.5153 14.2668 26.267C14.4137 26.1254 14.5262 25.952 14.5955 25.7602C14.6649 25.5683' +
          ' 14.6893 25.3631 14.6668 25.1603V14.667ZM17.3335 21.3337L24.0002 28.0003L30.6668 21.3337H17.3335Z'
        }
        fill="white"
      />
    </svg>
  )
}
