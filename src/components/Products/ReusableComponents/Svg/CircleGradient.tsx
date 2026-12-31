import { classNames } from '@/utils/classNames'
import circlegradient2Image from '@/assets/Products/images/circlegradient2.png'

export interface CircleGradientProps {
  positionClass?: string
  heightClass?: string
}

export default function CircleGradient({ positionClass, heightClass }: CircleGradientProps) {
  return (
    <figure className={classNames([`absolute max-w-full  ${positionClass} ${heightClass} `])}>
      <img src={circlegradient2Image} alt="Circle" className="object-contain w-full h-full" />
    </figure>
  )
}
