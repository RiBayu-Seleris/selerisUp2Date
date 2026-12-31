import type { CSSProperties, ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './OrbitRings.module.css'

export interface OrbitRing {
  radius: number
  isDashed?: boolean
  className?: string
}

export interface OrbitSatellite {
  radius: number
  durationSeconds: number
  startAngle: number
  isReverse?: boolean
}

export interface OrbitRingsProps extends ComponentPropsWithRef<'div'> {
  size: number
  rings: OrbitRing[]
  satellites?: OrbitSatellite[]
  ringClassName?: string
  satelliteClassName?: string
}

const DASH_PATTERN = '1 10'

function toPercent(value: number, size: number) {
  return `${(value / size) * 100}%`
}

function trackStyle(satellite: OrbitSatellite, size: number) {
  const offset = toPercent(size / 2 - satellite.radius, size)
  const diameter = toPercent(satellite.radius * 2, size)
  return {
    top: offset,
    left: offset,
    width: diameter,
    height: diameter,
    '--start-angle': `${satellite.startAngle}deg`,
    '--orbit-duration': `${satellite.durationSeconds}s`,
  } as CSSProperties
}

export default function OrbitRings(props: OrbitRingsProps) {
  const { size, rings, satellites = [], ringClassName = '', satelliteClassName = '', className, ...attributes } = props
  const center = size / 2

  return (
    <div className={classNames('pointer-events-none absolute', className)} aria-hidden="true" {...attributes}>
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size} ${size}`} fill="none">
        {rings.map((ring) => (
          <circle
            key={ring.radius}
            cx={center}
            cy={center}
            r={ring.radius}
            className={ring.className ?? ringClassName}
            strokeWidth="1.5"
            strokeDasharray={ring.isDashed ? DASH_PATTERN : undefined}
            strokeLinecap={ring.isDashed ? 'round' : undefined}
          />
        ))}
      </svg>
      {satellites.map((satellite) => (
        <span
          key={`${satellite.radius}-${satellite.startAngle}`}
          className={classNames(styles.track, satellite.isReverse ? styles.trackReverse : '')}
          style={trackStyle(satellite, size)}
        >
          <span className={classNames(styles.satellite, satelliteClassName)} />
        </span>
      ))}
    </div>
  )
}
