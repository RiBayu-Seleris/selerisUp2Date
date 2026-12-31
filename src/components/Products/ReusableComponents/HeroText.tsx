import type { ReactNode } from 'react'
import { classNames } from '@/utils/classNames'

export interface HeroTextProps {
  title?: string
  titlecolor?: string
  subtitle?: string
  subtitlecolor?: string
  description?: string
  descriptioncolor?: string
  className?: string
  children?: ReactNode
}

export default function HeroText({
  title,
  titlecolor = 'text-[#FAFAFA]',
  subtitle,
  subtitlecolor = 'text-[#FAFAFA]',
  description,
  descriptioncolor = 'text-[#FAFAFA]',
  className,
  children,
}: HeroTextProps) {
  return (
    <div
      className={classNames('w-full h-auto pt-[90px] md:pt-[100px] lg:pt-[120px] space-y-5 md:space-y-6', className)}
    >
      <div className="w-full h-auto flex flex-col mx-auto justify-center px-10 md:px-0">
        <p
          className={classNames([
            `text-[24px] md:text-[37px] lg:text-[40px] font-medium ${titlecolor} text-center leading-[35px] md:px-10 md:justify-center md:leading-relaxed`,
          ])}
        >
          {title} <span className={classNames([`font-[600] block ${subtitlecolor}`])}>{subtitle}</span>
        </p>
      </div>
      <div className="xl:w-[700px] px-10 sm:px-16 h-auto flex flex-col mx-auto justify-center">
        <p
          className={classNames([
            `${descriptioncolor} text-[14px] sm:text-[16px] md:text-[20px] lg:text-[20px] text-center font-[400]`,
          ])}
        >
          {description}
        </p>
      </div>
      {children}
    </div>
  )
}
