import { useEffect, useEffectEvent, useRef } from 'react'
import { useLocation } from 'react-router'

export function useFullPathChange(onChange: (fullPath: string) => void) {
  const { pathname, search, hash } = useLocation()
  const fullPath = pathname + search + hash
  const previousPath = useRef(fullPath)
  const handleChange = useEffectEvent(onChange)

  useEffect(() => {
    if (previousPath.current === fullPath) return
    previousPath.current = fullPath
    handleChange(fullPath)
  }, [fullPath])
}
