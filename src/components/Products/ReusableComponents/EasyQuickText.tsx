import { classNames } from '@/utils/classNames'

export interface EasyQuickTextProps {
  title?: string
  subtitle?: string
  subtitlecolor?: string
  subsubtitle?: string
}

export default function EasyQuickText({ title, subtitle, subtitlecolor, subsubtitle }: EasyQuickTextProps) {
  return (
    <>
      <div className="w-full mx-auto h-auto flex justify-center items-center">
        <p className="text-[#2E504E] font-[500] md:text-[27px] lg:text-[37px] text-center leading-normal lg:leading-snug">
          {title} <span className="block">{subtitle}</span>
        </p>
      </div>
      <div className="w-full h-auto flex justify-center items-center">
        <p
          className={classNames([
            `${subtitlecolor} md:text-[15px] lg:text-[21px] font-[400] text-center md:text-start`,
          ])}
        >
          {subsubtitle}
        </p>
      </div>
    </>
  )
}
