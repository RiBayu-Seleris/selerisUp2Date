import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface TechLogoProps extends ComponentPropsWithRef<'div'> {
  imgUrl?: string
  darkImgUrl?: string
}

export default function TechLogo(props: TechLogoProps) {
  const { imgUrl, darkImgUrl, className, ...attributes } = props

  return (
    <div
      className={classNames('w-full h-auto flex justify-center mt-14 lg:mt-20 xl:mt-16 dark:bg-[#17181A]', className)}
      {...attributes}
    >
      <img
        src={imgUrl}
        alt="Logo"
        className="w-[150px] h-full md:w-[250px] xl:w-[300px] object-contain lg:object-cover dark:hidden"
      />
      <img
        src={darkImgUrl}
        alt="Logo"
        className="w-[150px] h-full md:w-[250px] xl:w-[300px] object-contain lg:object-cover hidden dark:block"
      />
    </div>
  )
}
