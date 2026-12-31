import { useEffect, useState } from 'react'

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion(): boolean {
  const [mediaQuery] = useState(() => window.matchMedia(REDUCED_MOTION_QUERY))
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(mediaQuery.matches)

  useEffect(() => {
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)
    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [mediaQuery])

  return prefersReducedMotion
}
