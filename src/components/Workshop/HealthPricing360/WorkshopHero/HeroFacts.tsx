import type { ComponentPropsWithRef } from 'react'
import { useWorkshopInfo } from '@/composables/useWorkshopInfo'
import type { Workshop } from '@/Data/workshops/healthpricing360'
import { classNames } from '@/utils/classNames'

export interface HeroFactsProps extends ComponentPropsWithRef<'div'> {
  workshop: Workshop
}

export default function HeroFacts(props: HeroFactsProps) {
  const { workshop, className, ...attributes } = props
  const { items } = useWorkshopInfo(workshop)

  return (
    <div className={classNames('px-3 pb-3 sm:px-4 sm:pb-4 lg:mt-2', className)} {...attributes}>
      <dl
        className={classNames(
          'grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-px overflow-hidden rounded-[18px]',
          'md:rounded-[22px] border border-white/10 bg-white/10',
        )}
      >
        {items.map((item) => (
          <div key={item.key} className="bg-[#071427] px-4 py-4 sm:px-5 sm:py-5">
            <dt
              className={classNames(
                'font-mono text-[10.5px] sm:text-[11px] font-[600] uppercase tracking-[0.14em]',
                'text-white/45',
              )}
            >
              {item.label}
            </dt>
            <dd
              className={classNames(
                'mt-1.5 text-[13.5px] sm:text-[15px] leading-snug',
                item.isSet ? 'font-[600] text-white' : 'font-[500] text-white/45',
              )}
            >
              {item.display}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
