import { faqList } from '@/Data/FaqList'
import { useLocalizedList } from '@/utils/i18nList'
import FaqFrame from '@productComponents/FaqFrame'
import { useI18n } from '@/i18n'

export default function Faq() {
  const { t } = useI18n()
  const daftarFaq = useLocalizedList('misc.faqItems', faqList, ['question', 'answer'])
  return (
    <>
      <section className="flex relative w-full h-auto md:px-12 xl:px-14 bg-[radial-gradient(ellipse_at_top,_#3CFF7A_-70%,_#FAFAFA_60%)] dark:bg-[radial-gradient(ellipse_at_top,_#3CFF7A_-70%,_#17181A_40%)]">
        <div className="flex w-full h-auto pt-[90px] md:pt-[100px] xl:pt-[160px]">
          <div className="flex flex-col w-full h-auto space-y-2 sm:space-y-0 md:space-y-0 lg:space-y-3 xl:space-y-2 justify-center items-center">
            <p className="text-[24px] sm:text-[24px] md:text-[34px] lg:text-[38px] xl:text-[40px] font-[500] tracking-tight text-[#1AB24F] text-center">
              {t('misc.faq')}
            </p>
            <p className="text-[20px] sm:text-[22px] md:text-[36px] lg:text-[44px] xl:text-[52px] font-[500] lg:tracking-wide xl:tracking-normal text-[#195279] text-center dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-br dark:from-[#FAFAFA] dark:via-[#D4D4D4] dark:to-[#AAAAAA]">
              {t('misc.frequently_asked_questions')}
            </p>
            <p className="text-[14px] md:text-[18px] lg:text-[18px] xl:text-[18px] font-[400] tracking-wider text-[#89A6BA] dark:text-[#6F6F6F] px-8 md:px-0 lg:px-32 xl:px-52 text-center">
              {t('misc.faqDescription')}
            </p>
          </div>
        </div>
      </section>
      <section data-aos="fade-up">
        <div className="w-full mx-auto mt-20">
          <FaqFrame Faq={daftarFaq} opencolortext="text-[#2AB857]" className="lg:!max-w-4xl xl:!max-w-7xl" />
        </div>
      </section>
    </>
  )
}
