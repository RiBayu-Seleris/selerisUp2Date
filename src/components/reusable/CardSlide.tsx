import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface CardSlideProps extends ComponentPropsWithRef<'div'> {
  image?: string
}

export default function CardSlide(props: CardSlideProps) {
  const { image, className, ...attributes } = props

  return (
    <div
      className={classNames(
        'flex w-[40%] h-[60px] sm:h-[70px] md:h-[80px] rounded-xl md:rounded-2xl',
        'shadow-md border-[0.1px] dark:border-[#FAFAFA]/25',
        className,
      )}
      {...attributes}
    >
      <div className="w-full h-full">
        <img src={image} alt="partner" className="w-full h-full object-contain" />
      </div>
    </div>
  )
}
