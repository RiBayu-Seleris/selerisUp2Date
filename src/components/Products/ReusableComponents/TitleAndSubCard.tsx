import { classNames } from '@/utils/classNames'

export interface TitleAndSubCardProps {
  title?: string
  subtitle?: string
  subtitleColor?: string
}

export default function TitleAndSubCard({ title, subtitle, subtitleColor }: TitleAndSubCardProps) {
  return (
    <div className="w-full h-auto flex flex-col justify-center gap-y-2">
      <div className="w-full h-auto flex justify-center items-center">
        <p className="text-[#2E504E] font-[500] md:text-[27px] lg:text-[37px] text-center">{title}</p>
      </div>
      <div className="w-full h-auto flex justify-center items-center">
        <p
          className={classNames([
            ` md:text-[15px] lg:text-[21px] font-[400] text-center md:text-start ${subtitleColor}`,
          ])}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )
}
