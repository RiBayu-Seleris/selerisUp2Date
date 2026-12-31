import type { ComponentPropsWithRef, ElementType } from 'react'
import type { IconComponent } from '@/components/icons/iconTypes'
import { classNames } from '@/utils/classNames'

export interface CardTrackerProps extends ComponentPropsWithRef<'div'> {
  icon?: IconComponent | string
  title?: string
  description?: string
}

export default function CardTracker(props: CardTrackerProps) {
  const { icon, title, description, className, ...rootProps } = props
  const Icon = icon as ElementType<{ className: string }> | undefined

  return (
    <div
      className={classNames(
        'w-auto h-full lg:h-auto flex justify-center items-stretch lg:items-center p-[1px] bg-white/50',
        'dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
        'shadow-[0_26px_44px_0_rgba(0,0,0,0.08)] rounded-xl',
        className,
      )}
      {...rootProps}
    >
      <div
        className={classNames(
          'relative w-full h-full lg:w-auto lg:h-auto flex flex-col justify-start lg:justify-center items-center',
          'bg-white/40 dark:bg-[#1D1F23] backdrop-blur-[30px] px-4 py-5 rounded-xl',
        )}
      >
        <div className="w-full lg:w-[320px] xl:w-[400px] h-auto flex flex-row gap-x-4 justify-between items-start">
          <div
            className={classNames(
              'w-6 h-6 lg:w-7 lg:h-7 xl:w-10 xl:h-10 shrink-0 flex justify-center items-center bg-gradient-to-b',
              'from-[#D0D0D0] from-[0%] to-[#D0D0D0]/40 dark:from-[#63FD94] dark:to-[#3B9758]/0 rounded-md p-[1px]',
            )}
          >
            <div
              className={classNames(
                'w-full h-full rounded-md bg-[#FFFFFF] dark:bg-[#2AB857] backdrop-blur-[100px]',
                'shadow-[0_26px_44px_0_rgba(0,0,0,0.08)] text-[#2AB857] dark:text-[#FFFFFF]',
              )}
            >
              {Icon ? <Icon className="w-full h-full p-1" /> : null}
            </div>
          </div>
          <div className="w-full h-auto flex flex-col gap-y-2 xl:gap-y-4 lg:pt-0.5 xl:pt-1">
            <div className="w-full flex justify-start">
              <p
                className={classNames(
                  'text-[#195279] font-[500] text-[14px] lg:text-[16px] xl:text-[18px] text-balance lg:text-wrap',
                  'dark:bg-clip-text dark:text-transparent dark:bg-gradient-to-r dark:from-[#FAFAFA]',
                  'dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                )}
              >
                {title}
              </p>
            </div>
            <div className="w-full">
              <p className="text-[#8C8181] dark:text-[#8C8181] text-[10px] lg:text-[12px] xl:text-[16px]">
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
