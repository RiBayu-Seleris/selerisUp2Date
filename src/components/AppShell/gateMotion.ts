import {
  DARK_DISC_DELAY_MS,
  DARK_SPREAD_MS,
  GATE_CLOSE_MS,
  GATE_OPEN_MS,
  WHITE_SPREAD_MS,
  gateStore,
  isDocumentDark,
  prefersReducedMotion,
} from '@/components/AppShell/gateState'
import { hentikanSmoothScroll } from '@/utils/smoothScroll'

type Timer = ReturnType<typeof setTimeout> | undefined

const WHITE_FADE_EXTRA_MS = 100

let colorTimer: Timer
let discTimer: Timer
let gateTimer: Timer

export function clearGateTimer(): void {
  clearTimeout(gateTimer)
}

export function startLight(): void {
  gateStore.setState({ isLightRunning: false })
  queueMicrotask(() => {
    requestAnimationFrame(() => gateStore.setState({ isLightRunning: true }))
  })
}

export function openGate(): void {
  gateStore.setState({ isLightRunning: false, isGateOpening: true })
  gateTimer = setTimeout(() => {
    gateStore.setState({ isGateVisible: false })
  }, GATE_OPEN_MS)
}

export function reopenGateLeaves(): void {
  gateStore.setState({ isGateOpening: true })
  gateTimer = setTimeout(() => {
    gateStore.setState({ isGateVisible: false, isGateDark: isDocumentDark() })
  }, GATE_OPEN_MS)
}

export function showClosedGate(): void {
  clearGateTimer()
  gateStore.setState({
    isLightRunning: false,
    isGateDark: isDocumentDark(),
    isGateOpening: false,
    isGateVisible: true,
  })
}

export function closeGate(): Promise<void> {
  return new Promise((resolve) => {
    clearGateTimer()
    const { isGateVisible, isGateOpening } = gateStore.getState()
    if (isGateVisible && !isGateOpening) {
      resolve()
      return
    }

    document.body.style.overflow = 'hidden'
    hentikanSmoothScroll()
    gateStore.setState({
      isLightRunning: false,
      isGateDark: isDocumentDark(),
      isGateVisible: true,
      isGateOpening: true,
    })

    queueMicrotask(() => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          gateStore.setState({ isGateOpening: false })
          setTimeout(resolve, GATE_CLOSE_MS)
        })
      })
    })
  })
}

export function spreadWhite(): Promise<void> {
  return new Promise((resolve) => {
    gateStore.setState({ isGateWhitening: true })
    setTimeout(() => {
      gateStore.setState({ isGateDark: false })
      setTimeout(() => {
        gateStore.setState({ isGateWhitening: false })
      }, GATE_CLOSE_MS + WHITE_FADE_EXTRA_MS)
      resolve()
    }, WHITE_SPREAD_MS)
  })
}

function cancelColorSpread(): void {
  clearTimeout(colorTimer)
  clearTimeout(discTimer)
  gateStore.setState({ isGateDarkening: false, isGateWhitening: false, isDiscDelayed: false })
}

export function spreadWhiteWhileLoading(): void {
  cancelColorSpread()
  if (!gateStore.getState().isGateDark || prefersReducedMotion()) {
    gateStore.setState({ isGateDark: false })
    return
  }

  gateStore.setState({ isGateWhitening: true })
  colorTimer = setTimeout(() => {
    gateStore.setState({ isGateDark: false })
    colorTimer = setTimeout(() => {
      gateStore.setState({ isGateWhitening: false })
    }, GATE_CLOSE_MS + WHITE_FADE_EXTRA_MS)
  }, WHITE_SPREAD_MS)
}

export function spreadDark(): void {
  cancelColorSpread()
  gateStore.setState({ isGateDark: true })
  if (prefersReducedMotion()) return

  gateStore.setState({ isGateDarkening: true, isDiscDelayed: true })
  discTimer = setTimeout(() => {
    gateStore.setState({ isDiscDelayed: false })
  }, DARK_DISC_DELAY_MS)
  colorTimer = setTimeout(() => {
    gateStore.setState({ isGateDarkening: false })
  }, DARK_SPREAD_MS)
}
