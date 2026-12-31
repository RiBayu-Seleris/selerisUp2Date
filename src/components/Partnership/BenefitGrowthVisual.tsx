import type { CSSProperties, ComponentPropsWithRef } from 'react'

import { classNames } from '@/utils/classNames'
import styles from './BenefitGrowthVisual.module.css'

const VIEW_BOX = '0 0 640 240'
const BASELINE = 226
const BAR_WIDTH = 34
const BAR_HEIGHTS = [52, 74, 66, 98, 120, 142, 170]
const GRID_LINES = [64, 122, 180]
const BAR_DELAY_MS = 250
const BAR_STAGGER_MS = 70
const BAR_IDLE_DELAY_MS = 1900
const BAR_IDLE_STAGGER_MS = 260

const bars = BAR_HEIGHTS.map((height, index) => ({
  x: 40 + index * 88,
  y: BASELINE - height,
  height,
  style: {
    transitionDelay: `${BAR_DELAY_MS + index * BAR_STAGGER_MS}ms`,
    '--idle-delay': `${BAR_IDLE_DELAY_MS + index * BAR_IDLE_STAGGER_MS}ms`,
  } as CSSProperties,
}))

const points = bars.map((bar) => ({ x: bar.x + BAR_WIDTH / 2, y: bar.y - 26 }))

const trendPath = points
  .map((point, index) => {
    if (index === 0) return `M${point.x} ${point.y}`
    const previous = points[index - 1]
    const controlX = (previous.x + point.x) / 2
    return `C${controlX} ${previous.y} ${controlX} ${point.y} ${point.x} ${point.y}`
  })
  .join(' ')

const peak = points[points.length - 1]
const areaPath = `${trendPath} L${peak.x} ${BASELINE} L${points[0].x} ${BASELINE}Z`

export interface BenefitGrowthVisualProps extends ComponentPropsWithRef<'svg'> {}

export default function BenefitGrowthVisual(props: BenefitGrowthVisualProps) {
  const { className, ...attributes } = props

  return (
    <svg
      className={classNames('growth-visual h-full w-full', className)}
      viewBox={VIEW_BOX}
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      aria-hidden="true"
      {...attributes}
    >
      <defs>
        <linearGradient id="partnership-growth-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:#BFE8CF] dark:[stop-color:#1F5A3A]" />
          <stop offset="1" className="[stop-color:#E9F7EF] dark:[stop-color:#16261F]" />
        </linearGradient>
        <linearGradient id="partnership-growth-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1AB24F" stopOpacity="0.22" />
          <stop offset="1" stopColor="#1AB24F" stopOpacity="0" />
        </linearGradient>
      </defs>
      {GRID_LINES.map((y) => (
        <line
          key={y}
          x1="16"
          x2="624"
          y1={y}
          y2={y}
          className="stroke-[#0B3146]/[0.07] dark:stroke-white/[0.07]"
          strokeDasharray="4 8"
        />
      ))}
      {bars.map((bar) => (
        <rect
          key={bar.x}
          className={styles.growthBar}
          x={bar.x}
          y={bar.y}
          width={BAR_WIDTH}
          height={bar.height}
          rx="9"
          fill="url(#partnership-growth-bar)"
          style={bar.style}
        />
      ))}
      <path className={styles.growthArea} d={areaPath} fill="url(#partnership-growth-area)" />
      <path
        className={classNames(styles.growthLine, 'stroke-[#1AB24F] dark:stroke-[#3DDC84]')}
        d={trendPath}
        pathLength="100"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {points.slice(0, -1).map((point) => (
        <circle
          key={point.x}
          className={classNames(
            styles.growthNode,
            'fill-white stroke-[#1AB24F] dark:fill-[#1D2426] dark:stroke-[#3DDC84]',
          )}
          cx={point.x}
          cy={point.y}
          r="5"
          strokeWidth="2.5"
        />
      ))}
      <circle className={classNames(styles.growthNode, 'fill-[#1AB24F]/20')} cx={peak.x} cy={peak.y} r="15" />
      <circle
        className={classNames(
          styles.growthNode,
          'fill-[#1AB24F] stroke-white dark:fill-[#3DDC84] dark:stroke-[#1D2426]',
        )}
        cx={peak.x}
        cy={peak.y}
        r="7"
        strokeWidth="3"
      />
    </svg>
  )
}
