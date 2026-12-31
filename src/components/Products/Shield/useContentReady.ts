import { useEffect, useState } from 'react'

const CONTENT_READY_EVENT = 'seleris:content-ready'
const CONTENT_READY_FALLBACK_MS = 12000

export function useContentReady() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const mark = () => {
      setReady(true)
      clearTimeout(timer)
      document.removeEventListener(CONTENT_READY_EVENT, mark)
    }
    document.addEventListener(CONTENT_READY_EVENT, mark)
    timer = setTimeout(mark, CONTENT_READY_FALLBACK_MS)
    return () => {
      clearTimeout(timer)
      document.removeEventListener(CONTENT_READY_EVENT, mark)
    }
  }, [])

  return ready
}
