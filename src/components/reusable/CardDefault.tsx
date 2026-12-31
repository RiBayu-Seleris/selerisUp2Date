import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface CardDefaultProps extends ComponentPropsWithRef<'div'> {
  icon: string
  title: string
  body: string
}

export default function CardDefault(props: CardDefaultProps) {
  const { icon, title, body, className, ...attributes } = props

  return (
    <>
      <div
        className={classNames(
          'hidden lg:flex flex-row snap-center shrink-0 p-[1px] rounded-xl md:gap-x-5',
          'w-[80%] h-[270px] md:w-[450px] md:h-[180px] lg:w-[55%] lg:h-[180px]',
          'bg-[#D9D9D9] dark:bg-gradient-to-tr dark:from-[#17181A] dark:from-45% dark:to-[#565656]',
          className,
        )}
        {...attributes}
      >
        <div
          className={classNames(
            'w-full h-auto hidden lg:flex flex-row rounded-xl',
            'bg-[#FAFAFA] dark:bg-[#1D1F23] dark:border-[#FAFAFA]/25 p-5',
          )}
        >
          <div className="flex w-[30%] lg:w-[30%] h-auto">
            <img src={icon} alt="BenefitRobot" className="w-full h-full object-center object-contain" />
          </div>
          <div className="w-[70%] lg:w-[70%] h-auto flex justify-center items-center">
            <div className="flex flex-col w-full h-full items-center justify-between">
              <div className="w-full h-[40%] flex items-center">
                <p className="text-[#2AB857] text-[24px] md:text-[20px] lg:text-[24px]">{title}</p>
              </div>
              <div className="w-full h-[60%] flex justify-start items-start">
                <p className="text-[18px] md:text-[16px] lg:text-[18px] text-[#195279] dark:text-[#FAFAFA]">{body}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={classNames(
          'flex flex-col lg:hidden snap-center shrink-0 w-full sm:w-[60%] md:w-[60%] h-auto',
          'rounded-xl px-5 py-5 sm:py-2 shadow-lg dark:bg-[#1D1F23] border-[0.1px]',
          'dark:border-[#FAFAFA]/25 space-y-2 sm:space-y-2',
        )}
      >
        <div className="flex flex-row">
          <div className="flex w-[40%] h-auto">
            <img src={icon} alt="BenefitRobot" className="w-full h-full object-center object-contain" />
          </div>
          <div className="flex w-full h-auto text-[#2AB857] pl-5 items-center">
            <p className="text-[16px] sm:text-[16px] md:text-[20px]">{title}</p>
          </div>
        </div>
        <div className="flex flex-col w-full h-full pb-2 sm:pb-5">
          <div className="flex w-full h-full items-start justify-start">
            <p className="text-[12px] sm:text-[14px] text-[#195279] dark:text-[#FAFAFA]">{body}</p>
          </div>
        </div>
      </div>
    </>
  )
}
