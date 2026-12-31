import { useCallback, useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'

const ICON_CENTERS: [number, number][] = [
  [229.683, 50.0],
  [375.653, 303.0],
  [639.796, 50.0],
  [105.653, 256.0],
  [70.0, 560.0],
  [549.653, 560.0],
]
const SAMPLE_STEPS = 400
const REVEAL_DELAY_MS = 110
const VISIBILITY_THRESHOLD = 0.2

interface PathMeasurement {
  length: number
  iconFractions: number[]
}

const EMPTY_MEASUREMENT: PathMeasurement = { length: 0, iconFractions: [] }

function measurePath(path: SVGPathElement): PathMeasurement {
  const total = path.getTotalLength()
  const nearest = ICON_CENTERS.map(() => ({ distance: Infinity, fraction: 0 }))
  for (let step = 0; step <= SAMPLE_STEPS; step++) {
    const point = path.getPointAtLength((total * step) / SAMPLE_STEPS)
    ICON_CENTERS.forEach(([x, y], index) => {
      const distance = (point.x - x) ** 2 + (point.y - y) ** 2
      if (distance < nearest[index].distance) {
        nearest[index].distance = distance
        nearest[index].fraction = step / SAMPLE_STEPS
      }
    })
  }
  return { length: total, iconFractions: nearest.map((entry) => 1 - entry.fraction) }
}

function revealOrder(iconFractions: number[]) {
  if (iconFractions.length !== ICON_CENTERS.length) return ICON_CENTERS.map((_, index) => index)
  const ascending = iconFractions.map((value, index) => ({ value, index })).sort((a, b) => a.value - b.value)
  const rank: number[] = []
  ascending.forEach((entry, position) => {
    rank[entry.index] = position
  })
  return rank
}

export function useStepLine(progres: number, onTerukur?: (fractions: number[]) => void) {
  const pathElementRef = useRef<SVGPathElement | null>(null)
  const [measurement, setMeasurement] = useState<PathMeasurement>(EMPTY_MEASUREMENT)
  const [tampil, setTampil] = useState(() => typeof IntersectionObserver === 'undefined')

  const pathRef = useCallback((path: SVGPathElement | null) => {
    pathElementRef.current = path
    if (path) setMeasurement(measurePath(path))
  }, [])

  const reportMeasured = useEffectEvent((iconFractions: number[]) => {
    onTerukur?.([...iconFractions].sort((a, b) => a - b))
  })

  useLayoutEffect(() => {
    if (measurement.iconFractions.length === 0) return
    reportMeasured(measurement.iconFractions)
  }, [measurement])

  useEffect(() => {
    const svg = pathElementRef.current?.ownerSVGElement
    if (!svg || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setTampil(true)
        observer.disconnect()
      },
      { threshold: VISIBILITY_THRESHOLD },
    )
    observer.observe(svg)
    return () => observer.disconnect()
  }, [])

  const { length, iconFractions } = measurement
  const menyala = ICON_CENTERS.map((_, index) => {
    const fraction = iconFractions[index]
    if (fraction === undefined) return false
    return progres >= fraction
  })
  const order = revealOrder(iconFractions)

  const gayaIkon = (index: number): CSSProperties => {
    const delay = order[index] * REVEAL_DELAY_MS
    return { transitionDelay: `${delay}ms, ${delay}ms, 0ms` }
  }

  const clampedProgress = Math.min(1, Math.max(0, progres))
  const gayaIsi: CSSProperties = length
    ? { strokeDasharray: `${length}`, strokeDashoffset: -length * (1 - clampedProgress) }
    : { strokeDasharray: '0 1', strokeDashoffset: 0 }

  return { pathRef, tampil, menyala, gayaIkon, gayaIsi }
}
