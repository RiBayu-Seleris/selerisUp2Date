import type { ComponentPropsWithRef } from 'react'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import OrbitRings from '@/components/Partnership/OrbitRings'
import type { OrbitRing, OrbitSatellite } from '@/components/Partnership/OrbitRings'
import { classNames } from '@/utils/classNames'

const ORBIT_SIZE = 560
const ORBIT_RINGS: OrbitRing[] = [
  { radius: 276, className: 'stroke-white/[0.08]' },
  { radius: 200, isDashed: true, className: 'stroke-[#4ADE80]/[0.18]' },
]
const ORBIT_SATELLITES: OrbitSatellite[] = [
  { radius: 276, durationSeconds: 70, startAngle: 150 },
  { radius: 276, durationSeconds: 70, startAngle: 330 },
  { radius: 200, durationSeconds: 48, startAngle: 210, isReverse: true },
]

export interface PathsBackdropProps extends ComponentPropsWithRef<'div'> {}

export default function PathsBackdrop(props: PathsBackdropProps) {
  const { className, ...attributes } = props

  return (
    <div
      className={classNames('pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]', className)}
      aria-hidden="true"
      {...attributes}
    >
      <BackdropGlow
        className={classNames(
          'left-[calc(50%-380px)] top-[-320px] h-[620px] w-[760px]',
          'bg-[radial-gradient(closest-side,rgba(26,178,79,0.32),transparent)]',
        )}
      />
      <BackdropGlow
        isReverse
        className={classNames(
          '-bottom-[240px] -left-[160px] h-[520px] w-[560px]',
          'bg-[radial-gradient(closest-side,rgba(20,184,166,0.14),transparent)]',
        )}
      />
      <BackdropGrid
        variant="inverse"
        className="inset-0 [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_20%,transparent_75%)]"
      />
      <OrbitRings
        size={ORBIT_SIZE}
        rings={ORBIT_RINGS}
        satellites={ORBIT_SATELLITES}
        className="left-1/2 top-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-[62%]"
        satelliteClassName="bg-[#4ADE80]"
      />
    </div>
  )
}
