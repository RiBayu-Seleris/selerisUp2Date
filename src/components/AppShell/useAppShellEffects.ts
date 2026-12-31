import { useEffect, useLayoutEffect } from 'react'
import AOS from 'aos'
import axios from 'axios'
import {
  closeGateBeforeBfcache,
  growCircuitAfterMount,
  handleReloadShortcut,
  measureCircuit,
  resumeAfterBfcacheRestore,
  updateDarkMode,
  updateSmoothScroll,
} from '@/components/AppShell/gateController'
import { useGateValue } from '@/components/AppShell/gateState'
import { loadLanguage } from '@/stores/language'
import { updateScroll } from '@/stores/scroll'
import { loadTheme } from '@/stores/theme'
import { pasangSmoothScroll } from '@/utils/smoothScroll'

const CONTENT_READY_EVENT = 'seleris:content-ready'
const VISITOR_TRACKING_URL = `${import.meta.env.VITE_API_URL}/api/v1/app/visitors/track`

let hasTrackedVisit = false

async function trackVisitor(): Promise<void> {
  try {
    await axios.get(VISITOR_TRACKING_URL, { headers: { Accept: 'application/json' } })
  } catch (error) {
    console.error('Error:', error)
  }
}

function listenToWindowScroll(): () => void {
  let frameId = 0
  const handleScroll = () => {
    if (frameId) return
    frameId = requestAnimationFrame(() => {
      updateScroll()
      frameId = 0
    })
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  return () => {
    window.removeEventListener('scroll', handleScroll)
    if (frameId) cancelAnimationFrame(frameId)
  }
}

export function useAppShellEffects(): void {
  const isLoaded = useGateValue((state) => state.isLoaded)

  useEffect(() => {
    loadTheme()
    updateDarkMode()
    loadLanguage()
    const stopListeningToScroll = listenToWindowScroll()

    pasangSmoothScroll()
    updateSmoothScroll()

    window.addEventListener('keydown', handleReloadShortcut)
    window.addEventListener('pagehide', closeGateBeforeBfcache)
    window.addEventListener('pageshow', resumeAfterBfcacheRestore)

    measureCircuit()
    window.addEventListener('resize', measureCircuit, { passive: true })
    const cancelCircuitGrowth = growCircuitAfterMount()

    return () => {
      stopListeningToScroll()
      window.removeEventListener('keydown', handleReloadShortcut)
      window.removeEventListener('pagehide', closeGateBeforeBfcache)
      window.removeEventListener('pageshow', resumeAfterBfcacheRestore)
      window.removeEventListener('resize', measureCircuit)
      cancelCircuitGrowth()
    }
  }, [])

  useEffect(() => {
    if (hasTrackedVisit) return
    hasTrackedVisit = true
    void trackVisitor()
  }, [])

  useLayoutEffect(() => {
    if (!isLoaded) return
    document.dispatchEvent(new Event(CONTENT_READY_EVENT))
    AOS.refreshHard()
  }, [isLoaded])
}
