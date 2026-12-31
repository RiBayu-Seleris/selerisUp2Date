import type { ComponentPropsWithRef } from 'react'

import { classNames } from '@/utils/classNames'

const BAR_HEIGHTS = [16, 24, 33, 42, 54, 70]
const BAR_WIDTH = 9
const BAR_GAP = 5.5
const BAR_START_X = 30
const BAR_BASELINE_Y = 104
const BAR_GRID_LINES = [44, 64, 84]

const bars = BAR_HEIGHTS.map((height, index) => ({
  x: BAR_START_X + index * (BAR_WIDTH + BAR_GAP),
  y: BAR_BASELINE_Y - height,
  height,
}))

const TREND_POINTS = [
  [18, 86],
  [42, 70],
  [62, 77],
  [88, 52],
  [110, 58],
  [138, 32],
]
const TREND_FLOOR_Y = 96
const trendLine = TREND_POINTS.map(([pointX, pointY]) => `${pointX},${pointY}`).join(' ')
const trendPath = TREND_POINTS.map(([pointX, pointY]) => `${pointX} ${pointY}`).join(' L')
const trendArea = `M${trendPath} L${TREND_POINTS[TREND_POINTS.length - 1][0]} ${TREND_FLOOR_Y} L${TREND_POINTS[0][0]} ${TREND_FLOOR_Y}Z`

const DONUT = { x: 58, y: 76, radius: 31, strokeWidth: 14, gap: 2.5 }
const DONUT_SEGMENTS = [
  { share: 0.46, className: 'stroke-[#1DB954] dark:stroke-[#3DDC84]' },
  { share: 0.26, className: 'stroke-[#5FD48F] dark:stroke-[#2AA75C]' },
  { share: 0.16, className: 'stroke-[#A8E9C2] dark:stroke-[#1C7A45]' },
]
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT.radius

interface DonutSegment {
  className: string
  dashArray: string
  dashOffset: number
}

const donutSegments = DONUT_SEGMENTS.reduce<{ list: DonutSegment[]; consumed: number }>(
  ({ list, consumed }, segment) => {
    const length = segment.share * DONUT_CIRCUMFERENCE
    list.push({
      className: segment.className,
      dashArray: `${length - DONUT.gap} ${DONUT_CIRCUMFERENCE}`,
      dashOffset: -consumed,
    })
    return { list, consumed: consumed + length }
  },
  { list: [], consumed: 0 },
).list

const LEGEND_LINES = [
  { y: 42, width: 50, height: 10 },
  { y: 66, width: 46, height: 5 },
  { y: 80, width: 38, height: 5 },
  { y: 94, width: 44, height: 5 },
  { y: 108, width: 30, height: 5 },
]

export interface GlassAnalyticsPanelProps extends ComponentPropsWithRef<'div'> {
  variant: string
}

export default function GlassAnalyticsPanel(props: GlassAnalyticsPanelProps) {
  const { variant, className, ...attributes } = props

  return (
    <div className={classNames('relative h-full w-full', className)} {...attributes}>
      <span
        className={classNames(
          'absolute inset-0 translate-x-[3px] translate-y-[4px] rounded-[clamp(10px,1.8cqw,16px)]',
          'bg-[#9ED6C8]/50 dark:bg-[#3DDC84]/[0.12]',
        )}
        aria-hidden="true"
      />
      <div
        className={classNames(
          'relative h-full w-full overflow-hidden rounded-[clamp(10px,1.8cqw,16px)] border border-white/90',
          'bg-gradient-to-br from-[#EEF8F8]/95 via-[#D4ECE9]/85 to-[#B5DDD5]/80 shadow-sm',
          'dark:border-white/10 dark:from-white/[0.10] dark:via-white/[0.05] dark:to-[#3DDC84]/[0.08]',
        )}
      >
        <span
          className={classNames(
            'absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/60 to-transparent',
            'dark:from-white/[0.06]',
          )}
          aria-hidden="true"
        />
        {variant === 'bar' ? (
          <svg className="relative h-full w-full" viewBox="0 0 128 132" fill="none">
            <path
              d="M22 24V104H112"
              className="stroke-white dark:stroke-white/25"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {BAR_GRID_LINES.map((lineY) => (
              <path
                key={lineY}
                d={`M27 ${lineY}H112`}
                className="stroke-white/70 dark:stroke-white/10"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            ))}
            {bars.map((bar) => (
              <rect
                key={bar.x}
                x={bar.x}
                y={bar.y}
                width={BAR_WIDTH}
                height={bar.height}
                rx="2"
                className="fill-white/85 dark:fill-[#4ADE80]/45"
              />
            ))}
          </svg>
        ) : variant === 'line' ? (
          <svg className="relative h-full w-full" viewBox="0 0 158 112" fill="none">
            <rect x="94" y="16" width="46" height="8" rx="4" className="fill-white/90 dark:fill-white/20" />
            <path d={trendArea} className="fill-[#22C55E]/[0.12] dark:fill-[#3DDC84]/10" />
            <polyline
              points={trendLine}
              className="stroke-[#26B562] dark:stroke-[#4ADE80]"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {TREND_POINTS.map(([pointX, pointY]) => (
              <circle
                key={pointX}
                cx={pointX}
                cy={pointY}
                r="2.6"
                className="fill-white stroke-[#26B562] dark:fill-[#1F2A29] dark:stroke-[#4ADE80]"
                strokeWidth="1.4"
              />
            ))}
          </svg>
        ) : (
          <svg className="relative h-full w-full" viewBox="0 0 178 150" fill="none">
            <circle
              cx={DONUT.x}
              cy={DONUT.y}
              r={DONUT.radius}
              className="stroke-white/70 dark:stroke-white/10"
              strokeWidth={DONUT.strokeWidth}
            />
            {donutSegments.map((segment, index) => (
              <circle
                key={index}
                cx={DONUT.x}
                cy={DONUT.y}
                r={DONUT.radius}
                className={classNames(segment.className)}
                strokeWidth={DONUT.strokeWidth}
                strokeDasharray={segment.dashArray}
                strokeDashoffset={segment.dashOffset}
                transform={`rotate(-90 ${DONUT.x} ${DONUT.y})`}
              />
            ))}
            {LEGEND_LINES.map((line) => (
              <rect
                key={line.y}
                x="110"
                y={line.y}
                width={line.width}
                height={line.height}
                rx={line.height / 2}
                className="fill-white/90 dark:fill-white/20"
              />
            ))}
          </svg>
        )}
      </div>
    </div>
  )
}
