import type { ComponentPropsWithRef } from 'react'
import {
  DOTTED_ORBIT_RADIUS,
  HALO_RADIUS,
  ORBIT_CENTER,
  ORBIT_NODE_ANGLES,
  ORBIT_RADII,
  VIEW_BOX,
  pointOnCircle,
  toPercentX,
  toPercentY,
} from '@/components/Partnership/ecosystemLayout'
import { classNames } from '@/utils/classNames'
import styles from './EcosystemOrbits.module.css'

const orbitNodes = ORBIT_NODE_ANGLES.map((angle) => pointOnCircle(ORBIT_CENTER, DOTTED_ORBIT_RADIUS, angle))
const spinOrigin = {
  transformOrigin: `${toPercentX(ORBIT_CENTER.x)} ${toPercentY(ORBIT_CENTER.y)}`,
}

export interface EcosystemOrbitsProps extends ComponentPropsWithRef<'div'> {}

export default function EcosystemOrbits(props: EcosystemOrbitsProps) {
  const { className, ...attributes } = props

  return (
    <div className={classNames('pointer-events-none absolute inset-0', className)} {...attributes}>
      <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={VIEW_BOX} fill="none">
        <defs>
          <radialGradient id="partnership-orbit-halo">
            <stop
              offset="0"
              className="[stop-color:#FFFFFF] [stop-opacity:0.95] dark:[stop-color:#1AB24F] dark:[stop-opacity:0.16]"
            />
            <stop
              offset="0.62"
              className="[stop-color:#F2FAF6] [stop-opacity:0.6] dark:[stop-color:#1AB24F] dark:[stop-opacity:0.06]"
            />
            <stop
              offset="1"
              className="[stop-color:#EAF6F0] [stop-opacity:0] dark:[stop-color:#1AB24F] dark:[stop-opacity:0]"
            />
          </radialGradient>
        </defs>
        <circle cx={ORBIT_CENTER.x} cy={ORBIT_CENTER.y} r={HALO_RADIUS} fill="url(#partnership-orbit-halo)" />
        {ORBIT_RADII.map((radius) => (
          <circle
            key={radius}
            cx={ORBIT_CENTER.x}
            cy={ORBIT_CENTER.y}
            r={radius}
            className="stroke-white dark:stroke-white/[0.07]"
            strokeWidth="1.6"
          />
        ))}
        {ORBIT_RADII.map((radius) => (
          <circle
            key={`tint-${radius}`}
            cx={ORBIT_CENTER.x}
            cy={ORBIT_CENTER.y}
            r={radius + 1.6}
            className="stroke-[#1AB24F]/[0.12] dark:stroke-transparent"
            strokeWidth="0.8"
          />
        ))}
      </svg>
      <svg
        className={classNames(styles.orbitSpin, 'absolute inset-0 h-full w-full overflow-visible')}
        style={spinOrigin}
        viewBox={VIEW_BOX}
        fill="none"
      >
        <circle
          cx={ORBIT_CENTER.x}
          cy={ORBIT_CENTER.y}
          r={DOTTED_ORBIT_RADIUS}
          className="stroke-[#1AB24F]/50 dark:stroke-[#3DDC84]/40"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="0.1 9"
        />
        {orbitNodes.map((node, index) => (
          <g key={index}>
            <circle cx={node.x} cy={node.y} r="9" className="fill-[#4ADE80]/25 dark:fill-[#4ADE80]/20" />
            <circle
              cx={node.x}
              cy={node.y}
              r="4"
              className="fill-[#E9FFF1] stroke-[#22C55E] dark:fill-[#BBF7D0]"
              strokeWidth="1.6"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
