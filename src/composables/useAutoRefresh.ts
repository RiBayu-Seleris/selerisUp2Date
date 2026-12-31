import { useEffect, useEffectEvent } from 'react'

export function useAutoRefresh(refresh: (() => unknown) | null | undefined, intervalMs = 30_000): void {
  const enabled = Boolean(refresh)
  const runRefresh = useEffectEvent(() => refresh?.())

  useEffect(() => {
    if (!enabled) return

    let timer: number | undefined

    const stop = () => {
      window.clearInterval(timer)
      timer = undefined
    }

    const start = () => {
      stop()
      timer = window.setInterval(() => runRefresh(), intervalMs)
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        runRefresh()
        start()
      } else {
        stop()
      }
    }

    if (document.visibilityState === 'visible') start()
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      stop()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [enabled, intervalMs])
}
