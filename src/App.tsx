import { RouterProvider } from 'react-router/dom'
import GateOverlay from '@/components/AppShell/GateOverlay'
import { isStandalonePath, useGateValue } from '@/components/AppShell/gateState'
import { useAppShellEffects } from '@/components/AppShell/useAppShellEffects'
import { router } from '@/router'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function App() {
  const routePath = useGateValue((state) => state.routePath)
  const isGateVisible = useGateValue((state) => state.isGateVisible)

  useAppShellEffects()

  return (
    <>
      {!isStandalonePath(routePath) && isGateVisible && <GateOverlay />}
      <RouterProvider router={router} />
    </>
  )
}
