import { classNames } from '@/utils/classNames'
import circlegradientleft2Image from '@/assets/Products/images/circlegradientleft2.png'

export interface CircleGradientLeftProps {
  positionClass?: string
  heightClass?: string
}

export default function CircleGradientLeft({ positionClass, heightClass }: CircleGradientLeftProps) {
  return (
    <figure className={classNames([`absolute max-w-full  ${positionClass} ${heightClass} `])}>
      <img src={circlegradientleft2Image} alt="Circle" className="object-contain w-full h-full" />
    </figure>
  )
}
