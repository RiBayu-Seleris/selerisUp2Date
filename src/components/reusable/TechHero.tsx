import type { ComponentPropsWithRef } from 'react'
import { useI18n } from '@/i18n'
import { classNames } from '@/utils/classNames'

export interface TechHeroProps extends ComponentPropsWithRef<'div'> {
  subtitle: string
}

export default function TechHero(props: TechHeroProps) {
  const { subtitle, className, ...attributes } = props
  const { t } = useI18n()

  return (
    <div
      className={classNames('flex w-full h-auto pt-[120px] md:pt-[120px] lg:pt-[140px] xl:pt-[160px]', className)}
      {...attributes}
    >
      <div className="flex flex-col w-full h-auto gap-y-2 justify-center items-center">
        <p className="text-[24px] md:text-[35px] lg:text-[28px] xl:text-[34px] font-[500] text-[#1AB24F] text-center">
          {t('misc.technology')}
        </p>
        <p
          className={classNames(
            'text-[24px] md:text-[37px] lg:text-[43px] xl:text-[60px] font-[500] text-[#195279] text-center',
            'dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br',
            'dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]',
          )}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )
}
