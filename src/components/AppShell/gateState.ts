import { createStore, useStoreValue } from '@/stores/createStore'

export const GATE_LEAF_DELAY_MS = 70
export const GATE_OPEN_MS = 1100 + GATE_LEAF_DELAY_MS
export const GATE_CLOSE_MS = 700 + GATE_LEAF_DELAY_MS
export const WHITE_SPREAD_MS = 1100
export const DARK_SPREAD_MS = 1100
export const DARK_DISC_DELAY_MS = 700
export const LOADING_VIDEO_FALLBACK_MS = 600

export const STANDALONE_ROUTES = ['/face-tracking']

const LOADING_VIDEO_SEEN_KEY = 'seleris:loading-video-pernah-dimuat'

export interface GateState {
  isLoaded: boolean
  isLoadingVideoReady: boolean
  isCircuitGrown: boolean
  circuitSize: number
  discRadius: number
  isLightRunning: boolean
  isGateVisible: boolean
  isGateOpening: boolean
  isGateDark: boolean
  isGateWhitening: boolean
  isGateDarkening: boolean
  isDiscDelayed: boolean
  routePath: string
  routeFullPath: string
}

function hasSeenLoadingVideo(): boolean {
  try {
    return localStorage.getItem(LOADING_VIDEO_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export function markLoadingVideoReady(): void {
  gateStore.setState({ isLoadingVideoReady: true })
  try {
    localStorage.setItem(LOADING_VIDEO_SEEN_KEY, '1')
  } catch {
    return
  }
}

const rootClasses = document.documentElement.classList

export const cameFromLightGate = rootClasses.contains('gerbang-dari-terang')
export const cameFromDarkGate = rootClasses.contains('gerbang-dari-gelap')
export const savedDarkTheme =
  localStorage.getItem('isDark') === 'true' && !window.location.pathname.startsWith('/product')
export const darkSpreadBySiblingSite = cameFromDarkGate && savedDarkTheme

export const gateStore = createStore<GateState>({
  isLoaded: false,
  isLoadingVideoReady: hasSeenLoadingVideo(),
  isCircuitGrown: false,
  circuitSize: 0,
  discRadius: 85,
  isLightRunning: false,
  isGateVisible: true,
  isGateOpening: false,
  isGateDark: cameFromDarkGate || (savedDarkTheme && !cameFromLightGate),
  isGateWhitening: false,
  isGateDarkening: false,
  isDiscDelayed: false,
  routePath: '/',
  routeFullPath: '/',
})

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function isDocumentDark(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function isStandaloneRoute(): boolean {
  return isStandalonePath(gateStore.getState().routePath)
}

export function isStandalonePath(path: string): boolean {
  return STANDALONE_ROUTES.includes(path)
}

export function isLightOnlyPath(path: string): boolean {
  return path.startsWith('/product')
}

export function useGateValue<Selected>(select: (state: GateState) => Selected): Selected {
  return useStoreValue(gateStore, select)
}
