import type { SVGProps } from 'react'
import { classNames } from '@/utils/classNames'

type Circle3Props = SVGProps<SVGSVGElement>

export default function Circle3(props: Circle3Props) {
  const { className, ...attributes } = props

  return (
    <svg
      className={className === undefined ? undefined : classNames(className)}
      width="445"
      height="445"
      viewBox="0 0 445 445"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <mask
        id="mask0_4626_4445"
        style={{ maskType: 'alpha' }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="445"
        height="445"
      >
        <rect width="445" height="445" rx="22" fill="#8EE7AB" />
      </mask>
      <g mask="url(#mask0_4626_4445)">
        <path
          d={
            'M269.051 714.09C204.185 722.875 138.325 707.972 83.5599 672.116C28.7944 636.261 -11.2039 581.858' +
            ' -29.0947 518.892C-46.9856 455.925 -41.569 388.619 -13.8389 329.324C13.8913 270.029 62.0747 222.723' +
            ' 121.869 196.087C181.664 169.451 249.059 165.272 311.686 184.317C374.313 203.362 427.971 244.353 462.814' +
            ' 299.768C497.657 355.184 511.347 421.305 501.372 486C491.397 550.694 458.426 609.621 408.509 651.968' +
            'L355.015 588.91C389.756 559.438 412.704 518.425 419.646 473.399C426.589 428.372 417.061 382.352 392.811' +
            ' 343.784C368.56 305.216 331.215 276.686 287.627 263.431C244.039 250.176 197.134 253.085 155.517 271.623' +
            'C113.901 290.161 80.3659 323.086 61.066 364.354C41.7662 405.623 37.9963 452.467 50.4481 496.291C62.9' +
            ' 540.115 90.7383 577.979 128.854 602.934C166.971 627.888 212.808 638.26 257.954 632.147L269.051 714.09Z'
          }
          fill="currentColor"
        />
      </g>
    </svg>
  )
}
