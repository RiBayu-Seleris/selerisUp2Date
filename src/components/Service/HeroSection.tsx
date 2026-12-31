import { useI18n } from '@/i18n'

export default function HeroSection() {
  const { t } = useI18n()
  return (
    <div className="flex w-full h-auto pt-[120px] md:pt-[100px] xl:pt-[160px] dark:bg-[#17181A]">
      <div className="flex flex-col w-full h-auto gap-y-4 justify-center items-center">
        <div className="w-full h-auto">
          <p className="text-[25px] md:text-[35px] lg:text-[30px] xl:text-[30px] font-[500] text-[#1AB24F] text-center">
            {t('services.eyebrow')}
          </p>
        </div>
        <div className="w-full h-auto">
          <p className="text-[27px] md:text-[37px] lg:text-[43px] xl:text-[47px] font-[500] text-[#195279] text-center leading-[35px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('services.heroTitle')}
          </p>
        </div>
        <div className="w-full h-auto">
          <p className="text-[14px] md:text-[23px] lg:text-[24px] xl:text-[24px] font-[400] text-[#195279] px-8 md:px-0 xl:px-48 text-center leading-[37px] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
            {t('services.heroSubtitle')}
          </p>
        </div>
      </div>
    </div>
  )
}
