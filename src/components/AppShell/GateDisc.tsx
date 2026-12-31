import type { MouseEvent } from 'react'
import loadingAnimation from '@/assets/images/loading.webm'
import loadingAnimationSafari from '@/assets/images/loading.mov'
import { markLoadingVideoReady, useGateValue } from '@/components/AppShell/gateState'
import { classNames } from '@/utils/classNames'

interface GateDiscProps {
  isGateLookingDark: boolean
}

function preventContextMenu(event: MouseEvent) {
  event.preventDefault()
}

export default function GateDisc({ isGateLookingDark }: GateDiscProps) {
  const isCircuitGrown = useGateValue((state) => state.isCircuitGrown)
  const isGateOpening = useGateValue((state) => state.isGateOpening)
  const isLoadingVideoReady = useGateValue((state) => state.isLoadingVideoReady)

  return (
    <div
      className={classNames(
        'absolute left-1/2 bottom-0 lg:left-auto lg:bottom-auto lg:top-1/2 lg:right-0 flex items-center justify-center w-[170px] h-[170px] md:w-[240px] md:h-[240px] lg:w-[280px] lg:h-[280px] rounded-full shadow-2xl -translate-x-1/2 translate-y-1/2 lg:translate-x-1/2 lg:-translate-y-1/2 transition-[transform,background-color] duration-700 ease-[cubic-bezier(.16,1,.3,1)]',
        isCircuitGrown && !isGateOpening ? 'scale-100' : 'scale-95',
        isGateLookingDark ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
      )}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        onContextMenu={preventContextMenu}
        onLoadedData={markLoadingVideoReady}
        onCanPlay={markLoadingVideoReady}
        className={classNames(
          'w-[132px] md:w-[186px] lg:w-[218px] h-auto object-contain transition-opacity duration-200 ease-out',
          isLoadingVideoReady ? 'opacity-100' : 'opacity-0',
        )}
      >
        <source src={loadingAnimationSafari} type="video/quicktime" />
        <source src={loadingAnimation} type="video/webm" />
      </video>
    </div>
  )
}
