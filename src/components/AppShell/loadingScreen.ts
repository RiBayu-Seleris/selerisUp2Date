import { clearGateTimer, openGate, startLight } from '@/components/AppShell/gateMotion'
import {
  DARK_SPREAD_MS,
  cameFromDarkGate,
  cameFromLightGate,
  darkSpreadBySiblingSite,
  gateStore,
  isStandaloneRoute,
} from '@/components/AppShell/gateState'
import { pageLoadingStore, resetPageLoading } from '@/stores/pageLoading'
import { copotSmoothScroll, hentikanSmoothScroll, jalankanSmoothScroll, pasangSmoothScroll } from '@/utils/smoothScroll'

const MIN_LOADING_MS = 2000
const MIN_LOADING_AFTER_NAVIGATION_MS = 1200
const MIN_LOADING_AFTER_DARK_SPREAD_MS = MIN_LOADING_AFTER_NAVIGATION_MS - DARK_SPREAD_MS
const MAX_LOADING_MS = 10000

type Timer = ReturnType<typeof setTimeout> | undefined

let minimumTimer: Timer
let maximumTimer: Timer
let wasClosedForNavigation = false
let hasMinimumTimePassed = false
let isInitialRouteRendered = false

export function markClosedForNavigation(): void {
  wasClosedForNavigation = true
}

export function updateSmoothScroll(): void {
  if (isStandaloneRoute()) {
    copotSmoothScroll()
    return
  }
  if (!gateStore.getState().isLoaded) {
    hentikanSmoothScroll()
    return
  }
  pasangSmoothScroll()
  jalankanSmoothScroll()
}

export function handleLoadedChange(isLoaded: boolean): void {
  document.body.style.overflow = isLoaded ? '' : 'hidden'
  updateSmoothScroll()
  if (isLoaded) openGate()
}

export function setLoaded(isLoaded: boolean): void {
  if (gateStore.getState().isLoaded === isLoaded) return
  gateStore.setState({ isLoaded })
  handleLoadedChange(isLoaded)
}

function tryFinishLoadingScreen(): void {
  if (hasMinimumTimePassed && isInitialRouteRendered && pageLoadingStore.getState().pending === 0) {
    clearTimeout(maximumTimer)
    setLoaded(true)
  }
}

function pickMinimumLoadingTime(): number {
  if (wasClosedForNavigation) return MIN_LOADING_AFTER_NAVIGATION_MS
  if (darkSpreadBySiblingSite) return MIN_LOADING_AFTER_DARK_SPREAD_MS
  if (cameFromLightGate || cameFromDarkGate) return MIN_LOADING_AFTER_NAVIGATION_MS
  return MIN_LOADING_MS
}

export function startLoadingScreen(): void {
  clearTimeout(minimumTimer)
  clearTimeout(maximumTimer)
  clearGateTimer()

  setLoaded(false)
  hasMinimumTimePassed = false
  gateStore.setState({ isGateVisible: true, isGateOpening: false })
  resetPageLoading()
  startLight()

  const minimumTime = pickMinimumLoadingTime()
  wasClosedForNavigation = false

  minimumTimer = setTimeout(() => {
    hasMinimumTimePassed = true
    tryFinishLoadingScreen()
  }, minimumTime)

  maximumTimer = setTimeout(() => {
    setLoaded(true)
  }, MAX_LOADING_MS)
}

export function markInitialRouteRendered(): void {
  isInitialRouteRendered = true
  tryFinishLoadingScreen()
}

export function watchPageLoading(): void {
  pageLoadingStore.subscribe(tryFinishLoadingScreen)
}
