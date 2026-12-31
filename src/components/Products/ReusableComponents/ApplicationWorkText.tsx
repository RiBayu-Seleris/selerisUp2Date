import { classNames } from '@/utils/classNames'
import { useI18n } from '@/i18n'

export interface ApplicationWorkTextProps {
  productname?: string
  textcolor?: string
}

export default function ApplicationWorkText({ productname, textcolor }: ApplicationWorkTextProps) {
  const { t } = useI18n()
  return (
    <div className="relative w-full flex flex-col justify-center items-center z-20 lg:pl-10 xls:pl-20">
      <div className="w-full h-auto flex flex-col">
        <div className="w-full h-auto flex px-8">
          <p className="text-[#2E504E] text-[24px] md:text-[37px] lg:text-[57px] font-[500]">
            {t('misc.howApplicationWork')}
          </p>
        </div>
        <div className="w-full h-auto flex pl-8">
          <p className={classNames([`${textcolor} text-[19px] md:text-[23px] lg:text-[27px] font-[500]`])}>
            {productname}
          </p>
        </div>
      </div>
    </div>
  )
}
