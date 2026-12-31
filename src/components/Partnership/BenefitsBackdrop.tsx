import type { ComponentPropsWithRef } from 'react'
import BackdropGlow from '@/components/Partnership/BackdropGlow'
import BackdropGrid from '@/components/Partnership/BackdropGrid'
import { classNames } from '@/utils/classNames'

export interface BenefitsBackdropProps extends ComponentPropsWithRef<'div'> {}

export default function BenefitsBackdrop(props: BenefitsBackdropProps) {
  const { className, ...attributes } = props

  return (
    <div
      className={classNames('pointer-events-none absolute inset-0 -z-10 overflow-hidden', className)}
      aria-hidden="true"
      {...attributes}
    >
      <BackdropGrid className="inset-0 [mask-image:radial-gradient(ellipse_55%_45%_at_32%_62%,#000_10%,transparent_75%)]" />
      <BackdropGlow
        className={classNames(
          'left-[2%] top-[26%] h-[560px] w-[620px]',
          'bg-[radial-gradient(closest-side,rgba(26,178,79,0.13),transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(61,220,132,0.08),transparent)]',
        )}
      />
      <BackdropGlow
        isReverse
        className={classNames(
          'right-[4%] top-[2%] h-[420px] w-[460px]',
          'bg-[radial-gradient(closest-side,rgba(25,82,121,0.08),transparent)]',
          'dark:bg-[radial-gradient(closest-side,rgba(20,184,166,0.08),transparent)]',
        )}
      />
    </div>
  )
}
