import frame from '@/assets/Products/images/bg-book-demo-cc.png'
import { useI18n } from '@/i18n'

export default function CCBookDemo() {
  const { t } = useI18n()
  return (
    <div className="relative w-full rounded-[20px] lg:rounded-none bg-gradient-to-b from-[#E84C7F] to-[#EF83A6] lg:bg-none">
      <img src={frame} alt="" className="hidden lg:block absolute inset-0 w-full h-full" />
      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 p-6 md:p-10 lg:px-12 lg:pt-20 lg:pb-12 xl:min-h-[350px]">
        <div className="flex flex-col gap-y-3 lg:gap-y-4 lg:max-w-[640px]">
          <h2 className="text-white font-medium text-[20px] md:text-[26px] xl:text-[32px] leading-tight">
            {t('products.creditCover.bookDemo')}
          </h2>
          <p className="text-white text-[14px] md:text-[16px] xl:text-[18px]">
            {t('products.creditCover.bookDemoSubtext')}
          </p>
        </div>
        <a
          href="/book-a-demo"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-lg bg-white text-[#E84C7F] text-[14px] md:text-[16px] font-medium text-center transition-colors duration-300 hover:bg-[#FDECF2]"
        >
          {t('products.creditCover.cta.demo')}
        </a>
      </div>
    </div>
  )
}
