import { WAVE_HEIGHT, WAVE_WIDTH, sqiAreaPoints, sqiLinePoints, sqiTipPercent } from './sqiWaveMath'

interface SqiWaveProps {
  history: number[]
}

export default function SqiWave({ history }: SqiWaveProps) {
  const linePoints = sqiLinePoints(history)

  return (
    <div className="relative basis-full sm:basis-auto sm:flex-1 h-10 min-w-0">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sqi-isi" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#2AB857" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2AB857" stopOpacity="0" />
          </linearGradient>
        </defs>
        {linePoints ? (
          <>
            <polygon points={sqiAreaPoints(history, linePoints)} fill="url(#sqi-isi)" />
            <polyline
              points={linePoints}
              fill="none"
              stroke="#2AB857"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : (
          <line
            x1="0"
            x2={WAVE_WIDTH}
            y1={WAVE_HEIGHT / 2}
            y2={WAVE_HEIGHT / 2}
            stroke="#DEDEDE"
            strokeWidth="1"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
      {linePoints ? (
        <span
          className="absolute right-0 w-1.5 h-1.5 -mt-[3px] -mr-[3px] rounded-full bg-[#2AB857] animate-pulse"
          style={{ top: sqiTipPercent(history) + '%' }}
        />
      ) : null}
    </div>
  )
}
