import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import MainLayout, { FADE_IN_CLASSES } from '@/components/AppShell/MainLayout'
import { markInitialRouteRendered } from '@/components/AppShell/gateController'
import { isLightOnlyPath, isStandalonePath, useGateValue } from '@/components/AppShell/gateState'
import { useRouteScrollBehavior } from '@/components/AppShell/useRouteScrollBehavior'
import { classNames } from '@/utils/classNames'

export default function AppLayout() {
  const { pathname } = useLocation()
  const isLoaded = useGateValue((state) => state.isLoaded)

  useRouteScrollBehavior()

  useEffect(() => {
    markInitialRouteRendered()
  }, [])

  if (isStandalonePath(pathname)) {
    return (
      <div className="w-full h-auto !bg-[#F4F4F4]">
        <Outlet />
      </div>
    )
  }

  if (isLightOnlyPath(pathname)) {
    return <Outlet context={classNames('bg-[#FAFAFA]', isLoaded ? FADE_IN_CLASSES : '')} />
  }

  return <MainLayout pathname={pathname} isLoaded={isLoaded} />
}
