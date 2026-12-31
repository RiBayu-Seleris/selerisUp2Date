import type { ComponentPropsWithRef } from 'react'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import OrbitRings from '@/components/Partnership/OrbitRings'
import type { OrbitRing, OrbitSatellite } from '@/components/Partnership/OrbitRings'
import { classNames } from '@/utils/classNames'

const ORBIT_SIZE = 560
const ORBIT_RINGS: OrbitRing[] = [{ radius: 120 }, { radius: 190 }, { radius: 260 }]
const ORBIT_SATELLITES: OrbitSatellite[] = [
  { radius: 120, durationSeconds: 30, startAngle: 250 },
  { radius: 190, durationSeconds: 44, startAngle: 220, isReverse: true },
  { radius: 260, durationSeconds: 62, startAngle: 200 },
]

export interface ClosingCtaBackdropProps extends ComponentPropsWithRef<'div'> {}

export default function ClosingCtaBackdrop(props: ClosingCtaBackdropProps) {
  const { className, ...attributes } = props

  return (
    <div
      className={classNames('pointer-events-none absolute inset-0 -z-10', className)}
      aria-hidden="true"
      {...attributes}
    >
      <BackdropGlow
        className={classNames(
          '-right-[180px] -top-[260px] h-[600px] w-[720px]',
          'bg-[radial-gradient(closest-side,rgba(74,222,128,0.3),transparent)]',
        )}
      />
      <BackdropGlow
        isReverse
        className={classNames(
          '-bottom-[240px] -left-[160px] h-[480px] w-[560px]',
          'bg-[radial-gradient(closest-side,rgba(20,184,166,0.2),transparent)]',
        )}
      />
      <BackdropGrid
        variant="inverse"
        className="inset-0 [mask-image:radial-gradient(ellipse_45%_60%_at_15%_100%,#000_15%,transparent_75%)]"
      />
      <OrbitRings
        size={ORBIT_SIZE}
        rings={ORBIT_RINGS}
        satellites={ORBIT_SATELLITES}
        className="-right-[140px] -top-[150px] h-[560px] w-[560px] sm:-right-[90px]"
        ringClassName="stroke-white/[0.09]"
        satelliteClassName="bg-[#4ADE80]"
      />
    </div>
  )
}
