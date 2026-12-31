import { createBrowserRouter } from 'react-router'
import AppLayout from '@/components/AppShell/AppLayout'
import { navigationGuard } from '@/router/navigationGuard'
import { trackRouterState } from '@/router/routeTracker'
import { pageRoutes } from '@/router/routes'

function renderNothing() {
  return null
}

if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

export const router = createBrowserRouter([
  {
    id: 'root',
    path: '/',
    Component: AppLayout,
    HydrateFallback: renderNothing,
    loader: navigationGuard,
    shouldRevalidate: () => true,
    children: pageRoutes,
  },
])

router.subscribe(trackRouterState)
trackRouterState(router.state)

export async function navigateInApp(path: string): Promise<void> {
  await router.navigate(path)
}
