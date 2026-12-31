import { useRef } from 'react'
import { BLADES } from './ShieldHeroFan/fanBlades'
import { useHeroFan } from './ShieldHeroFan/useHeroFan'
import { classNames } from '@/utils/classNames'
import styles from './ShieldHeroFan.module.css'

export default function ShieldHeroFan() {
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const group = useRef<SVGGElement>(null)
  const paths = useRef<(SVGPathElement | null)[]>([])
  useHeroFan({ rootRef: root, svgRef: svg, groupRef: group, pathsRef: paths })

  return (
    <div ref={root} className={classNames(styles.heroFan)} aria-hidden="true">
      <svg
        ref={svg}
        className={classNames(styles.heroFanSvg)}
        viewBox="0 7 1864 460"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="shf-paint0"
            x1="1832.37"
            y1="191.933"
            x2="32.3672"
            y2="191.933"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.15" />
            <stop offset="0.17309" stopColor="#93FDEA" stopOpacity="0.5" />
            <stop offset="0.341381" stopColor="#6ED7E7" stopOpacity="0.65" />
            <stop offset="0.58" stopColor="#47B7FD" />
            <stop offset="0.8" stopColor="#A5F0FC" stopOpacity="0.45" />
            <stop offset="1" stopColor="#D5EFFF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient
            id="shf-paint1"
            x1="1832.37"
            y1="191.933"
            x2="32.3672"
            y2="191.933"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.15" />
            <stop offset="0.17309" stopColor="#93FDEA" stopOpacity="0.5" />
            <stop offset="0.341381" stopColor="#6ED7E7" stopOpacity="0.65" />
            <stop offset="0.58" stopColor="#47B7FD" />
            <stop offset="0.8" stopColor="#A5F0FC" stopOpacity="0.45" />
            <stop offset="1" stopColor="#D5EFFF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient
            id="shf-paint2"
            x1="1832.37"
            y1="191.933"
            x2="32.3672"
            y2="191.933"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.15" />
            <stop offset="0.2" stopColor="#93FDEA" stopOpacity="0.5" />
            <stop offset="0.4" stopColor="#6ED7E7" stopOpacity="0.65" />
            <stop offset="0.58" stopColor="#47B7FD" />
            <stop offset="0.8" stopColor="#A5F0FC" stopOpacity="0.45" />
            <stop offset="1" stopColor="#D5EFFF" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient
            id="shf-paint3"
            x1="1832.37"
            y1="191.933"
            x2="32.3672"
            y2="191.933"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="white" stopOpacity="0.15" />
            <stop offset="0.2" stopColor="#93FDEA" stopOpacity="0.5" />
            <stop offset="0.4" stopColor="#6ED7E7" stopOpacity="0.65" />
            <stop offset="0.58" stopColor="#47B7FD" />
            <stop offset="0.8" stopColor="#A5F0FC" stopOpacity="0.45" />
            <stop offset="1" stopColor="#D5EFFF" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <g ref={group}>
          {BLADES.map((blade, i) => (
            <path
              key={i}
              ref={(element) => {
                paths.current[i] = element
              }}
              stroke={blade.paint}
              strokeWidth={blade.width}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}
