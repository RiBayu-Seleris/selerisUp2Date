import { useEffect, useEffectEvent } from 'react'
import { useLocation } from 'react-router'
import { useFullPathChange } from '@/router/useFullPathChange'
import { updateScroll } from '@/stores/scroll'

const HASH_SCROLL_MAX_ATTEMPTS = 20
const HASH_SCROLL_RETRY_MS = 200
const HASH_SCROLL_INITIAL_DELAY_MS = 400

function scrollToHash(hash: string) {
  if (!hash) return
  let attempt = 0

  const tryScroll = () => {
    const element = document.querySelector(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else if (attempt < HASH_SCROLL_MAX_ATTEMPTS) {
      attempt++
      setTimeout(tryScroll, HASH_SCROLL_RETRY_MS)
    }
  }

  setTimeout(tryScroll, HASH_SCROLL_INITIAL_DELAY_MS)
}

export function useProductLayoutScroll() {
  const location = useLocation()
  const scrollToInitialHash = useEffectEvent(() => {
    if (location.hash) scrollToHash(location.hash)
  })

  useEffect(() => {
    let frameId: number | null = null
    const handleScroll = () => {
      if (frameId) return
      frameId = requestAnimationFrame(() => {
        updateScroll()
        frameId = null
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    document.body.style.overflow = ''
    scrollToInitialHash()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [])

  useFullPathChange((fullPath) => {
    const hashIndex = fullPath.indexOf('#')
    if (hashIndex !== -1) scrollToHash(fullPath.substring(hashIndex))
  })
}
