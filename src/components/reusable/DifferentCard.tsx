import type { ComponentPropsWithRef } from 'react'
import { classNames } from '@/utils/classNames'

export interface DifferentCardProps extends ComponentPropsWithRef<'div'> {
  image: string
  title: string
  subtitle: string
  imageClass?: string
  subtitleClass?: string
}

export default function DifferentCard(props: DifferentCardProps) {
  const { image, title, subtitle, imageClass: _imageClass = '', subtitleClass = '', className, ...attributes } = props

  return (
    <>
      <div className={classNames('hidden lg:flex w-full h-auto', className)} {...attributes}>
        <div className="flex flex-row w-full h-full">
          <div className="flex w-[15%] xl:w-[15%] h-full">
            <img
              src={image}
              alt="Icon"
              className={classNames(
                'w-[70px] lg:w-[40px] lg:h-[40px] xl:w-[50px] xl:h-[50px] p-3 lg:p-2.5 xl:p-3',
                'object-contain bg-white dark:bg-[#323232] rounded-full shadow-lg',
              )}
            />
          </div>
          <div className="flex flex-col w-[85%] xl:w-full h-auto lg:pl-2 xl:pl-4 justify-start items-start">
            <div className="flex w-full h-auto text-[#195279] dark:text-[#FAFAFA]">
              <p className="lg:text-[16px] xl:text-[20px] lg:pt-2 xl:pt-2 pb-2">{title}</p>
            </div>
            <div className={classNames('flex w-full h-auto text-[#4F90BC] dark:text-[#6F6F6F]', subtitleClass)}>
              <p className="text-[18px] lg:text-[14px] xl:text-[16px]">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex lg:hidden w-full h-auto md:justify-center">
        <div className="flex flex-row w-full h-full md:justify-center">
          <div className="flex w-[20%] h-full md:justify-center">
            <img
              src={image}
              alt="Icon"
              className={classNames(
                'w-[50px] md:w-[40px] h-full object-contain bg-white dark:bg-[#323232] rounded-full shadow-lg p-2',
                'md:p-2.5',
              )}
            />
          </div>
          <div className="flex flex-col w-full h-auto md:justify-center pl-5 sm:pl-4 md:pl-2 lg:pl-4">
            <div className="flex w-full h-auto text-[#195279]">
              <p
                className={classNames(
                  'text-[14px] sm:text-[16px] md:text-[16px] pb-1 md:text-center text-[#195279]',
                  'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br',
                  'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
                )}
              >
                {title}
              </p>
            </div>
            <div
              className={classNames(
                'flex w-full h-auto md:h-[75px] text-[#4F90BC] dark:text-[#FAFAFA] md:items-start',
                subtitleClass,
              )}
            >
              <p className="text-[12px] sm:text-[12px] md:text-[14px] dark:text-[#6F6F6F]">{subtitle}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
