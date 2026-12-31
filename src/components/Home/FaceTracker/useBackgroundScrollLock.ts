import { useEffect, useRef } from 'react'
import { bukaKunciGulirLatar, kunciGulirLatar } from '@/utils/kunciGulir'

export function useBackgroundScrollLock(isOpen: boolean) {
  const previousOpen = useRef(isOpen)
  const latestOpen = useRef(isOpen)

  useEffect(() => {
    latestOpen.current = isOpen
    if (previousOpen.current === isOpen) return
    previousOpen.current = isOpen
    if (isOpen) kunciGulirLatar()
    else bukaKunciGulirLatar()
  }, [isOpen])

  useEffect(
    () => () => {
      if (latestOpen.current) bukaKunciGulirLatar()
    },
    [],
  )
}
