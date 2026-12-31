import { isLightProductUrl } from '@/Data/ProductLandingPages'
import {
  closeGate,
  reopenGateLeaves,
  showClosedGate,
  spreadDark,
  spreadWhite,
  spreadWhiteWhileLoading,
} from '@/components/AppShell/gateMotion'
import {
  DARK_SPREAD_MS,
  LOADING_VIDEO_FALLBACK_MS,
  cameFromDarkGate,
  cameFromLightGate,
  gateStore,
  isDocumentDark,
  isLightOnlyPath,
  isStandalonePath,
  isStandaloneRoute,
  markLoadingVideoReady,
  prefersReducedMotion,
  savedDarkTheme,
} from '@/components/AppShell/gateState'
import {
  handleLoadedChange,
  markClosedForNavigation,
  setLoaded,
  startLoadingScreen,
  updateSmoothScroll,
  watchPageLoading,
} from '@/components/AppShell/loadingScreen'
import { themeStore } from '@/stores/theme'

export { markInitialRouteRendered, updateSmoothScroll } from '@/components/AppShell/loadingScreen'

const DESKTOP_MIN_WIDTH = 1024
const TABLET_MIN_WIDTH = 768
const DESKTOP_DISC_RADIUS = 140
const TABLET_DISC_RADIUS = 120
const MOBILE_DISC_RADIUS = 85

type NavigateTo = (path: string) => Promise<void>

let navigateInApp: NavigateTo = async () => {}
let hasStarted = false
let hasCommittedRoute = false
let isOpeningProduct = false
let isReloading = false

function discRadiusFor(width: number): number {
  if (width >= DESKTOP_MIN_WIDTH) return DESKTOP_DISC_RADIUS
  if (width >= TABLET_MIN_WIDTH) return TABLET_DISC_RADIUS
  return MOBILE_DISC_RADIUS
}

export function measureCircuit(): void {
  gateStore.setState({
    circuitSize: Math.max(window.innerWidth, window.innerHeight),
    discRadius: discRadiusFor(window.innerWidth),
  })
}

export function growCircuitAfterMount(): () => void {
  const growFrameId = requestAnimationFrame(() => {
    gateStore.setState({ isCircuitGrown: true })
  })
  let spreadFrameId = 0
  if (cameFromDarkGate && !savedDarkTheme) {
    spreadFrameId = requestAnimationFrame(() => {
      spreadFrameId = requestAnimationFrame(spreadWhiteWhileLoading)
    })
  }
  return () => {
    cancelAnimationFrame(growFrameId)
    cancelAnimationFrame(spreadFrameId)
  }
}

function reopenGateAfterNewTab(): void {
  reopenGateLeaves()
  document.body.style.overflow = ''
  updateSmoothScroll()
}

export async function openProductTab(url: string): Promise<void> {
  const isDark = isDocumentDark()

  if (!isLightProductUrl(url) || prefersReducedMotion() || !gateStore.getState().isLoaded) {
    window.open(url, '_blank', 'noopener')
    return
  }
  if (isOpeningProduct) return
  isOpeningProduct = true

  await closeGate()
  if (isDark) await spreadWhite()

  const tab = window.open(url, '_blank')
  if (tab) {
    tab.opener = null
    reopenGateAfterNewTab()
  } else if (url.startsWith('/')) {
    await navigateInApp(url)
  } else {
    window.location.assign(url)
  }
  isOpeningProduct = false
}

export async function guardNavigation(fromPath: string | null, toPath: string): Promise<void> {
  if (fromPath === null) return
  if (toPath === fromPath) return
  if (isStandalonePath(toPath) || isStandalonePath(fromPath)) return

  await closeGate()
  markClosedForNavigation()
}

export function updateDarkMode(): void {
  const currentPath = hasCommittedRoute ? gateStore.getState().routePath : window.location.pathname
  const isLightOnlyPage = isLightOnlyPath(currentPath)
  document.documentElement.classList.toggle('dark', !isLightOnlyPage && themeStore.getState().isDark)
}

export function handleRouteCommit(path: string, fullPath: string): void {
  const previousFullPath = gateStore.getState().routeFullPath
  hasCommittedRoute = true
  if (fullPath === previousFullPath) return
  gateStore.setState({ routePath: path, routeFullPath: fullPath })

  updateDarkMode()
  if (fullPath.split('#')[0] === previousFullPath.split('#')[0]) return

  if (isStandalonePath(fullPath)) {
    setLoaded(true)
    updateSmoothScroll()
    return
  }
  startLoadingScreen()
  if (isLightOnlyPath(fullPath)) {
    spreadWhiteWhileLoading()
  } else if (isLightOnlyPath(previousFullPath) && themeStore.getState().isDark) {
    spreadDark()
  }
}

function isReloadShortcut(event: KeyboardEvent): boolean {
  const isF5 = event.key === 'F5' && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey
  const isCtrlR =
    (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && (event.key === 'r' || event.key === 'R')
  return isF5 || isCtrlR
}

export function handleReloadShortcut(event: KeyboardEvent): void {
  if (isReloading) return
  if (isStandaloneRoute()) return
  if (!isReloadShortcut(event)) return

  event.preventDefault()
  isReloading = true
  void closeGate().then(() => {
    window.location.reload()
  })
}

export function closeGateBeforeBfcache(event: PageTransitionEvent): void {
  if (!event.persisted || isStandaloneRoute()) return
  const { isGateVisible, isGateOpening } = gateStore.getState()
  if (isGateVisible && !isGateOpening) return
  showClosedGate()
}

export function resumeAfterBfcacheRestore(event: PageTransitionEvent): void {
  if (!event.persisted || isStandaloneRoute()) return
  markClosedForNavigation()
  startLoadingScreen()
}

function continueGateFromSiblingSite(): void {
  startLoadingScreen()
  if (cameFromLightGate && savedDarkTheme) spreadDark()
  setTimeout(() => {
    document.documentElement.classList.remove('gerbang-dari-terang', 'gerbang-dari-gelap')
  }, DARK_SPREAD_MS)
}

export function startGate(navigate: NavigateTo): void {
  navigateInApp = navigate
  if (hasStarted) return
  hasStarted = true

  setTimeout(markLoadingVideoReady, LOADING_VIDEO_FALLBACK_MS)
  watchPageLoading()

  if (isStandaloneRoute()) {
    gateStore.setState({ isLoaded: true })
  } else if (cameFromLightGate || cameFromDarkGate) {
    continueGateFromSiblingSite()
  } else {
    startLoadingScreen()
  }
  handleLoadedChange(gateStore.getState().isLoaded)
}
