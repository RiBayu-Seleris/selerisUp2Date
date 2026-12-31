import { classNames } from '@/utils/classNames'

export interface TestimonialCardProps {
  className?: string
  comment?: string
  authorName?: string
  authorPosition?: string
}

export default function TestimonialCard({ className, comment, authorName, authorPosition }: TestimonialCardProps) {
  return (
    <div
      className={classNames(
        'w-full h-auto px-8 md:px-12 lg:px-8 py-8 md:py-8 lg:py-4 flex flex-col border-[0.7px] border-[#CBC9C9] rounded-[10px] bg-[#FAFAFA] space-y-6 md:space-y-12 lg:space-y-7',
        className,
      )}
    >
      <div className="w-full h-auto flex">
        <p className="text-[#535862] text-[14px] md:text-[21px] lg:text-[17px]">{comment}</p>
      </div>
      <div className="w-full h-auto flex flex-col space-y-1">
        <div className="w-full h-auto">
          <p className="text-[#323232]/70 font-[600] text-[14px] md:text-[21px] lg:text-[17px]">{authorName}</p>
        </div>
        <div className="w-full h-auto">
          <p className="text-[#323232]/40 font-[400] text-[14px] md:text-[17px] lg:text-[14px]">{authorPosition}</p>
        </div>
      </div>
    </div>
  )
}
