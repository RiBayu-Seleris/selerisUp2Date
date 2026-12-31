import type { ReactNode } from 'react'

export interface AboutUsDescriptionProps {
  image?: string
  title?: string
  description?: string
  imageSlot?: ReactNode
}

export default function AboutUsDescription({ image, title, description, imageSlot }: AboutUsDescriptionProps) {
  return (
    <div className="w-full h-auto flex flex-col md:flex-row justify-between md:gap-x-10 xl:gap-x-16 lg:px-10">
      <figure className="w-full lg:w-1/2 justify-center h-auto flex">
        {imageSlot ?? (
          <>
            <img src={image} alt="" className="h-[270px] md:h-auto lg:h-auto xl:h-auto" />
          </>
        )}
      </figure>
      <div className="w-full lg:w-1/2 h-auto flex flex-col pt-10 md:pt-0 space-y-2 md:space-y-4 lg:space-y-8 justify-center">
        <p className="text-[#2E504E] text-[21px] md:text-[23px] lg:text-[30px] font-[600]">{title}</p>
        <p className="text-[#535862] text-[14px] md:text-[14px] lg:text-[16px] xl:text-[18px] md:pr-8 lg:pr-0 xl:pr-20">
          {description}
        </p>
      </div>
    </div>
  )
}
