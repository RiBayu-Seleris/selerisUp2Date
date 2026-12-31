import { createElement } from 'react'
import type { CSSProperties, Ref, SVGAttributes } from 'react'
import type { GradientLine, GradientRadius, ThemeStop } from '@/components/Partnership/themeGradients'
import styles from './ThemeGradient.module.css'

export interface ThemeGradientProps extends SVGAttributes<SVGElement> {
  id: string
  type?: string
  geometry?: Partial<GradientLine & GradientRadius>
  stops: ThemeStop[]
  ref?: Ref<SVGElement>
}

export default function ThemeGradient(props: ThemeGradientProps) {
  const { id, type: Gradient = 'linearGradient', geometry = {}, stops, ...attributes } = props
  return createElement(
    Gradient,
    { id, ...geometry, ...attributes },
    stops.map((stop) => (
      <stop key={stop.offset} className={styles.themeStop} offset={stop.offset} style={stop.style as CSSProperties} />
    )),
  )
}
