import robotTeamImage from '@/assets/images/robot-team.webp'
import { useI18n } from '@/i18n'

export default function Description() {
  const { t } = useI18n()
  return (
    <div className="flex w-full h-auto">
      <div className="flex flex-col sm:flex-row w-full h-auto bg-[#195279] dark:bg-gradient-to-br dark:from-[#195279] dark:to-[#2E97DF] justify-center items-center px-8 md:px-8 md:pl-8 lg:pl-10 xl:pl-16 py-8 sm:py-8 md:py-8 lg:py-8 xl:py-16 rounded-[30px] space-y-3 sm:space-y-0 sm:space-x-8 lg:space-x-10 xl:space-x-14">
        <div className="flex justify-center w-full sm:w-[25%] md:w-[25%] lg:w-[25%] xl:w-[20%]">
          <img
            src={robotTeamImage}
            alt="Robot"
            className="w-[130px] h-[130px] sm:w-full sm:h-full md:w-full md:h-full object-contain rounded-[22px]"
          />
        </div>
        <div className="flex w-full h-full sm:w-[75%] md:w-[75%] lg:w-[75%] xl:w-[80%]">
          <div className="flex w-full h-full justify-center items-center lg:pr-10 xl:pr-20">
            <p className="text-[14px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[20px] font-extralight text-[#FAFAFA] text-center sm:text-start leading-loose md:leading-relaxed tracking-wide">
              {t('team.engineeringDescription')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
