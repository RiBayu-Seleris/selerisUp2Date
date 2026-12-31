import { useI18n } from '@/i18n'

export default function DevelopmentTeam() {
  const { t } = useI18n()
  return (
    <div className="flex flex-col w-full h-auto dark:bg-[#17181A]">
      <div className="flex flex-col w-full h-auto justify-center items-center px-8 sm:px-8 md:px-10 lg:px-10 xl:px-14 gap-y-2">
        <p className="text-[26px] md:text-[32px] lg:text-[36px] xl:text-[40px] font-[500] text-[#1AB24F] text-center dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
          {t('team.officeTitle')}
        </p>
        <p className="text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] tracking-wider sm:tracking-wide font-[400] text-[#89A6BA] dark:text-[#6F6F6F] px-0 md:px-0 lg:px-8 xl:px-40 text-center">
          <span className="hidden sm:block">{t('team.officeSubtitle')}</span>
          <span className="block sm:hidden">
            {t('team.officeSubtitleMobile1')} <br /> {t('team.officeSubtitleMobile2')}
          </span>
        </p>
      </div>
    </div>
  )
}
