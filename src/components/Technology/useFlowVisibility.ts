import { useEffect, useRef, useState } from 'react'

const VISIBILITY_THRESHOLD = 0.05

function supportsIntersectionObserver() {
  return typeof IntersectionObserver !== 'undefined'
}

export function useFlowVisibility() {
  const containerRef = useRef<SVGSVGElement>(null)
  const [isVisible, setIsVisible] = useState(() => typeof window !== 'undefined' && !supportsIntersectionObserver())

  useEffect(() => {
    if (!supportsIntersectionObserver()) return
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: VISIBILITY_THRESHOLD },
    )
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return { containerRef, isVisible }
}
