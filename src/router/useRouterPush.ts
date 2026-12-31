import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router'

export function useRouterPush(): (path: string) => Promise<void> {
  const navigate = useNavigate()
  const { pathname, search, hash } = useLocation()

  return useCallback(
    async (path: string) => {
      const isCurrentLocation = path === pathname + search + hash
      await navigate(path, isCurrentLocation ? { replace: true } : undefined)
    },
    [navigate, pathname, search, hash],
  )
}
