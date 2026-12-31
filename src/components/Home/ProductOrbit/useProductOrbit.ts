import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n'
import { createOrbitEngine } from './orbitEngine'
import { INITIAL_RING } from './orbitLayout'
import type { OrbitRing } from './orbitLayout'

const DEFAULT_CAPTION_LINES = 3

export function useProductOrbit() {
  const { locale } = useI18n()
  const [active, setActive] = useState(0)
  const [lines, setLines] = useState(DEFAULT_CAPTION_LINES)
  const [ring, setRing] = useState<OrbitRing>(INITIAL_RING)
  const [engine] = useState(() => createOrbitEngine({ setActive, setLines, setRing }))
  const measuredLocaleRef = useRef(locale)

  useLayoutEffect(() => engine.mount(), [engine])

  useEffect(() => {
    if (measuredLocaleRef.current === locale) return
    measuredLocaleRef.current = locale
    engine.measureLines()
  }, [engine, locale])

  return { engine, active, lines, ring }
}
