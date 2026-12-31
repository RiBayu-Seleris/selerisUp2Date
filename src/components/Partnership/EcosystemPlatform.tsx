import type { ComponentPropsWithRef } from 'react'
import DarkLogo from '@/assets/images/partnership/seleris-logo-platform-dark.webp'
import LightLogo from '@/assets/images/partnership/seleris-logo-platform.webp'
import { PLATFORM, PLATFORM_BASE_Y, VIEW_BOX, toPercentX, toPercentY } from '@/components/Partnership/ecosystemLayout'
import { createRoundedDiamond } from '@/components/Partnership/roundedDiamond'
import { PLATFORM_GRADIENTS } from '@/components/Partnership/themeGradients'
import ThemeGradient from '@/components/Partnership/ThemeGradient'
import { classNames } from '@/utils/classNames'
import styles from './EcosystemPlatform.module.css'

const BEVEL_INSET = 10
const LOGO_WIDTH = 168
const LOGO_HEIGHT = 52
const LOGO_LIFT = 3
const GROUND_GLOW_RISE = 6

const diamond = createRoundedDiamond(PLATFORM)
const bevel = createRoundedDiamond({
  ...PLATFORM,
  halfWidth: PLATFORM.halfWidth - BEVEL_INSET,
  halfHeight: PLATFORM.halfHeight - BEVEL_INSET * (PLATFORM.halfHeight / PLATFORM.halfWidth),
})

const shapes = {
  face: diamond.outline(),
  bevel: bevel.outline(),
  glassSide: diamond.side(0, PLATFORM.glassDepth),
  bodySide: diamond.side(PLATFORM.glassDepth, PLATFORM.bodyDepth),
  baseSide: diamond.side(PLATFORM.bodyDepth, PLATFORM.thickness),
  upperSeam: diamond.frontEdge(PLATFORM.glassDepth),
  lowerSeam: diamond.frontEdge(PLATFORM.bodyDepth),
  baseEdge: diamond.frontEdge(PLATFORM.thickness),
}

const logoBox = {
  x: PLATFORM.x - LOGO_WIDTH / 2,
  y: PLATFORM.y - LOGO_HEIGHT / 2 - LOGO_LIFT,
  width: LOGO_WIDTH,
  height: LOGO_HEIGHT,
}

const groundGlowStyle = {
  left: toPercentX(PLATFORM.x),
  top: toPercentY(PLATFORM_BASE_Y - GROUND_GLOW_RISE),
}

export interface EcosystemPlatformProps extends ComponentPropsWithRef<'div'> {
  isHighlighted?: boolean
}

export default function EcosystemPlatform(props: EcosystemPlatformProps) {
  const { isHighlighted = false, className, ...attributes } = props

  return (
    <div className={classNames('pointer-events-none absolute inset-0', className)} {...attributes}>
      <div className="absolute h-[18%] w-[52%] -translate-x-1/2 -translate-y-1/2" style={groundGlowStyle}>
        <div
          className={classNames(
            styles.platformGroundGlow,
            'absolute inset-0 rounded-full',
            'bg-[radial-gradient(closest-side,rgba(34,197,94,0.42),rgba(34,197,94,0.14)_55%,transparent)]',
            'dark:bg-[radial-gradient(closest-side,rgba(52,211,113,0.48),rgba(34,197,94,0.16)_55%,transparent)]',
          )}
        />
        <div
          className={classNames(
            'absolute inset-[-8%] rounded-full',
            'bg-[radial-gradient(closest-side,rgba(74,222,128,0.4),transparent)] transition-opacity',
            'duration-500 motion-reduce:transition-none',
            isHighlighted ? 'opacity-100' : 'opacity-0',
          )}
        />
      </div>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={VIEW_BOX} fill="none">
        <defs>
          {PLATFORM_GRADIENTS.map((gradient) => (
            <ThemeGradient key={gradient.id} {...gradient} />
          ))}
          <filter
            id="partnership-platform-seam-glow"
            x="-20%"
            y="-120%"
            width="140%"
            height="340%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>
        <path d={shapes.baseSide} fill="url(#partnership-platform-base)" />
        <path d={shapes.baseEdge} className="stroke-[#86DFA9] dark:stroke-[#1E8A4B]" strokeWidth="1.2" />
        <path d={shapes.bodySide} fill="url(#partnership-platform-body)" />
        <path d={shapes.glassSide} fill="url(#partnership-platform-glass)" />
        <g filter="url(#partnership-platform-seam-glow)">
          <path d={shapes.upperSeam} stroke="#4ADE80" strokeWidth="5" />
          <path d={shapes.lowerSeam} stroke="#22C55E" strokeWidth="4" opacity="0.75" />
        </g>
        <path d={shapes.upperSeam} className="stroke-[#F0FFF5] dark:stroke-[#B9F8CF]" strokeWidth="1.6" />
        <path d={shapes.lowerSeam} className="stroke-[#CBFADB] dark:stroke-[#4ADE80]" strokeWidth="1.1" />
        <path d={shapes.face} fill="url(#partnership-platform-face)" />
        <path d={shapes.face} fill="url(#partnership-platform-shade)" />
        <path d={shapes.face} fill="url(#partnership-platform-sheen)" />
        <path d={shapes.bevel} className="stroke-white dark:stroke-white/[0.08]" strokeWidth="1.2" />
        <path d={shapes.face} stroke="url(#partnership-platform-rim)" strokeWidth="1.6" />
        <image href={LightLogo} {...logoBox} preserveAspectRatio="xMidYMid meet" className="dark:hidden" />
        <image href={DarkLogo} {...logoBox} preserveAspectRatio="xMidYMid meet" className="hidden dark:inline" />
      </svg>
    </div>
  )
}
