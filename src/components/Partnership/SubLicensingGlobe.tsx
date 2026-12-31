import { useRef } from 'react'
import type { ComponentPropsWithRef } from 'react'
import { useAsiaGlobe } from '@/composables/useAsiaGlobe'
import { classNames } from '@/utils/classNames'

export interface SubLicensingGlobeProps extends ComponentPropsWithRef<'div'> {
  title: string
  description: string
  globeMode: string
}

export default function SubLicensingGlobe(props: SubLicensingGlobeProps) {
  const { title, description, globeMode, className, ...attributes } = props
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useAsiaGlobe({ canvasRef, mode: globeMode })

  return (
    <div
      className={classNames(
        'grid items-center gap-2 rounded-[20px] border border-[#E1EEE7] bg-white p-3 shadow-sm sm:p-4',
        'lg:grid-cols-2 lg:gap-10 lg:p-5 dark:border-white/[0.08] dark:bg-[#1D2426]',
        className,
      )}
      {...attributes}
    >
      <canvas
        ref={canvasRef}
        className="mx-auto block aspect-square w-full max-w-[340px] lg:max-w-[380px]"
        aria-hidden="true"
      />
      <div className="px-2 pb-3 pt-1 lg:px-0 lg:pb-0 lg:pr-6 lg:pt-0">
        <h3
          className={classNames(
            'text-balance text-[22px] font-semibold leading-tight tracking-[-0.01em] text-[#0B3146] sm:text-[26px]',
            'dark:text-[#F1F5F4]',
          )}
        >
          {title}
        </h3>
        <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-[#56636F] sm:text-[16px] dark:text-[#B5B5B5]">
          {description}
        </p>
      </div>
    </div>
  )
}
