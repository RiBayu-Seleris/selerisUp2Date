import type { HTMLAttributes } from 'react'
import { classNames } from '@/utils/classNames'
import shieldImage from '@/assets/Products/icons/shield.png'

export interface KartuUntukSiapaProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  subtitle?: string
}

export default function KartuUntukSiapa({ title = '', subtitle = '', className, ...attributes }: KartuUntukSiapaProps) {
  return (
    <div
      className={classNames(
        'w-full h-auto bg-[#FFFFFF] border-[2px] rounded-[22px] px-6 sm:px-8 lg:px-10 xl:px-12 py-4 lg:py-8 xl:py-10',
        className,
      )}
      {...attributes}
    >
      <div className="w-full h-auto flex flex-row gap-x-4 lg:gap-x-5">
        <div className="w-auto h-auto shrink-0 pt-0.5 sm:pt-1">
          <img
            src={shieldImage}
            alt=""
            className="w-10 sm:w-12 lg:w-14 xl:w-16 h-auto object-cover object-center p-1.5 lg:p-3 rounded-full bg-[#1485CB]"
          />
        </div>
        <div className="w-full min-w-0 h-auto flex flex-col gap-y-2 lg:gap-y-4">
          <p className="text-[#195279] font-[600] text-[13px] sm:text-[14px] lg:text-[18px] xl:text-[20px] leading-snug">
            {title}
          </p>
          <p className="text-[#626262] font-[400] text-[12px] lg:text-[15px] xl:text-[16px] leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  )
}
