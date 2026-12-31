import type { ComponentPropsWithRef, ReactNode } from 'react'
import { classNames } from '@/utils/classNames'
import styles from './DifferentMobile.module.css'

export interface DifferentMobileProps extends ComponentPropsWithRef<'div'> {
  title: string
  subtitle: string
  robotImage: string
  mobileContentDifferentSlot?: ReactNode
}

export default function DifferentMobile(props: DifferentMobileProps) {
  const { title, subtitle, robotImage, mobileContentDifferentSlot, className, ...attributes } = props

  return (
    <div
      className={classNames(
        'flex flex-col lg:hidden w-full h-auto bg-[#f2f3f3] dark:bg-[#1E1F1C] dark:border-1 dark:border-white',
        'rounded-[2rem] py-5 relative',
        className,
      )}
      {...attributes}
    >
      <div className="w-[7rem] h-[7rem] sm:w-[10rem] sm:h-[10rem] justify-center items-center self-center">
        <div className="w-auto h-full z-40">
          <img
            src={robotImage}
            alt="Robot"
            className={classNames('w-full h-full object-contain object-center', styles.robotWiggle)}
          />
        </div>
      </div>
      <div className="flex flex-col w-full h-full px-5 gap-y-2 justify-center">
        <div className="w-full h-auto">
          <p className="text-[14pt] md:text-[23pt] leading-[27pt] font-[400] text-center text-[#1DC457]">{title}</p>
        </div>
        <div className="w-full h-auto px-4 sm:px-8">
          <p
            className={classNames(
              'text-[10pt] sm:text-[12pt] md:text-[16pt] leading-relaxed md:leading-[32pt]',
              'font-normal text-center text-[#195279] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br',
              'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
            )}
          >
            {subtitle}
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:grid sm:grid-cols-2 sm:gap-x-5 md:gap-x-10 w-full mt-10 px-5 sm:px-8 md:px-10">
        {mobileContentDifferentSlot}
      </div>
    </div>
  )
}
