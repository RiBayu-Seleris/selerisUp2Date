import type { ComponentPropsWithRef, ReactNode } from 'react'
import { classNames } from '@/utils/classNames'

export interface DifferentProps extends ComponentPropsWithRef<'div'> {
  bgImage: string
  title: string
  subtitle: string
  robotImage: string
  children?: ReactNode
  mobileSlot?: ReactNode
}

export default function Different(props: DifferentProps) {
  const { bgImage, title, subtitle, robotImage, children, mobileSlot, className, ...attributes } = props

  return (
    <>
      <div
        className={classNames('hidden lg:block w-full h-auto', bgImage, 'rounded-b-[3rem] pb-5', className)}
        {...attributes}
      >
        <div className="flex flex-col w-full h-auto lg:px-8 xl:px-10">
          <div className="flex flex-col w-full h-auto lg:mt-10 xl:mt-20">
            <div className="flex w-full h-auto">
              <p className="text-[22px] xl:text-[28px] text-[#1DC457]">{title}</p>
            </div>
            <div className="flex w-[70%] h-auto mt-2 xl:mt-5">
              <p
                className={classNames(
                  'lg:text-[24px] xl:text-[32px] text-[#195279] dark:text-[#FAFAFA]',
                  'leading-[40px] lg:leading-normal font-[500]',
                )}
              >
                {subtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-row w-full h-auto lg:mt-8 xl:mt-10">
            <div className="flex flex-col w-8/12 h-auto">{children}</div>
            <div className="flex w-4/12 h-auto">
              <div className="flex w-full h-full z-0">
                <img
                  src={robotImage}
                  alt="Robot"
                  className={classNames(
                    'w-full lg:h-[230px] xl:h-[300px] object-contain object-top top-0',
                    'md:animate__animated md:animate-bounce2',
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {mobileSlot}
    </>
  )
}
