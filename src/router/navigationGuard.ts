import { matchRoutes, redirect, replace, type LoaderFunctionArgs, type Location, type RouteObject } from 'react-router'
import { guardNavigation } from '@/components/AppShell/gateController'
import { loadWorkshopDetail } from '@/consumeAPI/workshopsApi'
import { WORKSHOP_DYNAMIC } from '@/Data/workshops'
import { healthPricing360 } from '@/Data/workshops/healthpricing360'
import { getCommittedLocation, getTargetHash } from '@/router/routeTracker'
import { pageRoutes, type RouteHandle } from '@/router/routes'
import { closeSidebar } from '@/stores/sidebar'

const DEFAULT_TITLE = 'Seleris'
const HOME_PATH = '/'

const matchableRoutes: RouteObject[] = [{ path: '/', children: pageRoutes }]

function findTargetRoute(pathname: string) {
  const matches = matchRoutes(matchableRoutes, pathname)
  const leaf = matches?.at(-1)
  return { handle: leaf?.route.handle as RouteHandle | undefined, params: leaf?.params ?? {} }
}

function redirectTarget(destination: string, search: string): string {
  const [path, destinationHash] = destination.split('#')
  const hash = destinationHash ? `#${destinationHash}` : getTargetHash()
  return path + search + hash
}

function redirectTo(target: string, committed: Location | null): Response {
  const isCurrentLocation = committed && committed.pathname + committed.search + committed.hash === target
  return !committed || isCurrentLocation ? replace(target) : redirect(target)
}

function isRepeatedNavigation(committed: Location | null, url: URL): boolean {
  if (!committed) return false
  return committed.pathname + committed.search === url.pathname + url.search && committed.hash === ''
}

function waitForever(): Promise<never> {
  return new Promise(() => {})
}

async function isWorkshopUnpublished(): Promise<boolean> {
  if (import.meta.env.DEV) return false
  if (!WORKSHOP_DYNAMIC) return true
  try {
    const detail = await loadWorkshopDetail(healthPricing360.slug)
    return !detail
  } catch {
    return false
  }
}

export async function navigationGuard({ request }: LoaderFunctionArgs): Promise<null> {
  const url = new URL(request.url)
  const committed = getCommittedLocation()
  const { handle, params } = findTargetRoute(url.pathname)

  if (handle?.redirectTo) {
    throw redirectTo(redirectTarget(handle.redirectTo, url.search), committed)
  }
  if (isRepeatedNavigation(committed, url)) return null

  const title = typeof handle?.title === 'function' ? handle.title(params) : handle?.title
  document.title = 'Seleris | ' + (title || DEFAULT_TITLE)
  closeSidebar()
  await guardNavigation(committed?.pathname ?? null, url.pathname)

  if (handle?.externalUrl) {
    window.location.replace(handle.externalUrl)
    return waitForever()
  }
  if (handle?.requiresPublishedWorkshop && (await isWorkshopUnpublished())) {
    throw replace(HOME_PATH)
  }
  return null
}
