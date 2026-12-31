import GateCircuit from '@/components/AppShell/GateCircuit'
import GateDisc from '@/components/AppShell/GateDisc'
import { useGateValue } from '@/components/AppShell/gateState'
import { classNames } from '@/utils/classNames'
import styles from './GateOverlay.module.css'

export default function GateOverlay() {
  const isGateOpening = useGateValue((state) => state.isGateOpening)
  const isGateDark = useGateValue((state) => state.isGateDark)
  const isGateWhitening = useGateValue((state) => state.isGateWhitening)
  const isGateDarkening = useGateValue((state) => state.isGateDarkening)
  const isDiscDelayed = useGateValue((state) => state.isDiscDelayed)

  const isGateLookingDark = isGateDark && !isGateWhitening && !isDiscDelayed
  const isSpreadingColor = isGateDarkening || isGateWhitening
  const whiteSpreadClasses = [isGateWhitening ? styles.isMenyebar : '', isGateDarkening ? styles.isMenyusut : '']

  return (
    <div className={classNames('fixed inset-0 z-[9999] overflow-hidden', isGateOpening ? 'pointer-events-none' : '')}>
      <div
        className={classNames(
          'absolute bottom-0 left-0 w-full h-1/2 lg:bottom-auto lg:left-auto lg:top-0 lg:right-0 lg:w-1/2 lg:h-full',
          isSpreadingColor ? 'transition-transform' : 'transition-[transform,background-color]',
          isGateDark ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
          isGateOpening ? 'duration-[1100ms]' : 'duration-[700ms]',
          isGateOpening ? 'ease-[cubic-bezier(.16,1,.3,1)]' : 'ease-[cubic-bezier(.6,0,.15,1)]',
          'delay-[70ms]',
          isGateOpening ? 'translate-y-full lg:translate-y-0 lg:translate-x-full' : 'translate-x-0 translate-y-0',
        )}
      >
        <div aria-hidden="true" className={classNames(styles.gerbangPutih, styles.gerbangPutihA, whiteSpreadClasses)} />
      </div>

      <div
        className={classNames(
          'absolute top-0 left-0 w-full h-1/2 lg:w-1/2 lg:h-full z-20',
          isSpreadingColor ? 'transition-transform' : 'transition-[transform,background-color]',
          isGateDark ? 'bg-[#17181A]' : 'bg-[#F9F9F9]',
          isGateOpening ? 'duration-[1100ms]' : 'duration-[700ms]',
          isGateOpening ? 'ease-[cubic-bezier(.16,1,.3,1)]' : 'ease-[cubic-bezier(.6,0,.15,1)]',
          isGateOpening
            ? 'translate-y-[calc(-100%_-_11rem)] lg:translate-y-0 lg:translate-x-[calc(-100%_-_11rem)]'
            : 'translate-x-0 translate-y-0',
        )}
      >
        <div aria-hidden="true" className={classNames(styles.gerbangPutih, styles.gerbangPutihB, whiteSpreadClasses)} />
        <GateDisc isGateLookingDark={isGateLookingDark} />
        <GateCircuit isGateLookingDark={isGateLookingDark} />
      </div>
    </div>
  )
}
