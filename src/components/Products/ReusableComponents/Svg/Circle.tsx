import { classNames } from '@/utils/classNames'
import circleImage from '@/assets/Products/images/circle.png'

export interface CircleProps {
  positionClass?: string
  heightClass?: string
  className?: string
}

export default function Circle({ positionClass, heightClass, className }: CircleProps) {
  return (
    <figure className={classNames([`absolute max-w-full  ${positionClass} ${heightClass} `], className)}>
      <img src={circleImage} alt="Circle" className="object-contain w-full h-full" />
    </figure>
  )
}
