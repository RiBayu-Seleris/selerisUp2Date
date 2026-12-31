import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface CardIconLeftProps extends ComponentPropsWithRef<'div'> {
  icon?: string
  title?: string
  description?: string
}

export default function CardIconLeft(props: CardIconLeftProps) {
  const { icon, title, description, className, ...attributes } = props

  return (
    <div className={classNames('w-full h-auto', className)} {...attributes}>
      <div className="w-full h-auto flex flex-row justify-start items-start gap-x-4">
        <div className="w-10 h-10 shrink-0 flex justify-center items-center mt-0.5 p-1 bg-[#F1F4F5] rounded-full">
          <img src={icon} alt="" srcSet="" />
        </div>
        <div className="w-auto h-auto flex flex-col gap-y-1 justify-center items-center">
          <div className="w-full h-auto">
            <p className="text-[16px] font-[500] text-[#2D3335] dark:text-[#FAFAFA]">{title}</p>
          </div>
          <div className="w-full h-auto">
            <p className="text-[14px] font-[400] text-[#5A6062] dark:text-[#AAAAAA]">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
