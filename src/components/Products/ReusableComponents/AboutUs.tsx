import { classNames } from '@/utils/classNames'

export interface AboutUsProps {
  title?: string
  subtitle?: string
  subtitleColor?: string
}

export default function AboutUs({ title, subtitle, subtitleColor }: AboutUsProps) {
  return (
    <div className="w-full h-auto flex flex-col">
      <div className="w-full h-auto flex justify-center">
        <p className="text-[#2E504E] text-[37px] md:text-[47px] lg:text-[57px] font-[500]">{title}</p>
      </div>
      <div className="w-full h-auto flex justify-center">
        <p className={classNames([`${subtitleColor} text-[17px] md:text-[23px] lg:text-[27px] font-[500]`])}>
          {subtitle}
        </p>
      </div>
    </div>
  )
}
