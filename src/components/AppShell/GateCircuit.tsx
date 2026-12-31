import { useGateValue } from '@/components/AppShell/gateState'
import { classNames } from '@/utils/classNames'

interface GateCircuitProps {
  isGateLookingDark: boolean
}

function buildCircuitPath(size: number, radius: number): string {
  const center = size / 2
  return [
    `M ${center} 0 L ${center} ${center - radius}`,
    `M ${center} ${center + radius} L ${center} ${size}`,
    `M ${center} ${center - radius} A ${radius} ${radius} 0 1 1 ${center} ${center + radius} A ${radius} ${radius} 0 1 1 ${center} ${center - radius}`,
  ].join(' ')
}

function buildLightPaths(size: number, radius: number): string[] {
  const center = size / 2
  const entry = `M ${center} 0 L ${center} ${center - radius}`
  const exit = `L ${center} ${size}`
  return [
    `${entry} A ${radius} ${radius} 0 0 1 ${center} ${center + radius} ${exit}`,
    `${entry} A ${radius} ${radius} 0 0 0 ${center} ${center + radius} ${exit}`,
  ]
}

export default function GateCircuit({ isGateLookingDark }: GateCircuitProps) {
  const circuitSize = useGateValue((state) => state.circuitSize)
  const discRadius = useGateValue((state) => state.discRadius)
  const isLightRunning = useGateValue((state) => state.isLightRunning)

  return (
    <svg
      aria-hidden="true"
      width={circuitSize}
      height={circuitSize}
      className={classNames(
        'absolute left-1/2 bottom-0 lg:left-auto lg:bottom-auto lg:top-1/2 lg:right-0 pointer-events-none -translate-x-1/2 translate-y-1/2 lg:translate-x-1/2 lg:-translate-y-1/2 origin-center',
        '-rotate-90 lg:rotate-0',
      )}
    >
      <path
        d={buildCircuitPath(circuitSize, discRadius)}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className={classNames('transition-colors duration-700', isGateLookingDark ? 'text-white/15' : 'text-black/10')}
      />

      <g opacity="0.85">
        {buildLightPaths(circuitSize, discRadius).map((lightPath, index) => (
          <path
            key={index}
            d={lightPath}
            pathLength="100"
            fill="none"
            stroke="#1AB24F"
            strokeWidth="2"
            strokeLinecap="round"
            className={classNames('sirkuit-cahaya', isLightRunning ? 'sirkuit-cahaya-jalan' : '')}
          />
        ))}
      </g>
    </svg>
  )
}
