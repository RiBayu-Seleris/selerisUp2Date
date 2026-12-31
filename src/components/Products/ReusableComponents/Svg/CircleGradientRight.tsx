import { classNames } from '@/utils/classNames'
import circlegradientright2Image from '@/assets/Products/images/circlegradientright2.png'

export interface CircleGradientRightProps {
  positionClass?: string
  heightClass?: string
}

export default function CircleGradientRight({ positionClass, heightClass }: CircleGradientRightProps) {
  return (
    <figure className={classNames([`absolute max-w-full  ${positionClass} ${heightClass} `])}>
      <img src={circlegradientright2Image} alt="Circle" className="object-contain w-full h-full" />
    </figure>
  )
}
