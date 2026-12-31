import type { ComponentPropsWithRef, CSSProperties } from 'react'
import { CONNECTIONS, REVEAL_DELAY_MS, VIEW_BOX } from '@/components/Partnership/ecosystemLayout'
import { classNames } from '@/utils/classNames'
import styles from './EcosystemConnections.module.css'

const PULSE_DURATION_SECONDS = 3.6
const PULSE_STAGGER_SECONDS = 1.2

const connections = CONNECTIONS.map((connection, index) => ({
  ...connection,
  revealStyle: { '--reveal-delay': `${connection.revealDelay}ms` } as CSSProperties,
  pulseBegin: `${index * PULSE_STAGGER_SECONDS}s`,
}))

const pulseDuration = `${PULSE_DURATION_SECONDS}s`
const flowStyle = { '--reveal-delay': `${REVEAL_DELAY_MS.flow}ms` } as CSSProperties

export interface EcosystemConnectionsProps extends ComponentPropsWithRef<'svg'> {
  activeKey?: string | null
  isMotionAllowed?: boolean
}

export default function EcosystemConnections(props: EcosystemConnectionsProps) {
  const { activeKey = null, isMotionAllowed = false, className, ...attributes } = props

  return (
    <svg
      className={classNames('pointer-events-none absolute inset-0 h-full w-full overflow-visible', className)}
      viewBox={VIEW_BOX}
      fill="none"
      {...attributes}
    >
      <defs>
        <filter
          id="partnership-connection-glow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>
      {connections.map((connection) => (
        <g
          key={connection.key}
          className={classNames(styles.connection, { [styles.isActive]: activeKey === connection.key })}
          style={connection.revealStyle}
        >
          <path
            d={connection.path}
            pathLength="100"
            className={classNames(styles.connectionGlow, 'stroke-[#4ADE80] dark:stroke-[#3DDC84]')}
            strokeWidth="5"
            filter="url(#partnership-connection-glow)"
          />
          <path
            d={connection.path}
            pathLength="100"
            className={classNames(styles.connectionLine, 'stroke-[#22C55E] dark:stroke-[#4ADE80]')}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle
            cx={connection.start.x}
            cy={connection.start.y}
            r="3.6"
            className={classNames(styles.connectionNode, 'fill-[#F2FFF6] stroke-[#22C55E]')}
            strokeWidth="1.6"
          />
          <circle
            cx={connection.end.x}
            cy={connection.end.y}
            r="8"
            className={classNames(styles.connectionNode, styles.connectionNodeEnd, 'fill-[#4ADE80]/30')}
          />
          <circle
            cx={connection.end.x}
            cy={connection.end.y}
            r="4.2"
            className={classNames(styles.connectionNode, styles.connectionNodeEnd, 'fill-[#F2FFF6] stroke-[#22C55E]')}
            strokeWidth="1.8"
          />
        </g>
      ))}
      {isMotionAllowed ? (
        <g className={styles.connectionFlow} style={flowStyle}>
          {connections.map((connection) => (
            <g key={`flow-${connection.key}`} opacity="0">
              <circle r="7" className="fill-[#4ADE80]/35" />
              <circle r="2.8" className="fill-[#F4FFF8]" />
              <animateMotion
                path={connection.path}
                dur={pulseDuration}
                begin={connection.pulseBegin}
                repeatCount="indefinite"
                keyPoints="0;1;1"
                keyTimes="0;0.7;1"
                calcMode="linear"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.08;0.62;0.7;1"
                dur={pulseDuration}
                begin={connection.pulseBegin}
                repeatCount="indefinite"
              />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  )
}
