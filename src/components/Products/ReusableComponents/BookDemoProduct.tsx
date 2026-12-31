import { classNames } from '@/utils/classNames'
import { useI18n } from '@/i18n'

export interface BookDemoProductProps {
  title?: string
  framebookdemo?: string
  colorarrow?: string
  bgProduct?: string
}

export default function BookDemoProduct({ title, framebookdemo, colorarrow }: BookDemoProductProps) {
  const { t } = useI18n()
  return (
    <div className="over-smallest:hidden flex relative w-full h-auto top-0">
      <img src={framebookdemo} alt="FrameBookDemoSection" className="w-full h-full bg-no-repeat bg-cover bg-center" />
      <div className="absolute w-full h-full top-0 flex flex-row justify-between items-center px-4 md:px-10 pt-2 md:pt-8 xl:pt-11">
        <div className="w-full h-full flex items-center">
          <div className="w-full h-auto flex flex-col gap-y-2 md:gap-y-4 lg:gap-y-8">
            <div className="w-full h-full">
              <p className="text-[#FAFAFA] font-[500] text-[10px] md:text-[22px] lg:text-[24px] xl:text-[36px] leading-tight">
                {title}
              </p>
            </div>
            <div className="w-full h-auto">
              <p className="text-[#FAFAFA] font-[500] text-[10px] md:text-[20px] lg:text-[24px]">
                {t('products.shared.requestDemoNow')}
              </p>
            </div>
          </div>
        </div>
        <div className="w-full h-full flex items-center md:pr-10">
          <div className="w-full h-auto flex flex-col">
            <div className="w-full h-[80px] flex items-center justify-end">
              <a href="/book-a-demo" target="_blank" rel="noopener noreferrer">
                <div className="w-auto h-auto md:h-full py-1 md:py-2 rounded-md md:rounded-lg flex flex-row px-2 md:px-5 bg-[#FAFAFA]">
                  <div
                    className={classNames([
                      `w-full h-full flex items-center justify-center gap-x-2 md:gap-x-2 ${colorarrow}`,
                    ])}
                  >
                    <p className="font-[500] text-[10px] md:text-[19px] lg:text-[24px]">
                      {t('products.shared.bookDemo')}
                    </p>
                    <svg
                      className="w-6 h-6 md:w-12 md:h-12"
                      viewBox="0 0 48 48"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M28 36L40 24L28 12"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M11 22.5C10.1716 22.5 9.5 23.1716 9.5 24C9.5 24.8284 10.1716 25.5 11 25.5V24V22.5ZM39.5 24V22.5H11V24V25.5H39.5V24Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
