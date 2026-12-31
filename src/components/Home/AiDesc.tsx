import type { ComponentPropsWithRef } from 'react'
import AiLayers from '@/components/Home/AiLayers'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface AiDescProps extends ComponentPropsWithRef<'div'> {}

export default function AiDesc(props: AiDescProps) {
  const { className, ...rootProps } = props
  const { t } = useI18n()

  return (
    <div
      className={classNames(
        'w-full h-auto flex flex-col lg:flex-row xl:flex-row lg:gap-x-8 xl:gap-x-10 sm:px-10',
        className,
      )}
      {...rootProps}
    >
      <div
        data-aos="zoom-in"
        className="flex w-full h-[350px] sm:h-[440px] lg:w-[50%] lg:h-[370px] xl:w-[50%] xl:h-[500px] mb-5"
      >
        <AiLayers />
      </div>
      <div
        data-aos="fade-left"
        data-aos-delay="150"
        className={classNames(
          'w-full h-auto lg:w-[50%] lg:h-[370px] xl:w-[50%] xl:h-[500px] p-[1px] bg-[#D9D9D9]',
          'dark:bg-gradient-to-r dark:from-[#17181A] dark:from-45% dark:to-[#565656] shadow-lg rounded-2xl',
        )}
      >
        <div
          className={classNames(
            'flex flex-col w-full h-full py-8 md:py-8 xl:py-16 px-6 md:px-8 gap-y-5 lg:gap-y-5 xl:gap-y-10',
            'lg:justify-center bg-white dark:bg-[#1D1F23] rounded-2xl',
          )}
        >
          <div className="w-full lg:w-full xl:w-[80%] xl:h-auto">
            <p
              className={classNames(
                'text-xl md:text-[24px] lg:text-[27px] xl:text-[36px] bg-gradient-to-r from-[#195279] to-[#2AB857]',
                'dark:from-[#FAFAFA] dark:to-[#2AB857] bg-clip-text text-transparent lg:leading-[45px]',
                'xl:leading-[50px] font-semibold',
              )}
            >
              {t('home.aiDesc.title')}
            </p>
          </div>
          <div className="w-full h-auto pr-0">
            <p
              className={classNames(
                'text-[14px] md:text-[14px] lg:text-[17px] xl:text-[20px] text-[#195279] dark:text-[#FAFAFA]',
              )}
            >
              <span className="font-semibold">{t('home.aiDesc.highlight')}</span>
              {` ${t('home.aiDesc.body')}`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
