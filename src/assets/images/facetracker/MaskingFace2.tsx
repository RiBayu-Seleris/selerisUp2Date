import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'
import maskLayer0 from './mask-layer-0.webp'
import maskLayer1 from './mask-layer-1.webp'

type MaskingFace2Props = ComponentPropsWithRef<'div'>

export default function MaskingFace2(props: MaskingFace2Props) {
  const { className, ...attributes } = props

  return (
    <div className={classNames('relative w-full h-full overflow-hidden rounded-[inherit]', className)} {...attributes}>
      <svg
        className="w-full h-full relative z-10"
        viewBox="0 0 281 306"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
      >
        <defs>
          <clipPath id="revealClip">
            <rect x="-10" y="-10" width="301" height="0">
              <animate attributeName="height" from="0" to="326" dur="2.5s" repeatCount="indefinite" />
            </rect>
          </clipPath>
          <mask
            id="mask0_268_8222"
            style={{ maskType: 'alpha' }}
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="281"
            height="306"
          >
            <rect width="281" height="306" fill="#D9D9D9" />
          </mask>
          <pattern id="pattern0_268_8222" patternContentUnits="objectBoundingBox" width="1" height="1">
            <use xlinkHref="#image0_268_8222" transform="matrix(0.00106724 0 0 0.00147668 0 -0.00280806)" />
          </pattern>
          <pattern id="pattern1_268_8222" patternContentUnits="objectBoundingBox" width="1" height="1">
            <use xlinkHref="#image0_268_8222" transform="matrix(0.00106724 0 0 0.00147668 0 -0.00280806)" />
          </pattern>
          <pattern id="pattern2_268_8222" patternContentUnits="objectBoundingBox" width="1" height="1">
            <use xlinkHref="#image0_268_8222" transform="matrix(0.00106724 0 0 0.00147668 0 -0.00280806)" />
          </pattern>
          <pattern id="pattern3_268_8222" patternContentUnits="objectBoundingBox" width="1" height="1">
            <use xlinkHref="#image1_268_8222" transform="matrix(0.00106724 0 0 0.00147668 0 -0.00280806)" />
          </pattern>
          <image id="image0_268_8222" width="937" height="681" preserveAspectRatio="none" xlinkHref={maskLayer0} />
          <image id="image1_268_8222" width="937" height="681" preserveAspectRatio="none" xlinkHref={maskLayer1} />
        </defs>
        <g clipPath="url(#revealClip)">
          <g mask="url(#mask0_268_8222)">
            <rect x="-183.693" y="-16.2119" width="445.827" height="322.212" fill="url(#pattern0_268_8222)" />
            <rect x="-183.693" y="-16.2119" width="445.827" height="322.212" fill="url(#pattern1_268_8222)" />
            <rect x="-183.693" y="-16.2119" width="445.827" height="322.212" fill="url(#pattern2_268_8222)" />
            <rect x="-183.693" y="-16.2119" width="445.827" height="322.212" fill="url(#pattern3_268_8222)" />
          </g>
        </g>
        <line x1="-10" y1="-10" x2="291" y2="-10" stroke="white" strokeWidth="2">
          <animate attributeName="y1" from="-10" to="316" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="y2" from="-10" to="316" dur="2.5s" repeatCount="indefinite" />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.05;0.95;1"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </line>
      </svg>
    </div>
  )
}
