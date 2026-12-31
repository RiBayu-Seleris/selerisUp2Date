import { useRef } from 'react'
import { useOceanWaves } from './ShieldCtaWaves/useOceanWaves'
import { classNames } from '@/utils/classNames'
import styles from './ShieldCtaWaves.module.css'

export default function ShieldCtaWaves() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  useOceanWaves(root, canvas)

  return (
    <div ref={root} className={classNames(styles.ctaOcean)} aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  )
}
