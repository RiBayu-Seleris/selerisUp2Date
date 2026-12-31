import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router'

function decodeHash(hash: string): string {
  try {
    return decodeURIComponent(hash)
  } catch {
    return hash
  }
}

function scrollToHashTarget(hash: string): void {
  const target = document.getElementById(decodeHash(hash).slice(1))
  if (!target) return
  const documentBox = document.documentElement.getBoundingClientRect()
  const targetBox = target.getBoundingClientRect()
  window.scrollTo({
    behavior: 'smooth',
    left: targetBox.left - documentBox.left,
    top: targetBox.top - documentBox.top,
  })
}

export function useRouteScrollBehavior(): void {
  const { key, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) {
      scrollToHashTarget(hash)
      return
    }
    window.scrollTo({ top: 0 })
  }, [key, hash])
}
