import type { ComponentPropsWithRef } from 'react'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import { classNames } from '@/utils/classNames'

export interface LicensingBackdropProps extends ComponentPropsWithRef<'div'> {}

export default function LicensingBackdrop(props: LicensingBackdropProps) {
  const { className, ...attributes } = props

  return (
    <div
      className={classNames('pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]', className)}
      aria-hidden="true"
      {...attributes}
    >
      <div
        className={classNames(
          'absolute inset-0 bg-[linear-gradient(180deg,#F8FCFA_0%,#EDF7F1_100%)]',
          'dark:bg-[linear-gradient(180deg,#17252A_0%,#121D21_100%)]',
        )}
      />
      <BackdropGrid className="inset-0 [mask-image:radial-gradient(ellipse_64%_56%_at_50%_62%,#000_20%,transparent_78%)]" />
      <BackdropGlow
        className={classNames(
          'left-[calc(50%-300px)] top-[calc(62%-300px)] h-[600px] w-[600px]',
          'bg-[radial-gradient(closest-side,rgba(26,178,79,0.17),rgba(26,178,79,0.05)_60%,transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(61,220,132,0.14),transparent)]',
        )}
      />
      <BackdropGlow
        isReverse
        className={classNames(
          '-left-[140px] -top-[160px] h-[460px] w-[460px]',
          'bg-[radial-gradient(closest-side,rgba(25,82,121,0.1),transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(20,184,166,0.1),transparent)]',
        )}
      />
    </div>
  )
}
