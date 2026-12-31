import type { Location, RouterState } from 'react-router'
import { handleRouteCommit } from '@/components/AppShell/gateController'
import { closeSidebar } from '@/stores/sidebar'

let committedLocation: Location | null = null
let pendingLocation: Location | null = null

export function getCommittedLocation(): Location | null {
  return committedLocation
}

export function getTargetHash(): string {
  if (pendingLocation) return pendingLocation.hash
  return committedLocation ? '' : window.location.hash
}

function isHashOnlyChange(previous: Location, next: Location): boolean {
  return previous.pathname === next.pathname && previous.search === next.search && previous.hash !== next.hash
}

export function trackRouterState(state: RouterState): void {
  pendingLocation = state.navigation.location ?? null
  if (!state.initialized || state.location === committedLocation) return

  const previousLocation = committedLocation
  committedLocation = state.location
  if (previousLocation && isHashOnlyChange(previousLocation, state.location)) closeSidebar()

  const { pathname, search, hash } = state.location
  handleRouteCommit(pathname, pathname + search + hash)
}
